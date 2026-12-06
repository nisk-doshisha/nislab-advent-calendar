# NISLab Advent Calendar

NISLab（小板・小比賀研究室）のメンバーが、毎年12月1日〜25日にZennで公開した記事を掲載します。

[カレンダーを開く](https://nisk-doshisha.github.io/nislab-advent-calendar/)

## 記事を登録する

記事の冒頭には、研究室サイトと開催年のカレンダーへのリンクを載せてください。 [過去記事の例](https://zenn.dev/nislab/articles/8be2bfee9b00a8)

1. [Zennのnislab](https://zenn.dev/p/nislab) で記事を公開します。
2. GitHubの [記事を登録](https://github.com/nisk-doshisha/nislab-advent-calendar/actions/workflows/register-entry.yaml) を開き、**Run workflow** を押します。
3. **担当日（1〜25）** と **記事URL** を入力して実行します。成功するとカレンダーに反映されます。結果は実行画面の **Summary** で確認できます。

登録済みの日に別の記事を指定すると、上書きせずに止まります。登録が難しい場合や、掲載内容の修正・削除を希望する場合は、担当日と記事URLをファシに共有してください。

## 運用担当向け

- **新しい開催年の準備**。`src/data/years/` の既存ファイルをひな形に、対象年のファイルを作り、年の表記を更新して記事一覧を空にします。`main` に反映すると、その年のページが公開されます。
- **記事の差し替え**。`main` を最新にしてから `pnpm add-entry <担当日> <記事URL>` を実行すると、その日の記事を上書きします。過去の開催年を対象にする場合は、環境変数 `YEAR` で指定します。
- **記事の削除**。`src/data/years/` の対象年のファイルから該当記事を削除し、`main` に反映します。

### 手元で確認する

```bash
pnpm install
pnpm dev
```
