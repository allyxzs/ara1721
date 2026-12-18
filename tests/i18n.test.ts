import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { paginaHtml } from "../src/pagina.ts";
import { graficoSvg } from "../src/grafico.ts";

function dictKeys(html: string, lang: string): string[] {
  const m = html.match(new RegExp('"' + lang + '":\\{([^}]*)\\}'));
  assert.ok(m, "dictionary " + lang + " present");
  return [...m[1].matchAll(/"([A-Za-z0-9_]+)":/g)].map((x) => x[1]).sort();
}

test("page is trilingual with selector and saved preference", () => {
  const html = paginaHtml();
  for (const l of ["en", "pt", "es"]) assert.ok(html.includes('data-lang="' + l + '"'));
  assert.ok(html.includes("localStorage"));
  assert.ok(html.includes('lang="en"'));
  assert.deepEqual(dictKeys(html, "pt"), dictKeys(html, "en"));
  assert.deepEqual(dictKeys(html, "es"), dictKeys(html, "en"));
});

test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f);
    const txt = readFileSync(f, "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"));
    assert.ok(txt.includes("assets/demo.gif") && txt.includes("assets/print.png"));
  }
});

test("grafico is deterministic svg with palette", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().startsWith("<svg"));
  assert.ok(graficoSvg().includes("#38bdf8"));
});
