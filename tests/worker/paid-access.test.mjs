import assert from "node:assert/strict";
import { test } from "node:test";
import { exportSPKI, generateKeyPair, SignJWT } from "jose";
import workerModule from "../../worker.ts";

const worker = workerModule.default ?? workerModule;
const origin = "http://127.0.0.1";
const { publicKey, privateKey } = await generateKeyPair("ES256", { extractable: true });
const issuer = "gramapedia-tests";
const now = Math.floor(Date.now() / 1000);
const signToken = (grants, overrides = {}) => new SignJWT({ grants, ...overrides.claims })
  .setProtectedHeader({ alg: "ES256", typ: overrides.type ?? "gramapedia-access+jwt" })
  .setIssuer(overrides.issuer ?? issuer)
  .setAudience(overrides.audience ?? "gramapedia-paid-content")
  .setSubject("test-student")
  .setIssuedAt(overrides.issuedAt ?? now)
  .setExpirationTime(overrides.expiresAt ?? now + 60)
  .sign(overrides.key ?? privateKey);
const reads = [];
const env = {
  ASSETS: { fetch() { assert.fail("Private lesson requests must never reach public assets"); } },
  COURSE_CONTENT: {
    async get(key) {
      reads.push(key);
      if (key === "gramatica/lectii/indisponibila.md") throw new Error("storage unavailable");
      return key === "gramatica/lectii/introducere.md"
        ? { body: new Response("# Lecție privată").body }
        : null;
    },
  },
  PAID_ACCESS_ISSUER: issuer,
  PAID_ACCESS_PUBLIC_KEY: await exportSPKI(publicKey),
};
const cookie = token => `__Host-gramapedia-access=${token}`;
const access = (path, sessionCookie, method = "GET") => worker.fetch(
  new Request(origin + path, { method, headers: sessionCookie ? { Cookie: sessionCookie } : undefined }),
  env,
);
const privatePath = "/api/cursuri/gramatica/lectii/introducere/";
const grant = ["course:gramatica"];
const valid = await signToken(grant);
const foreignKey = await generateKeyPair("ES256");

test("invalid or foreign permissions are refused before the lesson is read", async () => {
  const invalidCases = [
    [401, undefined],
    [401, cookie("invalid-token")],
    [401, cookie(await signToken(grant, { key: foreignKey.privateKey }))],
    [401, cookie(await signToken(grant, { issuer: "other-issuer" }))],
    [401, cookie(await signToken(grant, { audience: "other-audience" }))],
    [401, cookie(await signToken(grant, { type: "JWT" }))],
    [401, cookie(await signToken(grant, { expiresAt: now - 1 }))],
    [401, cookie(await signToken(grant, { issuedAt: now - 960 }))],
    [401, cookie(await signToken(grant, { claims: { grants: "course:gramatica" } }))],
    [401, `${cookie(valid)}; ${cookie(valid)}`],
    [403, cookie(await signToken(["course:ortografie", "feature:gramatica"]))],
  ];
  for (const [status, value] of invalidCases) {
    const response = await access(privatePath, value);
    assert.equal(response.status, status);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.equal(await response.text(), "");
  }
  assert.equal((await access("/api/cursuri/gramatica/lectii/x%2Fy/", cookie(valid))).status, 404);
  assert.equal((await access(privatePath, cookie(valid), "POST")).status, 405);
  assert.deepEqual(reads, []);
});

test("a valid permission opens the lesson, uncached", async () => {
  const allowed = await access(privatePath, cookie(valid));
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(allowed.headers.get("cache-control"), "private, no-store");
  assert.equal(allowed.headers.get("x-content-type-options"), "nosniff");
  assert.equal(await allowed.text(), "# Lecție privată");
  assert.deepEqual(reads, ["gramatica/lectii/introducere.md"]);
  assert.equal((await access("/api/cursuri/gramatica/lectii/lipsa/", cookie(valid))).status, 404);
  assert.equal((await access("/api/cursuri/gramatica/lectii/indisponibila/", cookie(valid))).status, 503);
});
