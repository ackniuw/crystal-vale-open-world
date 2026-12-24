// Crystal Vale — optional Node 22 helper.
// The game is a single static file (game/index.html) and needs no build.
//   node --experimental-strip-types main.ts          serve preview
//   node --experimental-strip-types main.ts --check  validate files
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameFile: string = join(root, "game", "index.html");

async function check(): Promise<void> {
  const html: string = await readFile(gameFile, "utf8");
  const required: string[] = ["CRYSTAL VALE", "crystals", "requestAnimationFrame"];
  for (const token of required) {
    if (!html.includes(token)) throw new Error(`missing token: ${token}`);
  }
  if (/https?:\/\//.test(html.replace(/<!--[\s\S]*?-->/g, ""))) {
    throw new Error("external URL found — game must be fully offline");
  }
  const info = await stat(gameFile);
  console.log(`OK game/index.html ${info.size} bytes, fully offline`);
}

if (process.argv.includes("--check")) {
  await check();
} else {
  const port: number = Number(process.env.PORT ?? 8080);
  createServer(async (_req, res) => {
    try {
      const html: string = await readFile(gameFile, "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
    } catch {
      res.writeHead(500); res.end("game/index.html not found");
    }
  }).listen(port, () => console.log(`Crystal Vale at http://localhost:${port}`));
}
