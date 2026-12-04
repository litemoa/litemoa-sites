# 開発コンテキストの入口

このフォルダーは、会話やContext圧縮に依存せず作業を再開するための資料です。サイトへ配信するWiki記事とは別物で、GitHubでは公開される前提です。

## 再開するとき

1. ルートの [AGENTS.md](../../AGENTS.md) と [現在の状態](current-state.md) を読む。
2. `git status --short` を確認し、既存の変更を上書きしない。
3. 下の表から作業に関係する文脈だけ読む。
4. 日付のある運営情報や検証結果は、その時点の情報として扱う。

| 文脈 | 資料 |
| --- | --- |
| 目的・作業範囲・ユーザーの意図 | [project-context.md](project-context.md) |
| スタッフ紹介の追加・公開準備 | [staff.md](staff.md) |
| URL・ファイル構成・共通部品・検索 | [architecture.md](architecture.md) |
| デザイン・文体・導線の方針 | [design-and-content.md](design-and-content.md) |
| 調査先・再設計への反映・画像の出所 | [research-and-redesign.md](research-and-redesign.md) |
| 運営から確認した事実・未確認の仕様 | [server-facts.md](server-facts.md) |
| 広告の追加・外部通信・プライバシー | [ads-and-external-services.md](ads-and-external-services.md) |
| GitHub・Cloudflare Pages・公開情報 | [github-and-deployment.md](github-and-deployment.md) |
| 検証コマンド・確認範囲 | [validation.md](validation.md) |
| 変更理由・失敗した方法・注意点 | [decisions.md](decisions.md) |
| 完了・保留・次の作業 | [current-state.md](current-state.md) |

## 書き足すとき

- 一つのテーマを一つの短いファイルにする。異なる目的の説明は分ける。
- 結論、理由、関連ソース、未確認事項を優先する。会話全文やツール出力を貼り付けない。
- 確認日と根拠（ユーザー確認・ソース照合・実機試験など）を区別する。
- 実装済み・準備済み・公開済みを混同しない。
- 変更した事実は該当ファイルを書き換え、古い判断の経緯が必要なら`decisions.md`に短く残す。
- 新規資料はこの索引に追加する。今後増えたらテーマ別のサブフォルダーへ分けてよい。
- 秘密情報は書かない。コード内の定数を大量に複製せず、正本へのリンクを置く。
