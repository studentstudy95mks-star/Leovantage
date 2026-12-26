/**
 * Generates crisp, Google-Search-compliant favicons, Apple Touch Icons,
 * 512px logos, multi-size ICO files, and OG share images for all 3 product subdomains:
 *   - public/apps/wakeupbell/
 *   - public/apps/whyuse/
 *   - public/apps/consistency/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const APPS = [
  {
    slug: 'wakeupbell',
    sourceIcon: 'D:\\Smart Alarm\\WakeUp Bell.png',
    fallbackIcon: path.join(rootDir, 'public/images/projects/wakeup-bell/icon.webp'),
    bg: { r: 11, g: 14, b: 20, alpha: 1 }
  },
  {
    slug: 'whyuse',
    sourceIcon: 'D:\\Why\\play-store-assets\\why_play_store_icon_512.png',
    fallbackIcon: path.join(rootDir, 'public/images/projects/why-use/cover.webp'),
    bg: { r: 246, g: 244, b: 239, alpha: 1 }
  },
  {
    slug: 'consistency',
    sourceIcon: 'D:\\Focus and Consitancy Tracker\\play-store-assets\\app-icon-512x512.png',
    fallbackIcon: path.join(rootDir, 'public/images/projects/consistency/cover.webp'),
    bg: { r: 245, g: 244, b: 240, alpha: 1 }
  }
];

/**
 * Wraps an array of PNG buffers ({ size, buffer }) into a valid Windows/Browser .ico file.
 * Modern browsers & Googlebot natively support PNG-encoded entries inside ICO headers.
 */
function buildIcoFromPngs(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type 1 = ICO
  header.writeUInt16LE(entries.length, 4);

  const dirEntries = [];
  let offset = 6 + entries.length * 16;

  for (const entry of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 0); // width
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, 1); // height
    dir.writeUInt8(0, 2); // color palette
    dir.writeUInt8(0, 3); // reserved
    dir.writeUInt16LE(1, 4); // color planes
    dir.writeUInt16LE(32, 6); // bits per pixel
    dir.writeUInt32LE(entry.buffer.length, 8); // size in bytes
    dir.writeUInt32LE(offset, 12); // offset
    dirEntries.push(dir);
    offset += entry.buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

async function generateForApp(app) {
  const src = fs.existsSync(app.sourceIcon) ? app.sourceIcon : app.fallbackIcon;
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source icon for ${app.slug}: ${src}`);
  }

  const outDir = path.join(rootDir, 'public', 'apps', app.slug);
  fs.mkdirSync(outDir, { recursive: true });

  const makeSquarePng = (size) =>
    sharp(src)
      .resize(size, size, { fit: 'cover', position: 'centre' })
      .png({ compressionLevel: 9, palette: false })
      .toBuffer();

  const [buf32, buf48, buf96, buf180, buf192, buf512] = await Promise.all([
    makeSquarePng(32),
    makeSquarePng(48),
    makeSquarePng(96),
    makeSquarePng(180),
    makeSquarePng(192),
    makeSquarePng(512)
  ]);

  const icoBuffer = buildIcoFromPngs([
    { size: 32, buffer: buf32 },
    { size: 48, buffer: buf48 }
  ]);

  fs.writeFileSync(path.join(outDir, 'favicon.ico'), icoBuffer);
  fs.writeFileSync(path.join(outDir, 'favicon-48x48.png'), buf48);
  fs.writeFileSync(path.join(outDir, 'favicon-96x96.png'), buf96);
  fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), buf180);
  fs.writeFileSync(path.join(outDir, 'icon-192.png'), buf192);
  fs.writeFileSync(path.join(outDir, 'app-icon-512.png'), buf512);
  fs.writeFileSync(path.join(outDir, 'og-share.png'), buf512);

  console.log(`Generated icons for ${app.slug} from ${path.basename(src)} -> ${outDir}`);
}

async function main() {
  for (const app of APPS) {
    await generateForApp(app);
  }
}

main().catch((err) => {
  console.error('Icon generation failed:', err);
  process.exit(1);
});
