/**
 * Builds the Necro IPTV brand files and the blog illustrations.
 *   npm run assets
 * Flat colours only: charcoal green, jade, amber.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#0e1411', panel: '#151f1b', panel2: '#1c2924', line: '#2c3b34', jade: '#1d7d5e', jadeLight: '#34b58b', amber: '#f08a6b', text: '#eef5f1', muted: '#a8bab1' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.jade}"/>
  <path d="M19 47V17l26 30V17" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="50" cy="14" r="5" fill="${C.amber}"/>`;
const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64">
  <g>${markInner()}</g>
  <text x="76" y="42" font-family="${FONT}" font-size="29" font-weight="800" fill="${C.text}">Necro</text>
  <rect x="172" y="17" width="68" height="30" rx="6" fill="${C.amber}"/>
  <text x="206" y="39" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="${C.ink}">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const label = (x, y, text, size = 26, fill = C.text, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;
const bg = (w, h) => `<rect width="${w}" height="${h}" fill="${C.ink}"/>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${bg(1200, 630)}
  <g transform="translate(80 70) scale(1.4)">${markInner()}</g>
  ${label(190, 135, 'Necro', 58, C.text, 800)}
  <rect x="368" y="88" width="132" height="58" rx="10" fill="${C.amber}"/>
  ${label(434, 130, 'IPTV', 38, C.ink, 800, 'middle')}
  ${label(80, 280, 'The best IPTV subscription', 58, C.text, 800)}
  ${label(80, 350, 'for sport, movies and series.', 58, C.jadeLight, 800)}
  ${label(80, 430, '50,000+ live channels · 200,000+ VOD movies &amp; series · 4K', 27, C.muted, 400)}
  ${label(80, 472, 'USA · Canada · Europe · free trial · 24/7 WhatsApp help', 27, C.muted, 400)}
  <rect x="80" y="504" width="250" height="54" rx="10" fill="${C.jade}"/>
  ${label(205, 540, 'Plans from $35', 24, '#ffffff', 700, 'middle')}
  <rect x="800" y="170" width="320" height="220" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="3"/>
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${826 + (i % 4) * 72}" y="${196 + Math.floor(i / 4) * 54}" width="60" height="42" rx="6" fill="${i % 5 === 0 ? C.jade : C.panel2}"/>`).join('')}
</svg>`;

const card = (x, y, w, h, inner = '', stroke = C.line, sw = 3) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14" fill="${C.panel}" stroke="${stroke}" stroke-width="${sw}"/>${inner}</g>`;
const arrow = (x, y) => `<path d="M${x} ${y}h56" stroke="${C.amber}" stroke-width="6"/><path d="M${x + 56} ${y - 14}l18 14-18 14z" fill="${C.amber}"/>`;

const illustrations = {

  // Features: one login on many devices
  'sections/necro-devices': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${card(90, 190, 560, 350, `${Array.from({ length: 15 }, (_, i) => `<rect x="${26 + (i % 5) * 100}" y="${28 + Math.floor(i / 5) * 96}" width="88" height="80" rx="8" fill="${i % 4 === 0 ? C.jade : C.panel2}"/>`).join('')}`)}
    <rect x="330" y="540" width="80" height="30" fill="${C.panel2}"/><rect x="270" y="570" width="200" height="14" rx="7" fill="${C.panel2}"/>
    ${card(700, 290, 300, 200, `<circle cx="150" cy="88" r="34" fill="${C.jade}"/><path d="M140 72l26 16-26 16z" fill="#fff"/>`)}
    <rect x="660" y="490" width="360" height="20" rx="8" fill="${C.panel2}"/>
    ${card(1040, 320, 110, 200, `<rect x="20" y="26" width="70" height="46" rx="6" fill="${C.jade}"/><rect x="20" y="84" width="70" height="10" rx="5" fill="${C.line}"/>`, C.amber)}
    ${label(600, 700, 'TV · stick · box · phone · laptop', 30, C.muted, 600, 'middle')}</svg>`,
  // About + channels: three home regions
  'sections/necro-regions': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    <g transform="translate(600 380)"><circle r="260" fill="${C.panel}" stroke="${C.jadeLight}" stroke-width="5"/>
      <ellipse rx="260" ry="92" fill="none" stroke="${C.line}" stroke-width="3"/><ellipse rx="105" ry="260" fill="none" stroke="${C.line}" stroke-width="3"/><ellipse rx="200" ry="260" fill="none" stroke="${C.line}" stroke-width="3"/>
      <path d="M-260 0H260M0 -260V260" stroke="${C.line}" stroke-width="3"/>
      <circle cx="-150" cy="-90" r="15" fill="${C.jadeLight}"/><circle cx="-100" cy="-150" r="15" fill="${C.jadeLight}"/><circle cx="80" cy="-110" r="15" fill="${C.amber}"/></g>
    ${label(120, 140, 'USA', 36, C.text, 800)}${label(120, 195, 'CANADA', 36, C.text, 800)}${label(950, 140, 'EUROPE', 36, C.text, 800)}
    ${label(600, 740, 'Channels from every region, three home markets', 28, C.muted, 600, 'middle')}</svg>`,
  // Article 1: choosing a plan
  'blog/necro-cover-plan': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${[['3', '$35', 0], ['6', '$49.99', 1], ['12', '$69.99', 2]].map(([m, p, i]) => card(140 + i * 320, 200 + (2 - i) * 30, 280, 380 - (2 - i) * 30, `
      ${label(140, 90, `${m} months`, 34, C.text, 800, 'middle')}${label(140, 170, p, 52, i === 2 ? C.amber : C.text, 800, 'middle')}
      <rect x="40" y="210" width="200" height="12" rx="6" fill="${C.line}"/><rect x="40" y="236" width="150" height="12" rx="6" fill="${C.line}"/>`, i === 2 ? C.jadeLight : C.line, i === 2 ? 5 : 3)).join('')}
    <rect x="770" y="150" width="170" height="44" rx="8" fill="${C.amber}"/>${label(855, 180, 'Best value', 22, C.ink, 800, 'middle')}</svg>`,
  'blog/necro-fig-monthly': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${label(80, 100, 'Cost per month, one screen', 38, C.text, 800)}${label(80, 145, 'Plan price divided by months', 24, C.muted, 400)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([t, v], i) => `
      ${label(80, 270 + i * 160, t, 30, C.text, 700)}<rect x="80" y="${290 + i * 160}" width="${v * 62}" height="56" rx="8" fill="${i === 2 ? C.jadeLight : C.jade}"/>
      ${label(100 + v * 62, 330 + i * 160, `$${v.toFixed(2)} / month`, 30, i === 2 ? C.amber : C.text, 800)}`).join('')}</svg>`,
  'blog/necro-fig-screens': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${label(80, 100, 'Devices installed vs screens streaming', 38, C.text, 800)}
    ${card(80, 220, 480, 420, `${label(240, 70, 'Installed on', 28, C.muted, 700, 'middle')}${['Lounge TV', 'Bedroom TV', 'Laptop', 'Phone'].map((t, i) => `<rect x="40" y="${100 + i * 70}" width="400" height="50" rx="8" fill="${C.panel2}"/>${label(60, 134 + i * 70, t, 24, C.text, 600)}`).join('')}`)}
    ${arrow(590, 430)}
    ${card(700, 220, 420, 420, `${label(210, 70, 'Playing at once', 28, C.muted, 700, 'middle')}${[0, 1].map((i) => `<rect x="40" y="${100 + i * 70}" width="340" height="50" rx="8" fill="${C.jade}"/>${label(60, 134 + i * 70, ['Lounge TV', 'Phone'][i], 24, '#fff', 700)}`).join('')}${label(210, 330, '2 screens needed', 30, C.amber, 800, 'middle')}`, C.jadeLight, 4)}</svg>`,
  // Article 2: buffering
  'blog/necro-cover-buffering': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${card(200, 130, 800, 480, `<g transform="translate(400 240)"><circle r="90" fill="none" stroke="${C.line}" stroke-width="16"/><path d="M0 -90 A90 90 0 0 1 90 0" fill="none" stroke="${C.jadeLight}" stroke-width="16" stroke-linecap="round"/></g>${label(400, 420, 'Buffering...', 34, C.muted, 700, 'middle')}`)}
    ${[0, 1, 2, 3].map((i) => `<rect x="${430 + i * 90}" y="${700 - i * 30}" width="60" height="${40 + i * 30}" rx="8" fill="${i === 3 ? C.amber : C.jade}"/>`).join('')}</svg>`,
  'blog/necro-fig-speed': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${label(80, 100, 'Rough download speed per stream', 38, C.text, 800)}${label(80, 145, 'A guide only; real needs vary with the stream and the app', 24, C.muted, 400)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '~5-8 Mbps'], ['Full HD', 12, '~10-15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([t, v, s], i) => `
      <rect x="${140 + i * 260}" y="${700 - v * 18}" width="170" height="${v * 18}" rx="8" fill="${i === 3 ? C.amber : C.jade}"/>
      ${label(225 + i * 260, 690 - v * 18, s, 26, i === 3 ? C.amber : C.text, 800, 'middle')}${label(225 + i * 260, 745, t, 28, C.muted, 700, 'middle')}`).join('')}</svg>`,
  'blog/necro-fig-chain': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">${bg(1200, 800)}
    ${label(80, 100, 'Where a stream can slow down', 38, C.text, 800)}
    ${[['Server', 'source of the stream'], ['Your router', 'Wi-Fi or cable'], ['Your device', 'player app + hardware']].map(([t, s], i) => `${card(80 + i * 380, 300, 300, 220, `${label(150, 100, t, 32, C.text, 800, 'middle')}${label(150, 150, s, 22, C.muted, 400, 'middle')}`, i === 1 ? C.amber : C.line, i === 1 ? 5 : 3)}${i < 2 ? arrow(390 + i * 380, 410) : ''}`).join('')}</svg>`,
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });
await mkdir(out('public', 'images', 'sections'), { recursive: true });
await writeFile(out('public', 'brand', 'necroiptv-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'necroiptv-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'necroiptv-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'necroiptv-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })))));
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'necroiptv-share.png'));
for (const [name, svg] of Object.entries(illustrations)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 92 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written:', Object.keys(illustrations).length, 'illustrations + brand files');
