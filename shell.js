/* AlphaPad V1 · mobile shell: top bar, bottom tabs, one column */
var SHELL = (function () {
  var NAV = [['today', 'Today', '#today', '<path d="M4 11l8-7 8 7v9H4z"/>'], ['markets', 'Markets', '#markets/indices', '<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'],
    ['ideas', 'Ideas', '#ideas/calls', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],
    ['journal', 'Journal', '#journal', '<path d="M6 3h11a1 1 0 0 1 1 1v17H7a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6"/>'], ['you', 'You', '#you', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>']];
  function mount(html, nav, inApp) {
    var app = document.getElementById('app');
    if (!inApp) { document.body.className = 'pub'; app.innerHTML = html; return; }
    document.body.className = 'in';
    nav = { funds: 'markets', ipos: 'markets', rewards: 'you' }[nav] || nav;
    var u = APV1.user() || {}, r = APV1.route().a;
    var top = '<div class="mhead"><header class="mtop"><a class="brand" href="#today">' + APV1.WORD + '</a><span class="sp"></span><a class="chip" href="#rewards" aria-label="' + APV1.streak() + '-day streak">🔥 ' + APV1.streak() + '</a><a class="av s" href="#you" aria-label="You">' + APV1.esc((u.name || 'T').charAt(0).toUpperCase()) + '</a></header>' + APV1.ticker() + '</div>';
    var bar = '<nav class="mtab" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[2] + '" class="' + (n[0] === nav ? 'on' : '') + '"' + (n[0] === nav ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + n[3] + '</svg><span>' + n[1] + '</span></a>'; }).join('') + '</nav>';
    app.innerHTML = top + '<main class="mmain">' + html + '</main>' + (r === 'listen' ? '' : '<div class="mmini">' + APV1.miniPlayer() + '</div>') + bar;
  }
  function tabs(sec, list, sub) {
    return '<div class="ttabs" role="tablist">' + list.map(function (t) { return '<a role="tab" href="#' + sec + '/' + t[0] + '" aria-selected="' + (t[0] === sub) + '">' + t[1] + '</a>'; }).join('') + '</div>';
  }
  function todayLayout(p) { return p.brief + p.morning + p.tiles + p.calls + p.stories + p.hits + p.learn + p.invest + p.day; }
  return { app: 'app.html', mount: mount, tabs: tabs, todayLayout: todayLayout };
})();
