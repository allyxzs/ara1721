// main.ts — CLI: demo | fuel <file.json> | grafico | serve | --version
import { readFileSync } from "node:fs";
import { planFuel, demoResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1721 " + VERSAO);
  } else if (cmd === "demo") {
    console.log(JSON.stringify(demoResult(), null, 2));
  } else if (cmd === "fuel") {
    const file = args[1];
    if (!file) throw new Error("usage: ara1721 fuel <file.json>");
    console.log(JSON.stringify(planFuel(JSON.parse(readFileSync(file, "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    process.stdout.write(graficoSvg());
  } else if (cmd === "serve") {
    servir(args[1] ? parseInt(args[1], 10) : PORTA_PADRAO);
  } else {
    console.error("usage: ara1721 demo | fuel <file.json> | grafico | serve | --version");
    process.exit(2);
  }
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(1);
}
