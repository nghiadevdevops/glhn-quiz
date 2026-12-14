(function () {
  'use strict';

  var QS = window.QUESTIONS || [];
  var app = document.getElementById('app');
  var KEY = 'glhn.quiz.v1';
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  var store = load();
  var view = 'home';
  var quiz = null;

  /* ---------- lưu trữ ---------- */
  function defaults() {
    return { settings: { count: 'all', scope: 'all' }, stats: {}, best: null, runs: 0 };
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || '{}');
      var d = defaults();
      return {
        settings: Object.assign(d.settings, s.settings || {}),
        stats: s.stats || {},
        best: typeof s.best === 'number' ? s.best : null,
        runs: s.runs || 0,
      };
    } catch (e) {
      return defaults();
    }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* bỏ qua */ }
  }

  /* ---------- tiện ích ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  }
  function tags(q) {
    var h = '';
    if (q.star) h += '<span class="tag star" title="Câu có dấu **** trên tờ giấy">★ Quan trọng</span>';
    if (q.essay) h += '<span class="tag essay">Tự luận</span>';
    if (q.ref) h += '<span class="tag ref" title="Tờ giấy không ghi đáp án – đáp án tham khảo">tham khảo</span>';
    return h;
  }
  function noteHtml(q, cls) {
    return q.note ? '<p class="' + (cls || 'note') + '">' + esc(q.note) + '</p>' : '';
  }
  function byN(n) {
    for (var i = 0; i < QS.length; i++) if (QS[i].n === n) return QS[i];
    return null;
  }
  function wrongSet() {
    return QS.filter(function (q) { var s = store.stats[q.n]; return s && s.last === 0; });
  }
  function poolFor(scope) {
    if (scope === 'star') return QS.filter(function (q) { return q.star; });
    if (scope === 'wrong') return wrongSet();
    return QS.slice();
  }
  function chip(name, val, label, cur, disabled) {
    return '<label class="chip"><input type="radio" name="' + name + '" value="' + val + '"' +
      (cur === val ? ' checked' : '') + (disabled ? ' disabled' : '') + '><span>' + label + '</span></label>';
  }

  /* ---------- trang chủ ---------- */
  function home() {
    view = 'home';
    quiz = null;
    var s = store.settings;
    var wrongN = wrongSet().length;
    var starN = poolFor('star').length;
    if (s.scope === 'wrong' && !wrongN) s.scope = 'all';

    app.innerHTML =
      '<section class="card hero">' +
        '<div class="cross" aria-hidden="true">✝</div>' +
        '<h1>Trắc nghiệm Giáo lý Hôn nhân</h1>' +
        '<p class="sub">' + QS.length + ' câu hỏi · thứ tự câu hỏi và đáp án được xáo ngẫu nhiên mỗi lần làm</p>' +
      '</section>' +
      '<form class="card" id="setup">' +
        '<fieldset><legend>Phạm vi</legend><div class="chips">' +
          chip('scope', 'all', 'Tất cả (' + QS.length + ')', s.scope) +
          chip('scope', 'star', '★ Quan trọng (' + starN + ')', s.scope) +
          chip('scope', 'wrong', 'Câu làm sai gần nhất (' + wrongN + ')', s.scope, !wrongN) +
        '</div></fieldset>' +
        '<fieldset><legend>Số câu mỗi lượt</legend><div class="chips">' +
          chip('count', '10', '10 câu', s.count) +
          chip('count', '20', '20 câu', s.count) +
          chip('count', 'all', 'Hết phạm vi', s.count) +
        '</div><p class="hint">Phạm vi ít câu hơn số đã chọn thì làm hết phạm vi.</p></fieldset>' +
        '<div class="row">' +
          '<button class="btn primary grow" type="submit">Bắt đầu làm bài</button>' +
          '<button class="btn" type="button" data-act="review">Xem đáp án / ôn tập</button>' +
        '</div>' +
        (store.runs ? '<p class="hint">Đã làm ' + store.runs + ' lượt · điểm cao nhất ' + store.best + '%</p>' : '') +
      '</form>';

    var form = document.getElementById('setup');
    form.addEventListener('change', function (e) {
      if (e.target.name === 'scope' || e.target.name === 'count') {
        store.settings[e.target.name] = e.target.value;
        save();
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      start(poolFor(store.settings.scope));
    });
  }

  /* ---------- làm bài ---------- */
  function start(pool, all) {
    if (!pool.length) { home(); return; }
    var c = store.settings.count;
    var n = all || c === 'all' ? pool.length : Math.min(pool.length, parseInt(c, 10) || pool.length);
    var list = shuffle(pool).slice(0, n).map(function (q) {
      var opts = [{ t: q.a, ok: true }].concat(q.w.map(function (t) { return { t: t, ok: false }; }));
      return { q: q, opts: shuffle(opts), pick: null };
    });
    quiz = { list: list, i: 0, ok: 0, bad: 0 };
    view = 'quiz';
    renderQ();
    window.scrollTo(0, 0);
  }

  function optClass(it, o, k) {
    if (it.pick === null) return '';
    if (o.ok) return ' correct';
    if (k === it.pick) return ' wrong';
    return ' dim';
  }

  function renderQ() {
    var it = quiz.list[quiz.i];
    var q = it.q;
    var total = quiz.list.length;
    var answered = it.pick !== null;
    var done = quiz.i + (answered ? 1 : 0);
    var fb = '';
    if (answered) {
      var ok = it.opts[it.pick].ok;
      fb = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
        '<strong>' + (ok ? 'Chính xác!' : 'Chưa đúng.') + '</strong>' +
        (ok ? '' : 'Đáp án đúng: ' + esc(q.a)) +
        (q.note ? '<div class="note">' + esc(q.note) + '</div>' : '') +
      '</div>';
    }

    app.innerHTML =
      '<div class="topbar">' +
        '<button class="btn link" data-act="home">← Thoát</button>' +
        '<span class="count">Câu ' + (quiz.i + 1) + '/' + total + '</span>' +
        '<span class="okc" title="Số câu đúng">✔ ' + quiz.ok + '</span>' +
        '<span class="badc" title="Số câu sai">✘ ' + quiz.bad + '</span>' +
      '</div>' +
      '<div class="progress" aria-hidden="true"><i style="width:' + (done / total * 100) + '%"></i></div>' +
      '<section class="card">' +
        '<div class="meta"><span class="num">Câu ' + q.n + '</span>' + tags(q) + '</div>' +
        '<h2>' + esc(q.q) + '</h2>' +
        '<div class="opts" role="group" aria-label="Các phương án trả lời">' +
          it.opts.map(function (o, k) {
            return '<button type="button" class="opt' + optClass(it, o, k) + '" data-k="' + k + '"' +
              (answered ? ' disabled' : '') + '><b>' + LETTERS[k] + '</b><span>' + esc(o.t) + '</span></button>';
          }).join('') +
        '</div>' +
        fb +
        '<div class="row end next-row">' +
          (answered
            ? '<button type="button" class="btn primary" data-act="next" id="nextBtn">' +
                (quiz.i + 1 < total ? 'Câu tiếp →' : 'Xem kết quả') + '</button>'
            : '<span class="keys">Phím tắt: 1–4 hoặc A–D để chọn · Enter để qua câu</span>') +
        '</div>' +
      '</section>';

    if (answered) {
      var nb = document.getElementById('nextBtn');
      if (nb) nb.focus();
    }
  }

  function choose(k) {
    var it = quiz.list[quiz.i];
    if (it.pick !== null) return;
    it.pick = k;
    var ok = it.opts[k].ok;
    if (ok) quiz.ok++; else quiz.bad++;
    var s = store.stats[it.q.n] || (store.stats[it.q.n] = { r: 0, w: 0, last: null });
    if (ok) s.r++; else s.w++;
    s.last = ok ? 1 : 0;
    save();
    renderQ();
  }

  function next() {
    if (!quiz) return;
    quiz.i++;
    if (quiz.i >= quiz.list.length) result();
    else renderQ();
    window.scrollTo(0, 0);
  }

  /* ---------- kết quả ---------- */
  function result() {
    view = 'result';
    var total = quiz.list.length;
    var pct = Math.round(quiz.ok / total * 100);
    store.runs++;
    store.best = Math.max(store.best || 0, pct);
    save();
    var wrongs = quiz.list.filter(function (it) { return !it.opts[it.pick].ok; });
    quiz.wrongs = wrongs.map(function (it) { return it.q; });

    var verdict = pct === 100 ? 'Tuyệt vời, bạn đã thuộc hết!'
      : pct >= 80 ? 'Rất tốt — ôn lại vài câu sai là chắc chắn.'
      : pct >= 50 ? 'Khá ổn, cần ôn thêm một chút.'
      : 'Cần ôn thêm — thử mục “Xem đáp án / ôn tập” trước nhé.';

    app.innerHTML =
      '<section class="card hero">' +
        '<div class="score-big">' + quiz.ok + '/' + total + '</div>' +
        '<p class="verdict">' + pct + '% · ' + verdict + '</p>' +
        '<div class="row" style="justify-content:center">' +
          (wrongs.length ? '<button class="btn primary" data-act="retry-wrong">Làm lại ' + wrongs.length + ' câu sai</button>' : '') +
          '<button class="btn' + (wrongs.length ? '' : ' primary') + '" data-act="again">Làm lượt mới (xáo lại)</button>' +
          '<button class="btn" data-act="home">Trang chủ</button>' +
        '</div>' +
      '</section>' +
      (wrongs.length
        ? '<section class="card"><h2 style="margin-top:0">Các câu làm sai</h2><ul class="list">' +
            wrongs.map(function (it) {
              return '<li><div class="meta"><span class="num">Câu ' + it.q.n + '</span>' + tags(it.q) + '</div>' +
                '<p class="q">' + esc(it.q.q) + '</p>' +
                '<p class="ans bad">Bạn chọn: ' + esc(it.opts[it.pick].t) + '</p>' +
                '<p class="ans ok">✔ ' + esc(it.q.a) + '</p>' + noteHtml(it.q) + '</li>';
            }).join('') +
          '</ul></section>'
        : '');
  }

  /* ---------- xem đáp án ---------- */
  function review() {
    view = 'review';
    app.innerHTML =
      '<div class="topbar"><button class="btn link" data-act="home">← Trang chủ</button>' +
        '<span class="count">' + QS.length + ' câu</span></div>' +
      '<section class="card">' +
        '<h2 style="margin-top:0">Xem đáp án / ôn tập</h2>' +
        '<div class="row" style="margin-bottom:12px">' +
          '<input class="search grow" type="search" id="term" placeholder="Tìm câu hỏi, đáp án hoặc số câu…" aria-label="Tìm kiếm">' +
          '<label class="chip"><input type="checkbox" id="hide"><span>Che đáp án</span></label>' +
        '</div>' +
        '<ul class="list" id="rlist"></ul>' +
      '</section>';
    document.getElementById('term').addEventListener('input', drawReview);
    document.getElementById('hide').addEventListener('change', drawReview);
    drawReview();
  }

  function answerBlock(q) {
    return '<p class="ans ok">✔ ' + esc(q.a) + '</p>' + noteHtml(q);
  }

  function drawReview() {
    var term = norm(document.getElementById('term').value.trim());
    var hide = document.getElementById('hide').checked;
    var items = QS.filter(function (q) {
      return !term || norm('cau ' + q.n + ' ' + q.q + ' ' + q.a).indexOf(term) >= 0;
    });
    document.getElementById('rlist').innerHTML = items.length
      ? items.map(function (q) {
          var s = store.stats[q.n];
          return '<li><div class="meta"><span class="num">Câu ' + q.n + '</span>' + tags(q) +
              (s ? '<span class="stat">· đúng ' + s.r + '/' + (s.r + s.w) + ' lần</span>' : '') + '</div>' +
            '<p class="q">' + esc(q.q) + '</p>' +
            (hide ? '<button type="button" class="reveal" data-reveal="' + q.n + '">Hiện đáp án</button>' : answerBlock(q)) +
            '</li>';
        }).join('')
      : '<li class="hint">Không tìm thấy câu nào.</li>';
  }

  /* ---------- sự kiện ---------- */
  app.addEventListener('click', function (e) {
    var opt = e.target.closest('.opt');
    if (opt && view === 'quiz' && !opt.disabled) { choose(parseInt(opt.getAttribute('data-k'), 10)); return; }

    var rv = e.target.closest('[data-reveal]');
    if (rv) {
      var q = byN(parseInt(rv.getAttribute('data-reveal'), 10));
      if (q) rv.outerHTML = answerBlock(q);
      return;
    }

    var act = e.target.closest('[data-act]');
    if (!act) return;
    switch (act.getAttribute('data-act')) {
      case 'home': home(); window.scrollTo(0, 0); break;
      case 'review': review(); window.scrollTo(0, 0); break;
      case 'next': next(); break;
      case 'again': start(poolFor(store.settings.scope)); break;
      case 'retry-wrong': start(quiz.wrongs, true); break;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (view !== 'quiz' || !quiz || e.altKey || e.ctrlKey || e.metaKey) return;
    var it = quiz.list[quiz.i];
    var k = e.key.toLowerCase();
    var idx = '1234'.indexOf(k);
    if (idx < 0) idx = 'abcd'.indexOf(k);
    if (k.length === 1 && idx >= 0 && it.pick === null && idx < it.opts.length) {
      e.preventDefault();
      choose(idx);
    } else if (k === 'enter' && it.pick !== null) {
      e.preventDefault();
      next();
    }
  });

  home();
})();
