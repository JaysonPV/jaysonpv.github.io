// Renders the static images to public/: one 1200×630 link preview per language (LinkedIn, Slack…)
// and the 180×180 home-screen icon. Run after changing the name, role or palette:
// `node scripts/generate-images.mjs`.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const PREVIEW_WIDTH = 1200;
const PREVIEW_HEIGHT = 630;
const TOUCH_ICON_SIZE = 180;

const PAPER = '#f2eee6';
const INK = '#111111';
const INK_SOFT = '#57534c';
const RED = '#e0312f';

const PREVIEWS = [
  {
    fileName: 'og-image.png',
    role: 'Développeur full stack, cloud et mobile',
    availability: 'STAGE 4 À 6 MOIS · DISPONIBLE IMMÉDIATEMENT',
  },
  {
    fileName: 'og-image-en.png',
    role: 'Full stack, cloud and mobile developer',
    availability: '4 TO 6-MONTH INTERNSHIP · AVAILABLE NOW',
  },
];

function toPublicPath(fileName) {
  return fileURLToPath(new URL(`../public/${fileName}`, import.meta.url));
}

function renderPreview({ role, availability }) {
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${PREVIEW_WIDTH}" height="${PREVIEW_HEIGHT}" viewBox="0 0 ${PREVIEW_WIDTH} ${PREVIEW_HEIGHT}">
  <rect width="100%" height="100%" fill="${PAPER}"/>
  <rect x="0" y="0" width="${PREVIEW_WIDTH}" height="14" fill="${INK}"/>
  <g font-family="Arial Black, Arial, sans-serif" font-weight="900" fill="${INK}" letter-spacing="-4">
    <text x="72" y="190" font-size="120">JAYSON</text>
    <text x="72" y="300" font-size="120">PONCEY</text>
    <text x="72" y="410" font-size="120">VALDEMAR</text>
  </g>
  <text x="76" y="490" font-family="Georgia, serif" font-style="italic" font-size="40" fill="${INK}">${role}</text>
  <text x="76" y="555" font-family="Consolas, monospace" font-size="24" fill="${INK_SOFT}">${availability}</text>
  <g transform="rotate(-4 1030 250)">
    <rect x="975" y="110" width="110" height="250" rx="6" fill="${RED}"/>
    <rect x="987" y="122" width="86" height="226" rx="3" fill="none" stroke="${PAPER}" stroke-width="2"/>
    <g font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="58" fill="${PAPER}" text-anchor="middle">
      <text x="1030" y="190">J</text>
      <text x="1030" y="258">P</text>
      <text x="1030" y="326">V</text>
    </g>
  </g>
</svg>`;
}

// Opaque background: iOS fills transparent home-screen icons with black.
const touchIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="${TOUCH_ICON_SIZE}" height="${TOUCH_ICON_SIZE}" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="${PAPER}"/>
  <rect x="50" y="20" width="80" height="140" rx="8" fill="${RED}"/>
  <rect x="59" y="29" width="62" height="122" rx="4" fill="none" stroke="${PAPER}" stroke-width="3"/>
  <text x="90" y="114" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="64" fill="${PAPER}">J</text>
</svg>`;

for (const preview of PREVIEWS) {
  await sharp(Buffer.from(renderPreview(preview))).png().toFile(toPublicPath(preview.fileName));
  console.log(`Link preview written: ${preview.fileName}`);
}
await sharp(Buffer.from(touchIcon)).png().toFile(toPublicPath('apple-touch-icon.png'));
console.log('Home-screen icon written: apple-touch-icon.png');
