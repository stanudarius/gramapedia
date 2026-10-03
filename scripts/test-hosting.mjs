import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout } from "node:timers/promises";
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
  for (const [path, target] of [["/grile/node/LES-S3-01/", "/grile/node/LEX-001/"], ["/grile/node/LES-S15-SUB-01/", "/grile/node/SIN-001/"], ["/dileme/dilema-coborat-jos", "/dileme/pleonasm-coborat/"], ["/dileme/dilema-coborat-jos/", "/dileme/pleonasm-coborat/"], ["/dileme/categorie", "/dileme/"], ["/dileme/categorie/", "/dileme/"], ["/teorie/vocabular/", "/teorie/LEX-001/"], ["/teorie/vocabular", "/teorie/LEX-001/"], ["/conjugare/face", "/conjugare/face/"]]) {
    const response = await fetch(origin + path + "?source=test", { redirect: "manual" });
    assert.equal(response.status, 301, path);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + target + "?source=test");
  }
  for (const path of ["/grile/node/FON-001/", "/teorie/LEX-001/", "/dileme/categorie/morfologie/", "/grile/node/LES-S18-CI-02/", "/grile/node/SES-S21-CAU/"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes(`rel="canonical" href="https://gramapedia.ro${path}"`), `Wrong canonical: ${path}`);
    assert.ok(!/<meta name="robots"[^>]*noindex/.test(html), `Unexpected noindex: ${path}`);
  }
  const redirect = await (worker.default ?? worker).fetch(new Request("http://www.gramapedia.ro/teorie/vocabular?q=1"), {
    ASSETS: { fetch() { throw new Error("Redirect must not call assets"); } },
  });
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get("location"), "https://gramapedia.ro/teorie/LEX-001/?q=1");
  console.log("Hosting regression checks passed: 404s, permanent redirects, live assets and canonicals.");
} finally {
  const exited = once(server, "exit");
  if (server.exitCode === null) {
    server.kill("SIGTERM");
    await Promise.race([exited, setTimeout(5000)]);
    if (server.exitCode === null) server.kill("SIGKILL");
  }
}
