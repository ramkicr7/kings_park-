import {
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  renameSync,
} from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// OneDrive directories can look like files to Next's readdir-based cleanup.
// Preserve the logs outside dev only when a direct lookup confirms the mismatch.
if (process.platform === "win32") {
  const output = fileURLToPath(new URL("../.next/", import.meta.url));
  const dev = join(output, "dev");
  const logs = join(dev, "logs");
  const directory = (path) =>
    lstatSync(path, { throwIfNoEntry: false })?.isDirectory();

  if (directory(output) && directory(dev) && directory(logs)) {
    const entries = readdirSync(dev, { withFileTypes: true });
    const entry = entries.find((item) => item.name === "logs");
    if (
      entry &&
      !entry.isDirectory() &&
      !entries.some((item) => item.name === "lock")
    ) {
      const cache = join(output, "cache");
      mkdirSync(cache, { recursive: true });
      const archive = mkdtempSync(join(cache, "dev-logs-"));
      renameSync(logs, join(archive, "logs"));
      console.log("Preserved previous development logs in", archive);
    }
  }
}
