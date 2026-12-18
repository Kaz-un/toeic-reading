/* TOEIC Reading 990 – application (vanilla JS, aucune dépendance) */
(function () {
'use strict';
const T = window.TOEIC || { lessons: [], vocab: [], p5: [], p6: [], p7: [], mocks: [] };
const $app = document.getElementById('app');
const KEY = 'toeicR_v1';
const LET = ['A', 'B', 'C', 'D'];

/* ---------- Stockage ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S = Object.assign({ hist: [], q: {}, v: {}, read: {}, exam: null }, S);
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* quota */ } }

/* ---------- Catégories d'erreurs -> leçons ---------- */
const CAT = {
  wf: 'Nature des mots (nom, adjectif, adverbe, verbe)',
  tense: 'Temps verbaux',
  voice: 'Voix passive / active',
  agree: 'Accord sujet-verbe',
  prep: 'Prépositions',
  conj: 'Conjonctions vs prépositions',
  rel: 'Pronoms relatifs',
  pron: 'Pronoms (personnels, réfléchis, possessifs)',
  comp: 'Comparatifs et superlatifs',
  inf: 'Gérondif ou infinitif',
  subj: 'Conditionnel, subjonctif, souhait',
  quant: 'Quantifieurs et déterminants',
  part: 'Participes -ing / -ed',
  coll: 'Vocabulaire et collocations',
  adv: 'Adverbes pièges',
  pair: 'Corrélatifs et inversion',
  conn: 'Connecteurs logiques',
  ins: 'Insertion / placement de phrase',
  p7main: 'Idée principale / objectif',
  p7detail: 'Détail précis',
  p7infer: 'Inférence',
  p7not: 'Questions NOT / vrai-faux',
  p7syn: 'Synonyme en contexte',
  p7multi: 'Croisement de documents',
  p7intent: 'Intention de l\'auteur (chat, SMS)',
  caus: 'Causatif (have / get / make / let)',
  ever: 'Mots en -ever (whoever, whatever, however)',
  num: 'Adjectifs composés et nombres',
  phr: 'Verbes à particule (phrasal verbs)',
  det: 'Articles et déterminants',
  para: 'Parallélisme',
  mod: 'Modaux (must, should, may, could have…)',
  compn: 'Noms composés',
  ctx: 'Cohérence avec le contexte (Part 6)',
  p7aud: 'Destinataire, lieu ou type de document',
  p7req: 'Demande, action ou suite probable'
};
const lesson = id => T.lessons.find(l => l.id === id);
const catName = c => CAT[c] || c;

/* ---------- Préparation des données ---------- */
const QIDX = {}; // id -> question
/* Mélange déterministe des options (même ordre à chaque visite, réponses réparties sur A-D) */
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function permute(q) {
  if (q.fixed || q._p) return;
  let seed = hash(q.id);
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const idx = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  q.o = idx.map(i => q.o[i]); q.x = idx.map(i => q.x[i]); q.a = idx.indexOf(q.a); q._p = true;
}
function reg(q) { permute(q); QIDX[q.id] = q; }
function prepSet(set, part) {
  set.part = part;
  set.qs.forEach((q, i) => { q.id = q.id || set.id + '.' + (i + 1); reg(q); });
}
T.p5.forEach(reg);
T.p6.forEach(s => prepSet(s, 6));
T.p7.forEach(s => prepSet(s, 7));
T.mocks.forEach(m => {
  m.p5.forEach(reg);
  m.p6.forEach(s => prepSet(s, 6));
  m.p7.forEach(s => prepSet(s, 7));
});

/* ---------- Utilitaires ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function inline(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_{3,}/g, '<span class="gap">_______</span>');
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pct = (k, n) => n ? Math.round(100 * k / n) : 0;
function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); const m = Math.floor(sec / 60), s = sec % 60; return m + ':' + String(s).padStart(2, '0'); }
function fmtDate(t) { return new Date(t).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
function view(html) { $app.innerHTML = html; window.scrollTo(0, 0); }

/* Score estimé /495 – ETS ne publie pas de table officielle (scores « equated »). */
function estimate(raw) {
  if (raw >= 97) return 495;
  return Math.max(5, Math.min(495, Math.round((raw * 5 - 10) / 5) * 5));
}

/* Priorité de sélection : jamais vu > raté la dernière fois > le reste */
function prio(ids) {
  let p = 0;
  ids.forEach(id => { const st = S.q[id]; if (!st) p += 2; else if (!st.l) p += 3; });
  return p / ids.length + Math.random();
}

/* ---------- Session (practice / exam / review) ---------- */
let sess = null;
let timer = null;

function buildSession(blocks, opts) {
  const flat = [];
  let n = opts.startNum || 1;
  blocks.forEach((b, bi) => {
    b.items = b.qs.map((q, qi) => { const it = { q, n: n++, bi, qi }; flat.push(it); return it; });
  });
  return Object.assign({ blocks, flat, ans: {}, cur: 0, start: Date.now() }, opts);
}
function blocksFromP5(list) { return list.map(q => ({ kind: 'p5', qs: [q] })); }
function blocksFromSets(list) { return list.map(s => ({ kind: 'p' + s.part, set: s, qs: s.qs })); }

function record(q, ok) {
  const st = S.q[q.id] || { s: 0, w: 0, l: false };
  st.s++; if (!ok) st.w++; st.l = ok; S.q[q.id] = st;
  S.log = S.log || [];
  S.log.push([q.c, ok ? 1 : 0, Date.now()]);
  if (S.log.length > 4000) S.log = S.log.slice(-4000);
}

/* ---------- Rendu d'un bloc ---------- */
function passage(text, b) {
  let t = esc(text);
  t = t.replace(/\{(\d)\}/g, (m, k) => { const it = b.items[+k - 1]; return '<span class="blank">' + (it ? '(' + it.n + ')' : '____') + '</span>'; });
  t = t.replace(/\[(\d)\]/g, '<b class="mk">[$1]</b>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  return t.split('\n').map(x => x.trim() ? '<p>' + x + '</p>' : '').join('');
}
function renderDocs(b) {
  if (!b.set) return '';
  return '<div class="docs">' + b.set.d.map(d =>
    '<article class="doc"><div class="dk">' + esc(d.k || '') + '</div>' +
    (d.h ? '<div class="dh">' + d.h.map(inline).join('<br>') + '</div>' : '') +
    '<div class="dt">' + passage(d.t, b) + '</div></article>').join('') + '</div>';
}
function explain(it, ch, compact) {
  const q = it.q, a = q.a;
  let h = '<div class="exp">';
  if (ch == null) h += '<p class="ko"><b>Pas de réponse.</b></p>';
  else if (ch !== a) h += '<p class="ko"><b>✗ Ta réponse (' + LET[ch] + ') ' + esc(q.o[ch]) + '</b> : ' + inline(q.x[ch] || '') + '</p>';
  h += '<p class="ok"><b>✓ Bonne réponse (' + LET[a] + ') ' + esc(q.o[a]) + '</b> : ' + inline(q.x[a] || '') + '</p>';
  if (q.r) h += '<p class="rule"><b>📘 Règle :</b> ' + inline(q.r) + '</p>';
  if (q.m) h += '<p class="memo"><b>🧠 Mémo :</b> ' + inline(q.m) + '</p>';
  const others = q.o.map((o, i) => (i !== a && i !== ch && q.x[i]) ? '<li>(' + LET[i] + ') ' + esc(o) + ' : ' + inline(q.x[i]) + '</li>' : '').join('');
  if (others) h += '<details><summary>Pourquoi pas les autres options ?</summary><ul>' + others + '</ul></details>';
  const l = lesson(q.c);
  h += '<p class="cat">Catégorie : ' + esc(catName(q.c)) + (l ? ' · <a href="#/grammar/' + l.id + '">Lire la leçon</a>' : '') + '</p>';
  h += '</div>';
  if (compact) return '<details class="okdet"><summary>✓ Correct ! Voir l\'explication</summary>' + h + '</details>';
  return h;
}
function renderQ(it, b) {
  const q = it.q, ch = sess.ans[it.n];
  const answered = ch !== undefined;
  const reveal = sess.mode === 'review' || (sess.mode === 'practice' && answered);
  let head;
  if (b.kind === 'p5') head = '<div class="qtext"><span class="qn">' + it.n + '.</span> ' + inline(q.s) + '</div>';
  else if (b.kind === 'p6') head = '<div class="qtext"><span class="qn">' + it.n + '.</span> ' + (q.q ? inline(q.q) : '') + '</div>';
  else head = '<div class="qtext"><span class="qn">' + it.n + '.</span> ' + inline(q.q) + '</div>';
  const opts = q.o.map((o, i) => {
    let cls = 'opt';
    if (reveal) { if (i === q.a) cls += ' right'; else if (i === ch) cls += ' wrong'; }
    else if (i === ch) cls += ' sel';
    return '<button class="' + cls + '" data-act="ans" data-n="' + it.n + '" data-i="' + i + '"' + (reveal ? ' disabled' : '') + '><b>(' + LET[i] + ')</b> ' + inline(o) + '</button>';
  }).join('');
  let exp = '';
  if (reveal) exp = explain(it, answered ? ch : null, answered && ch === q.a && sess.mode === 'practice');
  return '<div class="q" id="q' + it.n + '">' + head + '<div class="opts">' + opts + '</div>' + exp + '</div>';
}
function partLabel(b) { return b.kind === 'p5' ? 'Part 5 · Phrases à compléter' : b.kind === 'p6' ? 'Part 6 · Textes à compléter' : 'Part 7 · Compréhension écrite' + (b.set && b.set.d.length > 1 ? ' (' + b.set.d.length + ' documents)' : ''); }

function renderSession() {
  if (!sess) { location.hash = '#/practice'; return; }
  const b = sess.blocks[sess.cur];
  const isExam = sess.mode === 'exam';
  const allAnswered = b.items.every(it => sess.ans[it.n] !== undefined);
  const last = sess.cur === sess.blocks.length - 1;
  let bar = '<div class="sbar"><span>' + esc(sess.label) + '</span><span>Bloc ' + (sess.cur + 1) + ' / ' + sess.blocks.length + '</span>';
  if (sess.mode !== 'review') bar += '<span id="timer" class="timer"></span>';
  bar += '</div>';
  let nav = '';
  if (isExam || sess.mode === 'review') {
    nav = '<div class="grid">' + sess.flat.map(it => {
      let c = 'g';
      const a = sess.ans[it.n];
      if (sess.mode === 'review') c += a === undefined ? ' gna' : a === it.q.a ? ' gok' : ' gko';
      else if (a !== undefined) c += ' gans';
      if (it.bi === sess.cur) c += ' gcur';
      return '<button class="' + c + '" data-act="jump" data-b="' + it.bi + '">' + it.n + '</button>';
    }).join('') + '</div>';
  }
  const docs = renderDocs(b);
  const qs = b.items.map(it => renderQ(it, b)).join('');
  let btns = '<div class="btns">';
  if (sess.cur > 0) btns += '<button class="btn sec" data-act="prev">← Précédent</button>';
  if (!last) btns += '<button class="btn" data-act="next"' + (sess.mode === 'practice' && !allAnswered ? ' disabled' : '') + '>Suivant →</button>';
  if (isExam) btns += '<button class="btn warn" data-act="finish">Terminer l\'examen</button>';
  else if (sess.mode === 'practice') { if (last) btns += '<button class="btn" data-act="finish"' + (!allAnswered ? ' disabled' : '') + '>Voir mes résultats</button>'; btns += '<button class="btn sec" data-act="finish">Arrêter et analyser</button>'; }
  else btns += '<a class="btn sec" href="#/stats">Retour</a>';
  btns += '</div>';
  view(bar + nav + '<div class="ptag">' + partLabel(b) + '</div>' + (docs ? '<div class="split">' + docs + '<div class="qcol">' + qs + '</div></div>' : '<div class="qcol solo">' + qs + '</div>') + btns);
  tick();
}

function tick() {
  const el = document.getElementById('timer');
  if (!el || !sess) return;
  const el2 = (Date.now() - sess.start) / 1000;
  if (sess.mode === 'exam') {
    const rem = sess.limit - el2;
    el.textContent = '⏱ ' + fmtTime(rem);
    el.classList.toggle('low', rem < 600);
    if (rem <= 0) finishSession(true);
  } else if (sess.limit) {
    const rem = sess.limit - el2;
    el.textContent = rem >= 0 ? '⏱ ' + fmtTime(rem) + ' restant' : '⏱ Temps dépassé de ' + fmtTime(-rem);
    el.classList.toggle('low', rem < 60);
  } else {
    el.textContent = '⏱ ' + fmtTime(el2);
  }
}
function startTimer() { clearInterval(timer); timer = setInterval(tick, 1000); }

function answer(n, i) {
  if (!sess || sess.mode === 'review') return;
  const it = sess.flat.find(x => x.n === n);
  if (!it) return;
  if (sess.mode === 'practice') {
    if (sess.ans[n] !== undefined) return;
    sess.ans[n] = i;
    record(it.q, i === it.q.a); save();
    const y = window.scrollY; renderSession(); window.scrollTo(0, y);
    const el = document.getElementById('q' + n); if (el && i !== it.q.a) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } else {
    sess.ans[n] = i;
    S.exam.ans = sess.ans; save();
    const y = window.scrollY; renderSession(); window.scrollTo(0, y);
  }
}

function catStats(s) {
  const cats = {};
  s.flat.forEach(it => {
    const c = it.q.c, ok = s.ans[it.n] === it.q.a;
    cats[c] = cats[c] || [0, 0]; cats[c][1]++; if (ok) cats[c][0]++;
  });
  return cats;
}

function finishSession(timeUp) {
  if (!sess) return;
  if (sess.mode === 'exam' && !timeUp) {
    const left = sess.flat.filter(it => sess.ans[it.n] === undefined).length;
    if (!confirm('Terminer l\'examen ?' + (left ? ' Il reste ' + left + ' question(s) sans réponse.' : ''))) return;
  }
  clearInterval(timer);
  const s = sess;
  const done = s.mode === 'practice' ? s.flat.filter(it => s.ans[it.n] !== undefined) : s.flat;
  const sub = Object.assign({}, s, { flat: done });
  const k = done.filter(it => s.ans[it.n] === it.q.a).length;
  const cats = catStats(sub);
  const rec = { t: Date.now(), m: s.mode, l: s.label, n: done.length, k, cats, dur: Math.round((Date.now() - s.start) / 1000) };
  if (s.mode === 'exam') {
    done.forEach(it => record(it.q, s.ans[it.n] === it.q.a));
    rec.sc = estimate(k); rec.mock = s.mockId; rec.ans = s.ans;
    const parts = { 5: [0, 0], 6: [0, 0], 7: [0, 0] };
    done.forEach(it => { const p = s.blocks[it.bi].kind.slice(1); parts[p][1]++; if (s.ans[it.n] === it.q.a) parts[p][0]++; });
    rec.parts = parts; S.exam = null;
  }
  if (done.length) S.hist.push(rec);
  save();
  sess = null;
  showResults(rec, s, timeUp);
}

function analysisHtml(cats) {
  const rows = Object.entries(cats).map(([c, v]) => ({ c, ok: v[0], t: v[1], ko: v[1] - v[0] }))
    .sort((a, b) => b.ko - a.ko || a.ok / a.t - b.ok / b.t);
  if (!rows.length) return '';
  let h = '<h3>Analyse par catégorie</h3><table class="tbl"><tr><th>Catégorie</th><th>Réussite</th><th>Erreurs</th></tr>' +
    rows.map(r => '<tr><td>' + esc(catName(r.c)) + '</td><td>' + r.ok + '/' + r.t + ' (' + pct(r.ok, r.t) + ' %)</td><td class="' + (r.ko ? 'kot' : '') + '">' + r.ko + '</td></tr>').join('') + '</table>';
  const weak = rows.filter(r => r.ko > 0).slice(0, 5);
  if (weak.length) {
    h += '<h3>Leçons recommandées</h3><div class="cards">' + weak.map(r => {
      const l = lesson(r.c);
      const drill = true;
      return '<div class="card"><b>' + esc(catName(r.c)) + '</b><p>' + r.ko + ' erreur(s) sur ' + r.t + '</p>' +
        (l ? '<a class="btn" href="#/grammar/' + l.id + '">Lire la leçon</a> ' : '') +
        (drill ? '<button class="btn sec" data-act="drillc" data-c="' + r.c + '">S\'entraîner sur ce thème</button>' : '') + '</div>';
    }).join('') + '</div>';
  } else h += '<p class="good">Aucune erreur : excellent ! Passe à un niveau de difficulté supérieur (Mock Test chronométré).</p>';
  return h;
}

let lastReview = null;
function showResults(rec, s, timeUp) {
  lastReview = s;
  let h = '<h2>Résultats</h2>';
  if (timeUp) h += '<p class="warnbox">⏱ Temps écoulé : l\'examen a été clôturé automatiquement.</p>';
  if (rec.m === 'exam') {
    h += '<div class="score"><div class="big">' + rec.sc + '<small> / 495</small></div><div>' + rec.k + ' bonnes réponses sur 100 · durée ' + fmtTime(rec.dur) + '</div>' +
      '<div class="note">Score <b>estimé</b> : ETS ne publie pas de table de conversion officielle, car chaque version du test est ajustée statistiquement (« equating »). Utilise-le comme indicateur de progression, pas comme prédiction exacte.</div></div>';
    h += '<table class="tbl"><tr><th>Partie</th><th>Bonnes réponses</th></tr>' + [5, 6, 7].map(p => '<tr><td>Part ' + p + '</td><td>' + rec.parts[p][0] + ' / ' + rec.parts[p][1] + ' (' + pct(rec.parts[p][0], rec.parts[p][1]) + ' %)</td></tr>').join('') + '</table>';
  } else {
    h += '<div class="score"><div class="big">' + rec.k + '<small> / ' + rec.n + '</small></div><div>' + pct(rec.k, rec.n) + ' % de réussite · ' + fmtTime(rec.dur) + '</div></div>';
  }
  h += analysisHtml(rec.cats);
  h += '<p><a href="#/weak">→ Voir tous mes points faibles et mon plan de révision</a></p>';
  h += '<div class="btns"><button class="btn" data-act="review">Revoir toutes les questions avec explications</button> <a class="btn sec" href="#/practice">Nouvelle session</a></div>';
  view(h);
}
function startReview(s, ans) {
  sess = Object.assign({}, s, { mode: 'review', ans: ans || s.ans, cur: 0, label: 'Correction · ' + s.label });
  location.hash = '#/session'; renderSession();
}

/* ---------- Pages ---------- */
function pageHome() {
  const ex = S.hist.filter(h => h.m === 'exam');
  const lastEx = ex[ex.length - 1];
  const weak = weakCats().slice(0, 3);
  let h = '<section class="hero"><h1>Objectif 990</h1><p>Entraînement à la partie <b>Reading</b> du TOEIC® Listening &amp; Reading : 100 questions, 75 minutes, Parts 5, 6 et 7. Chaque erreur est expliquée en français, avec la règle et un moyen mnémotechnique.</p></section>';
  if (S.exam) h += '<p class="warnbox">Un Mock Test est en cours. <a href="#/exam">Reprendre l\'examen</a></p>';
  h += '<div class="cards">' +
    card('Practice', 'Entraîne-toi partie par partie (5, 6 ou 7), avec correction immédiate et analyse des erreurs.', '#/practice') +
    card('Vocabulaire', T.vocab.length + ' mots du TOEIC en QCM anglais → français, faux amis inclus.', '#/vocab') +
    card('Grammaire', T.lessons.length + ' leçons : règles, pièges fréquents et moyens mnémotechniques.', '#/grammar') +
    card('Mock Test', T.mocks.length + ' examen(s) complet(s) : 100 questions en 75 minutes, score estimé sur 495.', '#/mock') + '</div>';
  if (lastEx) h += '<p>Dernier Mock Test : <b>' + lastEx.sc + ' / 495</b> (' + lastEx.k + '/100) le ' + fmtDate(lastEx.t) + '.</p>';
  if (weak.length) h += '<h3>Tes points faibles actuels <a class="btn sm" href="#/weak">Voir le plan de révision</a></h3><ul>' + weak.map(w => '<li>' + esc(catName(w.c)) + ' : ' + pct(w.ok, w.t) + ' % (' + w.ok + '/' + w.t + ')' + (lesson(w.c) ? ' · <a href="#/grammar/' + w.c + '">leçon</a>' : '') + '</li>').join('') + '</ul>';
  view(h);
}
function card(t, d, href) { return '<a class="card link" href="' + href + '"><b>' + t + '</b><p>' + d + '</p></a>'; }

function weakCats() {
  const agg = {};
  Object.entries(S.q).forEach(([id, st]) => {
    const q = QIDX[id]; if (!q) return;
    const a = agg[q.c] = agg[q.c] || { c: q.c, ok: 0, t: 0 };
    a.t += st.s; a.ok += st.s - st.w;
  });
  /* Taux récent : 15 dernières réponses de la catégorie (reflète les progrès) */
  const recent = {};
  (S.log || []).slice().reverse().forEach(([c, ok]) => { const r = recent[c] = recent[c] || [0, 0]; if (r[1] < 15) { r[1]++; r[0] += ok; } });
  Object.values(agg).forEach(a => { const r = recent[a.c]; a.rok = r ? r[0] : a.ok; a.rt = r ? r[1] : a.t; a.score = a.rt >= 3 ? a.rok / a.rt : a.ok / a.t; });
  return Object.values(agg).filter(a => a.t >= 3).sort((a, b) => a.score - b.score || b.t - a.t);
}

/* Pools : banque d'entraînement + questions des Mock Tests déjà passés (plus de variété) */
function doneMocks() { return T.mocks.filter(m => S.hist.some(h => h.mock === m.id)); }
function poolP5() { return T.p5.concat(...doneMocks().map(m => m.p5)); }
function poolSets(part) { return (part === 6 ? T.p6 : T.p7).concat(...doneMocks().map(m => part === 6 ? m.p6 : m.p7)); }
/* Secondes par question selon le chrono choisi */
const PACE = {
  prop: { 5: 45, 6: 45, 7: 45 },          // 75 min / 100 questions (seule durée officielle)
  tip: { 5: 20, 6: 30, 7: 61 }            // conseil de rythme (10 / 8 / 55 min), non officiel
};
function chronoSel(id) {
  return '<label>Chrono <select id="' + id + '"><option value="prop">Temps officiel proportionnel (45 s par question)</option><option value="tip">Rythme conseillé pour viser 990</option><option value="none">Sans chrono</option></select></label>';
}
function pagePractice() {
  const P5 = poolP5(), P6 = poolSets(6), P7 = poolSets(7);
  const p5cats = {};
  P5.forEach(q => { p5cats[q.c] = (p5cats[q.c] || 0) + 1; });
  const nWrong5 = P5.filter(q => S.q[q.id] && !S.q[q.id].l).length;
  const single = P7.filter(s => s.d.length === 1).length, multi = P7.length - single;
  let h = '<h2>Practice</h2><p>Choisis une partie. La correction s\'affiche dès que tu réponds et tu peux revenir aux questions précédentes. À la fin, tes erreurs sont analysées et des leçons te sont proposées.</p>' +
    '<p class="note"><b>Officiel (ETS) :</b> Part 5 = 30 questions, Part 6 = 16 questions (4 textes), Part 7 = 54 questions (10 documents simples, 2 doubles, 3 triples), <b>75 minutes au total</b>. ETS ne fixe <b>aucune durée par partie</b>. Le chrono « officiel proportionnel » répartit donc les 75 minutes au prorata : 45 s par question (P5 : 22 min 30, P6 : 12 min, P7 : 40 min 30). Le « rythme conseillé » (P5 : 10 min, P6 : 8 min, P7 : 55 min) est un conseil de préparation, pas une règle ETS.' +
    (doneMocks().length ? ' Les questions des Mock Tests que tu as déjà passés sont ajoutées à la banque.' : '') + '</p>';
  h += '<div class="cards">';
  h += '<div class="card"><b>Part 5 · Phrases à compléter</b><p>' + P5.length + ' questions dans la banque.</p>' +
    '<label>Format <select id="p5n"><option value="30">Partie complète : 30 questions (officiel)</option><option value="20">Série de 20</option><option value="10">Série de 10</option></select></label>' +
    '<label>Thème <select id="p5c"><option value="">Tous les thèmes (comme au test)</option>' + Object.keys(p5cats).sort((a, b) => catName(a).localeCompare(catName(b))).map(c => '<option value="' + c + '">' + esc(catName(c)) + ' (' + p5cats[c] + ')</option>').join('') + '</select></label>' +
    chronoSel('p5t') +
    '<label class="chk"><input type="checkbox" id="p5w"> Uniquement mes erreurs (' + nWrong5 + ')</label>' +
    '<button class="btn" data-act="go5">Commencer</button></div>';
  h += '<div class="card"><b>Part 6 · Textes à compléter</b><p>' + P6.length + ' textes de 4 questions dans la banque.</p>' +
    '<label>Format <select id="p6n"><option value="4">Partie complète : 4 textes, 16 questions (officiel)</option><option value="2">2 textes</option><option value="1">1 texte</option></select></label>' +
    chronoSel('p6t') +
    '<button class="btn" data-act="go6">Commencer</button></div>';
  h += '<div class="card"><b>Part 7 · Compréhension écrite</b><p>' + P7.length + ' séries dans la banque (' + single + ' à document simple, ' + multi + ' à documents multiples).</p>' +
    '<label>Format <select id="p7t"><option value="full">Partie complète : 54 questions (officiel)</option><option value="s">Documents simples (29 questions, officiel)</option><option value="m">Documents multiples (25 questions, officiel)</option><option value="s3">3 documents simples</option><option value="m1">1 série à documents multiples</option></select></label>' +
    chronoSel('p7t2') +
    '<button class="btn" data-act="go7">Commencer</button></div>';
  h += '</div>';
  view(h);
}
function startPractice(part, list, label, chrono) {
  const blocks = part === 5 ? blocksFromP5(list) : blocksFromSets(list);
  sess = buildSession(blocks, { mode: 'practice', label });
  if (chrono && PACE[chrono]) sess.limit = sess.flat.length * PACE[chrono][part];
  location.hash = '#/session'; renderSession(); startTimer();
}
function byPrio(list, idsOf) { return list.map(x => ({ x, p: prio(idsOf(x)) })).sort((a, b) => b.p - a.p).map(o => o.x); }
function go5(cat, n, onlyWrong, chrono) {
  let pool = poolP5().filter(q => (!cat || q.c === cat) && (!onlyWrong || (S.q[q.id] && !S.q[q.id].l)));
  if (!pool.length) { alert('Aucune question ne correspond à ce choix.'); return; }
  pool = byPrio(pool, q => [q.id]).slice(0, n);
  startPractice(5, shuffle(pool), 'Practice Part 5' + (cat ? ' · ' + catName(cat) : '') + ' · ' + pool.length + ' questions', chrono);
}
/* Sélection au format officiel de la Part 7 : 10 documents simples (4×2, 3×3, 3×4 questions), 2 doubles, 3 triples */
function pickSingles(pool, sizes) {
  const ranked = byPrio(pool.filter(s => s.d.length === 1), s => s.qs.map(q => q.id));
  const out = [];
  sizes.forEach(n => { const i = ranked.findIndex(s => s.qs.length === n); if (i >= 0) out.push(ranked.splice(i, 1)[0]); else if (ranked.length) out.push(ranked.shift()); });
  return out;
}
function pickMulti(pool, docs, n) { return byPrio(pool.filter(s => s.d.length === docs), s => s.qs.map(q => q.id)).slice(0, n); }
const OFFICIAL_SINGLES = [2, 2, 2, 2, 3, 3, 3, 4, 4, 4];
function go6(n, chrono) {
  const pool = poolSets(6);
  if (!pool.length) { alert('Aucun texte disponible.'); return; }
  const list = byPrio(pool, s => s.qs.map(q => q.id)).slice(0, n);
  startPractice(6, list, 'Practice Part 6 · ' + list.length + ' texte(s)', chrono);
}
function go7(type, chrono) {
  const pool = poolSets(7);
  let list = [], label = 'Practice Part 7';
  if (type === 'full') { list = pickSingles(pool, OFFICIAL_SINGLES).concat(pickMulti(pool, 2, 2), pickMulti(pool, 3, 3)); label += ' · partie complète'; }
  else if (type === 's') { list = pickSingles(pool, OFFICIAL_SINGLES); label += ' · documents simples'; }
  else if (type === 'm') { list = pickMulti(pool, 2, 2).concat(pickMulti(pool, 3, 3)); label += ' · documents multiples'; }
  else if (type === 's3') { list = shuffle(pickSingles(pool, [2, 3, 4])); label += ' · 3 documents simples'; }
  else { list = byPrio(pool.filter(s => s.d.length > 1), s => s.qs.map(q => q.id)).slice(0, 1); label += ' · documents multiples'; }
  if (!list.length) { alert('Aucune série disponible.'); return; }
  startPractice(7, list, label, chrono);
}

/* Points faibles */
function status(sc) { return sc < 0.7 ? ['Prioritaire', 'kot'] : sc < 0.85 ? ['À consolider', 'mid'] : ['Maîtrisé', 'good']; }
function drillCat(c) {
  const p5 = poolP5().filter(q => q.c === c);
  if (p5.length) { go5(c, 15, false, 'tip'); return; }
  for (const part of [6, 7]) {
    const sets = poolSets(part).filter(st => st.qs.some(q => q.c === c));
    if (sets.length) { startPractice(part, byPrio(sets, st => st.qs.filter(q => q.c === c).map(q => q.id)).slice(0, part === 6 ? 3 : 4), 'Entraînement ciblé · ' + catName(c), 'tip'); return; }
  }
  alert('Pas encore de questions pour ce thème.');
}
function pageWeak() {
  const ws = weakCats();
  let h = '<h2>Mes points faibles</h2><p>Classement de tes thèmes, du plus faible au plus fort, à partir de toutes tes réponses (Practice et Mock Tests). Le taux « récent » porte sur tes 15 dernières réponses du thème : il montre si tu progresses. Un thème apparaît après 3 réponses.</p>';
  if (!ws.length) { view(h + '<p class="warnbox">Pas encore assez de réponses. Fais une Practice ou un Mock Test, puis reviens ici.</p>'); return; }
  const plan = ws.filter(w => w.score < 0.85).slice(0, 5);
  if (plan.length) {
    h += '<h3>Ton plan de révision</h3><ol class="plan">' + plan.map(w => {
      const l = lesson(w.c), read = S.read[w.c];
      return '<li><b>' + esc(catName(w.c)) + '</b> (' + pct(w.rok, w.rt) + ' % récemment) : ' +
        (l ? '<a href="#/grammar/' + w.c + '">' + (read ? '✓ relire' : 'lire') + ' la leçon</a> puis ' : '') +
        '<button class="btn sm" data-act="drillc" data-c="' + w.c + '">s\'entraîner sur ce thème</button></li>';
    }).join('') + '</ol>';
  } else h += '<p class="good">Tous tes thèmes sont au-dessus de 85 % : enchaîne les Mock Tests en conditions réelles.</p>';
  h += '<h3>Tous les thèmes</h3><table class="tbl"><tr><th>Thème</th><th>Réussite globale</th><th>Récent</th><th>Statut</th><th></th></tr>' + ws.map(w => {
    const st = status(w.score);
    return '<tr><td>' + esc(catName(w.c)) + '</td><td><div class="bar sm"><div style="width:' + pct(w.ok, w.t) + '%"></div></div> ' + pct(w.ok, w.t) + ' % (' + w.ok + '/' + w.t + ')</td><td>' + pct(w.rok, w.rt) + ' %</td><td class="' + st[1] + '">' + st[0] + '</td><td>' +
      (lesson(w.c) ? '<a href="#/grammar/' + w.c + '">Leçon</a> · ' : '') + '<a href="javascript:void 0" data-act="drillc" data-c="' + w.c + '">S\'entraîner</a></td></tr>';
  }).join('') + '</table>';
  const seen = new Set(ws.map(w => w.c));
  const unseen = Object.keys(CAT).filter(c => !seen.has(c));
  if (unseen.length) h += '<h3>Thèmes pas encore évalués</h3><p class="note">' + unseen.map(c => esc(catName(c))).join(' · ') + '</p>';
  view(h);
}

/* Mock */
function pageMock() {
  let h = '<h2>Mock Test</h2><p>Conditions réelles : <b>100 questions, 75 minutes</b> (Part 5 : 30, Part 6 : 16, Part 7 : 54). Pas de correction avant la fin. Tu peux naviguer librement entre les questions et changer tes réponses. À la fin du temps, l\'examen se termine automatiquement.</p>';
  if (S.exam) h += '<p class="warnbox">Un examen est en cours. <a href="#/exam">Reprendre</a> · <button class="btn sec" data-act="abandon">Abandonner</button></p>';
  h += '<div class="cards">' + T.mocks.map(m => {
    const past = S.hist.filter(x => x.mock === m.id);
    const n = m.p5.length + m.p6.reduce((a, s) => a + s.qs.length, 0) + m.p7.reduce((a, s) => a + s.qs.length, 0);
    return '<div class="card"><b>' + esc(m.title) + '</b><p>' + n + ' questions.</p>' +
      (past.length ? '<p>Meilleur score : ' + Math.max.apply(null, past.map(x => x.sc)) + ' / 495 (' + past.length + ' passage(s))</p>' : '') +
      '<button class="btn" data-act="mock" data-id="' + m.id + '">Démarrer (75 min)</button>' +
      (past.length ? ' <button class="btn sec" data-act="mockrev" data-id="' + m.id + '">Revoir le dernier passage</button>' : '') + '</div>';
  }).join('') + '</div>';
  h += '<p class="note">Conseil : vise environ 10 min pour la Part 5, 8 min pour la Part 6 et 55 min pour la Part 7, en gardant 2 minutes de marge.</p>';
  view(h);
}
function mockSession(m, mode, ans, start) {
  const blocks = blocksFromP5(m.p5).concat(blocksFromSets(m.p6), blocksFromSets(m.p7));
  return buildSession(blocks, { mode, label: m.title, mockId: m.id, startNum: 101, limit: 75 * 60, ans: ans || {}, start: start || Date.now() });
}
function startMock(id) {
  const m = T.mocks.find(x => x.id === id); if (!m) return;
  if (S.exam && !confirm('Un examen est déjà en cours. Le remplacer ?')) return;
  S.exam = { id, start: Date.now(), ans: {}, cur: 0 }; save();
  location.hash = '#/exam';
}
function resumeExam() {
  if (!S.exam) { location.hash = '#/mock'; return; }
  const m = T.mocks.find(x => x.id === S.exam.id); if (!m) { S.exam = null; save(); location.hash = '#/mock'; return; }
  sess = mockSession(m, 'exam', S.exam.ans, S.exam.start);
  sess.cur = S.exam.cur || 0;
  renderSession(); startTimer();
}

/* Vocabulaire */
let voc = null;
function pageVocab() {
  const themes = {};
  T.vocab.forEach(w => { themes[w[2]] = (themes[w[2]] || 0) + 1; });
  const mastered = T.vocab.filter(w => S.v[w[0]] && S.v[w[0]].k >= 2).length;
  let h = '<h2>Vocabulaire</h2><p>QCM anglais → français. Un mot est considéré comme <b>maîtrisé</b> après 2 bonnes réponses d\'affilée. Les mots ratés reviennent en priorité.</p>';
  h += '<p>Maîtrisés : <b>' + mastered + ' / ' + T.vocab.length + '</b></p><div class="bar"><div style="width:' + pct(mastered, T.vocab.length) + '%"></div></div>';
  h += '<div class="card"><label>Thème <select id="vt"><option value="">Tous les thèmes</option>' + Object.keys(themes).sort().map(t => '<option>' + esc(t) + '</option>').join('') + '</select></label>' +
    '<label>Nombre de mots <select id="vn"><option>10</option><option selected>20</option><option>40</option></select></label>' +
    '<button class="btn" data-act="vgo">Commencer</button></div>';
  view(h);
}
function vocabStart(theme, n) {
  let pool = T.vocab.filter(w => !theme || w[2] === theme);
  pool = pool.map(w => { const st = S.v[w[0]]; const p = (!st ? 2 : st.k < 1 ? 3 : st.k < 2 ? 1.5 : 0) + Math.random(); return { w, p }; })
    .sort((a, b) => b.p - a.p).slice(0, n).map(x => x.w);
  voc = { list: shuffle(pool), i: 0, ok: 0, bad: [], ch: null, opts: null };
  location.hash = '#/vocab/run'; renderVocab();
}
function vocabOpts(w) {
  const same = shuffle(T.vocab.filter(x => x[2] === w[2] && x[1] !== w[1]));
  const other = shuffle(T.vocab.filter(x => x[2] !== w[2] && x[1] !== w[1]));
  const ds = []; const seen = new Set([w[1]]);
  same.concat(other).forEach(x => { if (ds.length < 3 && !seen.has(x[1])) { seen.add(x[1]); ds.push(x); } });
  return shuffle([w].concat(ds));
}
function renderVocab() {
  if (!voc) { location.hash = '#/vocab'; return; }
  if (voc.i >= voc.list.length) {
    let h = '<h2>Vocabulaire : résultats</h2><div class="score"><div class="big">' + voc.ok + '<small> / ' + voc.list.length + '</small></div></div>';
    if (voc.bad.length) h += '<h3>Mots à revoir</h3><table class="tbl">' + voc.bad.map(w => '<tr><td><b>' + esc(w[0]) + '</b></td><td>' + esc(w[1]) + '</td><td>' + esc(w[3] || '') + '</td></tr>').join('') + '</table>';
    h += '<div class="btns"><button class="btn" data-act="vagain">Nouvelle série</button></div>';
    view(h); return;
  }
  const w = voc.list[voc.i];
  if (!voc.opts) voc.opts = vocabOpts(w);
  const done = voc.ch !== null;
  let h = '<div class="sbar"><span>Vocabulaire · ' + esc(w[2]) + '</span><span>' + (voc.i + 1) + ' / ' + voc.list.length + '</span><span>✓ ' + voc.ok + '</span></div>';
  h += '<div class="vword">' + esc(w[0]) + '</div><div class="opts">' + voc.opts.map((o, i) => {
    let c = 'opt'; if (done) { if (o === w) c += ' right'; else if (i === voc.ch) c += ' wrong'; }
    return '<button class="' + c + '" data-act="vans" data-i="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(o[1]) + '</button>';
  }).join('') + '</div>';
  if (done) {
    const chosen = voc.opts[voc.ch];
    h += '<div class="exp">';
    if (chosen !== w) h += '<p class="ko">✗ « ' + esc(chosen[1]) + ' » est la traduction de <b>' + esc(chosen[0]) + '</b>.</p>';
    h += '<p class="ok">✓ <b>' + esc(w[0]) + '</b> = ' + esc(w[1]) + '</p>';
    if (w[3]) h += '<p class="memo">🧠 ' + inline(w[3]) + '</p>';
    h += '</div><div class="btns"><button class="btn" data-act="vnext">Suivant →</button></div>';
  }
  view(h);
}
function vocabAnswer(i) {
  if (!voc || voc.ch !== null) return;
  const w = voc.list[voc.i]; voc.ch = i;
  const ok = voc.opts[i] === w;
  const st = S.v[w[0]] || { s: 0, k: 0, w: 0 };
  st.s++; if (ok) { st.k++; voc.ok++; } else { st.k = 0; st.w++; voc.bad.push(w); }
  S.v[w[0]] = st; save(); renderVocab();
}

/* Grammaire */
const GROUPS = ['Méthode', 'Grammaire (Parts 5 et 6)', 'Vocabulaire et logique (Parts 5 et 6)', 'Stratégies Part 7'];
function exampleHtml(q) {
  const L = ['A', 'B', 'C', 'D'];
  const head = q.s ? inline(q.s) : q.q ? inline(q.q) : '(texte à compléter)';
  return '<details class="exq"><summary>' + head + '</summary><p>' + q.o.map((o, i) => '(' + L[i] + ') ' + esc(o)).join(' · ') + '</p><p class="ok">✓ (' + L[q.a] + ') ' + esc(q.o[q.a]) + ' : ' + inline(q.x[q.a] || '') + '</p>' + (q.r ? '<p>📘 ' + inline(q.r) + '</p>' : '') + (q.m ? '<p>🧠 ' + inline(q.m) + '</p>' : '') + '</details>';
}
function pageGrammar(id) {
  if (id) {
    const l = lesson(id);
    if (!l) { view('<p>Leçon introuvable. <a href="#/grammar">Retour</a></p>'); return; }
    S.read[id] = Date.now(); save();
    const st = weakCats().concat([]).find(w => w.c === id);
    const drill = poolP5().some(q => q.c === id);
    let h = '<p><a href="#/grammar">← Toutes les leçons</a> · <a href="#/weak">Mes points faibles</a></p><article class="lesson"><h2>' + esc(l.t) + '</h2>';
    if (st) h += '<p class="note">Ton taux de réussite sur ce thème : <b>' + pct(st.ok, st.t) + ' %</b> (' + st.ok + '/' + st.t + '), ' + pct(st.rok, st.rt) + ' % sur tes ' + st.rt + ' dernières réponses.</p>';
    h += l.h;
    /* Tes erreurs sur ce thème (dernière réponse fausse) */
    const errs = Object.keys(S.q).filter(qid => QIDX[qid] && QIDX[qid].c === id && !S.q[qid].l).map(qid => QIDX[qid]).slice(0, 5);
    if (errs.length) h += '<h3>Tes erreurs récentes sur ce thème</h3>' + errs.map(exampleHtml).join('');
    /* Exemples tirés de la banque */
    const ex = shuffle(poolP5().filter(q => q.c === id && !errs.includes(q))).slice(0, 3);
    if (ex.length) h += '<h3>Exemples type TOEIC</h3>' + ex.map(exampleHtml).join('');
    h += '</article>';
    const any = drill || [6, 7].some(pt => poolSets(pt).some(x => x.qs.some(q => q.c === id)));
    if (any) h += '<div class="btns"><button class="btn" data-act="drillc" data-c="' + id + '">S\'entraîner sur ce thème</button></div>';
    view(h); return;
  }
  let h = '<h2>Grammaire et stratégies</h2><p>Chaque leçon donne la règle, les pièges fréquents du TOEIC et un moyen mnémotechnique. Les leçons sont reliées aux catégories d\'erreurs de la Practice et du Mock Test.</p>';
  const weak = weakCats().slice(0, 3).map(w => w.c);
  GROUPS.forEach(g => {
    const ls = T.lessons.filter(l => l.g === g);
    if (!ls.length) return;
    h += '<h3>' + esc(g) + '</h3><div class="lgrid">' + ls.map(l => '<a class="lcard' + (weak.includes(l.id) ? ' weak' : '') + '" href="#/grammar/' + l.id + '">' + (S.read[l.id] ? '✓ ' : '') + esc(l.t) + (weak.includes(l.id) ? ' <span class="tag">à revoir</span>' : '') + '</a>').join('') + '</div>';
  });
  view(h);
}

/* Progrès */
function pageStats() {
  let h = '<h2>Progrès</h2>';
  const ex = S.hist.filter(x => x.m === 'exam');
  if (ex.length) h += '<h3>Mock Tests</h3><table class="tbl"><tr><th>Date</th><th>Test</th><th>Score estimé</th><th>Bonnes</th><th>P5</th><th>P6</th><th>P7</th><th></th></tr>' +
    ex.map((x, i) => '<tr><td>' + fmtDate(x.t) + '</td><td>' + esc(x.l) + '</td><td><b>' + x.sc + '</b></td><td>' + x.k + '/100</td><td>' + x.parts[5][0] + '/' + x.parts[5][1] + '</td><td>' + x.parts[6][0] + '/' + x.parts[6][1] + '</td><td>' + x.parts[7][0] + '/' + x.parts[7][1] + '</td><td><button class="btn sec sm" data-act="histrev" data-i="' + S.hist.indexOf(x) + '">Revoir</button></td></tr>').join('') + '</table>';
  const weak = weakCats();
  if (weak.length) {
    h += '<h3>Réussite par catégorie (toutes sessions)</h3><table class="tbl"><tr><th>Catégorie</th><th>Réussite</th><th></th></tr>' +
      weak.map(w => '<tr><td>' + esc(catName(w.c)) + '</td><td><div class="bar sm"><div style="width:' + pct(w.ok, w.t) + '%"></div></div> ' + pct(w.ok, w.t) + ' % (' + w.ok + '/' + w.t + ')</td><td>' + (lesson(w.c) ? '<a href="#/grammar/' + w.c + '">Leçon</a>' : '') + '</td></tr>').join('') + '</table>';
  } else h += '<p>Pas encore assez de données : fais quelques sessions de Practice.</p>';
  const pr = S.hist.filter(x => x.m === 'practice').slice(-15).reverse();
  if (pr.length) h += '<h3>Dernières sessions de Practice</h3><table class="tbl"><tr><th>Date</th><th>Session</th><th>Score</th><th>Durée</th></tr>' + pr.map(x => '<tr><td>' + fmtDate(x.t) + '</td><td>' + esc(x.l) + '</td><td>' + x.k + '/' + x.n + ' (' + pct(x.k, x.n) + ' %)</td><td>' + fmtTime(x.dur) + '</td></tr>').join('') + '</table>';
  const mastered = T.vocab.filter(w => S.v[w[0]] && S.v[w[0]].k >= 2).length;
  h += '<h3>Vocabulaire</h3><p>' + mastered + ' / ' + T.vocab.length + ' mots maîtrisés.</p>';
  h += '<h3>Sauvegarde</h3><p class="note">Ta progression est stockée dans ce navigateur uniquement. Tu peux l\'exporter puis l\'importer sur un autre appareil.</p><div class="btns"><button class="btn sec" data-act="export">Exporter ma progression</button> <label class="btn sec">Importer<input type="file" id="imp" accept=".json" hidden></label> <button class="btn warn" data-act="reset">Tout effacer</button></div>';
  view(h);
  const imp = document.getElementById('imp');
  if (imp) imp.addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d.hist) throw 0; S = Object.assign({ hist: [], q: {}, v: {}, read: {}, exam: null }, d); save(); pageStats(); alert('Progression importée.'); } catch (err) { alert('Fichier invalide.'); } };
    r.readAsText(f);
  });
}

function pageAbout() {
  view((T.about || '<h2>Format</h2>'));
}

/* ---------- Routeur ---------- */
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const r = parts[0] || '';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r || (r === 'exam' && a.dataset.r === 'mock') || (r === 'session' && a.dataset.r === 'practice')));
  if (r !== 'session' && r !== 'exam') { clearInterval(timer); if (sess && sess.mode !== 'exam') { /* session de practice abandonnée */ } }
  if (r !== 'exam' && sess && sess.mode === 'exam') sess = null;
  switch (r) {
    case '': pageHome(); break;
    case 'practice': pagePractice(); break;
    case 'session': if (sess) { renderSession(); if (sess.mode !== 'review') startTimer(); } else location.hash = '#/practice'; break;
    case 'exam': resumeExam(); break;
    case 'mock': pageMock(); break;
    case 'vocab': if (parts[1] === 'run') renderVocab(); else pageVocab(); break;
    case 'grammar': pageGrammar(parts[1]); break;
    case 'stats': pageStats(); break;
    case 'weak': pageWeak(); break;
    case 'about': pageAbout(); break;
    default: pageHome();
  }
}

document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  switch (a) {
    case 'ans': answer(+t.dataset.n, +t.dataset.i); break;
    case 'next': if (sess && sess.cur < sess.blocks.length - 1) { sess.cur++; if (S.exam && sess.mode === 'exam') { S.exam.cur = sess.cur; save(); } renderSession(); } break;
    case 'prev': if (sess && sess.cur > 0) { sess.cur--; if (S.exam && sess.mode === 'exam') { S.exam.cur = sess.cur; save(); } renderSession(); } break;
    case 'jump': if (sess) { sess.cur = +t.dataset.b; if (S.exam && sess.mode === 'exam') { S.exam.cur = sess.cur; save(); } renderSession(); } break;
    case 'finish': finishSession(false); break;
    case 'review': if (lastReview) startReview(lastReview); break;
    case 'go5': go5(val('p5c'), +val('p5n'), document.getElementById('p5w').checked, val('p5t')); break;
    case 'go6': go6(+val('p6n'), val('p6t')); break;
    case 'go7': go7(val('p7t'), val('p7t2')); break;
    case 'drill': go5(t.dataset.c, 15, false, 'tip'); break;
    case 'drillc': e.preventDefault(); drillCat(t.dataset.c); break;
    case 'mock': startMock(t.dataset.id); break;
    case 'abandon': if (confirm('Abandonner l\'examen en cours ? Il ne sera pas noté.')) { S.exam = null; save(); pageMock(); } break;
    case 'mockrev': { const x = S.hist.filter(h => h.mock === t.dataset.id).pop(); if (x) histReview(x); break; }
    case 'histrev': histReview(S.hist[+t.dataset.i]); break;
    case 'vgo': vocabStart(val('vt'), +val('vn')); break;
    case 'vans': vocabAnswer(+t.dataset.i); break;
    case 'vnext': voc.i++; voc.ch = null; voc.opts = null; renderVocab(); break;
    case 'vagain': location.hash = '#/vocab'; break;
    case 'export': { const blob = new Blob([JSON.stringify(S)], { type: 'application/json' }); const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = 'toeic-progression.json'; l.click(); URL.revokeObjectURL(u); break; }
    case 'reset': if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { S = { hist: [], q: {}, v: {}, read: {}, exam: null }; save(); pageStats(); } break;
  }
});
function histReview(x) {
  const m = T.mocks.find(mm => mm.id === x.mock); if (!m || !x.ans) return;
  startReview(mockSession(m, 'review', x.ans));
}

window.addEventListener('hashchange', route);
route();
})();
