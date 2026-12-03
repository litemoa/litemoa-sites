# 開発と検証

コマンドはリポジトリルートで実行。正確な実行内容は [package.json](../../package.json) を確認する。

## 基本コマンド

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm ci`にはコミット済みの`package-lock.json`が必要。依存を変更するときはpackageとlockを揃え、lockを手編集しない。

## ビルドで検査すること

`npm run build`はAstroビルド後に次を実行する。

| スクリプト | 確認対象 |
| --- | --- |
| [check-build.mjs](../../scripts/check-build.mjs) | 日本語lang、h1数、title・description、JSON-LD構文、内部リンク・見出しリンク、サイトマップ、検索・404のnoindex、ads.txt |
| [check-contrast.mjs](../../scripts/check-contrast.mjs) | 共通配色・ヒーローの文字・UI境界など50組 |
| [check-theme.mjs](../../scripts/check-theme.mjs) | 保存拒否、旧設定、自動配色など初期化7ケース |

配色・テーマの検査は`npm run check:contrast`、`npm run check:theme`でも実行できる。

## ブラウザーで確認すること

- PCと320px幅。ページ全体の横はみ出しとヘッダーの折り返し。
- ライト／ダーク、本文スキップ、Tab移動、フォーカス、メニューとFAQの開閉。
- スターター・参加方法・遊び方・コマンドへ移動できること。
- コマンド表の領域内スクロールとキーボード操作。
- 検索結果・0件表示・コピー成功／失敗の案内。
- 広告の予約領域、未設定枠の不在、SNS埋め込みの初期通信の有無。

プレビューは自分が起動したプロセスを管理する。ユーザーが閲覧のため継続を依頼したときは勝手に止めない。確認用に起動しただけなら終了時に停止する。

## ローカルで分からないこと

- `public/_headers`の本番適用、未知のURLのHTTP404、Cloudflareのキャッシュやアクセス制限。
- Googleのインデックス・実利用者のCore Web Vitals。
- 広告全体の配信・収益計上、外部サービスの保存や解析。
- Minecraft実サーバー、Switch/Geyser/Floodgate等での参加・操作。

ビルド成功をこれらの確認済み扱いにしない。全状態のWCAG適合、スクリーンリーダー、200%／400%ズームも別途検証する。

## 過去の検証について

2026-12-03の再設計後は14ページのビルド、見出しリンク等の検査、配色50組、テーマ7ケース、PC／320px／768pxの実表示を確認した。これは将来の変更後の結果ではない。

Lighthouseは以前、Edgeのデバッグポート待機で失敗してスコアを得ていない。測定していない数値を記載しない。依存更新では`npm audit fix --force`を自動適用せず、互換性を確認する。
