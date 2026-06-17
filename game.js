/* ============================================================
   game.js : ゲームロジック専用
   DOM 操作は ui.js に置く。ここでは state のみ扱う。
   ============================================================ */

/* ===== グローバル状態 ===== */
var state = null;

var SAVE_KEY = 'nekureo_save_v1';
var STATE_VERSION = 1;

/* ===== 初期化 ===== */
function initGame() {
  /* セーブがあればロード、なければ新規作成 */
  var loaded = loadGame();
  if (loaded) {
    state = loaded;
    publishNews('load_done', {});
  } else {
    startNewGame();
  }
}

function startNewGame() {
  state = {
    version: STATE_VERSION,
    time: {
      year: 1,
      week: 1,
      season: 1
    },
    playerClubId: 1,
    currentScreen: 'home',
    news: [],
    settings: {
      autoSave: true
    }
  };
  publishNews('game_start', {});
}

/* ===== 時間進行 ===== */
function nextWeek() {
  /* Phase 0 ではシーズン跨ぎは未実装。週を進めるだけ。 */
  state.time.week++;
  if (state.time.week > 48) {
    /* Phase 1 で endSeason() に置き換え */
    state.time.week = 1;
    state.time.year++;
    state.time.season++;
  }

  /* Phase 0 のニュースは単純通知 */
  publishNews('week_pass', { week: state.time.week });

  if (state.settings.autoSave) {
    autoSave();
  }
}

/* ===== ニュース ===== */
function publishNews(templateKey, params) {
  var template = NEWS_TEMPLATES[templateKey];
  if (!template) {
    template = templateKey;
  }
  var text = template;
  if (params) {
    var keys = Object.keys(params);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      text = text.split('{' + k + '}').join(String(params[k]));
    }
  }

  var entry = {
    id: 'n_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
    year: state.time.year,
    week: state.time.week,
    text: text
  };

  state.news.unshift(entry);

  /* Phase 0 は最大 50 件まで保持 */
  if (state.news.length > 50) {
    state.news.length = 50;
  }
}

/* ===== セーブ / ロード ===== */
function saveGame() {
  try {
    var json = JSON.stringify(state);
    localStorage.setItem(SAVE_KEY, json);
    publishNews('save_done', {});
    return true;
  } catch (e) {
    return false;
  }
}

function loadGame() {
  try {
    var json = localStorage.getItem(SAVE_KEY);
    if (!json) {
      return null;
    }
    var data = JSON.parse(json);
    if (!data || data.version !== STATE_VERSION) {
      return null;
    }
    return data;
  } catch (e) {
    return null;
  }
}

function autoSave() {
  try {
    var json = JSON.stringify(state);
    localStorage.setItem(SAVE_KEY, json);
    return true;
  } catch (e) {
    return false;
  }
}

function deleteSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
    return true;
  } catch (e) {
    return false;
  }
}

/* ===== ユーティリティ（ui.js から参照される簡易ゲッタ） ===== */
function getClubById(clubId) {
  for (var i = 0; i < CLUBS.length; i++) {
    if (CLUBS[i].id === clubId) {
      return CLUBS[i];
    }
  }
  return null;
}

function getPlayerClub() {
  return getClubById(state.playerClubId);
}

function getClubsByLeague(leagueId) {
  var result = [];
  for (var i = 0; i < CLUBS.length; i++) {
    if (CLUBS[i].leagueId === leagueId) {
      result.push(CLUBS[i]);
    }
  }
  return result;
}

function getPlayersByClub(clubId) {
  var result = [];
  for (var i = 0; i < PLAYERS.length; i++) {
    if (PLAYERS[i].clubId === clubId) {
      result.push(PLAYERS[i]);
    }
  }
  return result;
}
