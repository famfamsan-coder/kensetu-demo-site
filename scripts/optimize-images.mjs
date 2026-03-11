/**
 * Image optimization script
 * Usage: node scripts/optimize-images.mjs
 *
 * - Reads originals from public/images/{hero,about,service,common}/
 * - Outputs optimized WebP to public/images/optimized/{hero,about,service,common}/
 * - Does NOT overwrite originals
 */

import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_BASE = path.join(ROOT, "public", "images");
const OUT_BASE = path.join(ROOT, "public", "images", "optimized");

/** Config per subfolder */
const configs = {
  hero: {
    width: 1920,       // px (cap)
    quality: 80,       // WebP quality
    effort: 5,         // WebP compression effort (0-6)
  },
  about: {
    width: 1400,
    quality: 78,
    effort: 5,
  },
  service: {
    width: 1200,
    quality: 78,
    effort: 5,
  },
  common: {
    width: 1200,
    quality: 75,
    effort: 5,
  },
};

const IMAGE_EXTS = [".png", ".jpg", ".jpeg", ".webp", ".tif", ".tiff"];

async function processFolder(folderName, cfg) {
  const srcDir = path.join(SRC_BASE, folderName);
  const outDir = path.join(OUT_BASE, folderName);

  if (!existsSync(srcDir)) {
    console.log(`  skip: ${folderName} (not found)`);
    return;
  }

  await mkdir(outDir, { recursive: true });

  const files = await readdir(srcDir);
  const images = files.filter((f) =>
    IMAGE_EXTS.includes(path.extname(f).toLowerCase())
  );

  if (images.length === 0) {
    console.log(`  [${folderName}] no images found`);
    return;
  }

  for (const file of images) {
    const srcPath = path.join(srcDir, file);
    const baseName = path.basename(file, path.extname(file));
    const outName = baseName + ".webp";
    const outPath = path.join(outDir, outName);

    try {
      const img = sharp(srcPath);
      const meta = await img.metadata();

      // Resize only if wider than target
      const resizeOpts =
        meta.width && meta.width > cfg.width
          ? { width: cfg.width, withoutEnlargement: true }
          : { withoutEnlargement: true };

      await img
        .resize(resizeOpts)
        .webp({ quality: cfg.quality, effort: cfg.effort })
        .toFile(outPath);

      // Size report
      const { size: srcSize } = await import("fs").then((m) =>
        m.promises.stat(srcPath)
      );
      const { size: outSize } = await import("fs").then((m) =>
        m.promises.stat(outPath)
      );

      const reduction = (((srcSize - outSize) / srcSize) * 100).toFixed(1);
      console.log(
        `  [${folderName}] ${file}\n` +
          `    ${(srcSize / 1024).toFixed(0)} KB → ${(outSize / 1024).toFixed(0)} KB  (${reduction}% smaller)\n` +
          `    saved: optimized/${folderName}/${outName}`
      );
    } catch (err) {
      console.error(`  ERROR processing ${file}:`, err.message);
    }
  }
}

async function main() {
  console.log("=== Image Optimization ===\n");
  await mkdir(OUT_BASE, { recursive: true });

  for (const [folder, cfg] of Object.entries(configs)) {
    await processFolder(folder, cfg);
  }

  console.log("\n=== Done ===");
}

main().catch(console.error);
