# NISLab Advent Calendar

NISLab（小板・小比賀研究室）のアドベントカレンダーのサイト。毎年 12/1〜25 に研究室メンバーが
Zenn（https://zenn.dev/p/nislab ）に書いた記事へのリンクを並べる。1つのリポジトリで毎年使い回す。

- トップ（最新の年）: https://nisk-doshisha.github.io/nislab-advent-calendar/
- 年ごとのページ: https://nisk-doshisha.github.io/nislab-advent-calendar/2026/

`main` に push すると GitHub Actions がビルドして GitHub Pages に自動で公開する（1〜2分）。

パッケージマネージャは pnpm。

## 記事を追加する

Zennの「nislab」で記事を公開したら、GitHubの [記事を登録](https://github.com/nisk-doshisha/nislab-advent-calendar/actions/workflows/register-entry.yaml) を開き、**Run workflow** を押す。担当日（1〜25）と記事URLを入力して実行すると、カレンダーに自動で反映される。結果は実行画面の **Summary** から確認できる。

別の記事が登録済みの日は上書きしない。Actionsを実行できない場合は、担当日と記事URLをファシに共有する。

### コマンドで追加する（ファシの作業）

書いた人から記事の URL が届いたら、何日目かと URL を渡して1行打つだけ。

```bash
pnpm add-entry 3 https://zenn.dev/nislab/articles/xxxxxxxx
```

- タイトル・著者名・アイコンは Zenn から自動で取ってきて、その年のデータ（`src/data/years/<年>.json`）に書き足し、commit と push まで行う
- 記事が Publication「nislab」に入っていなければ警告が出る（書いた人に公開設定で nislab を選んでもらう）
- 同じ日付の記事がすでにあれば上書きする
- push せずに結果だけ見たいときは `pnpm add-entry:dry 3 URL`
- 記事がまだ公開されていない（下書き）と「記事が見つかりません」になる。公開されてから実行する
- 追加先はふつう今年。別の年に足すときは `YEAR=2025 pnpm add-entry 3 URL`
- `pnpm add` は pnpm 自身のパッケージ追加コマンドなので、スクリプト名は `add-entry` にしている

### 表示のルール

- その日の0時になるまでは鍵マークが付いてクリックできない。日付が過ぎていれば、あとから足してもすぐ開ける
- 年明け以降もすべて表示されたまま。過去の年は上の年ボタンから見られる

### 手で追加する場合

`src/data/years/<年>.json` の `entries` に次の形で足して push する。

```json
{
  "day": 1,
  "author": "Zennのユーザー名",
  "icon_url": "Zennのアイコン画像URL",
  "title": "記事のタイトル",
  "url": "https://zenn.dev/nislab/articles/..."
}
```

## 来年使うとき

`src/data/years/2027.json` を作って push するだけ。

```json
{
  "title": "NISLab Advent Calendar 2027",
  "description": "同志社大学 ネットワーク情報システム研究室（NISLab／小板・小比賀研究室）のメンバーが、12月1日から25日まで毎日1本ずつZennに技術記事を公開します。各日付のカードをクリックすると、その日の記事を読めます。",
  "entries": []
}
```

- トップページが自動で 2027 年になり、`/2027/` のページもできる。過去の年はそのまま残る
- 書く人には年ごとのページ（例: `/2027/`）の URL を記事の冒頭に貼ってもらう（トップは翌年に変わるため）

## 手元で動かす

```bash
pnpm install
pnpm dev   # http://localhost:5173/nislab-advent-calendar/
```
