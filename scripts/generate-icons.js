import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// Ensure public directory exists
const publicDir = path.resolve(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Create public/icon.svg
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="110" fill="#095c5c" />
  <g transform="translate(106, 60) scale(3)">
    <!-- Top Loop: B - White -->
    <path d="M 27 51 L 27 28 C 27 16, 37 14, 50 14 C 63 14, 72 22, 72 33 C 72 44, 63 51, 27 51" stroke="#ffffff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Bottom Loop: Heart - Orange-brown #cc843c -->
    <path d="M 50 63 C 41 51, 27 54, 27 69 C 27 83, 38 93, 50 98 C 62 93, 73 83, 73 69 C 73 54, 59 51, 50 63 Z" stroke="#cc843c" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Leaf: White -->
    <path d="M 40 80 C 45 81, 56 76, 57 67 C 51 67, 40 72, 40 80 Z" fill="#ffffff" />
    <!-- Leaf Rib Line -->
    <path d="M 40 80 Q 48 75, 54 70" stroke="#095c5c" stroke-width="1.5" stroke-linecap="round" />
    <!-- Bottom dot - Orange-brown -->
    <circle cx="50" cy="114" r="6.5" fill="#cc843c" />
  </g>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgContent, 'utf8');

// Function to create an uncompressed/deflated raw RGBA PNG
function createPng(width, height, getPixel) {
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 6; // color type RGBA
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdrChunk = createChunk('IHDR', ihdrData);

  // Raw image data with filter type 0 (None) per scanline
  const rowSize = 1 + width * 4;
  const rawData = Buffer.alloc(height * rowSize);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // Filter 0
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y, width, height);
      const pixelOffset = rowOffset + 1 + x * 4;
      rawData[pixelOffset] = r;
      rawData[pixelOffset + 1] = g;
      rawData[pixelOffset + 2] = b;
      rawData[pixelOffset + 3] = a;
    }
  }

  // Compress IDAT
  const compressedData = zlib.deflateSync(rawData);
  const idatChunk = createChunk('IDAT', compressedData);

  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

// CRC32 table & helper
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xff];
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createChunk(type, data) {
  const len = data.length;
  const chunk = Buffer.alloc(8 + len + 4);
  chunk.writeUInt32BE(len, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  const typeAndData = Buffer.alloc(4 + len);
  chunk.copy(typeAndData, 0, 4, 8 + len);
  const crc = crc32(typeAndData);
  chunk.writeUInt32BE(crc, 8 + len);
  return chunk;
}

// Pixel generators
// Brand colors: Teal: #095c5c (9, 92, 92), Orange: #cc843c (204, 132, 60), White: 255, 255, 255
function standardIconPixel(x, y, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);

  // Background rounded rect / circle
  const radius = w * 0.44;
  if (dist > radius) {
    // transparent outer corners
    return [0, 0, 0, 0];
  }

  // Inside circle: background teal
  const bgR = 9, bgG = 92, bgB = 92;

  // Render centered heart/loop motif
  // Upper ring
  const topY = cy - h * 0.15;
  const distTop = Math.sqrt(dx * dx + (y - topY) * (y - topY));
  if (distTop < w * 0.14 && distTop > w * 0.07) {
    return [255, 255, 255, 255];
  }

  // Lower heart circle
  const botY = cy + h * 0.10;
  const distBot = Math.sqrt(dx * dx + (y - botY) * (y - botY));
  if (distBot < w * 0.16 && distBot > w * 0.08) {
    return [204, 132, 60, 255];
  }

  // Central dot
  const dotY = cy + h * 0.32;
  const distDot = Math.sqrt(dx * dx + (y - dotY) * (y - dotY));
  if (distDot < w * 0.035) {
    return [204, 132, 60, 255];
  }

  return [bgR, bgG, bgB, 255];
}

// Maskable icon with safe zone (full bleed background, padded central motif)
function maskableIconPixel(x, y, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  const dx = x - cx;
  const dy = y - cy;

  // Full-bleed Teal background
  const bgR = 9, bgG = 92, bgB = 92;

  // Upper ring (scaled down 25% for 15% safe margin)
  const topY = cy - h * 0.12;
  const distTop = Math.sqrt(dx * dx + (y - topY) * (y - topY));
  if (distTop < w * 0.11 && distTop > w * 0.055) {
    return [255, 255, 255, 255];
  }

  // Lower heart circle
  const botY = cy + h * 0.08;
  const distBot = Math.sqrt(dx * dx + (y - botY) * (y - botY));
  if (distBot < w * 0.13 && distBot > w * 0.065) {
    return [204, 132, 60, 255];
  }

  // Central dot
  const dotY = cy + h * 0.26;
  const distDot = Math.sqrt(dx * dx + (y - dotY) * (y - dotY));
  if (distDot < w * 0.028) {
    return [204, 132, 60, 255];
  }

  return [bgR, bgG, bgB, 255];
}

// Generate files
console.log('Generating PWA icons...');
const png192 = createPng(192, 192, standardIconPixel);
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), png192);

const png512 = createPng(512, 512, standardIconPixel);
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), png512);

const pngMaskable512 = createPng(512, 512, maskableIconPixel);
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), pngMaskable512);

const appleTouchIcon = createPng(180, 180, standardIconPixel);
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), appleTouchIcon);

// Favicon 32x32 PNG as fallback / favicon
const favicon32 = createPng(32, 32, standardIconPixel);
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), favicon32);

console.log('Successfully generated all PWA icons in /public.');
