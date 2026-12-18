"use strict";
// レポート用の3システム（ゲーム管理・バルファルク武器一覧・アニメ作品管理）のサーバ
// 仕様は report/spec.md を参照
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===================================================================
// ゲーム管理システム（/games）
// ===================================================================

let games = [
  { id:1, title:"スーパーマリオブラザーズ", company:"任天堂", genre:"アクション", year:1985, platform:"ファミリーコンピュータ" },
  { id:2, title:"スマッシュブラザーズ", company:"任天堂", genre:"対戦アクション", year:1999, platform:"NINTENDO64" },
  { id:3, title:"ファイナルファンタジー", company:"スクウェア・エニックス", genre:"RPG", year:1987, platform:"ファミリーコンピュータ" },
  { id:4, title:"モンスターハンター", company:"カプコン", genre:"ハンティングアクション", year:2004, platform:"PlayStation 2" },
  { id:5, title:"アークナイツ", company:"Yostar", genre:"タワーディフェンス", year:2020, platform:"iOS，Android" },
  { id:6, title:"アークナイツ：エンドフィールド", company:"Hypergryph", genre:"RPG", year:2026, platform:"PC，PlayStation 5，iOS，Android" },
];

// 一覧
app.get("/games", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('games', { data: games });
});

// Create（追加フォームの表示）
// ※ /games/:number より先に書かないと "create" が :number として扱われる
app.get("/games/create", (req, res) => {
  res.render('games_new');
});

// Read（詳細表示）
app.get("/games/:number", (req, res) => {
  // Number() で変換すると，数字以外（"abc" など）は NaN になり，配列から取り出すと undefined になる
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/games", name: "ゲーム一覧" });
    return;
  }
  res.render('games_detail', { id: number, data: detail });
});

// Create（追加処理）
app.post("/games", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // id は既存データの最大値 + 1 を自動で割り当てる（削除後も重複しないように）
  const id = Math.max( 0, ...games.map( g => g.id ) ) + 1;
  const title = req.body.title;
  const company = req.body.company;
  const genre = req.body.genre;
  const year = Number( req.body.year );
  const platform = req.body.platform;
  games.push( { id: id, title: title, company: company, genre: genre, year: year, platform: platform } );
  console.log( games );
  res.redirect('/games');
});

// Edit（編集フォームの表示）
app.get("/games/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/games", name: "ゲーム一覧" });
    return;
  }
  res.render('games_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/games/update/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( games[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/games", name: "ゲーム一覧" });
    return;
  }
  // id は変更しない
  games[number].title = req.body.title;
  games[number].company = req.body.company;
  games[number].genre = req.body.genre;
  games[number].year = Number( req.body.year );
  games[number].platform = req.body.platform;
  console.log( games );
  // 更新後は，変更した項目を確認できるように詳細ページを表示する
  res.redirect('/games/' + number);
});

// Delete（削除確認の表示）
app.get("/games/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/games", name: "ゲーム一覧" });
    return;
  }
  res.render('games_delete', { id: number, data: detail });
});

// Delete（削除処理）
app.post("/games/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( games[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/games", name: "ゲーム一覧" });
    return;
  }
  // splice( 位置, 個数 ) で，number 番目から1個を配列から取り除く
  games.splice( number, 1 );
  console.log( games );
  res.redirect('/games');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
