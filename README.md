# Litemoa Server 公式サイト・Wiki

経済を通じて人とつながり、自分の居場所をつくれる生活鯖「リテ鯖」の公式Webサイトです。

[公式サイト](https://litemoa.n1e.net/) · [スターターガイド](https://litemoa.n1e.net/wiki/start/) · [Wiki](https://litemoa.n1e.net/wiki/) · [ワールドマップ](https://litemoamap.n1e.net/)

AstroとStarlightによる静的サイト。公式サイト・Wiki・お知らせを一つのプロジェクトで管理します。
公開リポジトリは [litemoa/litemoa-sites](https://github.com/litemoa/litemoa-sites)。Minecraftプラグイン本体やプレイヤーデータは含めません。

## 開発

Nodeの指定は [.node-version](.node-version)、依存の固定は [package-lock.json](package-lock.json)。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Cloudflare Pagesで静的配信します。ビルドは`npm run build`、出力は`dist`。
公開前には [検証手順](AGENTS/docs/validation.md) と [公開設定](AGENTS/docs/github-and-deployment.md) を確認してください。

## 作業の再開・文書

エージェント向けの入口は [AGENTS.md](AGENTS.md)。詳細は **[AGENTS/docs/の索引](AGENTS/docs/README.md)** から、必要な文脈だけ読んでください。

| 作業 | 資料 |
| --- | --- |
| 前回どこまで進んだか知る | [現在の状態](AGENTS/docs/current-state.md) |
| ページ・部品・記事の編集場所を探す | [構成](AGENTS/docs/architecture.md) |
| デザインや文章を直す | [設計方針](AGENTS/docs/design-and-content.md) |
| サーバーの仕様を記事へ反映する | [運営情報の確認範囲](AGENTS/docs/server-facts.md) |
| 2つ目の広告を追加する | [広告・外部通信](AGENTS/docs/ads-and-external-services.md) |
| GitHub・Cloudflareを設定する | [公開設定](AGENTS/docs/github-and-deployment.md) |
| 過去の変更理由を調べる | [判断履歴](AGENTS/docs/decisions.md) |

開発資料は文脈ごとに小さく保ち、コードや方針が変わったら該当資料と引き継ぎを更新します。
これらはGitHubに公開される前提です。秘密情報・個人データ・生ログは入れないでください。
