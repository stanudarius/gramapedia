// Runs the built site under wrangler, so the deployed routing configuration is exercised too.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { setTimeout } from "node:timers/promises";
import workerModule from "../../worker.ts";

const worker = workerModule.default ?? workerModule;
const origin = "http://127.0.0.1:8771";
const get = (path) => fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(5000) });
let server;

before(async () => {
  server = spawn(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "dev", "--local", "--ip", "127.0.0.1", "--port", "8771"], {
    env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "true" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  for (const stream of [server.stdout, server.stderr]) stream.on("data", (chunk) => { logs += chunk; });
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(logs);
    try {
      await get("/");
      return;
    } catch { await setTimeout(500); }
  }
  throw new Error(`Local hosting did not start: ${logs}`);
});

after(async () => {
  if (server.exitCode !== null) return;
  const exited = once(server, "exit");
  server.kill("SIGTERM");
  await Promise.race([exited, setTimeout(5000)]);
  if (server.exitCode === null) server.kill("SIGKILL");
});

test("unknown addresses are real 404 pages", async () => {
  for (const path of ["/$/", "/&/", "/missing-indexing-regression/", "/missing-indexing-regression.txt"]) {
    const response = await fetch(origin + path, { signal: AbortSignal.timeout(5000) });
    assert.equal(response.status, 404, `${path} must not throw a server error or return a soft 404`);
    if (!path.endsWith(".txt")) assert.equal((await response.text()).match(/<meta name="robots"/g)?.length, 1, "404 must have a single robots directive");
  }
});

test("old addresses redirect once and keep the query", async () => {
  for (const [path, target] of [
    ["/grile/node/GRA-ROOT/", "/grile/"],
    ["/grile/node/LES-S23-04/", "/grile/node/ORT-001/"],
    ["/grile/node/LES-S3-01/", "/grile/node/LEX-001/"],
    ["/dileme/dilema-coborat-jos", "/dileme/pleonasm-coborat/"],
    ["/dileme/categorie/", "/dileme/"],
    ["/teorie/vocabular", "/teorie/LEX-001/"],
    ["/conjugare/face", "/conjugare/face/"],
  ]) {
    const response = await get(`${path}?source=test`);
    assert.equal(response.status, 301, path);
    assert.equal(new URL(response.headers.get("location"), origin).href, `${origin}${target}?source=test`);
  }
  const response = await worker.fetch(new Request("http://www.gramapedia.ro/teorie/vocabular?q=1"), {
    ASSETS: { fetch() { throw new Error("Redirect must not call assets"); } },
  });
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://gramapedia.ro/teorie/LEX-001/?q=1");
});

test("pages are indexed under their own address, recaps are not", async () => {
  for (const path of ["/", "/grile/node/ORT-001/", "/teorie/LEX-001/", "/dileme/categorie/morfologie/", "/grile/node/LES-S18-CI-02/"]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="https://gramapedia.ro${path}"`), `Wrong canonical: ${path}`);
    assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/, path);
  }
  const recap = await get("/grile/node/SES-S16/");
  assert.equal(recap.status, 200, "Recaps stay usable");
  assert.match(await recap.text(), /<meta name="robots" content="noindex, follow"/);

  const sitemap = await (await get("/sitemap.xml")).text();
  const paths = Array.from(sitemap.matchAll(/<loc>https:\/\/gramapedia\.ro([^<]+)<\/loc>/g), (match) => match[1]);
  assert.ok(paths.includes("/") && paths.includes("/grile/node/ORT-001/"));
  assert.deepEqual(paths.filter((path) => /node\/(?:GRA-ROOT|SES-S16|LES-S23-04)\//.test(path)), [], "Duplicate quiz lists in sitemap");
});

test("accounts and paid lessons stay closed until they are configured", async () => {
  for (const path of ["/cont/", "/api/cont/", "/api/cont/inregistrare/"]) assert.equal((await get(path)).status, 404, path);
  assert.match(await (await get("/cont/")).text(), /Pagina nu a fost găsită/);
  const lesson = await get("/api/cursuri/gramatica/lectii/introducere/");
  assert.equal(lesson.status, 404);
  assert.equal(lesson.headers.get("cache-control"), "private, no-store");
  assert.equal(lesson.headers.get("x-robots-tag"), "noindex, nofollow");
});
