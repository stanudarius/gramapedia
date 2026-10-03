import { base64url, EncryptJWT, jwtDecrypt } from "jose";
import * as oidc from "openid-client";
import { authCookie, paidAccessCookie, readAuthCookie } from "./auth-cookies";
import {
  accountSessionCookie, createAccountSession, getAccountSession, revokeAccountSession, sessionDuration,
  type AccountDatabase,
} from "./account-sessions";

export interface AccountEnv {
  ACCOUNTS?: AccountDatabase;
  ACCOUNT_ORIGIN?: string;
  ACCOUNT_FLOW_KEY?: string;
  OIDC_ISSUER?: string;
  OIDC_CLIENT_ID?: string;
  OIDC_CLIENT_SECRET?: string;
}

const callbackPath = "/api/cont/callback/";
const flowCookie = "__Host-gramapedia-login";
const flowDuration = 10 * 60;
const flowType = "gramapedia-login+jwt";
const privateHeaders = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
};

function settings(env: AccountEnv, url: URL) {
  const { ACCOUNTS: database, ACCOUNT_ORIGIN: origin, ACCOUNT_FLOW_KEY: flowKey,
    OIDC_ISSUER: issuer, OIDC_CLIENT_ID: clientId, OIDC_CLIENT_SECRET: clientSecret } = env;
  if (!database || !origin || url.origin !== origin || !flowKey || !issuer || !clientId || !clientSecret) return null;
  return { database, origin, flowKey, issuer, clientId, clientSecret };
}

export function accountsAvailable(env: AccountEnv, url: URL) {
  return settings(env, url) !== null;
}

function accountResponse(status: number, cookies: string[] = [], location?: string) {
  const headers = new Headers(privateHeaders);
  if (location) headers.set("Location", location);
  for (const cookie of cookies) headers.append("Set-Cookie", cookie);
  return new Response(null, { status, headers });
}

async function discover(config: NonNullable<ReturnType<typeof settings>>) {
  const provider = await oidc.discovery(new URL(config.issuer), config.clientId, config.clientSecret);
  oidc.enableNonRepudiationChecks(provider);
  return provider;
}

export async function handleAccounts(request: Request, url: URL, env: AccountEnv): Promise<Response> {
  const config = settings(env, url);
  if (!config) return accountResponse(404);
  const path = url.pathname.replace(/\/$/, "");
  const clearFlow = authCookie(flowCookie, "", 0);
  const clearPaidAccess = authCookie(paidAccessCookie, "", 0);

  try {
    if (path === "/api/cont") {
      if (request.method !== "GET") return accountResponse(405);
      const account = await getAccountSession(request, config.database);
      return Response.json({ account }, { headers: privateHeaders });
    }
    if (path === "/api/cont/deconectare") {
      if (request.method !== "POST") return accountResponse(405);
      if (request.headers.get("Origin") !== config.origin) return accountResponse(403);
      await revokeAccountSession(request, config.database);
      return accountResponse(303, [authCookie(accountSessionCookie, "", 0), clearPaidAccess, clearFlow], "/cont/");
    }
    if (path === "/api/cont/conectare" || path === "/api/cont/inregistrare") {
      if (request.method !== "POST") return accountResponse(405);
      if (request.headers.get("Origin") !== config.origin) return accountResponse(403);
      const key = base64url.decode(config.flowKey);
      if (key.length !== 32) return accountResponse(503);

      const provider = await discover(config);
      const verifier = oidc.randomPKCECodeVerifier();
      const challenge = await oidc.calculatePKCECodeChallenge(verifier);
      const state = oidc.randomState();
      const nonce = oidc.randomNonce();
      const flow = await new EncryptJWT({ verifier, state, nonce })
        .setProtectedHeader({ alg: "dir", enc: "A256GCM", typ: flowType })
        .setAudience(config.origin)
        .setIssuedAt()
        .setExpirationTime(`${flowDuration}s`)
        .encrypt(key);
      const target = oidc.buildAuthorizationUrl(provider, {
        redirect_uri: config.origin + callbackPath,
        scope: "openid email",
        code_challenge_method: "S256",
        code_challenge: challenge,
        state,
        nonce,
        ...(path === "/api/cont/inregistrare" ? { prompt: "create" } : {}),
      });
      return accountResponse(303, [authCookie(flowCookie, flow, flowDuration)], target.href);
    }
    if (path !== callbackPath.slice(0, -1)) return accountResponse(404);
    if (request.method !== "GET") return accountResponse(405);
    const flow = readAuthCookie(request, flowCookie);
    if (!flow) return accountResponse(303, [clearFlow], "/cont/?eroare=conectare");

    const { payload } = await jwtDecrypt(flow, base64url.decode(config.flowKey), {
      audience: config.origin,
      typ: flowType,
      keyManagementAlgorithms: ["dir"],
      contentEncryptionAlgorithms: ["A256GCM"],
      requiredClaims: ["exp", "iat", "state", "nonce", "verifier"],
      maxTokenAge: `${flowDuration}s`,
    });
    const { state, nonce, verifier } = payload;
    if (typeof state !== "string" || typeof nonce !== "string" || typeof verifier !== "string" ||
        url.searchParams.get("state") !== state) {
      return accountResponse(303, [clearFlow], "/cont/?eroare=conectare");
    }
    const provider = await discover(config);
    const tokens = await oidc.authorizationCodeGrant(provider, url, {
      pkceCodeVerifier: verifier, expectedNonce: nonce, expectedState: state, idTokenExpected: true,
    });
    const claims = tokens.claims();
    if (!claims || typeof claims.sub !== "string" || !claims.sub.trim()) {
      return accountResponse(303, [clearFlow], "/cont/?eroare=conectare");
    }
    const email = claims.email_verified === true && typeof claims.email === "string" ? claims.email : null;
    await revokeAccountSession(request, config.database);
    const session = await createAccountSession(config.database, { issuer: claims.iss, subject: claims.sub, email });
    return accountResponse(303, [authCookie(accountSessionCookie, session, sessionDuration), clearPaidAccess, clearFlow], "/cont/");
  } catch {
    return path === callbackPath.slice(0, -1)
      ? accountResponse(303, [clearFlow], "/cont/?eroare=conectare")
      : accountResponse(503);
  }
}
