import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const PAGES_MAX_FILE_BYTES = 25 * 1024 * 1024;

/**
 * Cloudflare Pages rejects any single file over 25 MB.
 * Strip source-only media that must never ship (videos, PSDs, etc.).
 */
function cloudflarePagesAssetFilter(): Plugin {
  const denyName = [/\.mp4$/i, /\.psd$/i, /\.mov$/i, /\.avi$/i, /\.webm$/i];

  function walk(dir: string, files: string[] = []): string[] {
    if (!existsSync(dir)) return files;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, files);
      } else {
        files.push(full);
      }
    }
    return files;
  }

  return {
    name: "cloudflare-pages-asset-filter",
    apply: "build",
    closeBundle() {
      const dist = path.resolve("dist");
      const files = walk(dist);
      for (const file of files) {
        const base = path.basename(file);
        if (denyName.some((re) => re.test(base))) {
          rmSync(file, { force: true });
          console.info(
            `[pages-filter] removed ${path.relative(process.cwd(), file)}`,
          );
          continue;
        }
        const size = statSync(file).size;
        if (size > PAGES_MAX_FILE_BYTES) {
          rmSync(file, { force: true });
          console.warn(
            `[pages-filter] removed oversized file (${(size / 1024 / 1024).toFixed(1)} MB): ${path.relative(process.cwd(), file)}`,
          );
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflarePagesAssetFilter()],
  publicDir: "assets",
  // Ignore browser partial downloads / temp locks in assets (avoids EBUSY watcher crash on Windows)
  server: {
    watch: {
      ignored: [
        "**/*.crdownload",
        "**/*.tmp",
        "**/Unconfirmed *",
      ],
    },
  },
  build: {
    target: "es2022",
  },
});
