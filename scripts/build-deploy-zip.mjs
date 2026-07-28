// Builds a Hostinger-ready deploy zip with correct Unix permissions on every entry.
// Run with: node scripts/build-deploy-zip.mjs
//
// Why this exists: Windows' Compress-Archive (and Explorer's "Send to > Compressed
// folder") never marks zip entries as Unix-originated, so tools that extract on Linux
// fall back to a default mode per entry. For directories that contain only
// subdirectories and no files of their own (e.g. src/components, which just holds
// ui/, admin/, site/) that default comes out as 644 instead of 755 — missing the
// execute bit needed to even traverse into the directory. That breaks the build with
// "Permission denied (os error 13)" on every file underneath. This script sets
// external_attr + the Unix "created by" marker explicitly so extraction always gets
// correct permissions, regardless of platform.
import { createWriteStream, statSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(fileURLToPath(import.meta.url), "..", "..");
const outPath = join(projectRoot, "khodiyar-plastic-deploy.zip");

const INCLUDE = ["bunfig.toml", "bun.lock", "package.json", "public", "scripts", "src", "tsconfig.json", "vite.config.ts"];

const FILE_MODE = 0o100644 << 16;
const DIR_MODE = 0o040755 << 16;
const UNIX_CREATE_SYSTEM = 3;

function walk(absPath, arcPath, entries) {
  const stat = statSync(absPath);
  if (stat.isDirectory()) {
    entries.push({ absPath, arcPath: arcPath + "/", isDir: true });
    for (const child of readdirSync(absPath)) {
      walk(join(absPath, child), arcPath + "/" + child, entries);
    }
  } else {
    entries.push({ absPath, arcPath, isDir: false });
  }
}

const entries = [];
for (const name of INCLUDE) {
  const abs = join(projectRoot, name);
  walk(abs, name, entries);
}

const { default: yazl } = await import("yazl").catch(() => ({ default: null }));
if (!yazl) {
  console.error("Missing dependency 'yazl'. Install it once with: npm install --no-save yazl");
  process.exit(1);
}

const zipfile = new yazl.ZipFile();
for (const entry of entries) {
  const arcPath = entry.arcPath.split(sep).join("/");
  if (entry.isDir) {
    zipfile.addEmptyDirectory(arcPath, {
      mode: 0o755,
      mtime: statSync(entry.absPath).mtime,
    });
  } else {
    zipfile.addFile(entry.absPath, arcPath, {
      mode: 0o644,
      mtime: statSync(entry.absPath).mtime,
    });
  }
}
zipfile.end();
zipfile.outputStream.pipe(createWriteStream(outPath)).on("close", () => {
  console.log(`Wrote ${relative(projectRoot, outPath)} (${entries.length} entries) with correct Unix permissions.`);
});
