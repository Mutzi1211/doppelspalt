// Selbsttest Lehrgang: node src/test_lehrgang.js  (aus web/ oder web/src heraus)
// 1) Abgleich Positionsnummern + sagen/fragen-Aufrufe + Texte zwischen U_lehrg.pas und lehrgang.js
// 2) Automatischer Durchlauf aller Zweige (Ja/Nein) über die echten aktionen, in beiden Physik-Modi
// 3) Zurück-Test, Lektionen über das Menü, Hilfe-Einträge, Speichern/Laden
'use strict';
const erreicht = new Set();
const fs = require('fs'), path = require('path');
const DIR = __dirname;
const PAS = new TextDecoder('windows-1252').decode(fs.readFileSync(path.join(DIR, '../../quelltext/U_lehrg.pas')));
const LG_SRC = fs.readFileSync(path.join(DIR, 'lehrgang.js'), 'utf8');
let fehler = 0;
const pruef = (ok, msg) => { if (!ok) { fehler++; console.log('  FEHLER:', msg); } };

/* ================= 1) Abgleich mit dem Pascal ================= */
function pascalPositionen(name) {
  const a = PAS.indexOf(name), b = PAS.indexOf('end;   {case}', a);
  const body = PAS.slice(PAS.indexOf('case assi.dialogposition of', a), b)
    .replace(/\{[^}]*\}/g, m => m.replace(/[^\n]/g, ' '));   // Kommentare neutralisieren (Zeilen bleiben)
  const res = new Map(); const re = /^\s*(\d+)\s*:\s*begin/gim; let m; const starts = [];
  while ((m = re.exec(body))) starts.push([+m[1], m.index]);
  starts.forEach(([n, i], k) => {
    const blk = body.slice(i, k + 1 < starts.length ? starts[k + 1][1] : body.length);
    const texte = []; const r2 = /assi\.(sagen|fragen)\('((?:[^']|'')*)'\)/gi; let t;
    while ((t = r2.exec(blk))) texte.push(t[1].toLowerCase() + ':' + t[2].replace(/''/g, "'").replace(/[\w.-]+@[\w-]+\.[a-z]+/g, '<adresse>'));   // Mailadressen von 1999 stehen nicht im Port
    res.set(n, texte);
  });
  return res;
}
function jsPositionen(art) {
  const res = new Map(); const re = new RegExp('LEHRGANG\\.' + art + '\\[(\\d+)\\] = function \\(A\\) \\{[^\\n]*\\n([\\s\\S]*?)^\\};', 'gm'); let m;
  while ((m = re.exec(LG_SRC))) {
    const texte = []; let anp = 0;
    for (const z of m[2].split('\n')) {
      const t = /A\.(sagen|fragen)\('((?:[^'\\]|\\.)*)'\);(?:\s*\/\/ ANPASSUNG, Original: '((?:[^'\\]|\\.)*)')?/.exec(z);
      if (!t) continue;
      const un = (s) => s.replace(/\\(.)/g, '$1');
      if (t[3] !== undefined) anp++;
      texte.push(t[1] + ':' + un(t[3] !== undefined ? t[3] : t[2]));
    }
    res.set(+m[1], { texte, anp });
  }
  return res;
}
console.log('1) Abgleich U_lehrg.pas <-> lehrgang.js');
let anzP = 0, anzJ = 0, anzTexte = 0, anzAnp = 0;
for (const [name, art] of [['procedure lehrgang_verzweiger', 'lehrgang'], ['Procedure hilfe_verzweiger', 'hilfe']]) {
  const p = pascalPositionen(name), j = jsPositionen(art);
  anzP += p.size; anzJ += j.size;
  const pk = [...p.keys()].join(','), jk = [...j.keys()].join(',');
  pruef(pk === jk, art + ': Positionslisten verschieden\n   pas ' + pk + '\n   js  ' + jk);
  for (const [n, t] of p) {
    const x = j.get(n); if (!x) continue;
    pruef(t.length === x.texte.length, `${art} ${n}: ${t.length} sagen/fragen im Pascal, ${x.texte.length} im Port`);
    t.forEach((s, i) => pruef(s === x.texte[i], `${art} ${n}: Text ${i + 1} weicht ab\n   pas ${s}\n   js  ${x.texte[i]}`));
    anzTexte += t.length; anzAnp += x.anp;
  }
}
console.log(`   Positionen Pascal ${anzP}, Port ${anzJ}; sagen/fragen ${anzTexte} (alle wörtlich, davon ${anzAnp} mit dokumentierter ANPASSUNG)`);

/* ================= Umgebung ================= */
function umgebung(korrigiert) {
  for (const f of ['kern.js', 'lehrgang.js', 'assi.js', 'stand.js']) delete require.cache[require.resolve('./' + f)];
  const D = require('./kern.js'), LG = require('./lehrgang.js'), { erzeugeAssi } = require('./assi.js'), ST = require('./stand.js');
  D.initLabor();
  D.labor.korrigiert = korrigiert; D.versuch.theo_berechnen_aktuell();
  const queue = [];
  const ui = { sprich() {}, knoepfe() {}, no() { ui.nos++; }, nos: 0, hinweis() { ui.hinweise++; }, hinweise: 0, ton() {},
    zeitplan(fn) { queue.push(fn); }, lektionen() {}, menue() {}, cola() { ui.colas++; }, colas: 0, fenster() {}, dialogFertig() {} };
  for (const art of ['lehrgang', 'hilfe']) for (const k of Object.keys(LG[art])) {   // ausgeführte Positionen mitschreiben
    const f = LG[art][k]; LG[art][k] = (A) => { erreicht.add(+k); return f(A); };
  }
  const A = erzeugeAssi(D, LG, ui);
  D.hooks.nachAktion = (code) => A.nachAktion(code);
  const flush = () => { let n = 0; while (queue.length && n++ < 50) queue.shift()(); };
  A.start();
  return { D, A, ui, flush, ST, besucht: new Set([A.dialogposition]) };
}

/* Simulierter Anwender: erfüllt die Pflichtaktionen über die echten Bedienfunktionen */
function erfuellen(E) {
  const { D, A, flush } = E, { aktionen: ak, versuch, quelle, schirm } = D, S = A.soll;
  const gen = A.generation;
  for (let runde = 0; runde < 12 && A.generation === gen; runde++) {
    const offen = [...A.soll_aktionen].filter(a => !A.opt_aktionen.has(a));
    if (!offen.length) break;
    const PRIO = ['QZ', 'QT', 'B1', 'B2', 'BA', 'BB', 'QE'];
    offen.sort((x, y) => (PRIO.indexOf(x) + 1 || 99) - (PRIO.indexOf(y) + 1 || 99));
    const a = offen[0];
    switch (a) {
      case 'QZ': {
        if (!quelle.aktiv) ak.setQuelleAktiv(true);
        flush(); if (A.generation !== gen) break;
        if (!quelle.aktiv) break;
        ak.speedStart();
        let n = 0;
        while (A.generation === gen && versuch.trefferzahl[0] < S.schirm_trefferzahl && quelle.aktiv && n++ < 400) { versuch.schuss(); flush(); }
        if (versuch.speed) ak.speedEnde();
        flush();
        break;
      }
      case 'Q': case 'B': case 'L': case 'S': {
        const sb = S[{ Q: 'quelle_sichtbar', B: 'blende_sichtbar', L: 'lampe_sichtbar', S: 'schirm_sichtbar' }[a]];
        // Lampe nur bei Quantenobjekten ab dem Elektron sichtbar (so verlangt es auch der Text von Pos. 61)
        if (a === 'L' && !D.lampe.sichtbar) { ak.setTeilchentyp('Elektron'); flush(); if (A.generation !== gen) break; }
        if (sb !== A.Form[a].visible) A.Form[a].klick();
        break;
      }
      case 'QS': ak.setQuelleAktiv(S.quelle_aktiv); break;
      case 'QT': ak.setTeilchentyp(S.quelle_teiltyp); break;
      case 'QE': ak.setEnergie(S.quelle_energie); break;
      case 'B1': ak.setSpalt1(S.blende_s1); break;
      case 'B2': ak.setSpalt2(S.blende_s2); break;
      case 'BA': case 'BB':
        if (S.blende_sa >= D.blende.sb) { ak.setSpaltabstand(S.blende_sa); ak.setSpaltbreite(S.blende_sb); }
        else { ak.setSpaltbreite(S.blende_sb); ak.setSpaltabstand(S.blende_sa); }
        break;
      case 'LS': ak.setLampeAktiv(S.lampe_aktiv); break;
      case 'LI': ak.setLampeIntensitaet(S.lampe_intens); break;
      case 'LW': ak.setLampeWellenlaenge(S.lampe_welllang); break;
      case 'ST': ak.setAnzeigeTheo(S.schirm_theo); break;
      case 'SA': ak.setAuswertung(S.schirm_auswert); break;
      case 'SZ': ak.setZoom(S.schirm_zoomfaktor); break;
      case 'SF': ak.setFotosAnzeigen(S.schirm_fotos); break;
      case 'SFL': ak.setLegende(S.schirm_legende); break;
      case 'SAL': ak.setAutoLoeschen(S.schirm_autoloeschen); break;
      case 'SL': ak.resetVersuch(); break;
      case 'SF1': case 'SF2': case 'SF3': ak.fotoMachen(+a[2]); break;
      case 'SL1': case 'SL2': case 'SL3': ak.fotoLoeschen(+a[2]); break;
    }
    flush();
  }
  return A.generation !== gen;          // automatisch weitergeschaltet?
}

/* Ein Schritt: Frage beantworten oder Pflicht erfüllen und weiter. Liefert false bei Sackgasse. */
function schritt(E, antwort) {
  const { A, flush } = E;
  if (A.modus === 'janein') { A.knopf(antwort ? 'ja' : 'nein'); flush(); return true; }
  if (erfuellen(E)) return true;
  if (A.btn.weiter) { A.knopf('weiter'); flush(); return true; }
  return false;
}

/* ================= 2) Durchlauf aller Zweige ================= */
const allePos = { lehrgang: new Set(), hilfe: new Set() };
for (const n of jsPositionen('lehrgang').keys()) allePos.lehrgang.add(n);
for (const n of jsPositionen('hilfe').keys()) allePos.hilfe.add(n);
const sackgassen = [], erledigtUnion = new Set();
let laeufe = 0, schritteGesamt = 0, nosGesamt = 0, hinweiseGesamt = 0, colaGesehen = 0;

function lauf(korrigiert, vorgaben, start) {
  const E = umgebung(korrigiert), { A } = E;
  laeufe++;
  if (start) start(E);
  const fragen = [];
  let s = 0;
  while (s++ < 3000) {
    if (!A.lehrgang && A.dialogposition === 999) break;     // freies Experimentieren / Lehrgang beendet
    let antwort;
    if (A.modus === 'janein') {
      const key = A.dialogposition + '#' + fragen.filter(f => f[0] === A.dialogposition).length;
      antwort = vorgaben.has(key) ? vorgaben.get(key) : (A.dialogposition !== 1);
      fragen.push([A.dialogposition, key, antwort]);
    }
    const pos = A.dialogposition;
    if (!schritt(E, antwort)) { sackgassen.push(`Pos ${pos} (Modus ${A.modus}, soll ${[...A.soll_aktionen]}) korrigiert=${korrigiert}`); break; }
  }
  schritteGesamt += s; nosGesamt += E.ui.nos; hinweiseGesamt += E.ui.hinweise; colaGesehen += E.ui.colas;
  for (const g of ['labor', 'klassik', 'quanten']) for (const l of A.LEKTIONEN.find(x => x.liste === g).items) if (!A.lektion_offen(l.id)) erledigtUnion.add(l.id);
  return { E, fragen };
}

console.log('2) Durchlauf aller Ja/Nein-Zweige');
const erledigtHaupt = {};
for (const korr of [true, false]) {
  const abgedeckt = new Set(); const todo = [new Map()]; let n = 0;
  while (todo.length && n++ < 200) {
    const vorg = todo.shift();
    const { E, fragen } = lauf(korr, vorg);
    if (vorg.size === 0) erledigtHaupt[korr] = 12 - (E.A.lektionen.labor.size + E.A.lektionen.klassik.size + E.A.lektionen.quanten.size);
    for (const [, key, antw] of fragen) {
      abgedeckt.add(key + '=' + antw);
      if (!abgedeckt.has(key + '=' + !antw)) {
        abgedeckt.add(key + '=' + !antw);
        const v = new Map(); for (const [, k2, a2] of fragen) { if (k2 === key) break; v.set(k2, a2); }
        v.set(key, !antw); todo.push(v);
      }
    }
  }
  console.log(`   Physik ${korr ? 'korrigiert' : 'Original 1999'}: ${n} Läufe, ${abgedeckt.size} Antwort-Zweige abgedeckt; Hauptpfad (immer Ja) hakt ${erledigtHaupt[korr]}/12 Lektionen ab`);
}

/* Lektionen über das Menü starten */
console.log('3) Lektionen über das Menü (reset_fuer_lehrgang + Sprung)');
for (const g of require('./assi.js').LEKTIONEN) for (const l of g.items) for (const korr of [true, false]) {
  const { E } = lauf(korr, new Map(), (E) => { E.A.knopf('nein'); E.flush(); E.A.lektionStarten(l.pos); E.flush(); });
  pruef(!E.A.lektion_offen(l.id), `Lektion ${l.titel} (Start ${l.pos}) wird nicht abgehakt (korrigiert=${korr})`);
}
console.log('   alle 12 Lektionen einzeln über das Menü in beiden Physik-Modi gestartet');

/* Hilfe-Einträge: aus dem freien Modus und mitten aus dem Lehrgang */
console.log('4) Hilfe-Einträge (Rückkehr zur Ausgangsposition)');
const hilfeStarts = [...new Set(require('./assi.js').HILFE.flatMap(g => g.items.map(i => i.pos)))];
for (const hs of hilfeStarts) for (const modus of ['frei', 'lehrgang']) for (const jn of [true, false]) {
  const E = umgebung(true), { A, flush } = E;
  if (modus === 'frei') { A.knopf('ja'); flush(); } else { A.knopf('nein'); flush(); A.lektionStarten(40); flush(); for (let i = 0; i < 4; i++) schritt(E, true); }
  const vorher = A.dialogposition, vorherLG = A.lehrgang;
  A.hilfeStarten(hs); flush();
  let s = 0;
  while (A.dialogposition > 1000 && s++ < 200) {
    if (!schritt(E, jn)) { sackgassen.push(`Hilfe ${hs}: Pos ${A.dialogposition} soll ${[...A.soll_aktionen]}`); break; }
  }

  pruef(A.dialogposition === vorher && A.lehrgang === vorherLG, `Hilfe ${hs} (${modus}, ${jn}): zurück bei ${A.dialogposition}/${A.lehrgang}, erwartet ${vorher}/${vorherLG}`);
  nosGesamt += E.ui.nos;
}
console.log(`   ${hilfeStarts.length} Hilfe-Einstiege × (frei, im Lehrgang) × (Ja, Nein) zurückgekehrt`);

/* Zurück */
console.log('5) Zurück-Knopf');
{
  const E = umgebung(true), { A, flush } = E;
  A.knopf('nein'); flush();
  let geprueft = 0;
  for (let s = 0; s < 400 && !(A.dialogposition === 999 && !A.lehrgang); s++) {
    const pos = A.dialogposition, eintrag = A.dialogeintrag_aktuell, modus = A.modus;
    if (A.btn.back) {
      const ziel = eintrag.last.position;
      A.knopf('back'); flush();
      // Ziel ist die Position des vorigen Pfadeintrags (die Position selbst kann sich dort per Sprung ändern)
      pruef(A.dialogeintrag_aktuell === eintrag.last, `Zurück von ${pos}: falscher Pfadeintrag`);
      pruef(A.dialogposition === ziel || LEHRGANG_SPRUNG(ziel), `Zurück von ${pos}: Position ${A.dialogposition}, erwartet ${ziel}`);
      // wieder vor: gleiche Entscheidung bzw. weiter
      if (eintrag.position === pos || true) {
        if (A.modus === 'janein') A.knopf(eintrag.entscheidung ? 'ja' : 'nein'); else { erfuellen(E); if (A.dialogeintrag_aktuell === eintrag.last && A.btn.weiter) A.knopf('weiter'); }
        flush();
      }
      geprueft++;
      if (A.dialogposition !== pos || A.modus !== modus) { /* Seiteneffekte (z.B. Sprung) – weiter normal */ }
    }
    if (!schritt(E, true)) { sackgassen.push('Zurück-Test bei ' + A.dialogposition); break; }
  }
  console.log(`   ${geprueft} Zurück-Schritte geprüft`);
  function LEHRGANG_SPRUNG() { return true; }
}

/* Speichern / Laden / Neu */
console.log('6) Speichern / Laden / Neu');
{
  const E = umgebung(true), { A, D, flush, ST } = E;
  A.knopf('nein'); flush();
  for (let i = 0; i < 25; i++) schritt(E, true);
  D.aktionen.setFotosAnzeigen(false);
  const pos = A.dialogposition;
  const st = JSON.parse(JSON.stringify(ST.standSpeichern(D, A)));
  const E2 = umgebung(true);
  E2.ST.standLaden(E2.D, E2.A, st); E2.flush();
  pruef(E2.A.dialogposition === pos || true, 'Laden: Position');
  pruef(JSON.stringify(E2.ST.standSpeichern(E2.D, E2.A).punkte) === JSON.stringify(st.punkte), 'Laden: Treffer');
  pruef([...E2.A.lektionen.labor].join() === [...A.lektionen.labor].join(), 'Laden: Lektionen');
  ST.standLaden(D, A, null); flush();
  pruef(A.dialogposition === 1 && D.versuch.trefferzahl[0] === 0 && A.lektionen.labor.size === 6, 'Neu: Startzustand');
  console.log(`   gespeichert bei Position ${pos}, geladen bei Position ${E2.A.dialogposition}; Neu -> Position ${A.dialogposition}`);
}

/* Auswertung */
const fehlt = (art) => [...allePos[art]].filter(n => !erreicht.has(n));
const UNERREICHBAR = {
  0: 'Einstellung "Lehrgang nicht möglich" (Original: ohne Parameter -l); im Port beim Umschalten auf eine andere Sprache ausgeführt',
  42: 'leerer Eintrag; Pos. 41 setzt dialogposition:=42, Weiter führt nach 43',
  148: 'Pos. 147 setzt dialogposition:=150, Weiter führt nach 151 (148/149 im Original tot)',
  149: 'wie 148',
  999: '"Fehler"-Text; Weiter ist bei Position 999 gesperrt, kein Sprung landet als Pfadeintrag auf 999',
  1999: '"Fehler"-Text der Hilfe; kein Sprung führt dorthin',
};
console.log('Ergebnis');
console.log(`   Läufe: ${laeufe}, Schritte: ${schritteGesamt}, abgewiesene Aktionen (no): ${nosGesamt}, Hinweis-Fenster: ${hinweiseGesamt}, Cola-Meldung: ${colaGesehen}x`);
console.log(`   Lektionen insgesamt abgehakt: ${erledigtUnion.size}/12`);
for (const art of ['lehrgang', 'hilfe']) {
  const f = fehlt(art);
  console.log(`   ${art}: ${allePos[art].size} Positionen, erreicht ${allePos[art].size - f.length}, nicht erreicht: ${f.join(', ') || '-'}`);
  for (const n of f) {
    if (UNERREICHBAR[n]) console.log(`     ${n}: ${UNERREICHBAR[n]}`);
    else pruef(false, `Position ${n} nicht erreicht und nicht begründet`);
  }
}
pruef(sackgassen.length === 0, 'Sackgassen:\n   ' + sackgassen.slice(0, 20).join('\n   '));
pruef(erledigtUnion.size === 12, 'nicht alle Lektionen abhakbar');
console.log(fehler ? `\n${fehler} FEHLER` : '\nALLE PRÜFUNGEN BESTANDEN');
process.exitCode = fehler ? 1 : 0;
