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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
