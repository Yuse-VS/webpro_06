# webpro_06

Webプログラミングのレポートとして作成した，3つのWebアプリケーションのリポジトリである．

GithubのURL：https://github.com/Yuse-VS/webpro_06

## 開発したシステム

どのシステムも，データの一覧表示，詳細表示，追加，変更，削除ができる．

| システム | URL（起動後） | 扱うデータ |
|-|-|-|
| ゲーム管理システム | http://localhost:8080/games | ゲームのタイトル，会社，ジャンルなど |
| バルファルク武器一覧システム | http://localhost:8080/valfalk | 武器の名前，武器種，攻撃力など |
| アニメ作品管理システム | http://localhost:8080/anime | アニメの作品名，制作会社，話数など |

## 仕様書

| 仕様書 | 対象 | ファイル |
|-|-|-|
| 利用者向け | ゲーム管理システム（代表） | [report/user.md](report/user.md) |
| 管理者向け | 3システム共通 | [report/admin.md](report/admin.md) |
| 開発者向け | ゲーム管理システム | [report/dev_games.md](report/dev_games.md) |
| 開発者向け | バルファルク武器一覧システム | [report/dev_valfalk.md](report/dev_valfalk.md) |
| 開発者向け | アニメ作品管理システム | [report/dev_anime.md](report/dev_anime.md) |

作業の記録として，タスクリスト（[report/tasks.md](report/tasks.md)）と，開発前に作成した仕様書（[report/spec.md](report/spec.md)）も置いている．

## 起動方法

Node.jsとgitが必要である．詳しい手順と，起動できない場合の対処は[管理者向け仕様書](report/admin.md)に記載している．

```bash
git clone https://github.com/Yuse-VS/webpro_06.git
cd webpro_06
npm install
npm start
```

## レポートに関係するファイル

| ファイル | 内容 |
|-|-|
| [app_report.js](app_report.js) | 3システムのサーバプログラム |
| [views/](views/) | 画面のテンプレート．`games`，`valfalk`，`anime`で始まるファイルと`not_found.ejs`を使う |
| [public/report.css](public/report.css) | 3システム共通の見た目 |
| [report/](report/) | 仕様書とタスクリスト |

上記以外のプログラムは，授業で配布されたもの，または授業の演習で作成したものである．

## 操作の統一

リソース名の付け方とページ遷移は，3システムで統一した．統一できなかった箇所はない．

## 授業で説明していない技術

### Math.max()とmap()

- **概要**：`map()`は，配列の要素を1つずつ処理し，その結果を並べた新しい配列を作る機能である．`Math.max()`は，渡した数値の中から最大のものを返す機能である．配列の前に付ける`...`は，配列の中身を1つずつ取り出して渡す書き方である．
- **使用箇所**：データを追加するときに，新しい`id`を決める処理で使っている．

  ```js
  const id = Math.max( 0, ...games.map( g => g.id ) ) + 1;
  ```

- **採用理由**：`id`を「データの件数 + 1」で決めると，データを削除した後に追加したとき，残っているデータと同じ`id`になることがある．今ある`id`の最大値に1を足せば，残っているデータとは重複しない．`0`も一緒に渡しているのは，データが1件もないときに`id`を1から始めるためである．

### CSS

- **概要**：HTMLで作ったページの，色，罫線，余白などの見た目を指定するための言語である．
- **使用箇所**：`public/report.css`に書き，3システムのすべての画面から`<link>`で読み込んでいる．
- **採用理由**：HTMLだけの表には罫線や余白がなく，項目と値の対応が読み取りにくかった．罫線，余白，1行おきの色を付けて，表を読みやすくするために採用した．見た目の指定を1つのファイルにまとめたので，1か所の変更が3システムすべての画面に反映される．
