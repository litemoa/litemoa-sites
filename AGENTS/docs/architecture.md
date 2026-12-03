# 構成と編集場所

確認日：2026-12-03。正本はソースと設定ファイル。

## 技術構成

- Astroの静的出力。SSRアダプター・Pages Functionsは現状使わない。
- WikiはStarlight、NEWSはMarkdown。依存の正確な版は [package.json](../../package.json) と [package-lock.json](../../package-lock.json)。
- Nodeは [.node-version](../../.node-version)。ビルド設定は [astro.config.mjs](../../astro.config.mjs)。
- `dist/`が配信物。`public/`のファイルはルートへコピーされる。
- `AGENTS/`は開発用資料。`src/content/docs/`は公開Wiki。混同しない。

## URL

| URL | 役割 |
| --- | --- |
| `/` | 紹介、基本情報、地図、NEWS、FAQ |
| `/wiki/` | 記事の入口 |
| `/wiki/start/` | 初参加から遊び始めるまで |
| `/wiki/join/` | 接続値と端末別の参加手順 |
| `/wiki/play/` | 経済・ショップ・保護・移動 |
| `/wiki/commands/` | 一般プレイヤー向けコマンド |
| `/wiki/rules/`、`/wiki/policy/` | 規約・プライバシー |
| `/news/`、`/news/<id>/` | 一覧・記事 |
| `/search/` | 静的サイト内検索。noindex |
| `404.html` | 公式サイト・Wiki共通。noindex |

## 編集の正本

| 変更するもの | ファイル |
| --- | --- |
| 接続情報・SNS・地図URL・共通ナビ | [site.ts](../../src/data/site.ts) |
| 広告ID | [ads.ts](../../src/data/ads.ts) |
| トップ | [index.astro](../../src/pages/index.astro) |
| 共通レイアウト・メタ情報 | [SiteLayout.astro](../../src/layouts/SiteLayout.astro) |
| Wikiヘッダー・フッター | [WikiHeader.astro](../../src/components/WikiHeader.astro)、[WikiFooter.astro](../../src/components/WikiFooter.astro) |
| 共通フッター | [SiteFooter.astro](../../src/components/SiteFooter.astro) |
| 色・書体 | [tokens.css](../../src/styles/tokens.css) |
| 共通・公式・WikiのCSS | [shared.css](../../src/styles/shared.css)、[site.css](../../src/styles/site.css)、[wiki.css](../../src/styles/wiki.css) |
| Wiki本文 | [src/content/docs/wiki/](../../src/content/docs/wiki/) |
| NEWS | [src/content/news/](../../src/content/news/) |
| Wikiのサイドバー・日本語化 | [astro.config.mjs](../../astro.config.mjs)、[ja.json](../../src/content/i18n/ja.json) |

## 検索と記事

[search.astro](../../src/pages/search.astro) が公開NEWSとWikiから検索対象をHTMLへ埋め込む。外部API・WASM不要。NFKC・大文字小文字の正規化、空白区切りAND検索。JavaScriptなしでは記事リンク一覧を残す。

NEWSの`draft: true`は一覧・記事・検索から除外。`publishedAt`だけでは予約公開にならない。トップは新しい順に3件。日本時間で日付を表示する。

NEWSは`src/content/news/`へMarkdownを追加する。例：

```yaml
---
title: 記事タイトル
description: 記事固有の要約
publishedAt: 2026-12-03
category: お知らせ
draft: false
---
```

Wikiは`src/content/docs/wiki/`のMarkdown／MDX。記事の入口やサイドバーは`WikiPortal.astro`と`astro.config.mjs`で更新する。新しい記事は検索対象に含まれるが、検索画面への表示を実際に確認する。

接続情報は [ConnectionInfo.astro](../../src/components/ConnectionInfo.astro)、公開状況は [ParticipationNote.astro](../../src/components/ParticipationNote.astro) を共用する。規約本文をスターターガイドへ複製しない。
