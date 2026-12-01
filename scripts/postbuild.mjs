// ビルド後に、年ごとのページ（dist/2026/index.html など）を作る。
// GitHub Pages はフォルダの index.html を返すので、/2026/ に直接アクセスしても表示できる。
// どの年を表示するかはアプリが URL から判断する（src/data/index.ts の resolveYear）。

import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const index = path.join(dist, 'index.html');

const years = readdirSync(path.join(root, 'src/data/years'))
  .map((f) => f.match(/^(\d{4})\.json$/)?.[1])
  .filter(Boolean);

for (const y of years) {
  mkdirSync(path.join(dist, y), { recursive: true });
  copyFileSync(index, path.join(dist, y, 'index.html'));
}
// 存在しないURLに来たときも最新の年を表示する
copyFileSync(index, path.join(dist, '404.html'));

console.log(`postbuild: ${years.map((y) => `/${y}/`).join(', ')} と 404.html を作成`);
