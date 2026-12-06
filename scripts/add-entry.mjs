#!/usr/bin/env node
// ZennのURLを渡すだけで、カレンダーに記事を追加する。
//
//   pnpm add-entry <日付> <ZennのURL>       追加して commit & push まで行う
//   pnpm add-entry:dry <日付> <ZennのURL>   データファイル（src/data/years/<年>.json）の書き換えだけ行う
//
// 例: pnpm add-entry 3 https://zenn.dev/nislab/articles/xxxxxxxx
//
// タイトル・著者名・アイコンは Zenn から自動で取得する。
// 同じ日付の記事がすでにあれば上書きする。

import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOTAL_DAYS = 25;
const articleUrlPattern = /^(?:https?:\/\/)?zenn\.dev\/[^/?#]+\/articles\/([A-Za-z0-9_-]+)(?=[/?#]|$)/;

const fail = (msg) => {
  console.error(`✖ ${msg}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `記事を登録できませんでした。${msg}\n`);
  }
  process.exit(1);
};

// 追加先の年。ふつうは今年。別の年に足したいときは YEAR=2025 pnpm add-entry ... のように指定する。
const year = Number(process.env.YEAR || new Date().getFullYear());
const relDataPath = `src/data/years/${year}.json`;
const dataPath = path.join(root, relDataPath);
if (!existsSync(dataPath)) {
  fail(`${relDataPath} がありません。新しい年なら、まずこのファイルを作ってください（README の「来年使うとき」）。`);
}

const args = process.argv.slice(2);
// push せずに試すときは `pnpm add-entry:dry 3 URL` を使う。
const noPush = args.includes('--no-push');
const noOverwrite = args.includes('--no-overwrite');
const [dayArg, urlArg] = args.filter((a) => !a.startsWith('--'));

const day = Number(dayArg);
if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS || !urlArg) {
  fail(`使い方: pnpm add-entry <日付(1〜${TOTAL_DAYS})> <ZennのURL>\n  例: pnpm add-entry 3 https://zenn.dev/nislab/articles/xxxxxxxx`);
}

const match = urlArg.trim().match(articleUrlPattern);
if (!match) fail('Zennの記事URLを入力してください。');
const slug = match[1];

const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const previous = data.entries.find((e) => e.day === day);
if (noOverwrite && previous) {
  if (previous.url?.match(articleUrlPattern)?.[1] !== slug) {
    fail(`${day}日目は別の記事が登録済みです。担当日を確認してください。`);
  }
  console.log(`✔ ${year}年 ${day}日目にはこの記事が登録済みです。`);
  process.exit(0);
}

const res = await fetch(`https://zenn.dev/api/articles/${slug}`);
if (res.status === 404) fail('記事が見つかりません。まだ公開されていないか、URLが間違っています。');
if (!res.ok) fail(`Zennから記事情報を取れませんでした（HTTP ${res.status}）`);
const { article } = await res.json();

const entry = {
  day,
  author: article.user?.name || article.user?.username,
  icon_url: article.user?.avatar_small_url || article.user?.avatar_url,
  title: article.title,
  url: `https://zenn.dev${article.path}`,
};

data.entries = [...data.entries.filter((e) => e.day !== day), entry].sort((a, b) => a.day - b.day);
writeFileSync(dataPath, JSON.stringify(data, null, 2) + '\n');

console.log(`✔ ${year}年 ${day}日目に追加しました`);
console.log(`  タイトル: ${entry.title}`);
console.log(`  著者    : ${entry.author}`);
console.log(`  URL     : ${entry.url}`);
if (previous) console.log(`  ※ ${day}日目にあった「${previous.title}」を上書きしました`);
if (article.publication?.name !== 'nislab') {
  console.log('');
  console.log('⚠ この記事は Publication「nislab」に入っていません。');
  console.log('  書いた人に、記事の公開設定で「nislab」を選んでもらってください。');
}

if (noPush) {
  console.log(`\n（お試しモードなので commit/push はしていません。元に戻すなら: git checkout ${relDataPath}）`);
} else {
  const git = (...a) => execFileSync('git', a, { cwd: root, stdio: 'inherit' });
  // その年のデータファイルだけをコミットする（他に変更中のファイルがあっても巻き込まない）
  git('commit', '-q', '-m', `${year}年 ${day}日目を追加: ${entry.title}`, '--', relDataPath);
  try {
    git('push', '-q');
  } catch {
    if (process.env.GITHUB_ACTIONS === 'true') {
      fail('main への反映に失敗しました。実行ログを確認してください。');
    }
    fail('commit はできましたが push に失敗しました。`git pull --rebase` してから `git push` してください。');
  }
  console.log('\n✔ push しました。1〜2分でサイトに反映されます。');
}
