import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line = "Ok. Your mom says hi. I also fixed the wifi by unplugging it, so if this sends, I was right and you owe the router an apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), line, "utf8");
