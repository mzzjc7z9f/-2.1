/* ============================================================
   ui.js : 画面描画専用
   state は読むだけ。変更は game.js に書いた関数を呼ぶ。
   ============================================================ */

var TABS = [
  { id: 'home',     label: 'ホーム' },
  { id: 'club',     label: 'クラブ' },
  { id: 'league',   label: '順位表' },
  { id: 'news',     label: 'ニュース' },
  { id: 'settings', label: '設定' }
];

/* ===== ルーティング ===== */
function navigate(screenId) {
  state.currentScreen = screenId;
  render();
}

function render() {
  var root = document.getElementById('root');
  if (!root) return;

  var html = '';
  html += renderHeader();
  html += '<div class="main">' + renderScreen() + '</div>';
  html += renderTabBar();
  root.innerHTML = '<div class="app">' + html + '</div>';
}

/* ===== ヘッダー ===== */
function renderHeader() {
  var club = getPlayerClub();
  var clubName = club ? club.shortName : '-';
  var timeStr = 'Y' + state.time.year + ' W' + state.time.week;
  return '' +
    '<div class="header">' +
      '<div class="header-title">ネクレオ</div>' +
      '<div class="header-info">' + escapeHtml(clubName) + ' / ' + timeStr + '</div>' +
    '</div>';
}

/* ===== タブバー ===== */
function renderTabBar() {
  var html = '<div class="tab-bar">';
  for (var i = 0; i < TABS.length; i++) {
    var t = TABS[i];
    var cls = 'tab';
    if (state.currentScreen === t.id) {
      cls += ' active';
    }
    html += '<button class="' + cls + '" onclick="navigate(\'' + t.id + '\')">' +
              escapeHtml(t.label) +
            '</button>';
  }
  html += '</div>';
  return html;
}

/* ===== 画面分岐 ===== */
function renderScreen() {
  switch (state.currentScreen) {
    case 'home':     return vHome();
    case 'club':     return vClub();
    case 'league':   return vLeagueTable();
    case 'news':     return vNews();
    case 'settings': return vSettings();
    default:         return vHome();
  }
}

/* ===== ホーム ===== */
function vHome() {
  var club = getPlayerClub();
  var clubName = club ? club.name : '未選択';
  var latestNews = state.news.slice(0, 5);

  var html = '';
  html += '<div class="card">' +
            '<div class="card-title">あなたのクラブ</div>' +
            '<div class="card-body">' + escapeHtml(clubName) + '</div>' +
          '</div>';

  html += '<div class="card">' +
            '<div class="card-title">現在</div>' +
            '<div class="row"><span class="row-label">年</span><span class="row-value">' +
              state.time.year + '</span></div>' +
            '<div class="row"><span class="row-label">週</span><span class="row-value">' +
              state.time.week + ' / 48</span></div>' +
          '</div>';

  html += '<div class="btn-row">' +
            '<button class="btn btn-full" onclick="onNextWeek()">次の週へ</button>' +
          '</div>';

  html += '<div class="card">' +
            '<div class="card-title">最新ニュース</div>';
  if (latestNews.length === 0) {
    html += '<div class="news-empty">ニュースはまだありません</div>';
  } else {
    html += '<ul class="news-list">';
    for (var i = 0; i < latestNews.length; i++) {
      var n = latestNews[i];
      html += '<li class="news-item">' +
                '<div class="news-time">Y' + n.year + ' W' + n.week + '</div>' +
                '<div class="news-text">' + escapeHtml(n.text) + '</div>' +
              '</li>';
    }
    html += '</ul>';
  }
  html += '</div>';

  return html;
}

/* ===== クラブ ===== */
function vClub() {
  var club = getPlayerClub();
  if (!club) {
    return '<div class="empty">クラブが選択されていません</div>';
  }
  var players = getPlayersByClub(club.id);
  var region = null;
  for (var i = 0; i < REGIONS.length; i++) {
    if (REGIONS[i].id === club.regionId) {
      region = REGIONS[i];
      break;
    }
  }

  var html = '';
  html += '<div class="card">' +
            '<div class="card-title">クラブ情報</div>' +
            '<div class="row"><span class="row-label">クラブ名</span><span class="row-value">' +
              escapeHtml(club.name) + '</span></div>' +
            '<div class="row"><span class="row-label">所属リーグ</span><span class="row-value">' +
              escapeHtml(club.leagueId) + '</span></div>' +
            '<div class="row"><span class="row-label">本拠地</span><span class="row-value">' +
              escapeHtml(region ? region.name : '-') + '</span></div>' +
            '<div class="row"><span class="row-label">創設年</span><span class="row-value">Y' +
              club.foundedYear + '</span></div>' +
          '</div>';

  html += '<div class="card">' +
            '<div class="card-title">スカッド（' + players.length + '名）</div>';
  if (players.length === 0) {
    html += '<div class="empty">選手データなし</div>';
  } else {
    html += '<table class="standings-table">' +
              '<tr><th>名前</th><th>POS</th><th>年齢</th><th>OVR</th></tr>';
    for (var j = 0; j < players.length; j++) {
      var p = players[j];
      html += '<tr>' +
                '<td class="club-name">' + escapeHtml(p.name) + '</td>' +
                '<td>' + escapeHtml(p.position) + '</td>' +
                '<td>' + p.age + '</td>' +
                '<td class="points-cell">' + p.ovr + '</td>' +
              '</tr>';
    }
    html += '</table>';
  }
  html += '</div>';

  return html;
}

/* ===== 順位表 ===== */
function vLeagueTable() {
  var leagueIds = ['N1', 'N2', 'N3', 'JFL1', 'JFL2'];
  var html = '';

  for (var i = 0; i < leagueIds.length; i++) {
    var lid = leagueIds[i];
    var ldef = LEAGUE_DEFINITIONS[lid];
    var clubs = getClubsByLeague(lid);

    html += '<div class="card">' +
              '<div class="card-title">' + escapeHtml(ldef.name) +
              ' （' + clubs.length + ' / ' + ldef.clubCount + ' クラブ）</div>';

    if (clubs.length === 0) {
      html += '<div class="empty">Phase 1 で全クラブ投入予定</div>';
    } else {
      html += '<table class="standings-table">' +
                '<tr><th>#</th><th>クラブ</th><th>地域</th></tr>';
      for (var j = 0; j < clubs.length; j++) {
        var c = clubs[j];
        var regionName = '-';
        for (var k = 0; k < REGIONS.length; k++) {
          if (REGIONS[k].id === c.regionId) {
            regionName = REGIONS[k].name;
            break;
          }
        }
        var rowClass = (c.id === state.playerClubId) ? ' class="player-club"' : '';
        html += '<tr' + rowClass + '>' +
                  '<td class="rank-cell">' + (j + 1) + '</td>' +
                  '<td class="club-name">' + escapeHtml(c.shortName) + '</td>' +
                  '<td>' + escapeHtml(regionName) + '</td>' +
                '</tr>';
      }
      html += '</table>';
    }
    html += '</div>';
  }

  return html;
}

/* ===== ニュース ===== */
function vNews() {
  var html = '';
  html += '<div class="card">' +
            '<div class="card-title">ニュース一覧（' + state.news.length + ' 件）</div>';
  if (state.news.length === 0) {
    html += '<div class="news-empty">ニュースはまだありません</div>';
  } else {
    html += '<ul class="news-list">';
    for (var i = 0; i < state.news.length; i++) {
      var n = state.news[i];
      html += '<li class="news-item">' +
                '<div class="news-time">Y' + n.year + ' W' + n.week + '</div>' +
                '<div class="news-text">' + escapeHtml(n.text) + '</div>' +
              '</li>';
    }
    html += '</ul>';
  }
  html += '</div>';
  return html;
}

/* ===== 設定 ===== */
function vSettings() {
  var autoSaveLabel = state.settings.autoSave ? 'ON' : 'OFF';

  var html = '';
  html += '<div class="card">' +
            '<div class="card-title">セーブ管理</div>' +
            '<div class="btn-row">' +
              '<button class="btn" onclick="onSaveClick()">保存</button>' +
              '<button class="btn btn-secondary" onclick="onReloadClick()">再読込</button>' +
            '</div>' +
            '<div class="btn-row">' +
              '<button class="btn btn-secondary btn-full" onclick="onNewGameClick()">新規ゲーム</button>' +
            '</div>' +
          '</div>';

  html += '<div class="card">' +
            '<div class="card-title">オプション</div>' +
            '<div class="row">' +
              '<span class="row-label">オートセーブ</span>' +
              '<span class="row-value">' + autoSaveLabel + '</span>' +
            '</div>' +
            '<div class="btn-row" style="margin-top:8px;">' +
              '<button class="btn btn-secondary btn-full" onclick="onToggleAutoSave()">切替</button>' +
            '</div>' +
          '</div>';

  html += '<div class="card">' +
            '<div class="card-title">情報</div>' +
            '<div class="row"><span class="row-label">バージョン</span><span class="row-value">Phase 0</span></div>' +
            '<div class="row"><span class="row-label">セーブ形式</span><span class="row-value">v' + STATE_VERSION + '</span></div>' +
          '</div>';

  return html;
}

/* ===== イベントハンドラ ===== */
function onNextWeek() {
  nextWeek();
  render();
}

function onSaveClick() {
  saveGame();
  render();
}

function onReloadClick() {
  var loaded = loadGame();
  if (loaded) {
    state = loaded;
    state.currentScreen = 'settings';
    publishNews('load_done', {});
  }
  render();
}

function onNewGameClick() {
  if (confirm('セーブを削除して新規ゲームを始めますか？')) {
    deleteSave();
    startNewGame();
    state.currentScreen = 'home';
    render();
  }
}

function onToggleAutoSave() {
  state.settings.autoSave = !state.settings.autoSave;
  render();
}

/* ===== HTML エスケープ ===== */
function escapeHtml(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}
