/* AlphaPad V1 · shared logic: state, routes and screens. The shell (mobile or desktop) supplies SHELL. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var num = function (v, d) { return Number(v).toLocaleString('en-IN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  var sgn = function (v, d) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d == null ? 2 : d); };

  /* ---------- storage (never trusted to exist) ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('apv1-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('apv1-' + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('apv1-' + k); } catch (e) {} }
  };
  var TODAY = '2026-11-12';

  /* ---------- user, setup, morning ---------- */
  var user = function () { return store.get('user', null); };
  var prof = function () { return store.get('profile', null); };
  var GOALS = {
    brief: ['Listen to the brief', 'Hear the market in 5 minutes', '#listen', 'Play'],
    calls: ['Check today’s calls', 'Get trade ideas', '#ideas/calls', 'View'],
    journal: ['Review today’s trades', 'Review my trades', '#journal/trades', 'Review'],
    learn: ['Learn 3 ideas', 'Learn as I go', '#ideas/learn', 'Learn'],
    watch: ['Check the market', 'Watch the market', '#markets/indices', 'Open']
  };
  var goals = function () { var p = prof(); return (p && p.goals && p.goals.length) ? p.goals : ['brief', 'learn', 'watch']; };
  var mstate = function () { var m = store.get('morning', {}); return m.d === TODAY ? m : { d: TODAY, done: {} }; };
  var isDone = function (k) { return !!mstate().done[k]; };
  var mDone = function () { return goals().filter(isDone).length; };
  var allDone = function () { return mDone() === goals().length; };
  function mark(k) {
    var m = mstate(); if (m.done[k] || goals().indexOf(k) < 0) return;
    var was = allDone(); m.done[k] = Date.now(); store.set('morning', m);
    if (!was && allDone()) toast('Morning done. Streak ' + streak() + ' days, +10 season points');
    if (SHELL.refreshRail) SHELL.refreshRail();
  }
  var HIST = { streak: 6, mornings: 34, season: 238, weeks: 6, ideas: 27, reviews: 3 };
  var streak = function () { return HIST.streak + (allDone() ? 1 : 0); };
  var learned = function () { var l = store.get('learned', {}); return l.d === TODAY ? l.ids : []; };
  var reviews = function () { return store.get('reviews', {}); };
  var reviewCount = function () { return Object.keys(reviews()).length; };
  var keptPlan = function () { var r = reviews(); return Object.keys(r).filter(function (k) { return r[k].rules.length === 5; }).length; };
  function seasonToday() {
    var p = []; if (allDone()) p.push(['Full morning', 10]);
    var r = reviewCount(); if (r) p.push(['Trades reviewed × ' + r, 5 * r]);
    var l = learned().length; if (l) p.push(['Ideas learned × ' + l, 5 * l]);
    var k = keptPlan(); if (k) p.push(['Trades on plan × ' + k, 5 * k]);
    return p;
  }
  var season = function () { return HIST.season + seasonToday().reduce(function (a, x) { return a + x[1]; }, 0); };
  var TIERS = [['Gold', 300], ['Silver', 200], ['Bronze', 100], ['Starter', 0]];
  var tier = function (v) { for (var i = 0; i < TIERS.length; i++) if (v >= TIERS[i][1]) return i; return 3; };
  var rank = function () { var v = season(); return AP.board.filter(function (x) { return x[1] > v; }).length + 1; };
  var BADGES = [
    ['start', '🌱', 'Getting started', 'Finish 3 mornings', function () { return [Math.min(3, HIST.mornings), 3]; }, 0],
    ['week', '🔥', 'Week regular', 'Keep a 7-day streak', function () { return [Math.min(7, streak()), 7]; }, 1],
    ['habit', '🏅', 'Habit formed', 'Keep a 21-day streak', function () { return [Math.min(21, streak()), 21]; }, 2],
    ['learner', '📘', 'Learner', 'Learn 30 ideas', function () { return [Math.min(30, HIST.ideas + learned().length), 30]; }, 1],
    ['reviewer', '📝', 'Reviewer', 'Review 5 trades', function () { return [Math.min(5, HIST.reviews + reviewCount()), 5]; }, 1],
    ['plan', '🎯', 'Plan keeper', 'Keep all 5 plan rules on 3 trades', function () { return [Math.min(3, keptPlan()), 3]; }, 1],
    ['early', '🌅', 'Early bird', 'Finish a morning before 9:15 am', function () { return [allDone() && new Date().getHours() < 9 ? 1 : 0, 1]; }, 0],
    ['hof', '👑', 'Hall of Fame', 'Get named in a Monday shoutout', function () { return [0, 1]; }, 0]
  ];
  var got = function (b) { var p = b[4](); return p[0] >= p[1]; };
  var FD_MAX = 7;
  function freeLog() {
    var l = [['Full weeks of mornings', Math.floor(HIST.weeks / 2), HIST.weeks + ' full weeks · 1 day for every 2 weeks']];
    BADGES.forEach(function (b) { if (b[5] && got(b)) l.push([b[2] + ' badge', b[5], 'Badge reward']); });
    return l;
  }
  var freeDays = function () { return Math.min(FD_MAX, freeLog().reduce(function (a, x) { return a + x[1]; }, 0)); };

  /* ---------- helpers ---------- */
  function src(key, label) {
    var s = SOURCES[key]; if (!s) return '';
    return '<a class="src" href="#sources/' + key + '" title="' + esc(s.name) + '">' + esc(label || ('Source: ' + s.org + ' · ' + s.name)) + '</a>';
  }
  function srcs(keys) { return keys.map(function (k) { var s = SOURCES[k]; return s ? '<a class="src" href="#sources/' + k + '">' + esc(s.org + ' · ' + s.name) + '</a>' : ''; }).join('<span class="dot">·</span>'); }
  function chip(t, tone) { return '<span class="chip ' + (tone || '') + '">' + esc(t) + '</span>'; }
  function pct(p) { return '<b class="' + (p >= 0 ? 'up' : 'dn') + '">' + (p >= 0 ? '▲ ' : '▼ ') + sgn(p) + '%</b>'; }
  function spark(d, w, h) {
    var lo = Math.min.apply(null, d), hi = Math.max.apply(null, d), pts = d.map(function (v, i) { return (i / (d.length - 1) * w).toFixed(1) + ',' + (h - 2 - (v - lo) / (hi - lo || 1) * (h - 4)).toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + (d[d.length - 1] >= d[0] ? 'var(--fin-positive)' : 'var(--fin-negative)') + '" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  }
  /* market status from the India clock (weekdays; exchange holidays are on the key dates list) */
  function mstatus() {
    var n = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000), m = n.getHours() * 60 + n.getMinutes(), wd = n.getDay(), dur = function (x) { return (x >= 60 ? Math.floor(x / 60) + 'h ' : '') + (x % 60) + 'm'; };
    var t = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2) + ' IST';
    if (wd === 0 || wd === 6) return { open: false, s: 'Market closed · weekend', t: t, m: m };
    if (m >= 555 && m < 930) return { open: true, s: 'Market open · closes in ' + dur(930 - m), t: t, m: m };
    if (m >= 540 && m < 555) return { open: false, s: 'Pre-open · opens in ' + dur(555 - m), t: t, m: m };
    return { open: false, s: m < 540 ? 'Market opens at 9:15' : 'Market closed', t: t, m: m };
  }
  function tickItems() {
    return AP.indices.concat(AP.more, AP.mcx).map(function (x) { var mcx = /MCX/.test(x.n); return '<span class="tk-i"><small>' + esc(x.n) + '</small><b>' + (mcx ? '₹' : '') + num(x.v, mcx ? 0 : 2) + '</b>' + pct(x.p) + '</span>'; }).join('');
  }
  function ticker() {
    var st = mstatus(), one = tickItems();
    return '<a class="ticker" href="#markets/indices" aria-label="Market ticker, ' + esc(AP.edition.of) + '. Open Markets"><span class="tk-st' + (st.open ? ' on' : '') + '"><i aria-hidden="true"></i>' + esc(st.s.split(' · ')[0]) + '<small>' + st.t + '</small></span>' +
      '<span class="tk-w" aria-hidden="true"><span class="tk-t">' + one + one + '</span></span><span class="tk-of">' + esc(AP.edition.of.replace(/^\w+ /, '')) + ' · NSE, BSE, MCX</span></a>';
  }
  function toast(t) {
    var el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.className = 'show'; clearTimeout(toast.t); toast.t = setTimeout(function () { el.className = ''; }, 2600);
  }
  function sheet(title, body, opts) {
    closeSheet(); var w = document.createElement('div'); w.className = 'scrim'; w.id = 'sheet';
    w.innerHTML = '<div class="sheet' + (opts && opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="sh-h"><b>' + esc(title) + '</b><button type="button" class="x" data-close aria-label="Close">✕</button></div><div class="sh-b">' + body + '</div></div>';
    document.body.appendChild(w); document.body.classList.add('noscroll');
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('[data-close]')) closeSheet(); });
    var f = w.querySelector('button,input,a'); if (f) f.focus();
    return w;
  }
  function closeSheet() { var s = $('#sheet'); if (s) s.remove(); document.body.classList.remove('noscroll'); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  var disclaimer = '<p class="fine">AlphaPad is for education and information. Market data shown is a prototype snapshot from the ' + AP.edition.of + '. Research from the AlphaPad desk is labelled as ours; nothing here is a recommendation to buy or sell.</p>';

  /* ================= PUBLIC: landing, sign-up, setup ================= */
  function landing() {
    var feats = [
      ['☀️', 'A 5-minute market morning', 'Yesterday’s close, what moved it and what to watch today, written in plain words. Read it or listen.'],
      ['✅', 'A checklist that builds the habit', 'Pick what your morning covers. Finish it to keep your streak, earn badges and up to 7 free days a month.'],
      ['📈', 'Markets that matter', 'Indices, Nifty F&O levels, company filings, mutual funds and IPOs with the AlphaPad score.'],
      ['💡', 'Ideas from the research desk', 'AlphaPad trade calls with a track record that shows losses too, plus 3 short ideas to learn each day.'],
      ['📓', 'A journal that reviews you', 'Connect your broker read-only. Review each trade against your 5 plan rules and see your plan score.'],
      ['🏆', 'Seasons and shoutouts', 'Points for habits, never for profit. A monthly season, tiers and a Monday shoutout.']
    ];
    var orgs = ['NSE', 'BSE', 'SEBI', 'RBI', 'MoSPI', 'AMFI', 'MCX'];
    var n = AP.indices;
    return ticker() + '<div class="land">' +
      '<header class="lnav"><a class="brand" href="#">' + WORD + '</a><span class="sp"></span><a class="lk hide-s" href="#sources">Sources</a><a class="btn ghost" href="#login">Log in</a><a class="btn primary" href="#signup">Sign up free</a></header>' +
      '<section class="hero"><div class="hero-t"><span class="eyebrow">Every trading day, before 9:15 am</span><h1>Your market morning, done in 5 minutes.</h1>' +
      '<p class="lead">AlphaPad turns the official exchange and regulator data into a short daily brief, a checklist you can finish, and ideas from our research desk. Built on NSE, BSE, SEBI and RBI data.</p>' +
      '<div class="cta"><a class="btn primary lg" href="#signup">Start my morning</a><a class="btn ghost lg" href="#login">I have an account</a></div><p class="fine">Free to start. Trade calls need an AlphaPad subscription.</p></div>' +
      '<div class="hero-p" aria-label="Preview of today’s brief"><div class="pv-card"><div class="pv-top"><span class="eyebrow">Good morning · ' + esc(AP.edition.day) + '</span>' + chip('🔥 ' + HIST.streak + '-day streak') + '</div>' +
      '<h3>' + esc(AP.head) + '</h3><p class="muted">' + esc(AP.sub) + '</p><div class="pv-tiles">' + n.slice(0, 3).map(function (x) { return '<div><small>' + x.n + '</small><b>' + num(x.v, 2) + '</b>' + pct(x.p) + '</div>'; }).join('') + '</div>' +
      '<div class="pv-steps">' + ['Listen to the brief', 'Learn 3 ideas', 'Check the market'].map(function (s, i) { return '<span class="' + (i === 0 ? 'ok' : '') + '">' + (i === 0 ? '✓ ' : '○ ') + s + '</span>'; }).join('') + '</div>' +
      '<p class="srcline">' + src('nse_idx', 'Source: NSE and BSE closing values') + '</p></div></div></section>' +
      '<section class="trust"><span>Data straight from</span>' + orgs.map(function (o) { return '<b>' + o + '</b>'; }).join('') + '<a class="lk" href="#sources">See every source →</a></section>' +
      '<section class="feat"><h2>What you get in V1</h2><div class="fgrid">' + feats.map(function (f) { return '<article class="fcard"><span class="fi" aria-hidden="true">' + f[0] + '</span><h3>' + f[1] + '</h3><p>' + f[2] + '</p></article>'; }).join('') + '</div></section>' +
      '<section class="how"><h2>How it works</h2><ol class="steps3"><li><b>Sign up with your mobile</b><span>One-time password, no forms.</span></li><li><b>Answer 3 questions</b><span>Your experience, what you trade and what your morning should cover. Asked once.</span></li><li><b>Open Today every morning</b><span>The brief is ready by 8 am. Finish your checklist to keep the streak.</span></li></ol><a class="btn primary lg" href="#signup">Create my account</a></section>' +
      '<section class="also"><h2>Already on AlphaPad</h2><p class="muted">Trade Calls, Research Baskets, Option Studio, Risk Studio and the LMS stay exactly as they are, one tap away from Today.</p></section>' +
      '<footer class="lfoot"><div><a class="brand" href="#">' + WORD + '</a><p class="fine">AlphaPad by Springpad. Market data from NSE, BSE, MCX; policy and economic data from RBI and MoSPI; IPO facts from SEBI offer documents; fund NAVs from AMFI. Prototype snapshot of the ' + AP.edition.of + '.</p></div><nav><a href="#sources">Sources</a><a href="#login">Log in</a><a href="#signup">Sign up</a></nav></footer></div>';
  }

  function authPage(mode) {
    var otp = mode === 'otp', pend = store.get('pending', {});
    var body = otp
      ? '<h1>Enter the code</h1><p class="muted">We sent a 6-digit code to +91 ' + esc(pend.phone || '') + '. In this prototype any 6 digits work.</p>' +
        '<form id="fOtp" class="form"><label>One-time code<input name="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required placeholder="6 digits"></label><button class="btn primary full lg">Verify and continue</button></form><p class="fine"><a href="#' + (pend.mode || 'signup') + '">Change number</a></p>'
      : '<h1>' + (mode === 'login' ? 'Welcome back' : 'Create your AlphaPad account') + '</h1><p class="muted">' + (mode === 'login' ? 'Log in with the mobile number on your account.' : 'Sign up with your mobile number. Takes under a minute.') + '</p>' +
        '<form id="fAuth" class="form" data-mode="' + mode + '">' + (mode === 'signup' ? '<label>Your first name<input name="name" autocomplete="given-name" maxlength="30" placeholder="Shown as Trader if left blank"></label>' : '') +
        '<label>Mobile number<span class="ph"><span>+91</span><input name="phone" inputmode="numeric" autocomplete="tel-national" maxlength="10" pattern="[6-9][0-9]{9}" required placeholder="10 digits"></span></label>' +
        '<button class="btn primary full lg">Send code</button></form>' +
        '<p class="fine">' + (mode === 'login' ? 'New here? <a href="#signup">Create an account</a>' : 'Have an account? <a href="#login">Log in</a>') + '</p>';
    return '<div class="auth"><a class="brand" href="#">' + WORD + '</a><div class="auth-c">' + body + '</div><p class="fine">By continuing you agree to the AlphaPad terms. We never post or trade for you.</p></div>';
  }

  var OQ = [
    { k: 'exp', q: 'How long have you been trading or investing?', o: [['new', 'Just starting'], ['some', '1 to 3 years'], ['pro', 'More than 3 years']] },
    { k: 'what', q: 'What do you trade most?', o: [['fo', 'Options and futures'], ['swing', 'Stocks for days or weeks'], ['long', 'Long-term investing'], ['explore', 'Not sure yet']] },
    { k: 'goals', q: 'What should your morning cover?', hint: 'Pick up to 3. They become your daily checklist.', multi: 3, o: Object.keys(GOALS).map(function (k) { return [k, GOALS[k][1]]; }) }
  ];
  function setup() {
    var a = store.get('setupDraft', { step: 0, answers: {} }), q = OQ[a.step], cur = a.answers[q.k];
    if (q.k === 'goals' && !cur) {
      cur = a.answers.what === 'fo' ? ['brief', 'calls', 'watch'] : a.answers.exp === 'new' ? ['brief', 'learn', 'watch'] : ['brief', 'calls', 'learn'];
      a.answers.goals = cur; store.set('setupDraft', a);
    }
    var sel = function (k) { return q.multi ? (cur || []).indexOf(k) >= 0 : cur === k; };
    return '<div class="auth setup"><a class="brand" href="#">' + WORD + '</a><div class="auth-c">' +
      '<div class="prog" aria-label="Question ' + (a.step + 1) + ' of 3">' + OQ.map(function (_, i) { return '<i class="' + (i <= a.step ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<span class="eyebrow">Question ' + (a.step + 1) + ' of 3</span><h1>' + q.q + '</h1>' + (q.hint ? '<p class="muted">' + q.hint + '</p>' : '') +
      '<div class="opts" role="' + (q.multi ? 'group' : 'radiogroup') + '">' + q.o.map(function (o) { return '<button type="button" class="opt' + (sel(o[0]) ? ' on' : '') + '" data-opt="' + o[0] + '" aria-pressed="' + sel(o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="row2">' + (a.step ? '<button type="button" class="btn ghost" data-act="setup-back">Back</button>' : '<span></span>') +
      '<button type="button" class="btn primary" data-act="setup-next"' + (cur && (!q.multi || cur.length) ? '' : ' disabled') + '>' + (a.step === 2 ? 'Start my morning' : 'Next') + '</button></div>' +
      '<p class="fine">Asked only once. Your Today page stays the same whatever you answer; only the checklist follows your picks.</p></div></div>';
  }

  /* ================= APP: Today ================= */
  function morningCard() {
    var g = goals(), d = mDone();
    return '<section class="card morning" id="morning"><div class="hd"><h2>Your morning</h2><span class="sp"></span>' + chip(d + ' of ' + g.length + ' done', d === g.length ? 'pos' : '') + '</div>' +
      '<div class="bar"><i style="width:' + (d / g.length * 100) + '%"></i></div><ul class="steps">' + g.map(function (k) {
        var G = GOALS[k], ok = isDone(k);
        return '<li class="' + (ok ? 'ok' : '') + '"><span class="ck" aria-hidden="true">' + (ok ? '✓' : '') + '</span><span class="t">' + G[0] + '</span><a class="btn ' + (ok ? 'ghost' : 'soft') + ' s" href="' + G[2] + '">' + (ok ? 'Done' : G[3]) + '</a></li>';
      }).join('') + '</ul>' + weekDots() + '<a class="streak" href="#rewards"><span aria-hidden="true">🔥</span><span class="st"><b>' + streak() + '-day streak</b><small>' + (allDone() ? 'Kept for today' : 'Finish all steps to keep it') + ' · 🎁 ' + freeDays() + ' free days · ⭐ ' + season() + ' pts</small></span><span aria-hidden="true">›</span></a></section>';
  }
  function weekDots() {
    var days = [['M', '9'], ['T', '10'], ['W', '11'], ['T', '12'], ['F', '13']];
    return '<div class="wk" aria-label="This week">' + days.map(function (d, i) { var st = i < 3 ? (i === 1 ? 'off' : 'ok') : i === 3 ? (allDone() ? 'ok now' : 'now') : 'next'; return '<span class="' + st + '" title="' + d[1] + ' Nov' + (i === 1 ? ' · market holiday' : '') + '"><small>' + d[0] + '</small><i>' + (st.indexOf('ok') === 0 ? '✓' : i === 3 ? d[1] : '') + '</i></span>'; }).join('') +
      '<button type="button" class="wk-r" data-act="board" aria-label="Season leaderboard: you are rank ' + rank() + '">🏆 #' + rank() + '</button></div>';
  }
  function tiles() {
    return '<section class="card"><div class="hd"><h2>Markets · ' + AP.edition.of.replace(' close', '') + ' close</h2><span class="sp"></span><a class="lk" href="#markets/indices">Markets →</a></div><div class="tiles">' +
      AP.indices.map(function (x) { var d = AP.series[x.n]; return '<a class="tile" href="#markets/indices"><small>' + x.n + '</small><b>' + num(x.v, 2) + '</b>' + pct(x.p) + (d ? spark(d, 120, 26) : '') + '</a>'; }).join('') +
      '<a class="tile" href="#markets/indices"><small>FII net, cash</small><b>+₹' + num(AP.flows.fii) + ' cr</b><b class="dn">DII −₹' + num(-AP.flows.dii) + ' cr</b></a></div>' +
      '<p class="srcline">' + srcs(['nse_idx', 'bse_idx', 'nse_vix', 'nse_fiidii']) + ' · lines show the last ' + AP.sessions.length + ' sessions</p></section>' + quickRow();
  }
  function briefCard(plain) {
    var u = user() || {}, nm = u.name || 'Trader';
    return '<section class="card brief bhero"><span class="eyebrow">Good morning, ' + esc(nm) + ' · Edition ' + AP.edition.no + '</span><p class="bdate">' + esc(AP.edition.day) + '</p><h1>' + esc(AP.head) + '</h1><p class="lead">' + esc(AP.sub) + '</p>' +
      '<div class="row2 l"><a class="btn primary" href="#brief">Read today’s full brief</a><button type="button" class="btn ghost" data-act="play">' + (tts.on ? '❚❚ Pause' : '▶ Listen · 4 min') + '</button></div>' + (plain ? '' : comingUp()) + '</section>';
  }
  /* today's events on a line, with a marker for now (India time) */
  function comingUp() {
    var st = mstatus(), mins = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }, ev = AP.day.filter(function (e) { return /^\d{1,2}:\d{2}$/.test(e[0]); });
    if (!ev.length) return '';
    var n = ev.length - 1, T = ev.map(function (e) { return mins(e[0]); }), now = st.m <= T[0] ? 0 : st.m >= T[n] ? 100 : 0;
    for (var k = 0; k < n; k++) if (st.m >= T[k] && st.m < T[k + 1]) now = (k + (st.m - T[k]) / (T[k + 1] - T[k])) / n * 100;
    return '<div class="cup"><div class="cup-h"><span class="eyebrow">Coming up today</span><small class="muted"><b class="nowt">Now ' + st.t + '</b> · ' + esc(st.s) + '</small></div><div class="cup-l"><i class="cup-now" style="left:' + now.toFixed(1) + '%" aria-hidden="true"></i>' +
      ev.map(function (e, i) { var past = T[i] < st.m; return '<span class="cup-e' + (past ? ' past' : '') + '" style="left:' + (i / (n || 1) * 100).toFixed(1) + '%"><b>' + e[0] + '</b><small>' + esc(e[1]) + '</small></span>'; }).join('') + '</div></div>';
  }
  function quickRow() {
    var b = AP.baskets[0], R = reviews(), conn = store.get('broker', null), wins = TRADES.filter(function (t) { return t.pnl > 0; }).length;
    var q = [['#ideas/baskets', 'Baskets', b.n, b.r + ' in a year'], ['#ideas/calls', 'Trade calls', AP.calls.filter(function (c) { return !c.lock; }).length + ' open to all', AP.calls[0].s + ' · ' + AP.calls[0].side],
      ['#markets/fo', 'Nifty expiry', AP.fo.expiry, 'Max pain ' + AP.fo.levels[1][1]], ['#journal', 'Journal', conn ? Math.round(wins / TRADES.length * 100) + '% win rate' : 'Connect broker', conn ? (TRADES.length - Object.keys(R).length) + ' to review' : 'Read-only, private']];
    return '<div class="qrow">' + q.map(function (x) { return '<a class="qt" href="' + x[0] + '"><small>' + x[1] + '</small><b>' + esc(x[2]) + '</b><span class="muted">' + esc(x[3]) + '</span></a>'; }).join('') + '</div>';
  }
  function storiesHTML(full) {
    return '<section class="card"><div class="hd"><h2>Top stories</h2><span class="sp"></span><small class="muted">' + AP.stories.length + ' stories</small></div><ol class="stories">' +
      AP.stories.map(function (s, i) {
        return '<li><div class="st-h"><span class="no">' + (i + 1) + '</span><div><span class="tag">' + esc(s.tag) + '</span><b>' + esc(s.h) + '</b></div><span class="fig">' + esc(s.fig) + '</span></div>' +
          (full ? '<p>' + esc(s.hap) + '</p><p class="why"><b>Why it matters:</b> ' + esc(s.why) + '</p>' : '') + '<p class="srcline">' + src(s.src) + '</p></li>';
      }).join('') + '</ol>' + (full ? '' : '<a class="lk" href="#brief">Read all with the why →</a>') + '</section>';
  }
  function hitsHTML() {
    return '<section class="card"><div class="hd"><h2>Quick hits</h2><span class="sp"></span><small class="muted">From exchange filings and circulars</small></div><ul class="hits">' +
      AP.hits.map(function (h) { return '<li><span class="tag">' + esc(h.tag) + '</span><div><b>' + esc(h.h) + '</b>' + src(h.src, SOURCES[h.src].org + ' · ' + SOURCES[h.src].name) + '</div><span class="fig">' + esc(h.fig) + '</span></li>'; }).join('') + '</ul></section>';
  }
  function dayHTML() {
    return '<section class="card"><div class="hd"><h2>Today, India time</h2></div><ul class="tl">' + AP.day.map(function (e) { return '<li><time>' + e[0] + '</time><span>' + esc(e[1]) + '</span>' + src(e[2], SOURCES[e[2]].org) + '</li>'; }).join('') + '</ul>' +
      '<div class="hd" style="margin-top:16px"><h3>Key dates</h3></div><ul class="dates">' + AP.dates.map(function (e) { return '<li><b>' + e[0] + '</b><span>' + esc(e[1]) + '</span>' + src(e[2], SOURCES[e[2]].org) + '</li>'; }).join('') + '</ul></section>';
  }
  function learnTeaser() {
    var l = learned().length;
    return '<section class="card"><div class="hd"><h2>Learn in 60 seconds</h2><span class="sp"></span>' + chip(l + ' of 3', l === 3 ? 'pos' : '') + '</div><p><b>' + esc(AP.learn[0].t) + ':</b> ' + esc(AP.learn[0].one) + '</p><a class="btn soft s" href="#ideas/learn">Learn today’s 3 ideas</a></section>';
  }
  function callsTeaser() {
    var c = AP.calls[0];
    return '<section class="card"><div class="hd"><h2>Today’s calls</h2><span class="sp"></span><small class="muted">AlphaPad research desk</small></div><p><b>' + c.s + '</b> · ' + c.side + ' near ₹' + num(c.en, 1) + ' · target ₹' + num(c.tg) + ' · stop ₹' + num(c.sl) + '</p><p class="muted">' + (AP.calls.length - 1) + ' more call for subscribers.</p><a class="btn soft s" href="#ideas/calls">See today’s calls</a></section>';
  }
  function investTeaser() {
    var o = AP.ipos.filter(function (x) { return x.st === 'open'; })[0];
    return '<section class="card"><div class="hd"><h2>Invest</h2><span class="sp"></span><a class="lk" href="#invest/ipo">IPOs →</a></div><a class="ipo-row" href="#ipo/0">' + ring(o.sc) + '<span><b>' + esc(o.n) + '</b><small>' + esc(o.stt) + ' · ' + esc(o.band) + '</small></span>›</a>' +
      '<a class="ipo-row" href="#invest/mf"><span class="ring mf">SIP</span><span><b>Start a SIP</b><small>Top Flexi Cap funds and a SIP calculator</small></span>›</a></section>';
  }
  function today() {
    return SHELL.todayLayout({ quick: '', brief: briefCard(), morning: morningCard(), tiles: tiles(), stories: storiesHTML(false), hits: hitsHTML(), day: dayHTML(), learn: learnTeaser(), calls: callsTeaser(), invest: investTeaser() });
  }
  function briefFull() {
    return pageHead('Today’s brief', 'Edition ' + AP.edition.no + ' · ' + AP.edition.day, '#today') + briefCard(true) + storiesHTML(true) +
      '<section class="card"><div class="hd"><h2>Institutional activity</h2></div><div class="kv">' +
      kv('FIIs, cash', '+₹' + num(AP.flows.fii) + ' cr', 'up') + kv('DIIs, cash', '−₹' + num(-AP.flows.dii) + ' cr', 'dn') + kv('FIIs, November so far', '+₹' + num(AP.flows.mtdFii) + ' cr', 'up') + kv('DIIs, November so far', '−₹' + num(-AP.flows.mtdDii) + ' cr', 'dn') +
      kv('FII net short, Nifty futures', AP.shorts.from + ' → ' + AP.shorts.to + ' contracts', '') + '</div><p class="srcline">' + srcs(['nse_fiidii', 'nse_poi']) + '</p></section>' + hitsHTML() + dayHTML() + disclaimer;
  }
  function kv(k, v, t) { return '<div><small>' + esc(k) + '</small><b class="' + (t || '') + '">' + esc(v) + '</b></div>'; }
  function pageHead(t, s, back) { return '<header class="ph-h">' + (back ? '<a class="bk" href="' + back + '" aria-label="Back">‹</a>' : '') + '<div><h1>' + esc(t) + '</h1>' + (s ? '<p class="muted">' + esc(s) + '</p>' : '') + '</div></header>'; }

  /* ---------- Listen: the brief read aloud (text-to-speech) ---------- */
  var CH = [['Market in 30 seconds', AP.head + ' ' + AP.sub]].concat(AP.stories.map(function (s) { return [s.h, s.h + '. ' + s.hap + ' ' + s.why]; })).concat([['Quick hits', AP.hits.map(function (h) { return h.h; }).join('. ')], ['What to watch', 'Today: ' + AP.day.map(function (d) { return d[1] + ' at ' + d[0]; }).join('. ')]]);
  var tts = { i: -1, on: false };
  function listen() {
    var ok = 'speechSynthesis' in window;
    return pageHead('Listen', 'The brief, read aloud · ' + CH.length + ' chapters', '#today') +
      '<section class="card player"><div class="pl-art">' + LOGO + '<div><b>AlphaPad morning</b><small>' + AP.edition.day + '</small></div></div>' +
      '<div class="pl-ctl"><button class="btn primary lg" data-act="play" id="playBtn">' + (tts.on ? '❚❚ Pause' : '▶ Play the brief') + '</button></div>' +
      (ok ? '' : '<p class="muted">This browser cannot read text aloud. The chapters below are the full script.</p>') +
      '<ol class="chap">' + CH.map(function (c, i) { return '<li class="' + (i === tts.i ? 'on' : '') + '"><button type="button" data-ch="' + i + '"><span>' + (i + 1) + '</span><b>' + esc(c[0]) + '</b></button><p>' + esc(c[1]) + '</p></li>'; }).join('') + '</ol>' +
      '<p class="srcline">Script by the ' + src('ap_ed', 'AlphaPad editorial desk') + ' from NSE, BSE and MCX data; voice by your device.</p></section>';
  }
  function miniPlayer() {
    var c = tts.i >= 0 ? (tts.i + 1) + ' of ' + CH.length + ' · ' + CH[tts.i][0] : CH.length + ' chapters · about 4 min · tap to listen';
    return '<div class="mini' + (tts.on ? ' on' : '') + '" id="mini"><button type="button" class="mp-pp" data-act="play" aria-label="' + (tts.on ? 'Pause' : 'Play') + ' today’s brief">' + (tts.on ? '❚❚' : '▶') + '</button><a class="mp-t" href="#listen"><b>Today’s brief</b><small>' + esc(c) + '</small></a>' +
      (tts.on ? '<button type="button" class="mp-x" data-act="next" aria-label="Next chapter">⏭</button>' : '') + '<a class="mp-o" href="#brief">Read</a></div>';
  }
  function syncPlay() {
    var m = $('#mini'); if (m) m.outerHTML = miniPlayer();
    $$('.bhero [data-act="play"]').forEach(function (b) { b.textContent = tts.on ? '❚❚ Pause' : '▶ Listen · 4 min'; });
  }
  function speak(i) {
    if (!('speechSynthesis' in window)) { mark('brief'); return; }
    speechSynthesis.cancel(); if (i >= CH.length) { tts.on = false; tts.i = -1; if (route().a === 'listen') render(); else syncPlay(); return; }
    tts.i = i; tts.on = true; mark('brief');
    var u = new SpeechSynthesisUtterance(CH[i][0] + '. ' + CH[i][1]); u.lang = 'en-IN'; u.rate = 1.02;
    u.onend = function () { if (tts.on && tts.i === i) speak(i + 1); };
    speechSynthesis.speak(u); if (route().a === 'listen') render(); else syncPlay();
  }

  /* ================= Markets ================= */
  var MTABS = [['indices', 'Indices'], ['fo', 'F&O'], ['filings', 'Filings'], ['invest', 'Invest']];
  function markets(sub) {
    sub = sub || 'indices'; mark('watch');
    var h = SHELL.tabs('markets', MTABS, sub);
    if (sub === 'indices') h += '<section class="card"><div class="hd"><h2>Indices · ' + AP.edition.of + '</h2></div><div class="nline"><small>Nifty 50, last 21 sessions</small>' + spark(AP.niftyLine, 600, 90) + '</div><table class="tbl"><thead><tr><th>Index</th><th><span class="sr">Trend</span></th><th class="r">Close</th><th class="r">Change</th></tr></thead><tbody>' +
      AP.indices.concat(AP.more).map(function (x) { var d = AP.series[x.n] || AP.series[x.n.replace('Nifty Financial Services', 'Fin Services')]; return '<tr><td>' + x.n + '</td><td class="sp-c">' + (d ? spark(d, 90, 24) : '') + '</td><td class="r num">' + num(x.v, 2) + '</td><td class="r">' + pct(x.p) + '</td></tr>'; }).join('') + '<tr><td>Nifty PSU Bank</td><td></td><td class="r num">–</td><td class="r">' + pct(2.94) + '</td></tr></tbody></table><p class="srcline">' + srcs(['nse_idx', 'bse_idx', 'nse_vix']) + ' · lines: last ' + AP.sessions.length + ' sessions, ' + AP.sessions[0] + ' to ' + AP.sessions[AP.sessions.length - 1] + '</p></section>' +
      '<section class="card"><div class="hd"><h2>Commodities · MCX</h2></div><table class="tbl"><thead><tr><th>Contract</th><th class="r">Settlement</th><th class="r">Change</th></tr></thead><tbody>' + AP.mcx.map(function (x) { return '<tr><td>' + x.n + '<small class="muted"> · ' + x.u + '</small></td><td class="r num">₹' + num(x.v) + '</td><td class="r">' + pct(x.p) + '</td></tr>'; }).join('') + '</tbody></table><p class="srcline">' + src('mcx') + '</p></section>' +
      '<section class="card"><div class="hd"><h2>Institutional activity</h2></div><div class="kv">' + kv('FIIs, cash', '+₹' + num(AP.flows.fii) + ' cr', 'up') + kv('DIIs, cash', '−₹' + num(-AP.flows.dii) + ' cr', 'dn') + kv('Net', '+₹' + num(AP.flows.net) + ' cr', 'up') + kv('FIIs, November so far', '+₹' + num(AP.flows.mtdFii) + ' cr', 'up') + '</div><p class="srcline">' + src('nse_fiidii') + '</p></section>';
    if (sub === 'fo') h += '<section class="card"><div class="hd"><h2>Nifty F&O levels</h2><span class="sp"></span>' + chip('Expiry ' + AP.fo.expiry) + '</div><div class="lv">' + AP.fo.levels.map(function (l) { return '<div><small>' + l[0] + '</small><b>' + l[1] + '</b><span class="muted">' + esc(l[2]) + '</span></div>'; }).join('') + '</div>' +
      '<figure class="oi">' + AP.foSvg + '<figcaption class="muted">Nifty open interest by strike, ' + AP.fo.expiry + ' expiry. Puts in teal, calls in grey.</figcaption></figure>' +
      '<div class="kv">' + kv('Put-call ratio, all expiries', AP.fo.pcr.toFixed(2) + ' (was ' + AP.fo.pcrPrev + ' on Mon)', '') + kv('FII net short, Nifty futures', AP.shorts.from + ' → ' + AP.shorts.to, '') + kv('Clients net long, Nifty futures', AP.shorts.clients, '') + '</div>' +
      '<p class="srcline">' + srcs(['nse_fobhav', 'nse_poi']) + '</p><p class="fine">Levels are where open interest is largest, not predictions.</p></section>';
    if (sub === 'filings') h += '<p class="muted pad">Latest company filings to the exchange, ' + AP.filingsDate + '. Tap one to open the original filing.</p>' + AP.filings.map(function (g) {
      return '<section class="card"><div class="hd"><h2>' + esc(g.g) + '</h2><span class="sp"></span>' + chip(g.items.length) + '</div><ul class="fil">' + g.items.map(function (i) {
        return '<li><a href="' + esc(i[3]) + '" target="_blank" rel="noopener"><b>' + esc(i[0]) + '</b><span>' + esc(i[2]) + '</span><time>' + i[1] + '</time></a></li>'; }).join('') + '</ul></section>'; }).join('') + '<p class="srcline pad">' + srcs(['nse_ann', 'bse_ann']) + '</p>';
    if (sub === 'invest') h += investHTML();
    return pageHead('Markets', 'Official exchange data, ' + AP.edition.of) + h + disclaimer;
  }
  function ring(v, big) {
    var r = big ? 28 : 18, c = 2 * Math.PI * r, w = big ? 72 : 48, tone = v >= 7 ? 'var(--fin-positive)' : v >= 6 ? 'var(--fb-warning)' : 'var(--fin-negative)';
    return '<svg class="ring" width="' + w + '" height="' + w + '" viewBox="0 0 ' + w + ' ' + w + '" role="img" aria-label="AlphaPad score ' + v.toFixed(1) + ' of 10"><circle cx="' + w / 2 + '" cy="' + w / 2 + '" r="' + r + '" fill="none" stroke="var(--border-decorative)" stroke-width="' + (big ? 6 : 4) + '"/><circle cx="' + w / 2 + '" cy="' + w / 2 + '" r="' + r + '" fill="none" stroke="' + tone + '" stroke-width="' + (big ? 6 : 4) + '" stroke-linecap="round" stroke-dasharray="' + (c * v / 10).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 ' + w / 2 + ' ' + w / 2 + ')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="' + (big ? 18 : 13) + '" font-weight="600" fill="var(--text-primary)">' + v.toFixed(1) + '</text></svg>';
  }
  function investHTML() {
    var seg = store.get('inv', 'mf'), F = AP.funds;
    var h = '<div class="seg" role="group" aria-label="Invest in"><button type="button" data-inv="mf" aria-pressed="' + (seg === 'mf') + '">Mutual funds</button><button type="button" data-inv="ipo" aria-pressed="' + (seg === 'ipo') + '">IPOs</button></div>';
    if (seg === 'mf') {
      h += '<section class="card"><div class="hd"><h2>Top ' + esc(F.cat) + ' funds</h2></div><table class="tbl"><thead><tr><th>Fund</th><th class="r">1Y</th><th class="r">3Y</th><th class="r">5Y</th></tr></thead><tbody>' +
        F.list.map(function (f) { return '<tr><td>' + esc(f.n) + '<small class="muted"> · AUM ₹' + num(f.aum) + ' cr</small></td>' + f.r.map(function (r) { return '<td class="r num">' + (r == null ? '–' : r.toFixed(2) + '%') + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table><p class="srcline">Returns as of ' + F.asof + ', worked out from ' + src('amfi', 'AMFI daily NAVs') + '. Past returns do not promise future returns.</p></section>' + sipCalc() +
        '<section class="card cta-card"><div><b>Start a SIP with AlphaPad</b><small>Mutual fund distribution by Springpad · AMFI ARN-256518</small></div><a class="btn primary" href="' + AP.dev.mf + '" target="_blank" rel="noopener">Start ↗</a></section>' +
        '<p class="fine">Mutual fund investments are subject to market risks, read all scheme-related documents carefully.</p>';
    } else {
      var G = [['open', 'Open now'], ['soon', 'Opening soon'], ['list', 'Listing soon'], ['done', 'Recently listed']];
      h += '<p class="muted pad">Every IPO with the AlphaPad score, our in-house rating out of 10. Tap one for the report. Sample IPOs in this prototype.</p>' + G.map(function (g) {
        var L = AP.ipos.map(function (x, i) { return [x, i]; }).filter(function (q) { return q[0].st === g[0]; }); if (!L.length) return '';
        return '<section class="card"><div class="hd"><h3>' + g[1] + '</h3></div>' + L.map(function (q) { return '<a class="ipo-row" href="#ipo/' + q[1] + '">' + ring(q[0].sc) + '<span><b>' + esc(q[0].n) + '</b><small>' + esc(q[0].stt) + ' · ' + esc(q[0].size) + '</small></span>›</a>'; }).join('') + '</section>';
      }).join('') + ipoRecHTML() + '<p class="srcline pad">' + srcs(['nse_ipo', 'bse_ipo', 'sebi_ipo', 'ap_desk']) + '</p>';
    }
    return h;
  }
  var MFGOALS = [['🏖️', 'Retirement', [10000, 25, 12]], ['🎓', 'Child’s education', [5000, 15, 12]], ['🏠', 'House down payment', [15000, 7, 10]], ['🌱', 'Grow wealth', [5000, 10, 12]]];
  function sipCalc() {
    var m = store.get('sip', [5000, 10, 12]);
    return '<section class="card"><div class="hd"><h2>Plan a goal</h2><span class="sp"></span><small class="muted">tap one</small></div><div class="goals">' + MFGOALS.map(function (g, i) { var on = g[2].join() === m.join(); return '<button type="button" class="gl' + (on ? ' on' : '') + '" data-goal="' + i + '" aria-pressed="' + on + '"><span aria-hidden="true">' + g[0] + '</span><b>' + g[1] + '</b><small>₹' + num(g[2][0]) + ' a month · ' + g[2][1] + ' yrs</small></button>'; }).join('') + '</div></section>' +
      '<section class="card" id="sipc"><div class="hd"><h2>SIP calculator</h2></div>' +
      [['Monthly SIP', 0, 500, 100000, 500, '₹'], ['For (years)', 1, 1, 40, 1, ''], ['Expected return (% a year)', 2, 4, 20, 0.5, '']].map(function (r) { return '<label class="rng">' + r[0] + ' <b data-rv="' + r[1] + '">' + r[5] + num(m[r[1]], r[1] === 2 ? 1 : 0) + '</b><input type="range" data-sip="' + r[1] + '" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '" value="' + m[r[1]] + '"></label>'; }).join('') +
      '<div class="kv" id="sipOut">' + sipOut(m) + '</div><p class="fine">An estimate only, not a promise of returns.</p></section>';
  }
  function sipOut(m) { var n = m[1] * 12, i = m[2] / 1200, fv = m[0] * ((Math.pow(1 + i, n) - 1) / i) * (1 + i), inv = m[0] * n; return kv('You invest', '₹' + num(inv)) + kv('Estimated value', '₹' + num(fv), 'up') + kv('Estimated gain', '₹' + num(fv - inv)); }
  function ipoRecHTML() {
    var up = AP.ipoRec.filter(function (x) { return x[4] >= x[3]; }).length;
    return '<section class="card"><div class="hd"><h3>Listed IPO track record</h3><span class="sp"></span>' + chip(up + ' of ' + AP.ipoRec.length + ' above issue') + '</div><table class="tbl"><thead><tr><th>IPO</th><th class="r">Our score</th><th class="r">vs issue</th></tr></thead><tbody>' +
      AP.ipoRec.map(function (x) { var g = (x[4] / x[3] - 1) * 100; return '<tr><td>' + esc(x[0]) + '<small class="muted"> · ' + x[1] + '</small></td><td class="r num">' + x[2].toFixed(1) + '</td><td class="r">' + pct(g) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="fine">Every IPO we scored is shown, losses included. Issue price is the upper end of the band; the latest close is from the exchange.</p></section>';
  }
  function ipoReport(i) {
    var x = AP.ipos[i]; if (!x) return markets('invest');
    return pageHead(x.n, x.sec, '#invest/ipo') +
      '<section class="card"><div class="ipr">' + ring(x.sc, true) + '<div><span class="chip ' + (x.st === 'open' ? 'pos' : '') + '">' + esc(x.stt) + '</span><b>AlphaPad score ' + x.sc.toFixed(1) + ' / 10</b><small class="muted">Our in-house rating, set before the issue opens</small></div></div>' +
      '<div class="bars">' + x.parts.map(function (p) { return '<div><span>' + p[0] + '</span><i><em style="width:' + p[1] * 10 + '%"></em></i><b>' + p[1].toFixed(1) + '</b></div>'; }).join('') + '</div></section>' +
      '<section class="card"><div class="kv">' + kv('Issue size', x.size) + kv('Price band', x.band) + kv('Lot', x.lot) + kv('Minimum', x.min) + kv('Subscription', x.sub) + '</div><ol class="ipd">' + x.dates.map(function (d) { return '<li><small>' + d[0] + '</small><b>' + d[1] + '</b></li>'; }).join('') + '</ol></section>' +
      '<section class="card"><h3>What looks good</h3><ul class="dots">' + x.good.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul><h3>What to watch</h3><ul class="dots">' + x.watch.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></section>' +
      '<p class="srcline pad">Facts: ' + srcs(['sebi_ipo', 'nse_ipo']) + '. Score and notes: ' + src('ap_desk', 'AlphaPad research desk') + '. Sample IPO.</p>' + disclaimer;
  }

  /* ================= Ideas ================= */
  var ITABS = [['calls', 'Calls'], ['baskets', 'Baskets'], ['learn', 'Learn'], ['tools', 'Tools']];
  function ideas(sub) {
    sub = sub || 'calls'; var h = SHELL.tabs('ideas', ITABS, sub);
    if (sub === 'calls') {
      mark('calls');
      var C = AP.closed, win = C.filter(function (c) { return c[2] > 0; }).length;
      h += '<section class="card"><div class="hd"><h2>Today’s calls</h2><span class="sp"></span><small class="muted">AlphaPad research desk</small></div>' + AP.calls.map(function (c) {
        return '<div class="call' + (c.lock ? ' lock' : '') + '"><div><b>' + c.s + '</b><small>' + c.k + ' · ' + c.when + '</small></div>' + (c.lock ? '<a class="btn soft s" href="' + AP.dev.calls + '" target="_blank" rel="noopener">🔒 Subscribers</a>' :
          '<div class="kv k4">' + kv(c.side + ' near', '₹' + num(c.en, 1)) + kv('Target', '₹' + num(c.tg)) + kv('Stop', '₹' + num(c.sl)) + kv('Last', '₹' + num(c.ltp, 1)) + '</div>') + '</div>';
      }).join('') + '<a class="btn ghost full" href="' + AP.dev.calls + '" target="_blank" rel="noopener">Open Trade Calls: filters, active, spreads, past ↗</a><p class="srcline">' + src('ap_desk') + '</p></section>' +
        '<section class="card"><div class="hd"><h2>Track record</h2><span class="sp"></span>' + chip(win + ' of ' + C.length + ' hit target or closed in profit') + '</div><table class="tbl"><thead><tr><th>Call</th><th>Type</th><th class="r">Result</th></tr></thead><tbody>' +
        C.map(function (c) { return '<tr><td>' + c[0] + '</td><td class="muted">' + c[1] + ' · ' + c[3] + '</td><td class="r">' + pct(c[2]) + '</td></tr>'; }).join('') +
        '</tbody></table><p class="fine">Last ' + C.length + ' closed calls, losses included. ' + AP.devTotalCalls + ' calls in all on Trade Calls. Past results do not promise future results.</p></section>';
    }
    if (sub === 'learn') {
      var L = learned();
      h += '<p class="muted pad">Three 60-second ideas from today’s market. Tap Got it on each one.</p>' + AP.learn.map(function (l, i) {
        var ok = L.indexOf(i) >= 0;
        return '<section class="card lcard"><span class="eyebrow">' + l.kind + '</span><h2>' + esc(l.t) + '</h2><p>' + esc(l.one) + '</p><p class="eg"><b>Today:</b> ' + esc(l.eg) + '</p><div class="row2 l"><button type="button" class="btn ' + (ok ? 'ghost' : 'primary') + ' s" data-learn="' + i + '"' + (ok ? ' disabled' : '') + '>' + (ok ? '✓ Learned' : 'Got it') + '</button></div><p class="srcline">' + srcs(l.src) + '</p></section>';
      }).join('') + (L.length === 3 ? '<section class="card cta-card"><div><b>All 3 done today</b><small>' + (HIST.ideas + 3) + ' ideas this season</small></div><button type="button" class="btn ghost s" data-share="learning">Share my learning</button></section>' : '') +
        '<a class="btn ghost full" href="' + AP.dev.lms + '" target="_blank" rel="noopener">Full courses on AlphaPad LMS ↗</a>';
    }
    if (sub === 'baskets') h += '<section class="card"><div class="hd"><h2>Research baskets</h2><span class="sp"></span><small class="muted">AlphaPad research desk</small></div><ul class="bkl">' + AP.baskets.map(function (b) {
        var up = !/^[-−]/.test(b.r); return '<li><a href="' + AP.dev.baskets + '" target="_blank" rel="noopener"><span class="bk-ic" aria-hidden="true">' + esc(b.n.charAt(0)) + '</span><span><b>' + esc(b.n) + '</b><small>' + esc(b.m) + '</small></span><span class="r"><b>' + (up ? '▲ ' : '▼ ') + esc(b.r) + '</b><small>' + b.p + '</small></span></a></li>'; }).join('') + '</ul>' +
      '<a class="btn ghost full" href="' + AP.dev.baskets + '" target="_blank" rel="noopener">Open Baskets: invest, follow or build your own ↗</a><p class="srcline">' + src('ap_desk') + ' · returns are past performance of each basket since it was published.</p></section>';
    if (sub === 'tools') h += [['Option Studio', 'Build up to 4-leg strategies with payoff, Greeks and scenarios', AP.dev.option], ['Risk Studio', 'Size a trade to the risk you planned', AP.dev.risk], ['LMS', 'Courses and videos', AP.dev.lms], ['Trade Calls', 'Filters, active calls, spreads and past calls', AP.dev.calls]].map(function (t) {
      return '<a class="card link-card" href="' + t[2] + '" target="_blank" rel="noopener"><div><b>' + t[0] + '</b><small>' + t[1] + '</small></div><span>↗</span></a>'; }).join('') + '<p class="fine pad">These open on dev.alphapad.in as they are today.</p>';
    return pageHead('Ideas', 'Research and learning') + h + disclaimer;
  }

  /* ================= Journal ================= */
  var BROKERS = ['Zerodha', 'Upstox', 'Angel One', 'Dhan', 'Groww', 'ICICI Direct', 'Kotak Securities'];
  var RULES = ['Stop-loss placed before entry', 'Size within planned risk', 'Setup from my playbook', 'No revenge trade', 'Exited as planned'];
  var SETUPS = ['Opening range breakout', 'VWAP pullback', 'Breakout retest', 'Trend continuation', 'Mean reversion'];
  var MOODS = ['Calm', 'Focused', 'Confident', 'Rushed', 'Anxious'];
  var TRADES = [
    ['t1', '12 Nov', 'NIFTY 25300 CE', 'Buy', 75, 96, 118.5], ['t2', '12 Nov', 'SBIN', 'Buy', 120, 804, 811.2], ['t3', '11 Nov', 'HDFCBANK', 'Buy', 60, 1652, 1641],
    ['t4', '11 Nov', 'BANKNIFTY 60500 PE', 'Buy', 35, 210, 162], ['t5', '9 Nov', 'TATAMOTORS', 'Sell', 200, 732, 721.4], ['t6', '6 Nov', 'ICICIBANK', 'Buy', 80, 1288, 1306]
  ].map(function (t) { return { id: t[0], d: t[1], s: t[2], side: t[3], q: t[4], en: t[5], ex: t[6], pnl: Math.round((t[6] - t[5]) * t[4] * (t[3] === 'Sell' ? -1 : 1)) }; });
  var JTABS = [['overview', 'Overview'], ['trades', 'Trades'], ['insights', 'Insights']];
  function journal(sub) {
    sub = sub || 'overview'; var conn = store.get('broker', null);
    if (!conn) return pageHead('Journal', 'Your trades, reviewed against your plan') + '<section class="card empty"><span class="big" aria-hidden="true">📓</span><h2>Connect your broker to start</h2><p class="muted">Read-only: AlphaPad can see your trades, never place or change them. Your trades stay private.</p><button type="button" class="btn primary lg" data-act="connect">Connect broker</button><p class="srcline">' + src('broker') + '</p></section>';
    var h = SHELL.tabs('journal', JTABS, sub), R = reviews(), pend = TRADES.filter(function (t) { return !R[t.id]; });
    var tot = TRADES.reduce(function (a, t) { return a + t.pnl; }, 0), wins = TRADES.filter(function (t) { return t.pnl > 0; }).length;
    if (sub === 'overview') h += '<section class="card"><div class="hd"><h2>This month</h2><span class="sp"></span>' + chip(conn) + '</div><div class="kv k4">' + kv('Trades', TRADES.length) + kv('Win rate', Math.round(wins / TRADES.length * 100) + '%') + kv('Net', (tot >= 0 ? '+₹' : '−₹') + num(Math.abs(tot)), tot >= 0 ? 'up' : 'dn') + kv('Plan score', planScore() == null ? '–' : planScore() + ' / 5') + '</div></section>' +
      equityCal() + '<section class="card"><div class="hd"><h2>To review</h2><span class="sp"></span>' + chip(pend.length) + '</div>' + (pend.length ? pend.slice(0, 3).map(tradeRow).join('') + '<a class="lk" href="#journal/trades">All trades →</a>' : '<p class="muted">All caught up. Nice.</p>') + '</section>';
    if (sub === 'trades') h += '<section class="card"><ul class="trades">' + TRADES.map(tradeRow).join('') + '</ul><p class="srcline">' + src('broker') + '</p></section>';
    if (sub === 'insights') {
      var ps = planScore();
      h += '<section class="card"><div class="hd"><h2>Plan score</h2><span class="sp"></span>' + (ps != null ? '<button type="button" class="lk" data-share="score">Share</button>' : '') + '</div>' + (ps == null ? '<p class="muted">Review a trade to see how well you follow your plan.</p>' :
        '<div class="score"><b>' + ps + '</b><span>/ 5 rules kept on average</span></div><div class="bars">' + RULES.map(function (r, i) { var n = Object.keys(R).filter(function (k) { return R[k].rules.indexOf(i) >= 0; }).length, all = Object.keys(R).length; return '<div><span>' + r + '</span><i><em style="width:' + (n / all * 100) + '%"></em></i><b>' + n + '/' + all + '</b></div>'; }).join('') + '</div>') + '</section>' +
        '<section class="card"><div class="hd"><h2>By mood</h2></div>' + moodTable(R) + '</section><p class="fine pad">Habits and plan only. Shared cards never show profit or loss.</p>';
    }
    return pageHead('Journal', 'Your trades, reviewed against your plan') + h;
  }
  function equityCal() {
    var T = TRADES.slice().reverse(), run = 0, pts = [0].concat(T.map(function (t) { return run += t.pnl; })), byDay = {};
    TRADES.forEach(function (t) { var d = +t.d.split(' ')[0]; byDay[d] = (byDay[d] || 0) + t.pnl; });
    var cells = [], first = 0; /* 1 Nov 2026 is a Sunday */
    for (var i = 0; i < first; i++) cells.push('<span></span>');
    for (var d = 1; d <= 30; d++) { var v = byDay[d], wd = (first + d - 1) % 7; cells.push('<span class="cd' + (wd === 0 || wd === 6 ? ' we' : '') + (d === 12 ? ' today' : '') + (v == null ? '' : v >= 0 ? ' gain' : ' loss') + '"' + (v == null ? '' : ' title="' + d + ' Nov: ' + (v >= 0 ? '+₹' : '−₹') + num(Math.abs(v)) + '"') + '><b>' + d + '</b>' + (v == null ? '' : '<i aria-hidden="true"></i>') + '</span>'); }
    return '<section class="card"><div class="hd"><h2>Equity curve</h2><span class="sp"></span><small class="muted">running P&amp;L, this month</small></div><div class="eq">' + spark(pts, 600, 90) + '</div></section>' +
      '<section class="card"><div class="hd"><h2>November</h2><span class="sp"></span><small class="muted">days you traded</small></div><div class="cal"><small>S</small><small>M</small><small>T</small><small>W</small><small>T</small><small>F</small><small>S</small>' + cells.join('') + '</div><p class="fine"><span class="lg gain"></span> day in profit <span class="lg loss"></span> day at a loss. Private to you.</p></section>';
  }
  function planScore() { var R = reviews(), k = Object.keys(R); if (!k.length) return null; return (k.reduce(function (a, x) { return a + R[x].rules.length; }, 0) / k.length).toFixed(1); }
  function moodTable(R) {
    var rows = MOODS.map(function (m) { var ids = Object.keys(R).filter(function (k) { return R[k].mood === m; }); if (!ids.length) return ''; var w = ids.filter(function (id) { return TRADES.filter(function (t) { return t.id === id; })[0].pnl > 0; }).length; return '<tr><td>' + m + '</td><td class="r">' + ids.length + '</td><td class="r">' + Math.round(w / ids.length * 100) + '%</td></tr>'; }).join('');
    return rows ? '<table class="tbl"><thead><tr><th>Mood</th><th class="r">Trades</th><th class="r">Win rate</th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="muted">Pick a mood when you review a trade.</p>';
  }
  function tradeRow(t) {
    var r = reviews()[t.id];
    return '<li class="trade"><div><b>' + esc(t.s) + '</b><small>' + t.d + ' · ' + t.side + ' ' + t.q + ' @ ₹' + num(t.en, 1) + ' → ₹' + num(t.ex, 1) + '</small></div><b class="' + (t.pnl >= 0 ? 'up' : 'dn') + '">' + (t.pnl >= 0 ? '+₹' : '−₹') + num(Math.abs(t.pnl)) + '</b>' +
      (r ? chip(r.rules.length + '/5 rules', r.rules.length === 5 ? 'pos' : '') : '<button type="button" class="btn soft s" data-review="' + t.id + '">Review</button>') + '</li>';
  }
  function reviewSheet(id) {
    var t = TRADES.filter(function (x) { return x.id === id; })[0];
    sheet('Review ' + t.s, '<form id="fRev" data-id="' + id + '" class="form"><p class="muted">' + t.d + ' · ' + t.side + ' ' + t.q + ' @ ₹' + num(t.en, 1) + ' → ₹' + num(t.ex, 1) + '</p>' +
      '<fieldset><legend>Setup</legend><div class="opts sm">' + SETUPS.map(function (s, i) { return '<label class="opt"><input type="radio" name="setup" value="' + i + '"' + (i ? '' : ' checked') + '>' + s + '</label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>How did you feel?</legend><div class="opts sm">' + MOODS.map(function (s, i) { return '<label class="opt"><input type="radio" name="mood" value="' + s + '"' + (i ? '' : ' checked') + '>' + s + '</label>'; }).join('') + '</div></fieldset>' +
      '<fieldset><legend>Plan rules you kept</legend>' + RULES.map(function (r, i) { return '<label class="chk"><input type="checkbox" name="rule" value="' + i + '"> ' + r + '</label>'; }).join('') + '</fieldset>' +
      '<button class="btn primary full lg">Save review</button></form>');
  }
  function connectSheet() {
    sheet('Connect your broker', '<p class="muted">Pick your broker. You will sign in on the broker’s own page and allow read-only access. AlphaPad never sees your password.</p><div class="opts">' +
      BROKERS.map(function (b) { return '<button type="button" class="opt" data-broker="' + b + '">' + b + '</button>'; }).join('') + '</div><p class="fine">Prototype: no real sign-in happens; sample trades are loaded.</p>');
  }

  /* ================= You: profile, rewards, badges, share ================= */
  function you() {
    var u = user() || {}, nm = u.name || 'Trader', ti = tier(season());
    return pageHead('You', '') +
      '<section class="card prof"><span class="av" aria-hidden="true">' + esc(nm.charAt(0).toUpperCase()) + '</span><div><b>' + esc(nm) + '</b><small>+91 ' + esc(u.phone || '') + ' · ' + TIERS[ti][0] + ' this season</small><button type="button" class="lk" data-share="profile">Share my profile</button></div></section>' +
      '<a class="card link-card" href="#rewards"><div><b>🔥 ' + streak() + '-day streak · ⭐ ' + season() + ' pts</b><small>🎁 ' + freeDays() + ' free days · rank #' + rank() + ' this season</small></div><span>›</span></a>' +
      '<section class="card"><div class="hd"><h2>Badges</h2><span class="sp"></span>' + chip(BADGES.filter(got).length + ' of ' + BADGES.length) + '</div>' + badgeGrid() + '</section>' +
      '<section class="card"><div class="hd"><h2>Your morning</h2></div><p class="muted">Checklist: ' + goals().map(function (g) { return GOALS[g][0]; }).join(', ') + '.</p><button type="button" class="btn ghost s" data-act="edit-goals">Change what my morning covers</button></section>' +
      '<section class="card"><div class="hd"><h2>Account on AlphaPad</h2></div>' + [['Account and verification', 'KYC and e-sign'], ['Subscription', 'Plan and renewal'], ['Alerts', 'Telegram alerts'], ['FAQ and videos', 'Help']].map(function (x) {
        return '<a class="lrow" href="' + AP.dev.profile + '" target="_blank" rel="noopener"><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span>↗</a>'; }).join('') +
      '<a class="lrow" href="#sources"><span><b>Data sources</b><small>Where every number comes from</small></span>›</a>' +
      '<button type="button" class="lrow" data-act="theme"><span><b>Theme</b><small>' + themeName() + '</small></span>›</button>' +
      '<a class="lrow" href="mailto:support@alphapad.in"><span><b>Contact support</b><small>We reply within a working day</small></span>›</a>' +
      '<button type="button" class="lrow" data-act="logout"><span><b>Log out</b></span>›</button></section>' + disclaimer;
  }
  function badgeGrid() {
    return '<div class="bdg">' + BADGES.map(function (b) { var p = b[4](), g = p[0] >= p[1]; return '<button type="button" class="bd' + (g ? ' got' : '') + '" data-badge="' + b[0] + '"><span aria-hidden="true">' + b[1] + '</span><b>' + b[2] + '</b>' + (g ? '<small>Earned</small>' : '<i><em style="width:' + (p[0] / p[1] * 100) + '%"></em></i>') + '</button>'; }).join('') + '</div>';
  }
  function rewards() {
    var v = season(), ti = tier(v), nx = ti > 0 ? TIERS[ti - 1] : null, n = freeDays();
    var stops = [[2, '2 days'], [5, '5 days'], [7, 'Week free']];
    return pageHead('Streak and rewards', 'Points for habits, never for profit', '#you') +
      morningCard() +
      '<section class="card"><div class="hd"><h2>Free days</h2><span class="sp"></span><small class="muted">Renews 2 Dec</small></div><div class="score"><b>' + n + '</b><span>free days earned this month, up to ' + FD_MAX + '</span></div><div class="bar"><i style="width:' + (n / FD_MAX * 100) + '%"></i></div><div class="stops">' + stops.map(function (s) { return '<span class="' + (n >= s[0] ? 'on' : '') + '">' + s[1] + '</span>'; }).join('') + '</div>' +
      '<ul class="lst">' + freeLog().map(function (x) { return '<li><span><b>' + esc(x[0]) + '</b><small>' + esc(x[2]) + '</small></span><b>+' + x[1] + '</b></li>'; }).join('') + '</ul><p class="fine">Free days are added to next month’s subscription when you renew, and lapse if you don’t renew.</p></section>' +
      '<section class="card"><div class="hd"><h2>November season</h2><span class="sp"></span><small class="muted">18 days left</small></div><div class="score"><b>' + v + '</b><span>points · #' + rank() + ' of 1,284 · ' + TIERS[ti][0] + '</span></div>' +
      (nx ? '<div class="bar"><i style="width:' + ((v - TIERS[ti][1]) / (nx[1] - TIERS[ti][1]) * 100).toFixed(0) + '%"></i></div><p class="muted">' + (nx[1] - v) + ' points to ' + nx[0] + '</p>' : '<p class="muted">Top tier. Everyone in Gold is named on the board.</p>') +
      '<ul class="lst"><li><span><b>Before today</b><small>1–11 Nov</small></span><b>' + HIST.season + '</b></li>' + seasonToday().map(function (x) { return '<li><span><b>' + esc(x[0]) + '</b><small>Today</small></span><b>+' + x[1] + '</b></li>'; }).join('') + '</ul>' +
      '<p class="fine">+10 full morning · +5 each trade reviewed · +5 each idea learned · +5 each trade on plan. Resets on 1 Dec; badges and free days stay.</p><button type="button" class="btn ghost full" data-act="board">See the leaderboard</button></section>' +
      '<section class="card"><span class="eyebrow">Monday shoutout · ' + AP.shout.week + '</span><h2>' + AP.shout.cat + '</h2><p class="muted">' + AP.shout.why + '</p><div class="names">' + AP.shout.names.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '<span>+' + AP.shout.more + ' more</span></div>' +
      '<p class="muted"><b>Next Monday, 16 Nov: Most improved.</b> Beat last week’s points to be named.</p><h3>Hall of Fame</h3><ul class="lst">' + AP.hof.map(function (h) { return '<li><span><b>👑 ' + esc(h[0]) + '</b><small>' + h[1] + ' · ' + h[2] + '</small></span></li>'; }).join('') + '</ul><p class="fine">Anyone featured rests for 4 weeks so new names get a turn.</p></section>' +
      '<section class="card"><div class="hd"><h2>Badges</h2></div>' + badgeGrid() + '</section><p class="srcline pad">' + src('first') + '</p>';
  }
  function boardSheet() {
    var v = season(), all = AP.board.concat([['You', v]]).sort(function (a, b) { return b[1] - a[1]; });
    sheet('Leaderboard · November season', TIERS.map(function (t, i) {
      var L = all.filter(function (x) { return tier(x[1]) === i; }); if (!L.length) return '';
      return '<h3>' + t[0] + ' <small class="muted">' + t[1] + '+ pts</small></h3><ul class="lst">' + L.map(function (x) { return '<li class="' + (x[0] === 'You' ? 'me' : '') + '"><span><b>' + esc(x[0]) + '</b></span><b>' + x[1] + '</b></li>'; }).join('') + '</ul>';
    }).join('') + '<p class="fine">Names show as each person sets them. Points come from habits only.</p>');
  }
  function badgeSheet(id) {
    var b = BADGES.filter(function (x) { return x[0] === id; })[0], p = b[4](), g = p[0] >= p[1];
    sheet(b[2], '<div class="bd-big">' + b[1] + '</div><p><b>' + esc(b[3]) + '</b></p><p class="muted">' + (g ? 'Earned.' : p[0] + ' of ' + p[1] + ' so far.') + (b[5] ? ' Adds ' + b[5] + ' free day' + (b[5] > 1 ? 's' : '') + '.' : '') + '</p>' + (g ? '<button type="button" class="btn primary full" data-share="badge:' + id + '">Share this badge</button>' : ''));
  }

  /* ---------- share cards: habits only ---------- */
  function shareSheet(kind) {
    var u = user() || {}, nm = u.name || 'Trader';
    var cap = {
      profile: nm + ' is on a ' + streak() + '-day market-morning streak on AlphaPad. alphapad.in',
      learning: 'Learned ' + (HIST.ideas + learned().length) + ' market ideas this season on AlphaPad. alphapad.in',
      score: 'Kept my trading plan ' + planScore() + ' out of 5 this month. Habits over hype. alphapad.in'
    }[kind] || ('Earned a badge on AlphaPad. alphapad.in');
    sheet('Share', '<canvas id="shCv" width="1080" height="1350" class="shcv" aria-label="Share card preview"></canvas><label>Caption<textarea id="shCap" rows="3">' + esc(cap) + '</textarea></label><div class="row2"><button type="button" class="btn ghost" data-act="sh-save">Save image</button><button type="button" class="btn primary" data-act="sh-go">Share</button></div><p class="fine">Cards show habits only: never profit, loss, returns or calls.</p>');
    drawCard($('#shCv'), kind, nm);
  }
  function drawCard(cv, kind, nm) {
    var c = cv.getContext('2d'), W = 1080, H = 1350;
    var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#101827'); g.addColorStop(1, '#1D2432'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#3F5BD9'; c.beginPath(); c.arc(W - 120, 140, 260, 0, 7); c.globalAlpha = .18; c.fill(); c.globalAlpha = 1;
    c.fillStyle = '#F8FAFC'; c.font = '600 44px Inter, system-ui, sans-serif'; c.fillText('AlphaPad', 90, 140);
    c.fillStyle = '#8793A5'; c.font = '600 30px Inter, system-ui, sans-serif'; c.fillText(kind === 'score' ? 'TRADING PLAN SCORE' : kind === 'learning' ? 'LEARNING' : kind.indexOf('badge') === 0 ? 'BADGE EARNED' : 'MARKET MORNINGS', 90, 330);
    var big, line;
    if (kind === 'score') { big = planScore() + ' / 5'; line = 'plan rules kept on average'; }
    else if (kind === 'learning') { big = String(HIST.ideas + learned().length); line = 'market ideas learned this season'; }
    else if (kind.indexOf('badge') === 0) { var b = BADGES.filter(function (x) { return 'badge:' + x[0] === kind; })[0]; big = b[1] + ' ' + b[2]; line = b[3]; }
    else { big = streak() + ' days'; line = 'market-morning streak'; }
    c.fillStyle = '#F8FAFC'; c.font = '700 ' + (big.length > 9 ? 110 : 190) + 'px Inter, system-ui, sans-serif'; c.fillText(big, 90, 560);
    c.fillStyle = '#CBD5E1'; c.font = '400 48px Inter, system-ui, sans-serif'; c.fillText(line, 90, 650);
    c.fillStyle = '#00C99A'; c.fillRect(90, 760, 120, 8);
    c.fillStyle = '#CBD5E1'; c.font = '500 40px Inter, system-ui, sans-serif'; c.fillText(nm, 90, 860);
    c.fillStyle = '#8793A5'; c.font = '400 34px Inter, system-ui, sans-serif'; c.fillText(BADGES.filter(got).length + ' badges · ' + TIERS[tier(season())][0] + ' this season', 90, 920);
    c.fillStyle = '#63758F'; c.font = '400 30px Inter, system-ui, sans-serif'; c.fillText('alphapad.in · habits, not tips', 90, H - 90);
  }
  function shareGo(save) {
    var cv = $('#shCv'), cap = $('#shCap').value;
    try { navigator.clipboard && navigator.clipboard.writeText(cap); } catch (e) {}
    cv.toBlob(function (b) {
      var f = new File([b], 'alphapad.png', { type: 'image/png' });
      if (!save && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: cap }).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'alphapad.png'; a.click(); toast('Image saved, caption copied');
    });
  }

  /* ================= Sources ================= */
  function sources(key) {
    var groups = [['Exchanges', ['NSE', 'BSE', 'MCX']], ['Regulators and government', ['SEBI', 'RBI', 'MoSPI', 'AMFI']], ['AlphaPad', ['AlphaPad']], ['Your own data', ['You']]];
    var used = {
      nse_idx: 'Ticker, Today tiles and sparklines, brief, Markets → Indices, Learn', nse_vix: 'Today tiles, Markets, Learn', bse_idx: 'Today tiles, Markets', nse_fiidii: 'Brief story 1, tiles, Markets', nse_poi: 'Brief story 2, F&O, Learn',
      nse_fobhav: 'Markets → F&O levels and OI chart, Today expiry tile', nse_ann: 'Quick hits, Markets → Filings', bse_ann: 'Quick hits, Filings backup', nse_circ: 'Quick hits (rule changes)', nse_hol: 'Today timeline, key dates', bse_exp: 'Today timeline, key dates',
      mcx: 'Ticker, Markets → Commodities, brief story 5', rbi: 'Key dates (policy)', mospi: 'Key dates (CPI, GDP)', sebi_ipo: 'IPO reports', nse_ipo: 'IPO dates and subscription', bse_ipo: 'IPO backup', amfi: 'Mutual fund returns', sebi_edu: 'Learn definitions',
      ap_desk: 'Trade calls, Ideas → Baskets, IPO score', ap_ed: 'Brief text, Listen script, Learn', first: 'Streak, badges, season, free days, share cards', broker: 'Journal: trades, equity curve, calendar'
    };
    return pageHead('Data sources', 'Every number in AlphaPad comes from one of these. No broker notes, news sites or blogs.', user() ? '#you' : '#') +
      '<section class="card"><p>Market facts come only from <b>exchanges</b> (NSE, BSE, MCX), <b>regulators</b> (SEBI, AMFI) and <b>government</b> (RBI, MoSPI). The AlphaPad desks turn them into plain language and label their own research. When a source is late or missing, the card says so instead of filling the gap from elsewhere.</p></section>' +
      groups.map(function (g) {
        var keys = Object.keys(SOURCES).filter(function (k) { return g[1].indexOf(SOURCES[k].org) >= 0; });
        return '<section class="card"><div class="hd"><h2>' + g[0] + '</h2></div><table class="tbl src-t"><thead><tr><th>Source</th><th>What we take</th><th>Updated</th><th>Used in</th></tr></thead><tbody>' + keys.map(function (k) {
          var s = SOURCES[k]; return '<tr id="src-' + k + '" class="' + (k === key ? 'hl' : '') + '"><td><b>' + s.org + '</b><br>' + (s.url ? '<a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.name) + ' ↗</a>' : esc(s.name)) + '</td><td>' + esc(s.what) + '</td><td>' + esc(s.when) + '</td><td class="muted">' + esc(used[k] || '') + '</td></tr>';
        }).join('') + '</tbody></table></section>';
      }).join('') + '<p class="fine pad">Prototype: market data is a snapshot of the ' + AP.edition.of + '; IPOs are sample issues. In the live app each card shows the time its source last updated.</p>';
  }

  /* ================= theme ================= */
  function themeName() { return { light: 'Light', dark: 'Dark', system: 'System' }[store.get('theme', 'light')]; }
  function applyTheme() { var t = store.get('theme', 'light'); if (t === 'system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t); }
  applyTheme();

  /* ================= router ================= */
  /* hand over to the app: the earlier AlphaPad UI reads its own profile keys */
  function goApp() {
    var a = prof() || {}, pre = a.exp === 'new' || a.what === 'explore' ? 'learner' : a.what === 'fo' ? 'options' : a.what === 'swing' ? 'picker' : a.what === 'long' ? 'investor' : 'basic';
    var want = (a.goals || [])[0], u = user() || {};
    try {
      localStorage.setItem('ap-profile', JSON.stringify({ preset: pre, answers: { exp: a.exp, what: a.what, goals: a.goals || [], want: want === 'journal' ? 'track' : want === 'calls' ? 'ideas' : want || 'learn' }, at: Date.now() }));
      if (u.name) localStorage.setItem('ap-share-name', JSON.stringify(u.name));
    } catch (e) {}
    location.replace(SHELL.app);
  }
  function route() { var h = location.hash.replace(/^#\/?/, '').split('/'); return { a: h[0] || '', b: h[1] || '', c: h[2] || '' }; }
  var PUBLIC = { '': 1, signup: 1, login: 1, otp: 1, sources: 1 };
  function render() {
    var r = route(), u = user(), p = prof(), html, nav = '';
    if (!u && !PUBLIC[r.a]) { location.replace('#'); return; }
    if (u && !p && r.a !== 'setup' && r.a !== 'sources') { location.replace('#setup'); return; }
    if (u && p && r.a !== 'sources') { goApp(); return; }
    switch (r.a) {
      case '': html = landing(); break;
      case 'signup': case 'login': case 'otp': html = authPage(r.a); break;
      case 'setup': html = setup(); break;
      case 'today': html = today(); nav = 'today'; break;
      case 'brief': html = briefFull(); nav = 'today'; break;
      case 'listen': html = listen(); nav = 'today'; break;
      case 'markets': html = markets(r.b); nav = 'markets'; break;
      case 'ipo': html = ipoReport(+r.b); nav = AP.ipos[+r.b] ? 'ipos' : 'markets'; break;
      case 'invest': store.set('inv', r.b === 'ipo' ? 'ipo' : 'mf'); html = pageHead(r.b === 'ipo' ? 'IPOs' : 'Mutual funds', r.b === 'ipo' ? 'Every IPO with the AlphaPad score' : 'Top funds, goals and a SIP calculator') + investHTML() + disclaimer; nav = r.b === 'ipo' ? 'ipos' : 'funds'; break;
      case 'ideas': html = ideas(r.b); nav = 'ideas'; break;
      case 'journal': html = journal(r.b); nav = 'journal'; break;
      case 'you': html = you(); nav = 'you'; break;
      case 'rewards': html = rewards(); nav = 'rewards'; break;
      case 'sources': html = sources(r.b); nav = u && p ? 'you' : ''; break;
      default: location.replace(u ? '#today' : '#'); return;
    }
    SHELL.mount(html, nav, !!(u && p) && nav !== '');
    if (r.a === 'sources' && r.b) { var t = document.getElementById('src-' + r.b); if (t) t.scrollIntoView({ block: 'center' }); } else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { closeSheet(); render(); });

  /* ================= events ================= */
  document.addEventListener('submit', function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === 'fAuth') { var ph = f.phone.value.trim(); if (!/^[6-9]\d{9}$/.test(ph)) { toast('Enter a 10-digit mobile number'); return; } store.set('pending', { phone: ph, name: f.name ? f.name.value.trim() : '', mode: f.dataset.mode }); location.hash = '#otp'; }
    if (f.id === 'fOtp') {
      if (!/^\d{6}$/.test(f.otp.value)) { toast('Enter the 6-digit code'); return; }
      var p = store.get('pending', {}), old = store.get('known', {});
      store.set('user', { phone: p.phone, name: p.name || (old[p.phone] || {}).name || '' }); store.del('pending');
      if (old[p.phone] && old[p.phone].profile) store.set('profile', old[p.phone].profile);
      if (store.get('profile', null)) goApp(); else location.hash = '#setup';
    }
    if (f.id === 'fRev') {
      var R = reviews(); R[f.dataset.id] = { setup: +f.setup.value, mood: f.mood.value, rules: $$('input[name=rule]:checked', f).map(function (x) { return +x.value; }) };
      store.set('reviews', R); closeSheet(); mark('journal'); toast('Review saved · +5 points'); render();
    }
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act],[data-opt],[data-learn],[data-review],[data-broker],[data-badge],[data-share],[data-inv],[data-ch],[data-goal]'); if (!t) return;
    var a = t.dataset.act;
    if (t.dataset.opt) {
      var d = store.get('setupDraft', { step: 0, answers: {} }), q = OQ[d.step];
      if (q.multi) { var cur = d.answers[q.k] || [], i = cur.indexOf(t.dataset.opt); if (i >= 0) cur.splice(i, 1); else if (cur.length < q.multi) cur.push(t.dataset.opt); else toast('Pick up to 3'); d.answers[q.k] = cur; }
      else d.answers[q.k] = t.dataset.opt;
      store.set('setupDraft', d); render(); return;
    }
    if (a === 'setup-back') { var d1 = store.get('setupDraft', { step: 0, answers: {} }); d1.step = Math.max(0, d1.step - 1); store.set('setupDraft', d1); render(); }
    if (a === 'setup-next') {
      var d2 = store.get('setupDraft', { step: 0, answers: {} });
      if (d2.step < 2) { d2.step++; store.set('setupDraft', d2); render(); }
      else { store.set('profile', d2.answers); store.del('setupDraft'); var u = user(), k = store.get('known', {}); k[u.phone] = { name: u.name, profile: d2.answers }; store.set('known', k); goApp(); }
    }
    if (a === 'edit-goals') { store.set('setupDraft', { step: 2, answers: prof() }); store.del('profile'); location.hash = '#setup'; }
    if (a === 'logout') { store.del('user'); store.del('profile'); location.hash = '#'; }
    if (a === 'theme') { var n = { light: 'dark', dark: 'system', system: 'light' }[store.get('theme', 'light')]; store.set('theme', n); applyTheme(); render(); }
    if (a === 'play') { if (tts.on) { tts.on = false; if (window.speechSynthesis) speechSynthesis.cancel(); if (route().a === 'listen') render(); else syncPlay(); } else speak(Math.max(0, tts.i)); }
    if (a === 'next') speak(tts.i + 1);
    if (t.dataset.ch) speak(+t.dataset.ch);
    if (a === 'connect') connectSheet();
    if (t.dataset.broker) { store.set('broker', t.dataset.broker); closeSheet(); toast(t.dataset.broker + ' connected, read-only · ' + TRADES.length + ' trades fetched'); render(); }
    if (t.dataset.review) reviewSheet(t.dataset.review);
    if (t.dataset.learn) { var L = store.get('learned', { d: TODAY, ids: [] }); if (L.d !== TODAY) L = { d: TODAY, ids: [] }; if (L.ids.indexOf(+t.dataset.learn) < 0) L.ids.push(+t.dataset.learn); store.set('learned', L); if (L.ids.length === 3) mark('learn'); render(); }
    if (a === 'board') boardSheet();
    if (t.dataset.badge) badgeSheet(t.dataset.badge);
    if (t.dataset.share) shareSheet(t.dataset.share);
    if (a === 'sh-go') shareGo(false);
    if (a === 'sh-save') shareGo(true);
    if (t.dataset.inv) { store.set('inv', t.dataset.inv); if (route().a === 'invest') location.hash = '#invest/' + t.dataset.inv; else render(); }
    if (t.dataset.goal) { store.set('sip', MFGOALS[+t.dataset.goal][2].slice()); render(); }
  });
  document.addEventListener('input', function (e) {
    var f = e.target; if (!f.dataset || f.dataset.sip == null) return;
    var m = store.get('sip', [5000, 10, 12]); m[+f.dataset.sip] = +f.value; store.set('sip', m);
    $('[data-rv="' + f.dataset.sip + '"]').textContent = (f.dataset.sip === '0' ? '₹' : '') + num(f.value, f.dataset.sip === '2' ? 1 : 0); $('#sipOut').innerHTML = sipOut(m);
  });

  var WORD = '<span class="wm" aria-label="AlphaPad"><span class="wa">α</span>lpha<span class="wp">Pad</span></span>';
  var LOGO = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--action-primary)"/><path d="M9 22l5-12h4l5 12h-3.6l-1-2.6h-5l-1 2.6zm5.4-5.4h3.2L16 12.3z" fill="#fff"/></svg>';
  window.APV1 = { render: render, morningCard: morningCard, goals: goals, GOALS: GOALS, isDone: isDone, streak: streak, season: season, freeDays: freeDays, user: user, LOGO: LOGO, WORD: WORD, esc: esc, src: src, chip: chip, ticker: ticker, miniPlayer: miniPlayer, route: route, rank: rank };
  window.addEventListener('DOMContentLoaded', render);
})();
