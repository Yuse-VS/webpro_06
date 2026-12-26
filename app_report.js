"use strict";
// レポート用の3システム（ゲーム管理・バルファルク武器一覧・アニメ作品管理）のサーバ
// 仕様は report/dev_games.md，dev_valfalk.md，dev_anime.md を参照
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
  { id:2, title:"ニンテンドウオールスター！大乱闘スマッシュブラザーズ", company:"任天堂", genre:"対戦アクション", year:1999, platform:"NINTENDO64" },
  { id:3, title:"ファイナルファンタジー", company:"スクウェア", genre:"RPG", year:1987, platform:"ファミリーコンピュータ" },
  { id:4, title:"モンスターハンター", company:"カプコン", genre:"ハンティングアクション", year:2004, platform:"PlayStation 2" },
  { id:5, title:"アークナイツ", company:"Hypergryph", genre:"タワーディフェンス", year:2020, platform:"iOS，Android" },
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

// ===================================================================
// バルファルク武器一覧システム（/valfalk）
// ===================================================================

// MHXX の天彗龍バルファルクの素材から作る武器（各武器種の最終強化）
// 攻撃力・属性・スロットは Kiranico（https://mhxx.kiranico.com/）の値
// 会心率は，片手剣と双剣は 0% を確認済み．他の4件は強化前の値（0%）
let valfalk = [
  { id:1, name:"赫醒大剣バルハーリィ", type:"大剣", rarity:7, attack:300, affinity:0, element:"龍属性 55", slots:2 },
  { id:2, name:"赫醒刀【閃武】", type:"太刀", rarity:7, attack:300, affinity:0, element:"龍属性 36", slots:2 },
  { id:3, name:"赫醒剣アルゴルク", type:"片手剣", rarity:7, attack:300, affinity:0, element:"龍属性 44", slots:2 },
  { id:4, name:"赫醒刃リクヘスト", type:"双剣", rarity:7, attack:300, affinity:0, element:"龍属性 30", slots:2 },
  { id:5, name:"赫醒鎚マグナウド", type:"ハンマー", rarity:7, attack:290, affinity:0, element:"龍属性 44", slots:2 },
  { id:6, name:"赫醒弓ヘヴンゲイト", type:"弓", rarity:7, attack:320, affinity:0, element:"龍属性 18", slots:2 },
];

// 一覧
app.get("/valfalk", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('valfalk', { data: valfalk });
});

// Create（追加フォームの表示）
// ※ /valfalk/:number より先に書かないと "create" が :number として扱われる
app.get("/valfalk/create", (req, res) => {
  res.render('valfalk_new');
});

// Read（詳細表示）
app.get("/valfalk/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = valfalk[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/valfalk", name: "武器一覧" });
    return;
  }
  res.render('valfalk_detail', { id: number, data: detail });
});

// Create（追加処理）
app.post("/valfalk", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // id は既存データの最大値 + 1 を自動で割り当てる（削除後も重複しないように）
  const id = Math.max( 0, ...valfalk.map( w => w.id ) ) + 1;
  const name = req.body.name;
  const type = req.body.type;
  const rarity = Number( req.body.rarity );
  const attack = Number( req.body.attack );
  const affinity = Number( req.body.affinity );
  const element = req.body.element;
  const slots = Number( req.body.slots );
  valfalk.push( { id: id, name: name, type: type, rarity: rarity, attack: attack, affinity: affinity, element: element, slots: slots } );
  console.log( valfalk );
  res.redirect('/valfalk');
});

// Edit（編集フォームの表示）
app.get("/valfalk/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = valfalk[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/valfalk", name: "武器一覧" });
    return;
  }
  res.render('valfalk_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/valfalk/update/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( valfalk[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/valfalk", name: "武器一覧" });
    return;
  }
  // id は変更しない
  valfalk[number].name = req.body.name;
  valfalk[number].type = req.body.type;
  valfalk[number].rarity = Number( req.body.rarity );
  valfalk[number].attack = Number( req.body.attack );
  valfalk[number].affinity = Number( req.body.affinity );
  valfalk[number].element = req.body.element;
  valfalk[number].slots = Number( req.body.slots );
  console.log( valfalk );
  // 更新後は，変更した項目を確認できるように詳細ページを表示する
  res.redirect('/valfalk/' + number);
});

// Delete（削除確認の表示）
app.get("/valfalk/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = valfalk[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/valfalk", name: "武器一覧" });
    return;
  }
  res.render('valfalk_delete', { id: number, data: detail });
});

// Delete（削除処理）
app.post("/valfalk/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( valfalk[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/valfalk", name: "武器一覧" });
    return;
  }
  // splice( 位置, 個数 ) で，number 番目から1個を配列から取り除く
  valfalk.splice( number, 1 );
  console.log( valfalk );
  res.redirect('/valfalk');
});

// ===================================================================
// アニメ作品管理システム（/anime）
// ===================================================================

let anime = [
  { id:1, title:"新世紀エヴァンゲリオン", studio:"GAINAX，タツノコプロ", year:1995, episodes:26, genre:"ロボット" },
  { id:2, title:"カウボーイビバップ", studio:"サンライズ", year:1998, episodes:26, genre:"SF" },
  { id:3, title:"鋼の錬金術師 FULLMETAL ALCHEMIST", studio:"ボンズ", year:2009, episodes:64, genre:"ファンタジー" },
  { id:4, title:"魔法少女まどか☆マギカ", studio:"シャフト", year:2011, episodes:12, genre:"魔法少女" },
  { id:5, title:"進撃の巨人（第1期）", studio:"WIT STUDIO", year:2013, episodes:25, genre:"ダークファンタジー" },
  { id:6, title:"ぼっち・ざ・ろっく！", studio:"CloverWorks", year:2022, episodes:12, genre:"音楽" },
];

// 一覧
app.get("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('anime', { data: anime });
});

// Create（追加フォームの表示）
// ※ /anime/:number より先に書かないと "create" が :number として扱われる
app.get("/anime/create", (req, res) => {
  res.render('anime_new');
});

// Read（詳細表示）
app.get("/anime/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = anime[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/anime", name: "アニメ一覧" });
    return;
  }
  res.render('anime_detail', { id: number, data: detail });
});

// Create（追加処理）
app.post("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // id は既存データの最大値 + 1 を自動で割り当てる（削除後も重複しないように）
  const id = Math.max( 0, ...anime.map( a => a.id ) ) + 1;
  const title = req.body.title;
  const studio = req.body.studio;
  const year = Number( req.body.year );
  const episodes = Number( req.body.episodes );
  const genre = req.body.genre;
  anime.push( { id: id, title: title, studio: studio, year: year, episodes: episodes, genre: genre } );
  console.log( anime );
  res.redirect('/anime');
});

// Edit（編集フォームの表示）
app.get("/anime/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = anime[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/anime", name: "アニメ一覧" });
    return;
  }
  res.render('anime_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/anime/update/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( anime[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/anime", name: "アニメ一覧" });
    return;
  }
  // id は変更しない
  anime[number].title = req.body.title;
  anime[number].studio = req.body.studio;
  anime[number].year = Number( req.body.year );
  anime[number].episodes = Number( req.body.episodes );
  anime[number].genre = req.body.genre;
  console.log( anime );
  // 更新後は，変更した項目を確認できるように詳細ページを表示する
  res.redirect('/anime/' + number);
});

// Delete（削除確認の表示）
app.get("/anime/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = anime[ number ];
  if( detail === undefined ) {
    res.status(404).render('not_found', { back: "/anime", name: "アニメ一覧" });
    return;
  }
  res.render('anime_delete', { id: number, data: detail });
});

// Delete（削除処理）
app.post("/anime/delete/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number( req.params.number );
  if( anime[ number ] === undefined ) {
    res.status(404).render('not_found', { back: "/anime", name: "アニメ一覧" });
    return;
  }
  // splice( 位置, 個数 ) で，number 番目から1個を配列から取り除く
  anime.splice( number, 1 );
  console.log( anime );
  res.redirect('/anime');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
