# 運営情報の確認範囲

この資料は本番の設定一覧ではない。変更し得る値は確認日と根拠を見て、必要なら運営へ再確認する。

## ユーザーから確認済み

| 事実 | 確認時点 |
| --- | --- |
| アルファ版だが参加申請は不要 | 2026-10-18 |
| 初参加はロビー | 2026-10-18 |
| 採集は冒険・資源ワールド | 2026-10-18 |
| 手元のプラグインはslot・LiteAds以外ほぼ導入済み | 2026-10-18 |
| 運営管理のログは原則として期限を設けず保持する方針 | 2026-10-18 |
| 地図は既存サブドメインへ誘導する | 2026-11-08 |
| 公開リポジトリは`litemoa/litemoa-sites`へ移転 | 2026-12-03 |

接続先・バージョン・SNS等のコード上の正本は [site.ts](../../src/data/site.ts)。そこに書かれた値を、最新の稼働確認済み値とは呼ばない。

## Wikiの操作を調べた根拠

2026-10-18に、隣接ワークスペースのプラグインの`src/main/resources/plugin.yml`と処理本体を照合して記事を作成した。

| 機能 | 照合した主なプラグイン／クラス |
| --- | --- |
| メニュー・残高・送金・ワールド移動 | Menu：`MenuManager`、`PhoneCommand`、`WorldWarpCommand` |
| Home・申請・スポット | LiteTravel：`Commands`、`Places`、`Model`、`Menus` |
| 管理ショップ | Shop：`ShopCommand` |
| プレイヤーショップ | cshop：`Cshop`、`ShopListener`、`Menus` |
| 土地保護 | Landlanru：`LandCommand`、`SelectionListener` |
| 個別ロック | Litelock：`LockCommand`、`ProtectionListener` |
| 鉄エレベーター | IronElevator：`ElevatorListener` |
| 死亡時の所持金損失 | DeathMoney：設定とコマンド登録 |

プラグインはこのWebリポジトリに含まれない。ソースが更新されていれば記事との整合を再確認する。調査のためにプラグイン本体を変更しない。

## 特に間違えやすい仕様

- HomeのIDとワープスポットのIDは文字規則が違う。
- スポットのIDと表示名は別。`/warpspot`と`/spot go`では指定方法が異なる。
- 照合時の実装では、新規スポットは作成時から公開される。非公開の拠点にはHomeを案内した。
- 土地保護と容器などの個別ロックは別の機能。

## 未確認

建築可能なワールド・区画、本番の料金・上限・待機時間・死亡時損失設定、実サーバー／統合版端末での操作試験。ソースの初期値で穴埋めしない。外部サービスのログ保持期間を運営管理の保持方針と同一視しない。
2026-12-15追記：LiteCore・LiteFriends・LiteRanking・LiteTags・LiteDesk・LiteUnique・LiteGraves・LiteMinigamesの一般向け操作を、手元のコマンド定義やREADME、関連実装からWikiへ反映。新しい機能の本番導入状況は未確認。
