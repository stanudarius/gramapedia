import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { after, test } from "node:test";
import { base64url, exportJWK, exportSPKI, generateKeyPair, SignJWT } from "jose";
import { calculatePKCECodeChallenge } from "openid-client";
import workerModule from "../../worker.ts";

const worker = workerModule.default ?? workerModule;
const sql = new DatabaseSync(":memory:");
sql.exec(readFileSync(new URL("../../migrations/accounts/0001_accounts.sql", import.meta.url), "utf8"));

const origin = "https://gramapedia.ro";
const issuer = "https://login.example.test";
const clientId = "gramapedia-test";
const callback = "/api/cont/callback/";
const identityKey = await generateKeyPair("RS256", { extractable: true });
const jwk = { ...await exportJWK(identityKey.publicKey), alg: "RS256", kid: "identity", use: "sig" };
const paidKey = await generateKeyPair("ES256", { extractable: true });
let courseReads = 0;
const env = {
  ASSETS: { fetch: () => new Response("public asset") },
  ACCOUNTS: {
    prepare(query) {
      const statement = sql.prepare(query);
      return {
        bind(...values) {
          return {
            async first() { return statement.get(...values) ?? null; },
            async run() { return statement.run(...values); },
          };
        },
      };
    },
  },
  ACCOUNT_ORIGIN: origin,
  ACCOUNT_FLOW_KEY: base64url.encode(crypto.getRandomValues(new Uint8Array(32))),
  OIDC_ISSUER: issuer,
  OIDC_CLIENT_ID: clientId,
  OIDC_CLIENT_SECRET: "test-client-secret",
  PAID_ACCESS_ISSUER: "gramapedia-test-entitlements",
  PAID_ACCESS_PUBLIC_KEY: await exportSPKI(paidKey.publicKey),
  COURSE_CONTENT: {
    async get() {
      courseReads += 1;
      return { body: new Response("Private lesson").body };
    },
  },
};

let authorization;
let email = "elev@example.test";
let emailVerified = true;
let tokenRequests = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const request = new Request(input, init);
  const url = new URL(request.url);
  assert.equal(url.origin, issuer);
  if (url.pathname === "/.well-known/openid-configuration") {
    return Response.json({
      issuer,
      authorization_endpoint: issuer + "/authorize",
      token_endpoint: issuer + "/token",
      jwks_uri: issuer + "/jwks",
      response_types_supported: ["code"],
      id_token_signing_alg_values_supported: ["RS256"],
      token_endpoint_auth_methods_supported: ["client_secret_post"],
      code_challenge_methods_supported: ["S256"],
    });
  }
  if (url.pathname === "/jwks") return Response.json({ keys: [jwk] });
  assert.equal(url.pathname, "/token");
  tokenRequests += 1;
  const form = await request.formData();
  assert.equal(form.get("redirect_uri"), origin + callback);
  assert.equal(
    await calculatePKCECodeChallenge(form.get("code_verifier")),
    authorization.searchParams.get("code_challenge"),
  );
  const idToken = await new SignJWT({
    email, email_verified: emailVerified, nonce: authorization.searchParams.get("nonce"),
  }).setProtectedHeader({ alg: "RS256", kid: "identity" })
    .setIssuer(issuer).setAudience(clientId).setSubject("student-1")
    .setIssuedAt().setExpirationTime("5m").sign(identityKey.privateKey);
  return Response.json({ id_token: idToken, access_token: "unused-access-token", token_type: "Bearer" });
};

const send = (route, options = {}) => worker.fetch(new Request(origin + route, {
  method: options.method ?? "GET",
  headers: {
    ...(options.requestOrigin ? { Origin: options.requestOrigin } : {}),
    ...(options.cookie ? { Cookie: options.cookie } : {}),
  },
}), env);
const cookie = (response, name) => response.headers.getSetCookie()
  .find(value => value.startsWith(`${name}=`))?.split(";")[0];
const requestPost = { method: "POST", requestOrigin: origin };

async function start(route) {
  const response = await send(`/api/cont/${route}/`, requestPost);
  assert.equal(response.status, 303);
  assert.match(response.headers.get("set-cookie"), /Secure; HttpOnly; SameSite=Lax/);
  authorization = new URL(response.headers.get("location"));
  assert.equal(authorization.origin, issuer);
  assert.equal(authorization.searchParams.get("redirect_uri"), origin + callback);
  assert.equal(authorization.searchParams.get("code_challenge_method"), "S256");
  assert.ok(authorization.searchParams.get("nonce"));
  return cookie(response, "__Host-gramapedia-login");
}

function finish(flow, session) {
  const params = new URLSearchParams({ code: "authorization-code", state: authorization.searchParams.get("state") });
  return send(callback + "?" + params, { cookie: session ? `${flow}; ${session}` : flow });
}

after(() => {
  globalThis.fetch = originalFetch;
  sql.close();
});

const coursePath = "/api/cursuri/gramatica/lectii/introducere/";
// The tests follow one student, in order.
let firstFlow, session, account, accountGrant;

test("visitors have no account and other sites cannot start a sign-in", async () => {
  assert.deepEqual(await (await send("/api/cont/")).json(), { account: null });
  assert.equal((await send("/api/cont/inregistrare/")).status, 405);
  assert.equal((await send("/api/cont/conectare/", { method: "POST", requestOrigin: "https://elsewhere.test" })).status, 403);
});

test("a forged answer creates no account", async () => {
  firstFlow = await start("inregistrare");
  assert.equal(authorization.searchParams.get("prompt"), "create");
  const invalidState = await send(callback + "?code=authorization-code&state=invalid", { cookie: firstFlow });
  assert.equal(invalidState.headers.get("location"), "/cont/?eroare=conectare");
  assert.equal(tokenRequests, 0);
  assert.equal(sql.prepare("SELECT COUNT(*) AS count FROM accounts").get().count, 0);
});

test("registration opens a session whose token is stored only as a hash", async () => {
  const first = await finish(firstFlow);
  assert.equal(first.headers.get("location"), "/cont/");
  assert.equal(first.headers.get("cache-control"), "private, no-store");
  session = cookie(first, "__Host-gramapedia-session");
  ({ account } = await (await send("/api/cont/", { cookie: session })).json());
  assert.equal(account.email, email);
  assert.ok(account.id);
  assert.equal(sql.prepare("SELECT token_hash FROM account_sessions").get().token_hash === session.split("=")[1], false);
});

test("signing in again keeps the account, ends the old session and drops an unconfirmed e-mail", async () => {
  email = "unverified@example.test";
  emailVerified = false;
  const nextFlow = await start("conectare");
  assert.equal(authorization.searchParams.has("prompt"), false);
  const next = await finish(nextFlow, session);
  assert.equal(next.headers.get("location"), "/cont/");
  assert.deepEqual(await (await send("/api/cont/", { cookie: session })).json(), { account: null });
  session = cookie(next, "__Host-gramapedia-session");
  assert.deepEqual(await (await send("/api/cont/", { cookie: session })).json(), {
    account: { id: account.id, email: null },
  });
  assert.equal(sql.prepare("SELECT COUNT(*) AS count FROM accounts").get().count, 1);
});

test("a paid lesson opens only for the account that bought it", async () => {
  const grant = async sub => "__Host-gramapedia-access=" + await new SignJWT({ grants: ["course:gramatica"] })
    .setProtectedHeader({ alg: "ES256", typ: "gramapedia-access+jwt" })
    .setIssuer(env.PAID_ACCESS_ISSUER).setAudience("gramapedia-paid-content")
    .setSubject(sub).setIssuedAt().setExpirationTime("1m").sign(paidKey.privateKey);
  accountGrant = await grant(account.id);
  assert.equal((await send(coursePath, { cookie: accountGrant })).status, 401);
  assert.equal((await send(coursePath, { cookie: session + "; " + await grant("another-account") })).status, 403);
  assert.equal(courseReads, 0);
  assert.equal(await (await send(coursePath, { cookie: session + "; " + accountGrant })).text(), "Private lesson");
});

test("signing out closes the session and the paid lessons", async () => {
  assert.equal((await send("/api/cont/deconectare/", { method: "POST", cookie: session })).status, 403);
  const logout = await send("/api/cont/deconectare/", { ...requestPost, cookie: session });
  assert.equal(logout.status, 303);
  assert.match(logout.headers.get("set-cookie"), /__Host-gramapedia-access=; Path=\/; Max-Age=0/);
  assert.deepEqual(await (await send("/api/cont/", { cookie: session })).json(), { account: null });
  assert.equal((await send(coursePath, { cookie: session + "; " + accountGrant })).status, 401);
});
