// Uso: BLOB_READ_WRITE_TOKEN=... node scripts/upload.mjs caminho/do/video.mp4
import { put } from '@vercel/blob';
import { createReadStream, statSync } from 'node:fs';
import { basename } from 'node:path';

const file = process.argv[2];
if (!file) {
  console.error('Uso: node scripts/upload.mjs caminho/do/video.mp4');
  process.exit(1);
}
const size = statSync(file).size;
console.log(`Enviando ${basename(file)} (${(size / 1048576).toFixed(1)} MB)...`);
const blob = await put(`videos/${basename(file)}`, createReadStream(file), {
  access: 'public',
  addRandomSuffix: true,
  multipart: true,
  cacheControlMaxAge: 60 * 60 * 24 * 365,
  onUploadProgress: ({ percentage }) => process.stdout.write(`\r${percentage.toFixed(0)}%`),
});
console.log(`\nPronto! Link público:\n${blob.url}`);
