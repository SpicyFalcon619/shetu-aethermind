// Renders review stills: node capture/review.mjs 3,9,14 [outDir]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";
const root = path.resolve(decodeURIComponent(new URL("..", import.meta.url).pathname).replace(/^\/([A-Z]:)/, "$1"));
const times = process.argv[2].split(",").map(Number);
const out = process.argv[3] || path.join(root, "out", "review");
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const composition = await selectComposition({ serveUrl, id: "ShetuAethermind", inputProps: {} });
for (const t of times) {
  await renderStill({ serveUrl, composition, frame: Math.round(t * 30), output: path.join(out, `t${t}.png`), imageFormat: "png" });
  console.log("still", t);
}
