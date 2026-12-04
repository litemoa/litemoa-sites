# スタッフ紹介

国内事例として [ごろごろ鯖](https://www.gorogoro.space/) と [この鯖の運営紹介](https://seesaawiki.jp/konoserver/d/%EF%BF%BD%EF%BF%BD%EF%BF%BD%C4%BE%D2%B2%EF%BF%BD) を確認。役割と名前を先に出し、提供された自己紹介を添える。[整地鯖](https://www.seichi.network/) の公式Discordへの案内も参考に、運営への問い合わせを個人リンクと分けて末尾に置く。

2026-12-04、ユーザー提供の3名を登録。詳しい担当や紹介文は提供された時点で追加する。

- ページ：`/staff/`、ソースは `src/pages/staff.astro`。
- 公開する情報：`src/data/staff.ts` の配列で管理。公開名・役割・任意の紹介文。
- 公式サイトとWiki共通のフッターから案内。
- ページはサイトマップに掲載。配列が空の場合、ページには準備中の案内とnoindexが出る。
- スキン画像や外部プロフィールは未実装。提供内容に応じて追加する。
