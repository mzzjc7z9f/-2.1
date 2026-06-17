/* ============================================================
   data.js : 静的データ専用
   Phase 0 段階の仮データ。Phase 1 で本格的に拡張する。
   ============================================================ */

/* ===== 地域データ ===== */
var REGIONS = [
  { id: 1, name: '関東', population: 4300, economy: 0.85, footballLove: 0.65 },
  { id: 2, name: '関西', population: 2100, economy: 0.75, footballLove: 0.70 },
  { id: 3, name: '中部', population: 1500, economy: 0.70, footballLove: 0.60 },
  { id: 4, name: '九州', population: 1300, economy: 0.55, footballLove: 0.75 },
  { id: 5, name: '東北', population: 900, economy: 0.50, footballLove: 0.55 }
];

/* ===== リーグ定義 ===== */
var LEAGUE_DEFINITIONS = {
  N1: {
    id: 'N1',
    name: 'ネクレオ N1',
    clubCount: 20,
    gamesPerSeason: 38,
    autoRelegationSlots: 3,
    playoffSlots: 1
  },
  N2: {
    id: 'N2',
    name: 'ネクレオ N2',
    clubCount: 20,
    gamesPerSeason: 38,
    autoPromotionSlots: 2,
    playoffSlots: 4,
    autoRelegationSlots: 3
  },
  N3: {
    id: 'N3',
    name: 'ネクレオ N3',
    clubCount: 20,
    gamesPerSeason: 38,
    autoPromotionSlots: 2,
    autoRelegationSlots: 4
  },
  JFL1: {
    id: 'JFL1',
    name: 'JFL1',
    clubCount: 16,
    gamesPerSeason: 30,
    autoPromotionSlots: 1,
    autoRelegationSlots: 3
  },
  JFL2: {
    id: 'JFL2',
    name: 'JFL2',
    clubCount: 16,
    gamesPerSeason: 30,
    autoPromotionSlots: 1,
    autoRelegationSlots: 2
  }
};

/* ===== クラブ仮データ（Phase 0 用、5 件） ===== */
var CLUBS = [
  {
    id: 1,
    name: 'ヴェルディオ大阪',
    shortName: 'ヴェル大阪',
    regionId: 2,
    leagueId: 'N1',
    foundedYear: 1
  },
  {
    id: 2,
    name: 'ナステオール東京',
    shortName: 'ナス東京',
    regionId: 1,
    leagueId: 'N1',
    foundedYear: 1
  },
  {
    id: 3,
    name: 'モナド名古屋',
    shortName: 'モナド名古屋',
    regionId: 3,
    leagueId: 'N1',
    foundedYear: 1
  },
  {
    id: 4,
    name: 'コリンス福岡',
    shortName: 'コリ福岡',
    regionId: 4,
    leagueId: 'N2',
    foundedYear: 1
  },
  {
    id: 5,
    name: 'フウガ仙台',
    shortName: 'フウガ仙台',
    regionId: 5,
    leagueId: 'N2',
    foundedYear: 1
  }
];

/* ===== 選手仮データ（Phase 0 用、数名） ===== */
var PLAYERS = [
  { id: 1, name: '佐藤健太', clubId: 1, age: 26, position: 'GK', ovr: 76, pot: 80, wage: 4200 },
  { id: 2, name: '田中翔', clubId: 1, age: 24, position: 'CB', ovr: 74, pot: 82, wage: 3800 },
  { id: 3, name: '鈴木大樹', clubId: 1, age: 28, position: 'CM', ovr: 78, pot: 79, wage: 5200 },
  { id: 4, name: '高橋蓮', clubId: 1, age: 22, position: 'FW', ovr: 72, pot: 86, wage: 3000 },
  { id: 5, name: '伊藤陽斗', clubId: 2, age: 27, position: 'GK', ovr: 75, pot: 78, wage: 4000 },
  { id: 6, name: '渡辺颯太', clubId: 2, age: 25, position: 'CB', ovr: 77, pot: 83, wage: 4500 },
  { id: 7, name: '山本陸', clubId: 2, age: 23, position: 'MF', ovr: 76, pot: 85, wage: 4100 },
  { id: 8, name: '中村悠真', clubId: 3, age: 29, position: 'FW', ovr: 79, pot: 79, wage: 5500 },
  { id: 9, name: '小林朝陽', clubId: 4, age: 26, position: 'CM', ovr: 72, pot: 76, wage: 3200 },
  { id: 10, name: '加藤律', clubId: 5, age: 24, position: 'CB', ovr: 70, pot: 78, wage: 2800 }
];

/* ===== DNA 定義（Phase 5 で本格運用） ===== */
var DNA_TYPES = {
  CRADLE:   { id: 'CRADLE',   name: '揺りかご',   desc: '育成と継承を重んじる' },
  THRONE:   { id: 'THRONE',   name: '玉座',       desc: '栄光と勝利を求める' },
  ROOTS:    { id: 'ROOTS',    name: '根',         desc: '地域と土地に根ざす' },
  FORGE:    { id: 'FORGE',    name: '鍛冶場',     desc: '逆境から立ち上がる' },
  VANGUARD: { id: 'VANGUARD', name: '先駆',       desc: '革新と挑戦を続ける' },
  MERCHANT: { id: 'MERCHANT', name: '商人',       desc: '堅実と効率を貫く' }
};

/* ===== 哲学定義（Phase 5 で本格運用） ===== */
var PHILOSOPHY_TYPES = {
  NORMAL:        { id: 'NORMAL',        name: '通常' },
  CRISIS_WATCH:  { id: 'CRISIS_WATCH',  name: '危機監視' },
  PHOENIX:       { id: 'PHOENIX',       name: '不死鳥状態' },
  RECOVERING:    { id: 'RECOVERING',    name: '回復中' }
};

/* ===== ニューステンプレート ===== */
var NEWS_TEMPLATES = {
  week_pass:        '第{week}週が始まりました。',
  game_start:       'ネクレオの世界が動き始めました。',
  match_placeholder:'今週は試合のない週です。',
  save_done:        'ゲームを保存しました。',
  load_done:        'セーブデータを読み込みました。'
};
