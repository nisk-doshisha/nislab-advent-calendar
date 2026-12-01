# NISLab Advent Calendar 2026

NISLab（小板・小比賀研究室）のアドベントカレンダーのサイト。
12/1〜25 に研究室メンバーが Zenn（https://zenn.dev/p/nislab ）に書いた記事へのリンクを並べる。

`main` に push すると GitHub Actions がビルドして GitHub Pages に自動で公開する（1〜2分）。

## 記事を追加する（ファシの作業）

書いた人から記事の URL が届いたら、何日目かと URL を渡して1行打つだけ。

```bash
npm run add 3 https://zenn.dev/nislab/articles/xxxxxxxx
```

- タイトル・著者名・アイコンは Zenn から自動で取ってきて、`src/data/calendar.json` に書き足し、commit と push まで行う
- 記事が Publication「nislab」に入っていなければ警告が出る（書いた人に公開設定で nislab を選んでもらう）
- 同じ日付の記事がすでにあれば上書きする
- push せずに結果だけ見たいときは `npm run add:dry 3 URL`（`npm run add 3 URL --no-push` は npm に `--no-push` を横取りされて効かないので使わない）
- 記事がまだ公開されていない（下書き）と「記事が見つかりません」になる。公開されてから実行する

### 手で追加する場合

`src/data/calendar.json` の `entries` に次の形で足して push する。

```json
{
  "day": 1,
  "author": "Zennのユーザー名",
  "icon_url": "Zennのアイコン画像URL",
  "title": "記事のタイトル",
  "url": "https://zenn.dev/nislab/articles/..."
}
```

- 複数あるときはカンマで区切る。日付順に並べなくてもサイト側で並べ替える
- その日の0時になるまでは鍵マークが付いてクリックできない。日付が過ぎていれば、あとから足してもすぐ開ける
- 年明け以降もすべて表示されたまま
- カードの見た目は 2025 年版（那須さん作）を参考にしている

## 来年使うとき

1. このリポジトリを `nislab-advent-calendar-2027` のような名前でコピーする
2. `src/config/calendar.ts` の `year` を変える
3. `src/data/calendar.json` のタイトルを変えて、`entries` を空 (`[]`) にする
4. 「Settings → Pages → Source」を「GitHub Actions」にする

## 手元で動かす

```bash
npm install
npm run dev   # http://localhost:5173/
```

## 書く人向けのルール（2026年）

- 研究室の Zenn（nislab）に参加して、公開設定で「nislab」を選ぶ
- 記事の冒頭に次の2つを入れる

  ```markdown
  ## 私たちの研究室
  https://nisk.doshisha.ac.jp/
  ## アドベントカレンダー 〇日目
  （このサイトのURL）
  ```

- 下書きの段階で #13-ai-hands-on にレビューを頼む（誰でもOK、1人が✅を付けたら公開してよい）
- 公開したら記事の URL を #13-ai-hands-on に貼る
- 締切：1〜6日目は 12/7、7日目以降は自分の担当日
