// scripts/compress-images.cjs
const sharp = require('sharp');
const path  = require('path');

const INPUT_DIR = path.join(__dirname, '../public/images');

const POSTERS = [
  'TFI_MissTFI.png',
  'TFI_MrTFI.png',
  'TFI_MrsTFI.png',
  'TFI_BestPhysique.png',
  'TFI_Junior.png',
  'TFI_Dance.png',
  'TFI_Rap.png',
];

const NEW_HERO_IMAGES = [
  'image6.JPG',
  'image7.JPG',
  'image8.JPG',
  'image9.JPG',
  'image10.JPG',
];

const TARGET_FILES = [...POSTERS, ...NEW_HERO_IMAGES];

async function compress() {
  console.log('Compressing Trend Fusion India images to WebP...\n');

  for (const file of TARGET_FILES) {
    const inputPath  = path.join(INPUT_DIR, file);
    const outputName = file.replace(/\.(png|jpg|jpeg)$/i, '.webp');
    const outputPath = path.join(INPUT_DIR, outputName);

    try {
      // Check if file exists before trying to compress it
      const fs = require('fs');
      if (!fs.existsSync(inputPath)) {
        console.log(`SKIP  ${file} (not found)`);
        continue;
      }

      const info = await sharp(inputPath)
        .resize({ width: 1920, withoutEnlargement: true }) // Hero images can be wider
        .webp({ quality: 80 })
        .toFile(outputPath);

      console.log(`OK  ${file}  =>  ${outputName}  (${(info.size / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.error(`FAIL  ${file}:`, err.message);
    }
  }

  console.log('\nDone! All images compressed to WebP.');
}

compress().catch(console.error);
