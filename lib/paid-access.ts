import { importSPKI, jwtVerify } from "jose";
import { paidAccessCookie, readAuthCookie } from "./auth-cookies";

export type AccessGrant = `course:${string}` | `feature:${string}`;

export interface PaidAccessEnv {
  PAID_ACCESS_ISSUER?: string;
  PAID_ACCESS_PUBLIC_KEY?: string;
}

export type AccessDecision = "granted" | "unauthenticated" | "forbidden" | "unavailable";

const accessTokenType = "gramapedia-access+jwt";
const accessAudience = "gramapedia-paid-content";
const signingAlgorithm = "ES256";

export async function authorizePaidAccess(
  request: Request,
  env: PaidAccessEnv,
  grant: AccessGrant,
  accountId?: string,
): Promise<AccessDecision> {
  const { PAID_ACCESS_ISSUER: issuer, PAID_ACCESS_PUBLIC_KEY: publicKey } = env;
  if (!issuer || !publicKey) return "unavailable";

  const token = readAuthCookie(request, paidAccessCookie);
  if (!token) return "unauthenticated";

  let key: Awaited<ReturnType<typeof importSPKI>>;
  try {
    key = await importSPKI(publicKey, signingAlgorithm);
  } catch {
    return "unavailable";
  }

  try {
    const { payload } = await jwtVerify(token, key, {
      issuer,
      audience: accessAudience,
      typ: accessTokenType,
      algorithms: [signingAlgorithm],
      requiredClaims: ["sub", "exp", "iat", "grants"],
      maxTokenAge: "15m",
    });
    if (typeof payload.sub !== "string" || !payload.sub.trim() ||
        !Array.isArray(payload.grants) || !payload.grants.every(value => typeof value === "string")) {
      return "unauthenticated";
    }
    if (accountId && payload.sub !== accountId) return "forbidden";
    return payload.grants.includes(grant) ? "granted" : "forbidden";
  } catch {
    return "unauthenticated";
  }
}
