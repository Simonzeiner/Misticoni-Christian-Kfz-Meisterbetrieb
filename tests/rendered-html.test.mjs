import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the redesigned Misticoni homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Misticoni Christian/);
  assert.match(html, /Klare Diagnose. Faire Reparatur./);
  assert.match(html, /Wartung &amp; Inspektion/);
  assert.match(html, /Erzbergerstr. 77/);
  assert.match(html, /0176 84 07 77 70/);
  assert.match(html, /08:00 - 18:00/);
  assert.match(html, /Sehr gute Google-Rezensionen/);
  assert.match(html, /application\/ld\+json/);
});

test("renders legal pages with visible placeholders", async () => {
  const [impressum, datenschutz] = await Promise.all([
    render("/impressum"),
    render("/datenschutz"),
  ]);

  assert.equal(impressum.status, 200);
  assert.equal(datenschutz.status, 200);

  const impressumHtml = await impressum.text();
  const datenschutzHtml = await datenschutz.text();

  assert.match(impressumHtml, /Impressum/);
  assert.match(impressumHtml, /Erzbergerstr. 77/);
  assert.match(impressumHtml, /E-Mail-Adresse ergänzen/);
  assert.match(datenschutzHtml, /Datenschutz/);
  assert.match(datenschutzHtml, /0176 84 07 77 70/);
  assert.match(datenschutzHtml, /keine Analyse-Skripte/);
});
