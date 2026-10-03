import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout } from "node:timers/promises";
import { exportSPKI, generateKeyPair, SignJWT } from "jose";
import worker from "../worker.ts";

// Exercise the deployed routing configuration, not only a mock asset handler.
const origin = "http://127.0.0.1:8771";
const server = spawn(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "dev", "--local", "--ip", "127.0.0.1", "--port", "8771"], {
  env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "true" },
  stdio: ["ignore", "pipe", "pipe"],
});
let logs = "";
server.stdout.on("data", chunk => { logs += chunk; });
server.stderr.on("data", chunk => { logs += chunk; });
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(logs);
    try {
      await fetch(origin, { redirect: "manual", signal: AbortSignal.timeout(1000) });
      ready = true;
      break;
    } catch { await setTimeout(500); }
  }
  assert.ok(ready, `Local hosting did not start: ${logs}`);
  for (const path of ["/$/", "/&/", "/missing-indexing-regression/", "/missing-indexing-regression.txt"]) {
    const response = await fetch(origin + path, { signal: AbortSignal.timeout(5000) });
    assert.equal(response.status, 404, `${path} must not throw a server error or return a soft 404`);
  }
  for (const [path, target] of [["/grile/node/LES-S23-04/", "/grile/node/ORT-001/"], ["/grile/node/LES-S3-01/", "/grile/node/LEX-001/"], ["/grile/node/LES-S15-SUB-01/", "/grile/node/SIN-001/"], ["/dileme/dilema-coborat-jos", "/dileme/pleonasm-coborat/"], ["/dileme/dilema-coborat-jos/", "/dileme/pleonasm-coborat/"], ["/dileme/categorie", "/dileme/"], ["/dileme/categorie/", "/dileme/"], ["/teorie/vocabular/", "/teorie/LEX-001/"], ["/teorie/vocabular", "/teorie/LEX-001/"], ["/conjugare/face", "/conjugare/face/"]]) {
    const response = await fetch(origin + path + "?source=test", { redirect: "manual" });
    assert.equal(response.status, 301, path);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + target + "?source=test");
  }
  for (const path of ["/", "/grile/node/ORT-001/", "/grile/node/FON-001/", "/teorie/LEX-001/", "/dileme/categorie/morfologie/", "/grile/node/LES-S18-CI-02/", "/grile/node/SES-S21-CAU/"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="https://gramapedia.ro${path}"`), `Wrong canonical: ${path}`);
    assert.ok(!/<meta name="robots"[^>]*noindex/.test(html), `Unexpected noindex: ${path}`);
  }
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const indexedUrls = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]));
  for (const [source, target] of [
    ["http://gramapedia.ro/", "https://gramapedia.ro/"],
    ["https://gramapedia.ro/grile/node/LES-S23-04/", "https://gramapedia.ro/grile/node/ORT-001/"],
  ]) {
    assert.ok(!indexedUrls.has(source), `Redirect source in sitemap: ${source}`);
    assert.ok(indexedUrls.has(target), `Missing redirect destination in sitemap: ${target}`);
  }
  for (const path of ["/cont/", "/api/cont/", "/api/cont/inregistrare/"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 404, `${path} requires account configuration`);
  }
  const privatePath = "/api/cursuri/gramatica/lectii/introducere/";
  const disabled = await fetch(origin + privatePath);
  assert.equal(disabled.status, 404);
  assert.equal(disabled.headers.get("cache-control"), "private, no-store");
  assert.equal(disabled.headers.get("x-robots-tag"), "noindex, nofollow");

  const redirect = await (worker.default ?? worker).fetch(new Request("http://www.gramapedia.ro/teorie/vocabular?q=1"), {
    ASSETS: { fetch() { throw new Error("Redirect must not call assets"); } },
  });
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get("location"), "https://gramapedia.ro/teorie/LEX-001/?q=1");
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
  const access = (path, sessionCookie, method = "GET") => (worker.default ?? worker).fetch(
    new Request(origin + path, { method, headers: sessionCookie ? { Cookie: sessionCookie } : undefined }),
    env,
  );
  const grant = ["course:gramatica"];
  const valid = await signToken(grant);
  const foreignKey = await generateKeyPair("ES256");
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

  const allowed = await access(privatePath, cookie(valid));
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(allowed.headers.get("cache-control"), "private, no-store");
  assert.equal(allowed.headers.get("x-content-type-options"), "nosniff");
  assert.equal(await allowed.text(), "# Lecție privată");
  assert.deepEqual(reads, ["gramatica/lectii/introducere.md"]);
  assert.equal((await access("/api/cursuri/gramatica/lectii/lipsa/", cookie(valid))).status, 404);
  assert.equal((await access("/api/cursuri/gramatica/lectii/indisponibila/", cookie(valid))).status, 503);
  console.log("Hosting and paid-access checks passed: public routes, private lessons, and rejection before storage reads.");
} finally {
  const exited = once(server, "exit");
  if (server.exitCode === null) {
    server.kill("SIGTERM");
    await Promise.race([exited, setTimeout(5000)]);
    if (server.exitCode === null) server.kill("SIGKILL");
  }
}
