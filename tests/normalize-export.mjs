// Windows can emit a directory instead of the dotted static route payload name.
// Keep the original and add the exact URL requested by Next's client router.
import { existsSync, copyFileSync, readdirSync } from "node:fs";
for (const entry of readdirSync("out", { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const prefix = "out/" + entry.name + "/__next." + entry.name;
  const source = prefix + "/__PAGE__.txt";
  const target = prefix + ".__PAGE__.txt";
  if (existsSync(source) && !existsSync(target)) copyFileSync(source, target);
}
