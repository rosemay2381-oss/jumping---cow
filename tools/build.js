// Builds www/index.html (the file the Android app runs) from src/game.html.
// Copyright (c) 2026 Rose May A. Arellano. All rights reserved.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f));
const face = (family, file, weight) =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${read('assets/fonts/' + file).toString('base64')}) format("woff2")}`;
const fonts = [
  face('Lilita One', 'lilita-one-latin-400-normal.woff2', 400),
  face('Nunito', 'nunito-latin-600-normal.woff2', 600),
  face('Nunito', 'nunito-latin-800-normal.woff2', 800)
].join('\n');
const inset = side => `var(--safe-area-inset-${side},env(safe-area-inset-${side},0px))`;
const safe = `<style>
#hud{padding-top:calc(10px + ${inset('top')})}
.screen{padding-top:calc(16px + ${inset('top')});padding-bottom:calc(16px + ${inset('bottom')})}
#countHint{bottom:calc(18px + ${inset('bottom')})}
</style>`;
const page = read('src/game.html').toString().replace('/*FONTS*/', () => fonts);
const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">\n</head>\n<body>\n' + page + safe + '\n</body>\n</html>\n';
fs.mkdirSync(path.join(root, 'www'), { recursive:true });
fs.writeFileSync(path.join(root, 'www/index.html'), html);
if (process.argv[2]) fs.writeFileSync(process.argv[2], page);   // optional: web preview copy
console.log('Built www/index.html');
