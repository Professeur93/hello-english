/* Hello English — moteur de l'appli (hors ligne, sans serveur). */
'use strict';
(function () {
const D = window.EN, U = D.units;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a)];
const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const fold = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* ── Icônes ── */
const IC = {
 route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
 refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
 gram: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 pen: '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
 lex: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
 book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8M8 11h6"/>',
 type: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
 chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
 vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
 lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 check: '<path d="M20 6 9 17l-5-5"/>',
 x: '<path d="M18 6 6 18M6 6l12 12"/>',
 star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
 search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
 flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 chev: '<path d="m9 18 6-6-6-6"/>',
 chevl: '<path d="m15 18-6-6 6-6"/>',
 list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ── Toby, la mascotte (un renard) ── */
const MASCOT = `<svg class="toby" viewBox="0 0 100 100" aria-hidden="true"><g class="bd">
<ellipse cx="50" cy="95" rx="26" ry="3.5" fill="#000" opacity=".12"/>
<path d="M17 12 40 33 21 47Z" fill="#E8742A"/><path d="M83 12 60 33 79 47Z" fill="#E8742A"/>
<path d="M22 19 33 32 24 40Z" fill="#5A2E14"/><path d="M78 19 67 32 76 40Z" fill="#5A2E14"/>
<path d="M50 27c23 0 37 13 37 30 0 11-14 27-37 35C27 84 13 68 13 57c0-17 14-30 37-30Z" fill="#F28C38"/>
<path d="M13 57c11 1 26 9 37 35C27 84 13 68 13 57Z" fill="#FFF6EC"/><path d="M87 57c-11 1-26 9-37 35 23-8 37-24 37-35Z" fill="#FFF6EC"/>
<path d="M30 88c6-4 14-6 20-6s14 2 20 6c-6 5-13 7-20 8-7-1-14-3-20-8Z" fill="#2357B8"/>
<path d="M60 86l8 9-6 2-5-9Z" fill="#C9384E"/>
<ellipse class="eye" cx="37" cy="56" rx="4.6" ry="5.8" fill="#1B1B1F"/><ellipse class="eye" cx="63" cy="56" rx="4.6" ry="5.8" fill="#1B1B1F"/>
<circle cx="38.6" cy="53.8" r="1.5" fill="#fff"/><circle cx="64.6" cy="53.8" r="1.5" fill="#fff"/>
<path d="M45 72c0-2.4 2.3-3.6 5-3.6s5 1.2 5 3.6-2.6 4.4-5 4.4-5-2-5-4.4Z" fill="#1B1B1F"/>
<circle cx="27" cy="66" r="3.5" fill="#F7A6A0" opacity=".55"/><circle cx="73" cy="66" r="3.5" fill="#F7A6A0" opacity=".55"/>
</g></svg>`;

/* ── Progression enregistrée sur le téléphone ── */
const KEY = 'hello-english-v1';
const fresh = () => ({xp: 0, days: {}, streak: 0, best: 0, last: 0, done: {}, words: {}, voice: 'en-GB', rate: 1, goal: 20,
 unlock: false, sound: true, welcomed: false, tab: 'path', ok: 0, ko: 0, lessons: 0, verbs: {}});
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) S = Object.assign(fresh(), s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const todayXP = () => S.days[dayNum()] || 0;
const curStreak = () => S.last >= dayNum() - 1 ? S.streak : 0;
function addXP(n) { S.xp += n; const d = dayNum(); S.days[d] = (S.days[d] || 0) + n; }
function bumpStreak() {
 const d = dayNum(); if (S.last === d) return false;
 S.streak = S.last === d - 1 ? S.streak + 1 : 1; S.last = d; S.best = Math.max(S.best, S.streak); return true;
}

/* Répétition espacée : chaque mot est dans une « boîte » ; plus il est su, plus il revient tard. */
const IV = [0, 1, 3, 7, 14, 30, 60];
function seen(en) { if (!S.words[en]) S.words[en] = {b: 1, d: dayNum() + 1}; }
function review(en, ok) {
 const w = S.words[en] || (S.words[en] = {b: 1, d: dayNum()});
 if (ok) { w.b = Math.min(w.b + 1, 6); w.d = dayNum() + IV[w.b]; } else { w.b = 1; w.d = dayNum(); }
}
const dueWords = () => Object.keys(S.words).filter(k => WMAP[k] && S.words[k].d <= dayNum()).sort((a, b) => S.words[a].d - S.words[b].d);

/* ── Voix anglaise du téléphone ── */
let voices = [];
const hasTTS = 'speechSynthesis' in window;
function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) {} }
if (hasTTS) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function voiceFor(lang) {
 const L = v => v.lang.replace('_', '-').toLowerCase();
 let c = voices.filter(v => L(v) === lang.toLowerCase());
 if (!c.length) c = voices.filter(v => L(v).startsWith('en'));
 return c.find(v => /premium|enhanced|natural|neural/i.test(v.name)) || c.find(v => /Daniel|Serena|Kate|Arthur|Samantha|Ava|Evan|Zoe|Nathan/i.test(v.name)) || c[0] || null;
}
/* Voix enregistrée (Jenny, britannique, faite avec Piper) : tous les sons sont dans audio/voice.aac,
   et audio/voice.json dit où commence chacun. Si un son manque, la voix du téléphone prend le relais. */
let VIDX = null, VBUF = null, vLoad = null;
/* Les sons sont dans audio/voice.js (chargé comme un script) : ça marche aussi quand on ouvre index.html depuis le bureau. */
function loadVoice() {
 if (vLoad) return vLoad;
 vLoad = new Promise((ok, ko) => {
  const s = document.createElement('script'); s.src = 'audio/voice.js'; s.async = true;
  s.onload = () => {
   try {
    const V = window.HE_VOICE, bin = atob(V.b), u = new Uint8Array(bin.length);
    for (let j = 0; j < bin.length; j++) u[j] = bin.charCodeAt(j);
    VIDX = V.i; VBUF = u.buffer; delete window.HE_VOICE; ok();
   } catch (e) { ko(e); }
  };
  s.onerror = ko; document.head.appendChild(s);
 }).catch(() => { vLoad = null; });
 return vLoad;
}
const AU = new Audio(); AU.preload = 'auto';
let auReady = false;
const clipUrls = {};
function clipURL(k) {
 if (!clipUrls[k]) { const [o, l] = VIDX[k]; clipUrls[k] = URL.createObjectURL(new Blob([VBUF.slice(o, o + l)], {type: 'audio/aac'})); }
 return clipUrls[k];
}
/* Sur iPhone, un son ne peut démarrer tout seul que si le lecteur a déjà servi après un toucher. */
function unlockAudio() {
 if (auReady) return; auReady = true;
 try { AU.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; const p = AU.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
function stopVoice() { try { AU.pause(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} }
function say(t, slow) {
 const k = normS(t).toLowerCase();
 if (S.voice === 'en-GB' && VIDX && VIDX[k]) {
  stopVoice();
  try {
   AU.src = clipURL(k);
   AU.defaultPlaybackRate = AU.playbackRate = (slow ? 0.7 : 1) * S.rate;
   AU.preservesPitch = true; AU.webkitPreservesPitch = true;
   const p = AU.play(); if (p && p.catch) p.catch(() => {});
   return;
  } catch (e) {}
 }
 if (!hasTTS) { toast("La voix anglaise n'est pas disponible ici."); return; }
 try {
  stopVoice();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = S.voice; const v = voiceFor(S.voice); if (v) u.voice = v;
  u.rate = (slow ? 0.55 : 0.92) * S.rate;
  speechSynthesis.speak(u);
 } catch (e) {}
}
let AC = null;
function sfx(kind) {
 if (!S.sound) return;
 try {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume();
  const t = AC.currentTime, notes = kind === 'ok' ? [740, 988] : kind === 'end' ? [523, 659, 784, 1047] : [233, 185];
  notes.forEach((f, i) => {
   const o = AC.createOscillator(), g = AC.createGain(), s = t + i * .1;
   o.type = kind === 'ko' ? 'triangle' : 'sine'; o.frequency.value = f;
   g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.16, s + .02); g.gain.exponentialRampToValueAtTime(.001, s + .28);
   o.connect(g); g.connect(AC.destination); o.start(s); o.stop(s + .3);
  });
 } catch (e) {}
}
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ── Structure du parcours ── */
const NODES = [
 {k: 'v1', t: 'Vocabulaire 1', ic: 'book', xp: 10},
 {k: 'v2', t: 'Vocabulaire 2', ic: 'book', xp: 10},
 {k: 'gram', t: 'Grammaire', ic: 'gram', xp: 10},
 {k: 'spell', t: 'Orthographe', ic: 'type', xp: 10},
 {k: 'phr', t: 'Phrases', ic: 'chat', xp: 10},
 {k: 'defi', t: 'Défi', ic: 'trophy', xp: 15}];
const OFFS = [0, 52, 78, 52, 0, -52];
const lid = (u, n) => u + '-' + n;
const ORDER = []; U.forEach((x, u) => NODES.forEach((_, n) => ORDER.push({u, n, lv: x.lv})));
const lvDone = lv => ORDER.filter(o => o.lv === lv).every(o => S.done[lid(o.u, o.n)]);
const lvOpen = lv => lv === 0 || S.unlock || lvDone(lv - 1);
function isOpen(u, n) {
 const lv = U[u].lv; if (!lvOpen(lv)) return false; if (S.unlock) return true;
 const k = ORDER.findIndex(o => o.u === u && o.n === n), p = ORDER[k - 1];
 return !p || p.lv !== lv || !!S.done[lid(p.u, p.n)];
}
const nextLesson = () => ORDER.find(o => !S.done[lid(o.u, o.n)] && isOpen(o.u, o.n));
const unitDone = u => NODES.filter((_, n) => S.done[lid(u, n)]).length;
const uc = u => `var(--u${u % 4})`;

/* ── Mots et phrases ── */
const W = u => U[u].words.map((w, i) => ({en: w[0], fr: w[1], xe: w[2], xf: w[3], n: w[4], u, i}));
const WALL = U.flatMap((_, u) => W(u));
const WMAP = Object.fromEntries(WALL.map(w => [w.en, w]));
const lvW = lv => WALL.filter(w => U[w.u].lv === lv);
const lvSent = lv => U.flatMap(x => x.lv === lv ? [...x.words.map(w => w[2]), ...x.gram.ex.map(e => e[0])] : []);
const toks = s => s.replace(/[.!?]+$/, '').split(/\s+/);
const normS = s => String(s).replace(/[’‘`]/g, "'").replace(/[.!?,;:"«»]/g, '').replace(/\s+/g, ' ').trim();
const fill = (s, w) => s.replace('___', w);
const blankH = s => esc(s).replace('___', '<span class="blank">___</span>');

function others(w, pool, f, n = 3) { return pick(uniq(pool.filter(x => x.en !== w.en && x[f] !== w[f]).map(x => x[f])), n); }
function mkTiles(en, pool) {
 const t = toks(en), low = t.map(x => normS(x).toLowerCase());
 const extra = uniq(pool.flatMap(s => toks(s)).map(x => normS(x)).filter(x => x && x !== 'I' && !low.includes(x.toLowerCase())).map(x => x.toLowerCase()));
 return shuffle([...t, ...pick(extra, 2)]);
}
function hideLetters(it) {
 const w = it[0], idx = [...w].map((c, i) => /[a-z]/i.test(c) && i > 0 ? i : -1).filter(i => i >= 0);
 const tricky = idx.filter(i => it[1].some(x => x[i] !== w[i]));
 let h = tricky.slice(0, 3); const want = Math.max(2, Math.round(idx.length * .35));
 for (const i of shuffle(idx)) { if (h.length >= want) break; if (!h.includes(i)) h.push(i); }
 return [...w].map((c, i) => h.includes(i) ? '_' : c).join(' ');
}

/* ── Fabrique d'exercices ── */
const X = {
 intro: w => ({type: 'intro', w: w.en, word: w}),
 sheet: (kick, t, p, ex) => ({type: 'sheet', kick, t, p, ex}),
 enfr: (w, p) => ({type: 'choice', w: w.en, label: 'Que veut dire ce mot ?', big: w.en, bigEn: 1, say: w.en, opts: shuffle([w.fr, ...others(w, p, 'fr')]), ans: w.fr}),
 fren: (w, p) => ({type: 'choice', w: w.en, label: 'Comment dit-on en anglais ?', big: w.fr, opts: shuffle([w.en, ...others(w, p, 'en')]), ans: w.en, optSay: 1, after: w.en}),
 listen: (w, p) => ({type: 'choice', w: w.en, label: 'Écoute et choisis le mot entendu', audio: w.en, opts: shuffle([w.en, ...others(w, p, 'en')]), ans: w.en, tr: w.en + ' = ' + w.fr}),
 type: w => ({type: 'input', w: w.en, label: 'Écris en anglais', big: w.fr, ans: w.en, loose: 1, after: w.en}),
 match: ws => ({type: 'match', pairs: ws.map(w => [w.en, w.fr])}),
 build: (en, fr, pool) => ({type: 'tiles', label: 'Traduis cette phrase', big: fr, ans: en, tiles: mkTiles(en, pool), after: en}),
 buildL: (en, fr, pool) => ({type: 'tiles', label: "Écoute et remets les mots dans l'ordre", audio: en, ans: en, tiles: mkTiles(en, pool), tr: fr}),
 sent: (en, fr, pool) => ({type: 'choice', label: 'Quelle est la bonne traduction ?', big: fr, opts: shuffle([en, ...pick(uniq(pool.filter(x => x !== en)), 2)]), ans: en, optSay: 1, after: en}),
 gram: q => ({type: 'choice', label: 'Complète la phrase', big: q[0], html: blankH(q[0]), bigEn: 1, opts: shuffle(q[2]), ans: q[1], tr: q[3], after: fill(q[0], q[1]), tip: 1}),
 spc: (it, sp) => it[4]
  ? {type: 'choice', label: sp.q || 'Complète la phrase :', big: it[4], html: blankH(it[4]), bigEn: 1, opts: shuffle([it[0], ...it[1]]), ans: it[0], tr: it[2], after: fill(it[4], it[0])}
  : {type: 'choice', label: sp.q || 'Quelle est la bonne orthographe ?', audio: it[0], sub: '« ' + it[2] + ' »', opts: shuffle([it[0], ...it[1]]), ans: it[0]},
 dict: it => it[4]
  ? {type: 'input', label: 'Écoute et écris le mot manquant', audio: fill(it[4], it[0]), big: it[4], html: blankH(it[4]), bigEn: 1, sub: it[2], ans: it[0], strict: 1}
  : {type: 'input', label: 'Dictée : écoute et écris le mot', audio: it[0], sub: '« ' + it[2] + ' »', ans: it[0], alts: it[3] || [], strict: 1, cs: /^[A-Z]/.test(it[0])},
 miss: it => it[4] ? X.dict(it)
  : {type: 'input', label: 'Complète le mot (écris-le en entier)', audio: it[0], big: hideLetters(it), mono: 1, sub: '« ' + it[2] + ' »', ans: it[0], alts: it[3] || [], strict: 1, cs: /^[A-Z]/.test(it[0])}
};
const sheetGram = u => X.sheet('Fiche de grammaire', U[u].gram.t, U[u].gram.p, U[u].gram.ex);
const sheetSpell = u => X.sheet("Règle d'orthographe", U[u].spell.t, U[u].spell.p, U[u].spell.items.map(it => [it[4] ? fill(it[4], it[0]) : it[0], it[4] ? it[2] : it[2]]));
const shortEx = w => toks(w.xe).length <= 8;

/* ── Verbes irréguliers ── */
const VB = (D.verbs || []).map(v => ({b: v[0], p: v[1], pp: v[2], fr: v[3]}));
const VG = Array.from({length: Math.ceil(VB.length / 10)}, (_, g) => VB.slice(g * 10, g * 10 + 10));
const showF = f => f.replace(/\//g, ' / ');
/* Mots qui s'écrivent pareil mais se prononcent autrement : on donne à la voix une orthographe qui force le bon son. */
const VPRON = {read: ['read', 'red', 'red'], tear: ['tare', 'tore', 'torn']};
const vSay = v => (VPRON[v.b] || [v.b, v.p, v.pp]).map(f => f.split('/').join(', ')).join('. ') + '.';
const vShow = v => `${v.b}, ${showF(v.p)}, ${showF(v.pp)}`;
const vReg = b => b === 'be' ? 'is' : b.endsWith('e') ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : b + 'ed';
const vSayBase = v => (VPRON[v.b] || [v.b])[0];
function vOpts(v, key) {
 const ans = showF(v[key]), parts = v[key].split('/'), out = [];
 const cands = [vReg(v.b), key === 'p' ? v.pp : v.p, v.b, ...shuffle(VB).map(x => x[key])].map(showF);
 for (const c of cands) {
  if (out.length >= 2) break;
  if (c !== ans && !c.split(' / ').some(x => parts.includes(x)) && !out.includes(c)) out.push(c);
 }
 return shuffle([ans, ...out]);
}
const LBL = {p: 'le prétérit', pp: 'le participe passé'};
const XV = {
 table: (vs, title) => X.sheet('Verbes irréguliers', title, "Écoute chaque verbe et répète ses trois formes à voix haute : la base, le prétérit (I went), puis le participe passé (I have gone).", vs.map(v => [vShow(v), v.fr, vSay(v)])),
 choose: (v, k) => ({type: 'choice', label: 'Quel est ' + LBL[k] + ' ?', big: v.b, bigEn: 1, say: vSayBase(v), sub: '« ' + v.fr + ' »', opts: vOpts(v, k), ans: showF(v[k]), after: vSay(v), tr: vShow(v)}),
 write: (v, k) => ({type: 'input', label: 'Écris ' + LBL[k], big: v.b, bigEn: 1, say: vSayBase(v), sub: '« ' + v.fr + ' »', ans: v[k].split('/')[0], alts: [...v[k].split('/'), showF(v[k]), v[k]], strict: 1, after: vSay(v), tr: vShow(v)}),
 match: vs => ({type: 'match', pairs: vs.map(v => [v.b, showF(v.p), vSayBase(v)])})
};
const vMix = (v, i) => [XV.choose(v, 'p'), XV.choose(v, 'pp'), XV.write(v, 'p'), XV.write(v, 'pp')][i % 4];

function buildLesson(u, n) {
 const x = U[u], ws = W(u), pool = lvW(x.lv).concat(ws), sents = lvSent(x.lv), k = NODES[n].k, sp = x.spell;
 if (k === 'v1' || k === 'v2') {
  const g = k === 'v1' ? ws.slice(0, 6) : ws.slice(6, 12), a = g.slice(0, 3), b = g.slice(3);
  const bw = g.filter(shortEx);
  return [...a.map(X.intro), ...shuffle(a).map(w => X.enfr(w, pool)), ...b.map(X.intro), ...shuffle(b).map(w => X.fren(w, pool)),
   X.match(pick(g, 5)), ...pick(g, 2).map(w => X.listen(w, pool)), X.type(pick(g, 1)[0]),
   ...pick(bw.length ? bw : g, 1).map(w => X.build(w.xe, w.xf, sents))];
 }
 if (k === 'gram') return [sheetGram(u), ...shuffle(x.gram.q).map(X.gram), ...pick(x.gram.ex, 2).map(e => X.build(e[0], e[1], sents))];
 if (k === 'spell') return [sheetSpell(u), ...shuffle(sp.items).map((it, i) => [X.spc, X.dict, X.miss][i % 3](it, sp)), ...pick(sp.items, 2).map(it => X.spc(it, sp))];
 if (k === 'phr') {
  const sel = shuffle(ws.filter(shortEx)), out = [];
  sel.slice(0, 5).forEach(w => out.push(X.build(w.xe, w.xf, sents)));
  sel.slice(5, 7).forEach(w => out.push(X.buildL(w.xe, w.xf, sents)));
  sel.slice(7, 9).forEach(w => out.push(X.sent(w.xe, w.xf, sents)));
  return [out[0], out[7], out[1], out[5], out[2], out[8], out[3], out[6], out[4]].filter(Boolean);
 }
 /* défi */
 const s6 = pick(ws, 6), fns = [X.enfr, X.fren, X.listen, X.type, X.fren, X.listen];
 const old = pick(WALL.filter(w => w.u !== u && S.words[w.en]), 2);
 const vv = pick(VB.slice(0, (x.lv + 1) * 25), 2).map((v, i) => XV.choose(v, i ? 'pp' : 'p'));
 return [...shuffle([...s6.map((w, i) => fns[i](w, pool)), ...pick(x.gram.q, 3).map(X.gram),
  ...pick(sp.items, 3).map((it, i) => [X.spc, X.dict, X.miss][i](it, sp)), ...old.map(w => X.fren(w, WALL)), ...vv]),
  X.match(pick(ws, 5)), ...pick(ws.filter(shortEx), 1).map(w => X.build(w.xe, w.xf, sents))];
}

/* ── Séance d'exercices ── */
let L = null;
function startLesson(u, n) {
 closeSheet();
 const nd = NODES[n];
 startSession({id: lid(u, n), steps: buildLesson(u, n), xp: nd.xp, c: uc(u), u, n});
}
function startSession(cfg) {
 L = Object.assign({i: 0, ok: 0, ko: 0, t0: Date.now()}, cfg);
 L.steps = cfg.steps.filter(Boolean);
 if (!L.steps.length) { toast('Rien à réviser pour le moment.'); L = null; return; }
 const lz = $('#lesson');
 lz.style.setProperty('--c', L.c || 'var(--pri)');
 lz.innerHTML = `<div class="lz"><div class="lz-top"><button class="icbtn" data-act="quit" aria-label="Quitter">${ic('x')}</button><div class="bar"><i id="lzbar" style="width:0"></i></div><span class="lz-n" id="lzn"></span></div><div class="lz-body" id="lzb"></div><div class="lz-foot" id="lzf"></div></div>`;
 lz.hidden = false; document.body.classList.add('in-lesson');
 step();
}
function step() {
 const s = L.steps[L.i];
 L.sel = null; L.res = null; L.picked = []; L.m = {l: null, r: null, done: []};
 $('#lzbar').style.width = Math.round(L.i / L.steps.length * 100) + '%';
 $('#lzn').textContent = (L.i + 1) + '/' + L.steps.length;
 const b = $('#lzb'); b.innerHTML = body(s); b.scrollTop = 0;
 foot();
 if (s.type === 'intro') { seen(s.w); setTimeout(() => say(s.word.en), 250); }
 else if (s.audio) setTimeout(() => say(s.audio), 300);
 else if (s.say) setTimeout(() => say(s.say), 300);
 const inp = $('#inp');
 if (inp) { inp.addEventListener('input', () => { const f = $('#lzf .btn'); if (f && !L.res) f.disabled = !inp.value.trim(); }); try { inp.focus(); } catch (e) {} }
}
const audBlock = t => `<div class="aud"><button class="say xl" data-say="${esc(t)}" aria-label="Écouter">${ic('vol')}</button><button class="say slow" data-say="${esc(t)}" data-slow="1" aria-label="Écouter lentement">🐢</button></div>`;
function prompt(s) {
 return `<div class="prompt">${s.audio ? audBlock(s.audio) : ''}${s.big ? `<div class="q ${s.bigEn ? 'en' : ''} ${s.mono ? 'mono' : ''}">${s.html || esc(s.big)}${s.say ? ` <button class="say sm" data-say="${esc(s.say)}" aria-label="Écouter">${ic('vol')}</button>` : ''}</div>` : ''}${s.sub ? `<div class="sub">${esc(s.sub)}</div>` : ''}</div>`;
}
function body(s) {
 if (s.type === 'intro') {
  const w = s.word;
  return `<div class="kick">${ic('star')} Nouveau mot</div><div class="card intro">
   <div class="w">${esc(w.en)}</div><div class="fr">${esc(w.fr)}</div>
   <div class="acts"><button class="say" data-say="${esc(w.en)}" aria-label="Écouter">${ic('vol')}</button><button class="say slow" data-say="${esc(w.en)}" data-slow="1" aria-label="Écouter lentement">🐢</button></div>
   ${w.n ? `<div class="note">💡 ${esc(w.n)}</div>` : ''}
   <div class="sep"></div><span class="tag">Exemple</span>
   <div class="ex-en">${esc(w.xe)} <button class="say sm" data-say="${esc(w.xe)}" aria-label="Écouter l'exemple">${ic('vol')}</button></div>
   <div class="ex-fr">${esc(w.xf)}</div></div>`;
 }
 if (s.type === 'sheet') return `<div class="kick">${ic(s.kick.startsWith('Fiche') ? 'gram' : 'type')} ${esc(s.kick)}</div><div class="card sheetc"><h2>${esc(s.t)}</h2><p>${esc(s.p)}</p>${exList(s.ex)}</div>`;
 if (s.type === 'choice') return `<div class="kick">${esc(s.label)}</div>${prompt(s)}<div class="opts">${s.opts.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
 if (s.type === 'input') return `<div class="kick">${esc(s.label)}</div>${prompt(s)}<input id="inp" class="inp" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Écris en anglais…" aria-label="Ta réponse">`;
 if (s.type === 'tiles') return `<div class="kick">${esc(s.label)}</div>${prompt(s)}<div class="ans" id="ans"></div><div class="bank" id="bank">${tilesHTML(s)}</div>`;
 if (s.type === 'match') {
  const ks = s.pairs.map((_, i) => i);
  return `<div class="kick">Associe les paires</div><div class="match"><div class="col">${shuffle(ks).map(k => `<button class="mb" data-act="m" data-side="l" data-k="${k}">${esc(s.pairs[k][0])}</button>`).join('')}</div><div class="col">${shuffle(ks).map(k => `<button class="mb" data-act="m" data-side="r" data-k="${k}">${esc(s.pairs[k][1])}</button>`).join('')}</div></div>`;
 }
 return '';
}
const exList = ex => `<div class="exs">${ex.map(e => `<button class="exrow" data-say="${esc(e[2] || e[0])}"><span>${ic('vol')}</span><div><b>${esc(e[0])}</b><small>${esc(e[1])}</small></div></button>`).join('')}</div>`;
function tilesHTML(s) { return s.tiles.map((t, i) => `<button class="tile ${L.picked.includes(i) ? 'used' : ''}" data-act="tile" data-i="${i}">${esc(t)}</button>`).join(''); }
function drawTiles() {
 const s = L.steps[L.i];
 $('#ans').innerHTML = L.picked.map((i, k) => `<button class="tile" data-act="untile" data-k="${k}">${esc(s.tiles[i])}</button>`).join('');
 $('#bank').innerHTML = tilesHTML(s);
 const f = $('#lzf .btn'); if (f) f.disabled = !L.picked.length;
}
function ready() {
 const s = L.steps[L.i];
 if (s.type === 'choice') return L.sel != null;
 if (s.type === 'tiles') return L.picked.length > 0;
 if (s.type === 'input') { const i = $('#inp'); return !!(i && i.value.trim()); }
 return true;
}
const PRAISE = ['Bravo !', 'Excellent !', 'Parfait !', 'Super !', 'Bien joué !', 'Great job!', 'Well done!'];
function foot() {
 const s = L.steps[L.i], f = $('#lzf');
 if (L.res) {
  const ok = L.res.ok;
  f.className = 'lz-foot ' + (ok ? 'ok' : 'ko');
  f.innerHTML = `<div class="fb">${ok ? `<div class="fb-m jump">${MASCOT}</div>` : ''}<div class="fb-t"><div class="fb-h">${ok ? ic('check') + ' ' + (L.res.typo ? 'Presque parfait !' : PRAISE[Math.random() * PRAISE.length | 0]) : ic('x') + ' Pas tout à fait…'}</div>${L.res.html}</div></div><button class="btn" data-act="next">Continuer</button>`;
  return;
 }
 f.className = 'lz-foot';
 if (s.type === 'intro' || s.type === 'sheet') f.innerHTML = `<button class="btn" data-act="next">${s.type === 'sheet' ? "J'ai compris" : 'Continuer'}</button>`;
 else if (s.type === 'match') f.innerHTML = `<button class="btn" disabled>Continuer</button>`;
 else f.innerHTML = `<button class="btn" data-act="check" ${ready() ? '' : 'disabled'}>Vérifier</button>`;
}
function lev(a, b) {
 const m = a.length, n = b.length, d = Array.from({length: m + 1}, (_, i) => [i]);
 for (let j = 1; j <= n; j++) d[0][j] = j;
 for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
 return d[m][n];
}
function accept(s, val) {
 let v = normS(val), a = [s.ans, ...(s.alts || [])].map(normS);
 if (!s.cs) { v = v.toLowerCase(); a = a.map(x => x.toLowerCase()); }
 if (s.loose) { const strip = x => x.replace(/^(to|a|an|the) /i, ''); v = strip(v); a = a.map(strip); }
 if (a.includes(v)) return {ok: true};
 if (s.cs && a.some(x => x.toLowerCase() === v.toLowerCase())) return {ok: false, why: "Attention à la majuscule : ce mot en prend toujours une en anglais."};
 if (s.loose && a.some(x => x.length > 3 && lev(x, v) === 1)) return {ok: true, typo: true};
 return {ok: false};
}
function check() {
 const s = L.steps[L.i]; if (L.res || !ready()) return;
 let r = {ok: false};
 if (s.type === 'choice') {
  r.ok = s.opts[L.sel] === s.ans;
  document.querySelectorAll('#lzb .opt').forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (s.opts[i] === s.ans) b.classList.add('right'); else if (i === L.sel) b.classList.add('wrong'); });
 } else if (s.type === 'input') {
  const inp = $('#inp'); r = accept(s, inp.value); inp.disabled = true; inp.classList.add(r.ok ? 'right' : 'wrong'); inp.blur();
 } else if (s.type === 'tiles') {
  r.ok = normS(L.picked.map(i => s.tiles[i]).join(' ')).toLowerCase() === normS(s.ans).toLowerCase();
  document.querySelectorAll('#lzb .tile').forEach(b => b.disabled = true);
 }
 let h = '';
 if (!r.ok) h += `<div>Bonne réponse : <b>${esc(s.type === 'tiles' ? s.ans : s.ans)}</b></div>`;
 else if (r.typo) h += `<div>Orthographe exacte : <b>${esc(s.ans)}</b></div>`;
 if (r.why) h += `<div>${esc(r.why)}</div>`;
 if (s.tr) h += `<div class="tr">${esc(s.tr)}</div>`;
 else if (s.type === 'tiles' && s.big) h += `<div class="tr">${esc(s.big)}</div>`;
 L.res = {ok: r.ok, typo: r.typo, html: h};
 if (!s.retry) r.ok ? L.ok++ : L.ko++;
 if (!r.ok && !s.retry) L.steps.push(Object.assign({}, s, {retry: true, opts: s.opts ? shuffle(s.opts) : s.opts, tiles: s.tiles ? shuffle(s.tiles) : s.tiles}));
 if (s.w) { if (L.review) review(s.w, r.ok); else if (!r.ok && S.words[s.w]) { S.words[s.w].b = 1; S.words[s.w].d = dayNum(); } }
 sfx(r.ok ? 'ok' : 'ko');
 if (s.after) setTimeout(() => say(s.after), 380);
 foot();
}
function matchTap(el) {
 const s = L.steps[L.i], side = el.dataset.side, k = +el.dataset.k;
 if (side === 'l') say(s.pairs[k][2] || s.pairs[k][0]);
 document.querySelectorAll(`#lzb .mb[data-side="${side}"]`).forEach(b => b.classList.remove('sel'));
 el.classList.add('sel'); L.m[side] = k;
 if (L.m.l == null || L.m.r == null) return;
 const l = $(`#lzb .mb[data-side="l"][data-k="${L.m.l}"]`), rr = $(`#lzb .mb[data-side="r"][data-k="${L.m.r}"]`);
 if (L.m.l === L.m.r) {
  [l, rr].forEach(b => { b.classList.remove('sel'); b.classList.add('gone'); });
  L.m.done.push(L.m.l); sfx('ok');
  if (L.m.done.length === s.pairs.length) { L.ok++; L.res = {ok: true, html: '<div>Toutes les paires sont trouvées.</div>'}; setTimeout(foot, 250); }
 } else {
  [l, rr].forEach(b => { b.classList.remove('sel'); b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); });
  sfx('ko');
 }
 L.m.l = L.m.r = null;
}
function next() {
 if (!L) return;
 if (L.finished) { closeLesson(); return; }
 L.i++;
 if (L.i >= L.steps.length) finish(); else step();
}
function finish() {
 const tot = L.ok + L.ko, acc = tot ? Math.round(L.ok / tot * 100) : 100;
 const xp = L.review ? Math.max(2, L.ok) : (L.xp || 10) + (L.ko === 0 ? 5 : 0);
 const before = todayXP();
 addXP(xp); const newDay = bumpStreak();
 const first = L.id && !S.done[L.id];
 if (L.id) S.done[L.id] = true;
 if (L.vg != null) { S.verbs = S.verbs || {}; S.verbs[L.vg] = Math.max(S.verbs[L.vg] || 0, acc); }
 if (L.id && NODES[L.n].k.startsWith('v')) W(L.u).forEach(w => { if (NODES[L.n].k === 'v1' ? w.i < 6 : w.i >= 6) seen(w.en); });
 S.lessons++; S.ok += L.ok; S.ko += L.ko; save();
 L.finished = true;
 const secs = Math.round((Date.now() - L.t0) / 1000), goalNow = before < S.goal && todayXP() >= S.goal;
 sfx('end'); confetti();
 $('#lzbar').style.width = '100%'; $('#lzn').textContent = '';
 const msg = acc === 100 ? 'Sans faute ! +5 XP de bonus.' : acc >= 80 ? 'Très beau travail.' : acc >= 60 ? 'Bien ! Les mots ratés reviendront en révision.' : "Courage : c'est en se trompant qu'on retient.";
 $('#lzb').innerHTML = `<div class="end"><div class="party">${MASCOT}</div><h2>${esc(L.endTitle || 'Leçon terminée !')}</h2><p>${L.review ? 'Les mots reviendront au bon moment.' : esc(msg)}</p>
  <div class="tiles3"><div style="--c:var(--gold)"><small>XP</small><b>+${xp}</b></div><div style="--c:var(--ok)"><small>Précision</small><b>${acc}%</b></div><div style="--c:var(--pri)"><small>Temps</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div></div>
  ${newDay ? `<div class="streakmsg">${ic('flame')} Série : ${S.streak} jour${S.streak > 1 ? 's' : ''} !</div>` : ''}
  ${goalNow ? `<p style="margin-top:14px">🎯 Objectif du jour atteint !</p>` : ''}
  ${first && L.n === 5 ? `<p style="margin-top:14px">🏆 Unité ${L.u + 1} terminée !</p>` : ''}</div>`;
 const f = $('#lzf'); f.className = 'lz-foot'; f.innerHTML = `<button class="btn" data-act="next">Continuer</button>`;
}
function confetti() {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const c = document.createElement('div'); c.className = 'confetti';
 const cols = ['#2357B8', '#1A8F5F', '#C9384E', '#F0B53A', '#7E47C9', '#F28C38'];
 c.innerHTML = Array.from({length: 40}, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.random() * cols.length | 0]};animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * .5}s"></i>`).join('');
 document.body.appendChild(c); setTimeout(() => c.remove(), 4000);
}
function closeLesson() {
 stopVoice();
 const lz = $('#lesson'); lz.hidden = true; lz.innerHTML = ''; document.body.classList.remove('in-lesson');
 const done = L && L.finished, u = L && L.u; L = null;
 render();
 if (done && u != null && S.tab === 'path') { view.lv = null; render(); }
}

/* ── Séances d'entraînement ── */
const mixFns = [X.enfr, X.fren, X.listen, X.type];
function practiceWords(keys, title) {
 const ws = keys.map(k => WMAP[k]).filter(Boolean);
 startSession({steps: ws.map(w => mixFns[Math.random() * 4 | 0](w, WALL)), review: true, endTitle: title});
}
function reviewDue() { practiceWords(dueWords().slice(0, 12), 'Révision terminée !'); }
function freePractice() { practiceWords(pick(Object.keys(S.words).filter(k => WMAP[k]), 10), 'Entraînement terminé !'); }
function gramPractice(u) { closeSheet(); startSession({steps: [sheetGram(u), ...shuffle(U[u].gram.q).map(X.gram)], xp: 5, c: uc(u), endTitle: 'Fiche révisée !'}); }
function spellPractice(u) { const sp = U[u].spell; closeSheet(); startSession({steps: [sheetSpell(u), ...shuffle(sp.items).map((it, i) => [X.spc, X.dict, X.miss][i % 3](it, sp))], xp: 5, c: uc(u), endTitle: 'Règle révisée !'}); }
function dictation() {
 const lvs = D.levels.map((_, i) => i).filter(lvOpen);
 const items = U.flatMap(x => lvs.includes(x.lv) ? x.spell.items.filter(it => !it[4]) : []);
 const words = Object.keys(S.words).filter(k => WMAP[k]).map(k => [k, [], WMAP[k].fr]);
 const all = pick(items, 6).concat(pick(words, 4));
 startSession({steps: shuffle(all.length >= 10 ? all : pick(items, 10)).map(X.dict), xp: 5, endTitle: 'Dictée terminée !'});
}

function verbGroup(g) { startSession({steps: [XV.table(VG[g], 'Groupe ' + (g + 1)), ...shuffle(VG[g]).map(vMix), XV.match(pick(VG[g], 5))], xp: 10, vg: g, c: uc(g), endTitle: 'Groupe ' + (g + 1) + ' révisé !'}); }
function verbTest() { startSession({steps: pick(VB, 20).map((v, i) => vMix(v, i + (Math.random() * 4 | 0))), xp: 15, vg: 'test', endTitle: 'Test terminé !'}); }

/* ── Écrans principaux ── */
const view = {lv: null, lexQ: '', lexLv: -1, open: null};
const TABS = [['path', 'Parcours', 'route'], ['review', 'Révision', 'refresh'], ['gram', 'Grammaire', 'gram'], ['spell', 'Orthographe', 'pen'], ['lex', 'Lexique', 'lex']];
function render() {
 $('#hd-streak').textContent = curStreak();
 $('#hd-fl').classList.toggle('on', S.last === dayNum());
 $('#hd-xp').textContent = S.xp;
 $('#tabs').innerHTML = TABS.map(([k, t, i]) => `<button class="${S.tab === k || (k === 'gram' && S.tab === 'verbs') ? 'on' : ''}" data-act="tab" data-v="${k}">${ic(i)}<span>${t}</span></button>`).join('');
 const m = $('#main');
 m.innerHTML = ({path: vPath, review: vReview, gram: vGram, spell: vSpell, lex: vLex, verbs: vVerbs}[S.tab] || vPath)();
 if (S.tab === 'lex') { const q = $('#lexq'); q.addEventListener('input', () => { view.lexQ = q.value; $('#lexl').innerHTML = lexList(); }); }
 if (S.tab === 'verbs') { const q = $('#vq'); q.addEventListener('input', () => { view.vq = q.value; $('#vl').innerHTML = verbList(); }); }
 if (S.tab === 'path') { const c = $('.nw .bubble'); if (c && !view.scrolled) { view.scrolled = true; } }
}
function vPath() {
 const nx = nextLesson();
 if (view.lv == null) view.lv = nx ? U[nx.u].lv : 0;
 const tx = todayXP(), pct = Math.min(100, Math.round(tx / S.goal * 100)), nSeen = Object.keys(S.words).length;
 let h = '';
 if (nx) {
  const x = U[nx.u], first = !S.lessons;
  h += `<section class="hero" style="--c:${uc(nx.u)}"><div class="hero-top"><div class="hero-m">${MASCOT}</div><div style="flex:1;min-width:0"><div class="kick-s">${first ? 'Ta première leçon' : 'Ta prochaine leçon'}</div><h2>${esc(NODES[nx.n].t)} · ${esc(x.t)}</h2><div class="bar"><i style="width:${unitDone(nx.u) / 6 * 100}%"></i></div></div></div><button class="btn white" data-act="start" data-u="${nx.u}" data-n="${nx.n}">C'est parti !</button></section>`;
 } else {
  h += `<section class="hero"><div class="hero-top"><div class="hero-m">${MASCOT}</div><div><div class="kick-s">Félicitations</div><h2>Tu as terminé tout le parcours !</h2></div></div><button class="btn white" data-act="tab" data-v="review">Réviser mes mots</button></section>`;
 }
 h += `<section class="card goal"><div class="ring"><svg viewBox="0 0 36 36"><circle class="trk" cx="18" cy="18" r="15.9"/><circle class="val" cx="18" cy="18" r="15.9" stroke-dasharray="${pct} 100" ${pct ? '' : 'style="display:none"'}/></svg><b>${pct}%</b></div><div><h3>${tx} / ${S.goal} XP aujourd'hui</h3><p>${curStreak() ? `🔥 Série de ${curStreak()} jour${curStreak() > 1 ? 's' : ''}` : '🔥 Fais une leçon pour lancer ta série'}</p><p>${nSeen} / ${WALL.length} mots vus</p></div></section>`;
 h += `<div class="chips">${D.levels.map((l, i) => `<button class="chip ${view.lv === i ? 'on' : ''} ${lvOpen(i) ? '' : 'lock'}" data-act="lvl" data-v="${i}">${lvOpen(i) ? '' : ic('lock') + ' '}${esc(l.name)}<small>${l.cefr} · ${U.filter(x => x.lv === i).length * 12} mots</small></button>`).join('')}</div>`;
 h += `<p class="muted" style="font-size:14px;margin:6px 2px 0">${esc(D.levels[view.lv].d)}</p>`;
 U.forEach((x, u) => {
  if (x.lv !== view.lv) return;
  h += `<section class="unit" style="--c:${uc(u)}"><div class="ubanner"><div><small>Unité ${u + 1} · ${unitDone(u)}/6</small><h3>${esc(x.t)}</h3></div><div class="en">${esc(x.en)}</div></div><p class="udesc">${esc(x.d)}</p><div class="nodes">`;
  NODES.forEach((nd, n) => {
   const id = lid(u, n), cur = nx && nx.u === u && nx.n === n;
   const st = S.done[id] ? 'done' : isOpen(u, n) ? 'open' : 'lock';
   h += `<div class="nw ${cur ? 'has-b' : ''}" style="--x:${OFFS[n]}px">${cur ? '<div class="bubble">Commencer</div>' : ''}<button class="node ${st} ${cur ? 'cur' : ''}" data-act="node" data-u="${u}" data-n="${n}" aria-label="${esc(nd.t)}">${ic(st === 'lock' ? 'lock' : st === 'done' ? 'check' : nd.ic)}</button><div class="nlabel">${esc(nd.t)}</div></div>`;
  });
  h += `</div></section>`;
 });
 return h;
}
function vReview() {
 const due = dueWords(), keys = Object.keys(S.words).filter(k => WMAP[k]);
 if (!keys.length) return `<h1 class="h1">Révision</h1><div class="card empty"><div class="side-m" style="margin:0 auto 10px">${MASCOT}</div><p>Aucun mot à réviser pour l'instant.<br>Fais ta première leçon : les mots appris reviendront ici juste avant que tu les oublies.</p><br><button class="btn" data-act="tab" data-v="path">Aller au parcours</button></div>`;
 const bx = [0, 0, 0, 0]; keys.forEach(k => { const b = S.words[k].b; bx[b <= 1 ? 0 : b <= 3 ? 1 : b <= 5 ? 2 : 3]++; });
 return `<h1 class="h1">Révision</h1><p class="lead">Les mots reviennent juste avant que tu les oublies.</p>
 <section class="card"><div class="row"><div style="flex:1"><div class="big-n">${due.length}</div><div class="muted">mot${due.length > 1 ? 's' : ''} à revoir aujourd'hui</div></div><div class="side-m">${MASCOT}</div></div><br>
 ${due.length ? `<button class="btn" data-act="due">Réviser ${Math.min(12, due.length)} mots</button>` : `<button class="btn" disabled>Tout est à jour ✓</button>`}</section>
 <section class="card"><b>Entraînement libre</b><p class="muted" style="font-size:14.5px;margin:4px 0 14px">10 mots au hasard parmi ceux que tu as vus.</p><button class="btn ghost" data-act="free">S'entraîner</button></section>
 <button class="lcard" data-act="tab" data-v="verbs"><span class="lic" style="--c:var(--u2)">${ic('list')}</span><div><b>Verbes irréguliers</b><small>${VB.length} verbes à réviser par groupes</small></div><span class="end">${ic('chev')}</span></button>
 <section class="card"><b>Ta mémoire</b><div class="boxes"><div><b>${bx[0]}</b><small>Nouveaux</small></div><div><b>${bx[1]}</b><small>En cours</small></div><div><b>${bx[2]}</b><small>Bien sus</small></div><div><b>${bx[3]}</b><small>Maîtrisés</small></div></div></section>`;
}
function listByLevel(kind) {
 return D.levels.map((l, lv) => `<h3 class="sec">${esc(l.name)} · ${l.cefr}</h3>` + U.map((x, u) => {
  if (x.lv !== lv) return '';
  const r = kind === 'gram' ? x.gram : x.spell, done = S.done[lid(u, kind === 'gram' ? 2 : 3)];
  return `<button class="lcard" data-act="${kind}" data-u="${u}"><span class="lic" style="--c:${uc(u)}">${ic(kind === 'gram' ? 'gram' : 'type')}</span><div><b>${esc(r.t)}</b><small>Unité ${u + 1} · ${esc(x.t)}</small></div><span class="end ${done ? 'ok' : ''}">${ic(done ? 'check' : 'chev')}</span></button>`;
 }).join('')).join('');
}
function vGram() {
 return `<h1 class="h1">Grammaire</h1><p class="lead">${U.length} fiches courtes en français, avec des exemples à écouter et 8 exercices chacune.</p>
 <button class="lcard" data-act="tab" data-v="verbs"><span class="lic" style="--c:var(--u2)">${ic('list')}</span><div><b>Verbes irréguliers</b><small>${VB.length} verbes en ${VG.length} groupes, et un test</small></div><span class="end">${ic('chev')}</span></button>
 <button class="lcard" data-act="tenses"><span class="lic" style="--c:var(--u1)">${ic('clock')}</span><div><b>Tableau de tous les temps</b><small>${D.tenses.length} temps et formes, avec un exemple</small></div><span class="end">${ic('chev')}</span></button>
 ${listByLevel('gram')}`;
}
function vVerbs() {
 const sc = S.verbs || {};
 return `<button class="back" data-act="tab" data-v="gram">${ic('chevl')} Grammaire</button><h1 class="h1">Verbes irréguliers</h1><p class="lead">Les ${VB.length} verbes irréguliers les plus courants, par groupes de 10, du plus fréquent au plus rare.</p>
 <section class="card"><div class="row"><div class="lic" style="width:52px;height:52px">${ic('trophy')}</div><div style="flex:1"><b>Test : 20 verbes au hasard</b><p class="muted" style="font-size:14.5px">${sc.test != null ? 'Meilleur score : ' + sc.test + ' %' : 'Prétérit et participe passé mélangés.'}</p></div></div><br><button class="btn" data-act="vtest">Faire le test</button></section>
 <h3 class="sec">Les groupes</h3>
 ${VG.map((vs, g) => `<button class="lcard" data-act="vgroup" data-g="${g}"><span class="lic num" style="--c:${uc(g)}">${g + 1}</span><div><b>Groupe ${g + 1}</b><small>${esc(vs.map(v => v.b).join(', '))}</small></div><span class="end ${sc[g] >= 80 ? 'ok' : ''}">${sc[g] != null ? `<b style="font-size:14px">${sc[g]} %</b>` : ic('chev')}</span></button>`).join('')}
 <h3 class="sec">La liste complète</h3>
 <div class="search">${ic('search')}<input id="vq" type="search" placeholder="Chercher un verbe (anglais ou français)" value="${esc(view.vq || '')}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></div>
 <div id="vl">${verbList()}</div>`;
}
function verbList() {
 const q = fold((view.vq || '').trim());
 const vs = VB.filter(v => !q || fold([v.b, v.p, v.pp, v.fr].join(' ')).includes(q));
 if (!vs.length) return `<div class="empty">Aucun verbe trouvé.</div>`;
 return `<div class="vr vh"><span>Base</span><span>Prétérit</span><span>Participe passé</span></div>${vs.map(v => `<button class="vr" data-say="${esc(vSay(v))}"><span><b>${esc(v.b)}</b><small>${esc(v.fr)}</small></span><span>${esc(showF(v.p))}</span><span>${esc(showF(v.pp))}</span></button>`).join('')}`;
}
function sheetTenses() {
 openSheet(`<h2>Tous les temps</h2><p class="muted">Le verbe work (travailler) à tous les temps. Touche une ligne pour l'écouter, ou « Fiche » pour revoir la leçon.</p>${D.tenses.map(t => `<div class="tense"><button class="tz" data-say="${esc(t[2])}"><b>${esc(t[0])}</b><small>${esc(t[1])}</small><span class="en">${esc(t[2])}</span><span class="fr">${esc(t[3])}</span></button><button class="tlink" data-act="gram" data-u="${t[4]}">Fiche ${ic('chev')}</button></div>`).join('')}`);
}
function vSpell() {
 return `<h1 class="h1">Orthographe</h1><p class="lead">Les règles et les pièges de l'anglais écrit, surtout pour les francophones.</p>
 <section class="card"><div class="row"><div class="lic" style="width:52px;height:52px">${ic('ear')}</div><div style="flex:1"><b>Dictée express</b><p class="muted" style="font-size:14.5px">10 mots à écouter et à écrire.</p></div></div><br><button class="btn" data-act="dict">Commencer la dictée</button></section>${listByLevel('spell')}`;
}
function vLex() {
 return `<h1 class="h1">Lexique</h1><div class="search">${ic('search')}<input id="lexq" type="search" placeholder="Chercher en anglais ou en français" value="${esc(view.lexQ)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></div>
 <div class="chips">${['Tous', ...D.levels.map(l => l.name)].map((n, i) => `<button class="chip ${view.lexLv === i - 1 ? 'on' : ''}" data-act="lexlv" data-v="${i - 1}">${esc(n)}</button>`).join('')}</div><div id="lexl">${lexList()}</div>`;
}
function lexList() {
 const q = fold(view.lexQ.trim());
 let h = '', n = 0;
 U.forEach((x, u) => {
  if (view.lexLv >= 0 && x.lv !== view.lexLv) return;
  const ws = W(u).filter(w => !q || fold(w.en).includes(q) || fold(w.fr).includes(q));
  if (!ws.length) return;
  h += `<div class="lex-u">Unité ${u + 1} · ${esc(x.t)}</div>`;
  ws.forEach(w => {
   n++;
   const open = view.open === w.en;
   h += `<div class="lrow"><button class="say sm" data-say="${esc(w.en)}" aria-label="Écouter">${ic('vol')}</button><button class="lw" style="text-align:left" data-act="lexrow" data-k="${esc(w.en)}"><b>${esc(w.en)}</b><span>${esc(w.fr)}</span></button>${S.words[w.en] ? `<span class="seen" title="Déjà vu">${ic('check')}</span>` : ''}</div>`;
   if (open) h += `<div class="lex-ex"><b>${esc(w.xe)}</b> <button class="say sm" data-say="${esc(w.xe)}" aria-label="Écouter l'exemple">${ic('vol')}</button><div>${esc(w.xf)}</div>${w.n ? `<div style="margin-top:6px">💡 ${esc(w.n)}</div>` : ''}</div>`;
  });
 });
 return n ? h : `<div class="empty">Aucun mot trouvé.</div>`;
}

/* ── Fenêtres du bas ── */
function openSheet(html, lock) {
 const s = $('#sheet');
 s.innerHTML = `<div class="sh-bg" ${lock ? '' : 'data-act="shclose"'}></div><div class="sh-panel" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
 s.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('on')));
}
function closeSheet() {
 const s = $('#sheet'); if (s.hidden) return;
 s.classList.remove('on'); setTimeout(() => { if (!s.classList.contains('on')) { s.hidden = true; s.innerHTML = ''; } }, 230);
}
function sheetNode(u, n) {
 const x = U[u], nd = NODES[n], done = S.done[lid(u, n)];
 const what = {
  v1: 'Nouveaux mots : ' + x.words.slice(0, 6).map(w => w[0]).join(', ') + '.',
  v2: 'Nouveaux mots : ' + x.words.slice(6).map(w => w[0]).join(', ') + '.',
  gram: 'Fiche « ' + x.gram.t + ' », puis 10 exercices.',
  spell: 'Règle « ' + x.spell.t + ' » : choix, dictée et lettres manquantes.',
  phr: "Construire et comprendre des phrases avec les mots de l'unité.",
  defi: "Un peu de tout : vocabulaire, grammaire, orthographe et mots des unités précédentes."}[nd.k];
 openSheet(`<div class="row" style="margin-bottom:12px"><span class="lic" style="--c:${uc(u)};width:52px;height:52px">${ic(nd.ic)}</span><div><div class="muted" style="font-size:13px;font-weight:700">UNITÉ ${u + 1} · ${esc(x.t).toUpperCase()}</div><h2 style="margin:0">${esc(nd.t)}</h2></div></div><p>${esc(what)}</p><p class="muted" style="font-size:14px">+${nd.xp} XP · +5 XP sans faute</p><div style="--c:${uc(u)}"><button class="btn" data-act="start" data-u="${u}" data-n="${n}">${done ? 'Refaire la leçon' : 'Commencer'}</button></div>`);
}
function sheetRule(kind, u) {
 const x = U[u], r = kind === 'gram' ? x.gram : x.spell;
 const ex = kind === 'gram' ? r.ex : r.items.map(it => [it[4] ? fill(it[4], it[0]) : it[0], it[2]]);
 openSheet(`<div class="kick" style="--c:${uc(u)}">${ic(kind === 'gram' ? 'gram' : 'type')} Unité ${u + 1} · ${esc(x.t)}</div><h2>${esc(r.t)}</h2><p>${esc(r.p)}</p>${exList(ex)}<br><div style="--c:${uc(u)}"><button class="btn" data-act="${kind === 'gram' ? 'gprac' : 'sprac'}" data-u="${u}">S'entraîner · 8 questions</button></div>`);
}
const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${S[k] === v ? 'on' : ''}" data-act="set" data-k="${k}" data-v="${v}" data-t="${typeof v}">${l}</button>`).join('')}</div>`;
const tog = (k, l, sub) => `<button class="tog ${S[k] ? 'on' : ''}" data-act="tog" data-k="${k}"><span>${l}${sub ? `<small>${sub}</small>` : ''}</span><i></i></button>`;
function sheetSettings() {
 const acc = S.ok + S.ko ? Math.round(S.ok / (S.ok + S.ko) * 100) : 0;
 openSheet(`<h2>Réglages</h2>
 <div class="set-row"><b>Accent</b>${seg('voice', [['en-GB', '🇬🇧 Britannique'], ['en-US', '🇺🇸 Américain']])}<button class="btn ghost" style="margin-top:12px;min-height:44px" data-act="testvoice">${ic('vol')} Tester la voix</button><div class="hint">🇬🇧 Britannique : voix enregistrée (Jenny), la même sur tous les téléphones, même sans voix anglaise installée.</div><div class="hint">🇺🇸 Américain : voix de ton téléphone. Pour qu'elle soit plus naturelle : Réglages › Accessibilité › Contenu énoncé › Voix › Anglais, puis télécharge une voix « améliorée ».</div></div>
 <div class="set-row"><b>Vitesse de la voix</b>${seg('rate', [[0.8, 'Lente'], [1, 'Normale'], [1.15, 'Rapide']])}</div>
 <div class="set-row"><b>Objectif quotidien</b>${seg('goal', [[10, '10 XP'], [20, '20 XP'], [30, '30 XP'], [50, '50 XP']])}</div>
 <div class="set-row">${tog('sound', 'Sons des réponses')}</div>
 <div class="set-row">${tog('unlock', 'Débloquer tous les niveaux', "Pour ceux qui ont déjà des bases en anglais.")}</div>
 <div class="set-row"><b>Statistiques</b><div class="statgrid"><div><b>${S.xp}</b><small>XP au total</small></div><div><b>${S.lessons}</b><small>séances terminées</small></div><div><b>${Object.keys(S.words).length}</b><small>mots vus</small></div><div><b>${S.best}</b><small>meilleure série</small></div><div><b>${acc}%</b><small>bonnes réponses</small></div><div><b>${Object.keys(S.done).length}/${ORDER.length}</b><small>leçons du parcours</small></div></div></div>
 <div class="set-row"><b>Installer sur l'iPhone</b><ol class="steps-i"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche).</li><li>Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.</li></ol><div class="hint" style="margin-top:-6px">L'appli s'ouvre alors en plein écran, comme une vraie appli, et marche sans connexion.</div></div>
 <div class="set-row"><b>Sauvegarde</b><button class="btn ghost" style="min-height:44px" data-act="export">Copier ma progression</button><button class="btn ghost" style="min-height:44px" data-act="import">Importer une progression</button></div>
 <div class="set-row"><button class="btn ghost" style="min-height:44px;color:var(--ko)" data-act="reset">Tout effacer et recommencer</button></div>
 <p class="muted" style="font-size:12.5px;text-align:center;margin-top:8px">Hello English 1.3 · ${WALL.length} mots · ${U.length} fiches de grammaire · ${U.length} règles d'orthographe · ${VB.length} verbes irréguliers</p>`);
}
function sheetWelcome() {
 openSheet(`<div class="wel"><div class="m">${MASCOT}</div><h2>Hello!</h2><p>Je suis Toby. Avec moi, tu apprends l'anglais 10 minutes par jour : vocabulaire, grammaire et orthographe.</p></div>
 <div class="wel"><div class="set-row"><b>Quel accent veux-tu entendre ?</b>${seg('voice', [['en-GB', '🇬🇧 Britannique'], ['en-US', '🇺🇸 Américain']])}</div>
 <div class="set-row"><b>Ton objectif par jour</b>${seg('goal', [[10, 'Cool'], [20, 'Normal'], [30, 'Sérieux'], [50, 'Intense']])}<div class="hint">Une leçon rapporte 10 à 20 XP. Tu pourras changer plus tard dans les Réglages.</div></div></div>
 <button class="btn" data-act="welgo">C'est parti !</button>`, true);
}

/* ── Actions ── */
document.addEventListener('click', e => {
 unlockAudio();
 const sy = e.target.closest('[data-say]');
 if (sy) say(sy.dataset.say, !!sy.dataset.slow);
 const a = e.target.closest('[data-act]'); if (!a || a.disabled) return;
 const d = a.dataset, u = +d.u, n = +d.n;
 switch (d.act) {
  case 'tab': S.tab = d.v; save(); closeSheet(); render(); window.scrollTo(0, 0); break;
  case 'lvl': if (!lvOpen(+d.v)) toast('Termine le niveau précédent pour ouvrir celui-ci (ou débloque tout dans les Réglages).'); else { view.lv = +d.v; render(); } break;
  case 'node': if (!isOpen(u, n)) { toast(lvOpen(U[u].lv) ? 'Termine les leçons précédentes pour ouvrir celle-ci.' : 'Ce niveau est encore verrouillé.'); return; } sheetNode(u, n); break;
  case 'start': startLesson(u, n); break;
  case 'opt': { if (!L || L.res) return; const s = L.steps[L.i]; L.sel = +d.i; document.querySelectorAll('#lzb .opt').forEach((b, i) => b.classList.toggle('sel', i === L.sel)); if (s.optSay) say(s.opts[L.sel]); const f = $('#lzf .btn'); if (f) f.disabled = false; break; }
  case 'tile': if (L && !L.res) { const i = +d.i; if (!L.picked.includes(i)) { L.picked.push(i); say(L.steps[L.i].tiles[i]); drawTiles(); } } break;
  case 'untile': if (L && !L.res) { L.picked.splice(+d.k, 1); drawTiles(); } break;
  case 'm': if (L && !L.res) matchTap(a); break;
  case 'check': check(); break;
  case 'next': next(); break;
  case 'quit':
   if (L && L.finished) { closeLesson(); break; }
   openSheet(`<h2>Quitter la leçon ?</h2><p class="muted">Tes réponses de cette leçon ne seront pas enregistrées.</p><button class="btn" data-act="shclose">Continuer la leçon</button><button class="btn ghost" data-act="quitok">Quitter</button>`); break;
  case 'quitok': closeSheet(); closeLesson(); break;
  case 'shclose': closeSheet(); break;
  case 'settings': sheetSettings(); break;
  case 'set': S[d.k] = d.t === 'number' ? +d.v : d.v; save(); if (d.k === 'voice') say('Hello! How are you?'); if (S.welcomed) { sheetSettingsRefresh(); render(); } else sheetWelcomeRefresh(); break;
  case 'tog': S[d.k] = !S[d.k]; save(); if (d.k === 'unlock') view.lv = null; sheetSettingsRefresh(); render(); break;
  case 'testvoice': say('Hello! Welcome to Hello English.'); break;
  case 'welgo': S.welcomed = true; save(); closeSheet(); say('Hello!'); render(); break;
  case 'due': reviewDue(); break;
  case 'vgroup': verbGroup(+d.g); break;
  case 'vtest': verbTest(); break;
  case 'tenses': sheetTenses(); break;
  case 'free': freePractice(); break;
  case 'dict': dictation(); break;
  case 'gram': sheetRule('gram', u); break;
  case 'spell': sheetRule('spell', u); break;
  case 'gprac': gramPractice(u); break;
  case 'sprac': spellPractice(u); break;
  case 'lexlv': view.lexLv = +d.v; render(); break;
  case 'lexrow': view.open = view.open === d.k ? null : d.k; $('#lexl').innerHTML = lexList(); if (view.open) say(d.k); break;
  case 'export': exportProgress(); break;
  case 'import': openSheet(`<h2>Importer une progression</h2><p class="muted">Colle ici le code copié depuis un autre appareil.</p><textarea class="code" id="impc" aria-label="Code de progression"></textarea><button class="btn" data-act="doimport">Importer</button><button class="btn ghost" data-act="settings">Annuler</button>`); break;
  case 'doimport': doImport(); break;
  case 'reset': openSheet(`<h2>Tout effacer ?</h2><p class="muted">Ta progression, tes XP et tes mots appris seront supprimés de ce téléphone. On ne peut pas revenir en arrière.</p><button class="btn" style="--c:var(--ko)" data-act="doreset">Oui, tout effacer</button><button class="btn ghost" data-act="settings">Annuler</button>`); break;
  case 'doreset': S = fresh(); save(); view.lv = null; closeSheet(); render(); setTimeout(sheetWelcome, 300); break;
 }
});
function sheetSettingsRefresh() { const p = $('#sheet .sh-panel'); const top = p ? p.scrollTop : 0; sheetSettings(); const q = $('#sheet .sh-panel'); if (q) { q.scrollTop = top; } $('#sheet').classList.add('on'); }
function sheetWelcomeRefresh() { sheetWelcome(); $('#sheet').classList.add('on'); }
document.addEventListener('keydown', e => {
 if (e.key !== 'Enter' || !L) return;
 if (L.res || L.finished) { e.preventDefault(); next(); }
 else if (document.activeElement && document.activeElement.id === 'inp') { e.preventDefault(); check(); }
});
function exportProgress() {
 const code = 'HE1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 const done = () => toast('Progression copiée. Colle-la dans « Importer » sur l’autre appareil.');
 if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, () => showCode(code));
 else showCode(code);
}
function showCode(code) { openSheet(`<h2>Ton code de progression</h2><p class="muted">Copie ce texte et garde-le précieusement.</p><textarea class="code" readonly>${esc(code)}</textarea><button class="btn ghost" data-act="settings">Fermer</button>`); }
function doImport() {
 const v = ($('#impc').value || '').trim();
 try {
  const o = JSON.parse(decodeURIComponent(escape(atob(v.replace(/^HE1:/, '')))));
  if (typeof o !== 'object' || o.xp == null) throw 0;
  S = Object.assign(fresh(), o); save(); view.lv = null; closeSheet(); render(); toast('Progression importée !');
 } catch (e) { toast("Ce code n'est pas valide."); }
}

/* ── Démarrage ── */
loadVoice();
render();
if (!S.welcomed) setTimeout(sheetWelcome, 250);
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
})();
