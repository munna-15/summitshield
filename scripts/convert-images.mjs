import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/images");

const files = fs
  .readdirSync(root)
  .filter((file) => file.toLowerCase().endsWith(".png"));

for (const file of files) {
  const input = path.join(root, file);
  const output = path.join(root, file.replace(/\.png$/i, ".webp"));

  await sharp(input)
    .webp({
      quality: 82,
      effort: 6,
    })
    .toFile(output);

  const originalSize = fs.statSync(input).size;
  const convertedSize = fs.statSync(output).size;
  const saved = ((1 - convertedSize / originalSize) * 100).toFixed(1);

  console.log(
    `${file}: ${(originalSize / 1024 / 1024).toFixed(2)} MB → ` +
      `${(convertedSize / 1024).toFixed(0)} KB (${saved}% smaller)`,
  );
}
