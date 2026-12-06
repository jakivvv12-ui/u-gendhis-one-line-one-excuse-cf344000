import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "Our game isn't delayed; the final boss saw the roadmap, filed for overtime, and is still negotiating with the loading screen.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`, "utf8");
