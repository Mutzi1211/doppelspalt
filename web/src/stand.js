// ==STAND-START==
// Datei: Neu / Speichern / Laden (ZULA_1.PAS StandLaden Z. 6541, StandSpeichern Z. 6845, Form_StandWeg).
// Statt .qdv/.qdd/.qdl-Dateien ein JSON-Objekt (Ablage im Browser übernimmt die Oberfläche).
'use strict';

const STAND_ZOOM = [1, 10, 100, 1000, 10000, 100000];

function standSpeichern(D, A) {
  const { quelle, blende, lampe, schirm, versuch, labor } = D;
  const pkt = (l, n) => { const r = []; for (let i = 1; i <= n; i++) r.push(l[i].y, l[i].z); return r; };
  const kette = []; for (let e = A.dialogeintrag_aktuell; e; e = e.last) kette.push([e.position, e.entscheidung ? 1 : 0]);
  return {
    version: 1,
    quelle: { teilchentyp: quelle.teiltyp, energie: quelle.energie, aktiv: quelle.aktiv },
    blende: { s1: blende.s1, s2: blende.s2, sa: blende.sa, sb: blende.sb },
    lampe: { intens: lampe.intens, welllang: lampe.welllang, moeglich: lampe.moeglich, aktiv: lampe.aktiv },
    schirm: { theo: schirm.anzeige_theo, auswert: schirm.anzeige_auswert, zoom: schirm.zoomfaktor, autoloeschen: schirm.autoloeschen,
      fotos: schirm.anzeige_fotos, legende: schirm.anzeige_legende, foto: schirm.foto_vorhanden.slice(1, 4),
      treffer: versuch.trefferzahl.slice(0, 5), trefferFoto: schirm.trefferzahl_foto.slice(1, 4), legendeDaten: schirm.legende.slice(1, 4) },
    punkte: [1, 2, 3, 4].map(s => pkt(versuch.d3[s], versuch.trefferzahl[s])),
    fotoPunkte: [1, 2, 3].map(n => schirm.foto_vorhanden[n] ? pkt(schirm.d3_foto[n], schirm.trefferzahl_foto[n]) : []),
    korrigiert: labor.korrigiert,
    lehrgang: { aktiv: A.lehrgang, moeglich: A.lehrgang_moeglich,
      offen: [...A.lektionen.labor, ...A.lektionen.klassik, ...A.lektionen.quanten], kette },
  };
}

// st = null entspricht StandLaden('leer.qdv') (Datei/Neu): Startzustand, Lehrgang beginnt wieder bei der Begrüßung
function standLaden(D, A, st) {
  const { quelle, blende, lampe, schirm, versuch, labor, aktionen } = D;
  const leer = !st;
  st = st || { quelle: { teilchentyp: 'Elektron', energie: 100, aktiv: false }, blende: { s1: true, s2: true, sa: 700, sb: 600 },
    lampe: { intens: 85, welllang: 750, moeglich: true, aktiv: false },
    schirm: { theo: false, auswert: false, zoom: 10000, autoloeschen: true, fotos: false, legende: false, foto: [false, false, false],
      treffer: [0, 0, 0, 0, 0], trefferFoto: [0, 0, 0], legendeDaten: [null, null, null] },
    punkte: [[], [], [], []], fotoPunkte: [[], [], []] };
  A.lehrgang = false;
  for (const X of ['Q', 'B', 'L', 'S']) A.Form[X].visible = false;
  // Quelle
  aktionen.setTeilchentyp(st.quelle.teilchentyp);
  if (quelle.modus === 'quant') aktionen.setEnergie(st.quelle.energie); else quelle.energie = st.quelle.energie;
  aktionen.setQuelleAktiv(st.quelle.aktiv);
  // Blende
  aktionen.setSpalt1(st.blende.s1); aktionen.setSpalt2(st.blende.s2);
  aktionen.setSpaltabstand(st.blende.sa); aktionen.setSpaltbreite(st.blende.sb);
  // Lampe
  aktionen.setLampeWellenlaenge(st.lampe.welllang); aktionen.setLampeIntensitaet(st.lampe.intens);
  if (lampe.moeglich !== st.lampe.moeglich) A.lampe_unterdruecken_click();
  aktionen.setLampeAktiv(st.lampe.aktiv);
  // Schirm
  if (!labor.korrigiert) aktionen.setKorrigiert(true);   // immer die korrigierte Physik, auch bei alten Ständen mit Original-Physik
  aktionen.setAnzeigeTheo(st.schirm.theo); aktionen.setAuswertung(st.schirm.auswert);
  aktionen.setZoom(STAND_ZOOM.includes(st.schirm.zoom) ? st.schirm.zoom : 10000);
  aktionen.setAutoLoeschen(st.schirm.autoloeschen);
  aktionen.setFotosAnzeigen(st.schirm.fotos); aktionen.setLegende(st.schirm.legende);
  // Treffer und Fotos
  const P = (y, z) => ({ x: schirm.d3[1].x, y, z });
  for (let s = 0; s <= 4; s++) versuch.trefferzahl[s] = st.schirm.treffer[s] | 0;
  versuch.kurve_exp.fill(0);
  for (let s = 1; s <= 4; s++) {
    const l = st.punkte[s - 1] || [];
    versuch.trefferzahl[s] = Math.min(versuch.trefferzahl[s], l.length / 2);
    for (let i = 1; i <= versuch.trefferzahl[s]; i++) {
      versuch.d3[s][i] = P(l[2 * i - 2], l[2 * i - 1]);
      versuch.kurve_exp[l[2 * i - 2] + 200]++;          // Auswertung wieder aufbauen (Original: nicht gespeichert)
    }
  }
  versuch.voll = versuch.trefferzahl.slice(1).some(n => n > 9000);
  for (let n = 1; n <= 3; n++) {
    const l = st.fotoPunkte[n - 1] || [];
    schirm.foto_vorhanden[n] = !!st.schirm.foto[n - 1];
    schirm.trefferzahl_foto[n] = schirm.foto_vorhanden[n] ? Math.min(st.schirm.trefferFoto[n - 1] | 0, l.length / 2) : 0;
    schirm.d3_foto[n] = []; schirm.d2_foto[n] = [];
    for (let i = 1; i <= schirm.trefferzahl_foto[n]; i++) schirm.d3_foto[n][i] = P(l[2 * i - 2], l[2 * i - 1]);
    schirm.legende[n] = schirm.foto_vorhanden[n] ? (st.schirm.legendeDaten[n - 1] || null) : null;
  }
  schirm.anzahl_fotos = schirm.foto_vorhanden.filter(Boolean).length;
  schirm.leer = versuch.trefferzahl[0] === 0; schirm.resetMoeglich = !schirm.leer;
  labor.status[2] = D.STR.s_Treffer + ': ' + versuch.trefferzahl[0];
  // Lehrgang
  const lg = st.lehrgang;
  if (!leer && lg) A.lehrgang_moeglich = lg.moeglich !== false && A.lehrgang_moeglich;
  const offen = new Set(leer || !lg ? ['LUeberblick', 'LSteuerung', 'LQuelle', 'LBlende', 'LLampe', 'LSchirm', 'LKlassischeTeilchen',
    'LElektroneninterferenz', 'LNeutroneninterferenz', 'LAtominterferenz', 'LEigenschaften', 'LReduktion'] : lg.offen);
  for (const g of A.LEKTIONEN) A.lektionen[g.liste] = new Set(g.items.map(i => i.id).filter(id => offen.has(id)));
  if (!leer && lg && lg.kette && lg.kette.length) {
    let e = null;
    for (let i = lg.kette.length - 1; i >= 0; i--) e = { position: lg.kette[i][0], entscheidung: !!lg.kette[i][1], last: e };
    A.dialogeintrag_aktuell = e;
    A.dialogposition = e.position; A.ja_nein = e.entscheidung;
  } else {
    A.dialogeintrag_aktuell = { position: A.lehrgang_moeglich ? 1 : 0, entscheidung: false, last: null };
    A.dialogposition = A.lehrgang_moeglich ? 1 : 0;
    if (!A.lehrgang_moeglich) A.soll_aktionen = new Set(['frei']);
  }
  labor.umrechnung();
  D.hooks.anzeige();
  if (A.lehrgang_moeglich) { A.knoepfe_deaktivieren(); A.dialog(); }
  else { for (const X of ['Q', 'B', 'L', 'S']) A.Form[X].visible = true; }
}

if (typeof module !== 'undefined') module.exports = { standSpeichern, standLaden };
// ==STAND-ENDE==
