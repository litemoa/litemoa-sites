# GitHub・公開設定

確認日：2026-12-03。ローカルの設定ファイルと、外部管理画面への反映は別。

## 接続先

- ソース：[litemoa/litemoa-sites](https://github.com/litemoa/litemoa-sites)
- 公開サイト：[litemoa.n1e.net](https://litemoa.n1e.net/)
- マップ：[litemoamap.n1e.net](https://litemoamap.n1e.net/)。既存のCloudflare Tunnel経由。

Gitの`origin`はユーザー確認後、移転先へ修正済み。過去の`n1elab/ml-site`、`n1elab/litemoa-sites`は旧接続先。push前には`git remote -v`で再確認する。

## GitHubで用意したもの

- [build.yml](../../.github/workflows/build.yml)：mainへのpush、PR、手動実行で`npm ci`→`npm run build`。
- 権限は`contents: read`。checkout後に資格情報を残さず、公開トークンやデプロイ権限は付けない。
- [dependabot.yml](../../.github/dependabot.yml)：npmとGitHub Actionsの更新を月単位で提案。自動マージなし。
- [不具合報告フォーム](../../.github/ISSUE_TEMPLATE/bug.yml) と [PRテンプレート](../../.github/pull_request_template.md)。公開される報告には個人情報を含めない。
- package情報は [package.json](../../package.json)。Webアプリのため`private: true`（npm公開を防ぐ。GitHubの公開設定とは別）。

これらはローカル準備済み。GitHub上でCIが実行されたことや、ブランチ保護が設定されたことを意味しない。

## About欄へ入れる内容

2026-12-03はブラウザーが未ログインで直接変更していない。設定用の文面：

- Description：`リテ鯖（Litemoa）の公式サイト・スターターガイド・Wiki。Java版・統合版で遊べる生活経済サーバー。`
- Website：`https://litemoa.n1e.net/`
- Topics：`minecraft`、`minecraft-server`、`astro`、`starlight`、`cloudflare-pages`、`japanese`

## Cloudflare Pages

サイトをリポジトリ直下に置く場合：

| 項目 | 設定 |
| --- | --- |
| 接続するGitHub | `litemoa/litemoa-sites` |
| ビルドルート | 空欄（リポジトリ直下） |
| ビルドコマンド | `npm run build` |
| 出力先 | `dist` |
| Node | `.node-version`を使う。`NODE_VERSION`が別途あれば一致させる |

GitHub Actionsは検査、既存のCloudflare Git連携はデプロイ。二重のデプロイ経路を追加しない。移転後のGit連携・GitHub Appのアクセス範囲は実際の管理画面で確認する。

## コミット対象

`src/`、`public/`、`scripts/`、`.github/`、`AGENTS/`、`AGENTS.md`、`README.md`、Astro/TypeScript設定、`package.json`、`package-lock.json`、`.node-version`、`.gitignore`。

`node_modules/`、`dist/`、`.astro/`、環境変数や秘密情報は含めない。先頭がドットのファイルも転送する。`.gitignore`は過去の履歴にある秘密情報を削除しない。

ライセンスを勝手に決めない。公開されていることと、画像や文章を自由に再利用できることは別。

参考：[GitHub setup-node](https://github.com/actions/setup-node)、[Cloudflare GitHub連携](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)。仕様は設定変更前に再確認する。
