// scripts/compress-images.mjs
// Run with: node scripts/compress-images.mjs
import sharp from 'sharp';
import { readdir } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT_DIR  = join(__dirname, '../public/images');
const OUTPUT_DIR = join(__dirname, '../public/images');

// Only compress the large TFI poster files
const TARGET_FILES = [
  'TFI_MissTFI.png',
  'TFI_MrTFI.png',
  'TFI_MrsTFI.png',
  'TFI_BestPhysique.png',
  'TFI_Junior.png',
  'TFI_Dance.png',
  'TFI_Rap.png',
];

async function compress() {
  console.log('🖼️  Compressing TFI poster images → WebP...\n');

  for (const file of TARGET_FILES) {
    const inputPath  = join(INPUT_DIR, file);
    const outputName = basename(file, extname(file)) + '.webp';
    const outputPath = join(OUTPUT_DIR, outputName);

    try {
      const info = await sharp(inputPath)
        .resize({ width: 1200, withoutEnlargement: true }) // cap at 1200px wide
        .webp({ quality: 82 })
        .toFile(outputPath);

      console.log(`✅  ${file} → ${outputName}  (${(info.size / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.error(`❌  Failed: ${file}`, err.message);
    }
  }

  console.log('\n✨  Done! Update site.config.ts to use .webp extensions.');
}

compress();
