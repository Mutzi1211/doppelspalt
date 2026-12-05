// ==KERN-START==
// Kern: Zustand, 3D-Projektion, Zeichenroutinen (als Displayliste) und Physik.
// Portiert aus ZULA_1.PAS (Klaus Muthsam, 1999). Zeilenangaben beziehen sich auf ZULA_1.PAS.
'use strict';

/* ---------- String-Tabelle (aus Deutsch.rc; "neu" = nicht im Original) ---------- */
const STR = {
  s_titel: 'Der quantenmechanische Doppelspaltversuch',          // 11
  s_Warnung: 'Warnung!',                                          // 202
  s_warn_a1: 'Die Deaktivierung von ´Automatisches Löschen´ führt zu Mischbildern, ', // 204
  s_warn_a2: 'die mit den aktuellen Versuchsparametern nichts zu tun haben müssen. ',   // 205
  s_warn_a3: 'Außerdem wird die Legende zum Fotoarchiv unzuverlässig. ',                // 206
  s_warn_a4: 'Wollen Sie trotzdem auf ´Manuelles Löschen´ schalten? ',                  // 207
  s_warn_zoom_a1: 'Zu starker Zoomfaktor: Alle Effekte außerhalb des Schirmbereiches.', // 208
  s_Quelle: 'Quelle', s_Teilchentyp: 'Teilchentyp',               // 300, 301
  s_Kugeln: 'Kugeln', s_Farbspray: 'Farbspray', s_Photonen: 'Photonen', s_Elektronen: 'Elektronen',
  s_Myonen: 'Myonen', s_Protonen: 'Protonen', s_Neutronen: 'Neutronen', s_Heliumatome: 'He-Atome',
  s_Natriummolekuele: 'Na-Moleküle', s_Caesiumatome: 'Cs-Atome',  // 302-311
  s_Energie: 'Energie',                                           // 312
  s_Blende: 'Blende', s_Spalt: 'Spalt', s_Spaltbreite: 'Spaltbreite', s_Spaltabstand: 'Spaltabstand', // 320-323
  s_Lampe: 'Lampe', s_Intensitaet: 'Intensität', s_Wellenlaenge: 'Wellenlänge', s_aus: 'aus', s_bei: 'bei', // 330-334
  s_Schirm: 'Schirm', s_aktuellerVersuch: 'aktueller Versuch', s_theoVerlauf: 'theo. Verlauf',
  s_Auswertung: 'Auswertung', s_Zoom: 'Zoom', s_fach: 'fach', s_Archiv: 'Archiv', s_Fotostreifen: 'Fotostreifen',
  s_Legende: 'Legende', s_Treffer: 'Treffer', s_von: 'von',       // 340-350
  s_Legendentitel: 'Daten zu den Fotos', s_keinFoto: 'kein Foto', s_doppelspalt: 'Doppelspalt',
  s_einfachspalt: 'Einfachspalt', s_breite: 'Breite', s_abstand: 'Abstand', s_zoomfaktor: 'Zoomfaktor',
  s_beleuchtung: 'Beleuchtung',                                   // 351-358
  s_anaus: 'an/aus', s_speed: 'Speed', s_reset: 'Reset', s_sicht: 'Sicht',
  s_norm: 'norm', s_vorn: 'vorn', s_hinten: 'hinten', s_oben: 'oben', // 360-371
  // neu (nicht im Original-RC):
  n_untertitel: 'nach dem Original von Klaus Muthsam, 1999',
  n_autoloeschen: 'Automatisches Löschen',
  n_foto: 'Foto', n_aufnehmen: 'aufnehmen', n_loeschen: 'löschen',
  n_toene: 'Töne', n_einstellungen: 'Einstellungen', n_broglie: 'de-Broglie-Wellenlänge',
  n_physik: 'Physik', n_original: 'Original 1999', n_korrigiert: 'korrigiert',
  n_an: 'an', n_aus: 'aus', n_speedhalten: 'Speed (halten)',
  n_hinweis_drehen: 'Ziehen: Labor drehen · rechte Maustaste/Shift-Ziehen auf der Bank: verschieben · Tasten: v o n h q l t a f z r 1 2 s',
};

const TEILCHEN = ['Kugel', 'Farbspray', 'Photon', 'Elektron', 'Myon', 'Proton', 'Neutron', 'Helium', 'Natrium', 'Caesium'];
const TEILCHEN_NAME = {
  Kugel: STR.s_Kugeln, Farbspray: STR.s_Farbspray, Photon: STR.s_Photonen, Elektron: STR.s_Elektronen,
  Myon: STR.s_Myonen, Proton: STR.s_Protonen, Neutron: STR.s_Neutronen, Helium: STR.s_Heliumatome,
  Natrium: STR.s_Natriummolekuele, Caesium: STR.s_Caesiumatome,
};

/* ---------- Konstanten (Z. 755-762) ---------- */
const h = 6.6262e-34, eV = 1.6022e-19, keV = 1000 * eV, ueV = eV / 1000000, meV = eV / 1000, c = 3e+8;

/* ---------- Delphi-Hilfen ---------- */
function rnd(x) {               // Delphi round = Banker's Rounding
  const f = Math.floor(x), d = x - f;
  if (d > 0.5) return f + 1;
  if (d < 0.5) return f;
  return (f % 2 === 0) ? f : f + 1;
}
function random(n) { return n === undefined ? Math.random() : Math.floor(Math.random() * n); }
function sqr(x) { return x * x; }
function F(r, g, b) { return { r, g, b }; }
const clBtnFace = F(192, 192, 192), clBlack = F(0, 0, 0), clWhite = F(255, 255, 255), clRed = F(255, 0, 0);
function P(x, y, z) { return { x, y, z }; }

/* ---------- Hooks für einen späteren Lehrgang ---------- */
const hooks = {
  aktionErlaubt: (code) => true,           // entspricht assi.aktion_ok (Z. 4688); frei => immer true
  nachAktion: (code, info) => {},          // wird nach jeder Benutzeraktion aufgerufen
  ton: (name, opt) => {},                  // PlaySound-Ersatz (wird von der UI gesetzt)
  anzeige: () => {},                       // "labor.zeichnung"-Anforderung (UI setzt das)
  textBreite: (txt, px) => txt.length * px * 0.55,
  imSchuss: (n) => {},                     // Lehrgang: innerhalb von schuss bei Treffer < 31
  nachSchuss: () => {},                    // Lehrgang: Ende von schuss
};
function erlaubt(code) { return hooks.aktionErlaubt(code); }
function fertig(code, info) { hooks.nachAktion(code, info); }
function PlaySound(name, opt) { if (labor.sound_an) hooks.ton(name, opt || {}); }

/* ---------- Globale Sichtvariablen (Z. 764-777, FormCreate Z. 5015-5031) ---------- */
// Annahme: Bildschirm 1024 px breit => faktor_grafik = 1, LeinwandUrsprung = 300
const sicht = {
  screenWidth: 1024, faktor_grafik: 1,
  c_dx: 512, c_dy: 384,
  dx: 0, dy: 0,
  wz: -35, wx: 12,
  AugeLeinwand: 5000, LeinwandUrsprung: 300,
};
function perspektivVerschiebung(p) {      // Z. 4878-4883 bzw. Timer_dreh Z. 6058ff
  const s = sicht.screenWidth, cx = sicht.c_dx, cy = sicht.c_dy;
  switch (Math.abs(p)) {
    case 1: return [cx, cy];
    case 2: return [cx - rnd(s * 0.09), cy + rnd(s * 0.05)];
    case 3: return [cx - rnd(s * 0.05), cy - rnd(s * 0.01)];
    case 4: return [cx + rnd(s * 0.09), cy - rnd(s * 0.03)];
  }
  return [cx, cy];
}
[sicht.dx, sicht.dy] = perspektivVerschiebung(3);

/* ---------- Displayliste (GDI-Ersatz) ---------- */
const G = {
  liste: [], pen: clBlack, penW: 2, brush: clWhite,
  neu() { this.liste = []; },
  polygon(pts, tag) {
    if (pts.length === 2) this.liste.push({ k: 'line', x1: pts[0].x, y1: pts[0].y, x2: pts[1].x, y2: pts[1].y, pen: this.pen, w: this.penW, tag });
    else this.liste.push({ k: 'poly', p: pts.map(q => ({ x: q.x, y: q.y })), fill: this.brush, pen: this.pen, w: this.penW, tag });
  },
  ellipse(x1, y1, x2, y2, tag) { this.liste.push({ k: 'ell', x1, y1, x2, y2, fill: this.brush, pen: this.pen, w: this.penW, tag }); },
  line(x1, y1, x2, y2, tag) { this.liste.push({ k: 'line', x1, y1, x2, y2, pen: this.pen, w: this.penW, tag }); },
  text(o) { this.liste.push(Object.assign({ k: 'text' }, o)); },
  bmp(was) { this.liste.push({ k: 'bmp', was, x: schirm.bx0, y: schirm.by0, w: schirm.bdx, h: schirm.bdy }); },
  clear(f) { this.liste.push({ k: 'clear', fill: f }); },
};

/* ---------- Geometrische Pixelabfrage auf der Displayliste ---------- */
function distSeg(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1, vy = y2 - y1, l2 = vx * vx + vy * vy;
  let t = l2 ? ((px - x1) * vx + (py - y1) * vy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}
function inPoly(px, py, p) {
  let ins = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    if (((p[i].y > py) !== (p[j].y > py)) && (px < (p[j].x - p[i].x) * (py - p[i].y) / (p[j].y - p[i].y) + p[i].x)) ins = !ins;
  }
  return ins;
}
// liefert {farbe, cmd} des obersten Elements am Punkt (x,y)
function obersteAn(liste, x, y) {
  for (let i = liste.length - 1; i >= 0; i--) {
    const c = liste[i];
    if (c.k === 'clear') return { farbe: c.fill, cmd: c };
    if (c.k === 'line') { if (distSeg(x, y, c.x1, c.y1, c.x2, c.y2) <= Math.max(0.75, c.w / 2)) return { farbe: c.pen, cmd: c }; }
    else if (c.k === 'poly') {
      for (let a = 0; a < c.p.length; a++) {
        const b = (a + 1) % c.p.length;
        if (distSeg(x, y, c.p[a].x, c.p[a].y, c.p[b].x, c.p[b].y) <= Math.max(0.5, c.w / 2)) return { farbe: c.pen, cmd: c };
      }
      if (inPoly(x, y, c.p)) return { farbe: c.fill, cmd: c };
    } else if (c.k === 'ell') {
      const cx = (c.x1 + c.x2) / 2, cy = (c.y1 + c.y2) / 2, rx = Math.abs(c.x2 - c.x1) / 2, ry = Math.abs(c.y2 - c.y1) / 2;
      if (rx <= 0 || ry <= 0) continue;
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
      const tol = (c.w / 2) / Math.min(rx, ry);
      if (Math.abs(d - 1) <= tol) return { farbe: c.pen, cmd: c };
      if (d < 1) return { farbe: c.fill, cmd: c };
    }
  }
  return { farbe: clBtnFace, cmd: null };
}

/* ---------- Labor (TLabor, Z. 141-177, 977-1391) ---------- */
const labor = {
  sound_an: true, animation_an: true, glaetten: true, anzeige_hints: false,
  farbe: F(200, 200, 200), perspektive: 3,
  korrigiert: true,          // Zusatz: false = Physik exakt wie im Pascal-Original
  status: ['', '', '', '', '', '', ''],   // StatusBar1.Panels[0..6]
  zoomWarnung: false,        // Panel_Zoom.visible
  timerAktiv: false,         // Timer_schuss.enabled
  mittelwert(a, start, ende) { let s = 0; for (let j = start; j <= ende; j++) s += a[j]; return rnd(s / (ende - start + 1)); },
  min(a, b, c2, d) { let m = a; if (b < a) m = b; if (c2 < m) m = c2; if (d < m) m = d; return m; },
  max(a, b, c2, d) { let m = a; if (b > a) m = b; if (c2 > m) m = c2; if (d > m) m = d; return m; },

  matrix_drehung(alt, dwz, dwx, vor) {              // Z. 1116
    let x = alt.x, y = alt.y, z = alt.z, yh, zh, xh;
    if (!vor) {
      dwx = -dwx; dwz = -dwz;
      yh = y; zh = z;
      y = rnd(yh * Math.cos(Math.PI / 180 * dwx) + zh * Math.sin(Math.PI / 180 * dwx));
      z = rnd(-yh * Math.sin(Math.PI / 180 * dwx) + zh * Math.cos(Math.PI / 180 * dwx));
    }
    xh = x; yh = y;
    x = rnd(xh * Math.cos(Math.PI / 180 * dwz) - yh * Math.sin(Math.PI / 180 * dwz));
    y = rnd(xh * Math.sin(Math.PI / 180 * dwz) + yh * Math.cos(Math.PI / 180 * dwz));
    if (vor) {
      yh = y; zh = z;
      y = rnd(yh * Math.cos(Math.PI / 180 * dwx) + zh * Math.sin(Math.PI / 180 * dwx));
      z = rnd(-yh * Math.sin(Math.PI / 180 * dwx) + zh * Math.cos(Math.PI / 180 * dwx));
    }
    return P(x, y, z);
  },
  // Z. 1150: liefert {x,y,t}
  d3_nach_d2(alt, dwz, dwx, d0, d, ddx, ddy) {
    const a = this.matrix_drehung(alt, dwz, dwx, true);
    return { x: rnd(a.x * d0 / (d0 + d - a.y)) + ddx, y: -rnd(a.z * d0 / (d0 + d - a.y)) + ddy, t: a.y };
  },
  proj(p) { return this.d3_nach_d2(p, sicht.wz, sicht.wx, sicht.AugeLeinwand, sicht.LeinwandUrsprung, sicht.dx, sicht.dy); },
  radius_rechnen(alt, radius) {                      // Z. 1169
    const a = this.matrix_drehung(alt, sicht.wz, sicht.wx, true);
    return rnd(radius * sicht.AugeLeinwand / (sicht.AugeLeinwand + sicht.LeinwandUrsprung - a.y));
  },
  determinante(v1, v2, v3) {
    return v1.x * v2.y * v3.z + v2.x * v3.y * v1.z + v3.x * v1.y * v2.z - (v1.z * v2.y * v3.x + v2.z * v3.y * v1.x + v3.z * v1.y * v2.x);
  },
  // Z. 1183: liefert Text der Positionsanzeige
  position_auf_schirm(x, y) {
    const wz = sicht.wz, wx = sicht.wx;
    if (this.glaetten) {
      const alpha1 = (x - schirm.d2[12].x) / (schirm.d2[13].x - schirm.d2[12].x);
      y = rnd(schirm.d2[12].y + alpha1 * (schirm.d2[13].y - schirm.d2[12].y));
    }
    const gr = P(x - sicht.dx, -sicht.AugeLeinwand, sicht.dy - y);
    const ga = P(x - sicht.dx, sicht.LeinwandUrsprung, -y + sicht.dy);
    const ea = this.matrix_drehung(schirm.d3[0], wz, wx, true);
    let dm = this.matrix_drehung(schirm.d3[1], wz, wx, true);
    const er1 = P(dm.x - ea.x, dm.y - ea.y, dm.z - ea.z);
    dm = this.matrix_drehung(schirm.d3[3], wz, wx, true);
    const er2 = P(dm.x - ea.x, dm.y - ea.y, dm.z - ea.z);
    const lv = P(-ea.x + ga.x, -ea.y + ga.y, -ea.z + ga.z);
    let d = this.determinante(gr, er1, er2); if (d === 0) d = 0.0000000001;
    const beta = this.determinante(gr, lv, er2) / d, gamma = this.determinante(gr, er1, lv) / d;
    const p3 = P(rnd(ea.x + beta * er1.x + gamma * er2.x), rnd(ea.y + beta * er1.y + gamma * er2.y), rnd(ea.z + beta * er1.z + gamma * er2.z));
    const ziel = this.matrix_drehung(p3, wz, wx, false);
    let stellen = schirm.zahl.length === 1 ? 2 : 1;
    let einheit = Number(schirm.zahl);
    if (isNaN(einheit)) { einheit = 0.5; stellen = 2; }    // val('0,5') schlägt fehl
    return (einheit * Math.abs(ziel.y) / 100).toFixed(stellen).replace('.', ',') + ' ' + schirm.einheit.substr(1, 2);
  },
  rgb_abstand(f1, f2) { return sqr(f1.r - f2.r) + sqr(f1.g - f2.g) + sqr(f1.b - f2.b); },

  statusleiste_aktualisieren() {                     // Z. 1273
    const hs = String(schirm.zoomfaktor), n = hs.length;
    this.status[6] = n > 3 ? STR.s_Zoom + ': ' + hs.substr(0, n - 3) + '.' + hs.substr(n - 3, 3) + '-' + STR.s_fach
      : STR.s_Zoom + ': ' + hs + '-' + STR.s_fach;
    this.status[1] = (quelle.teiltyp === 'Farbspray' || quelle.teiltyp === 'Kugel') ? '-' : quelle.energie + quelle.einheit_energie;
    this.status[3] = STR.s_Spaltbreite + ': ' + blende.sb + blende.einheit;
    this.status[4] = STR.s_Spaltabstand + ': ' + blende.sa + blende.einheit;
  },

  // Z. 1292: welches Gerät liegt unter dem Punkt? (Farbvergleich wie im Original, Farbe aus Displayliste)
  maus_auf_geraet(liste, x, y) {
    const ist = obersteAn(liste, x, y).farbe;
    let min_abstand = this.rgb_abstand(ist, schirm.farbe), gemeint = 'schir', abstand, abstand2, abstand_r;
    abstand = this.rgb_abstand(ist, lampe.farbe);
    abstand_r = sqr(x - lampe.d2[2].x) + sqr(y - lampe.d2[2].y);
    if (abstand < min_abstand && abstand_r < 8000) { min_abstand = abstand; gemeint = 'lamp'; }
    abstand = this.rgb_abstand(ist, lampe.farbe_schalter1); abstand2 = this.rgb_abstand(ist, lampe.farbe_schalter2);
    if (abstand2 < abstand) abstand = abstand2;
    abstand_r = rnd(sqr(x - (lampe.d2[2].x + lampe.d2[1].x) / 2) + sqr(y - (lampe.d2[2].y + lampe.d2[1].y) / 2));
    if (abstand < min_abstand && abstand_r < 1000) { min_abstand = abstand; gemeint = 'lamp_schalt'; }
    abstand = this.rgb_abstand(ist, quelle.farbe_schalter1); abstand2 = this.rgb_abstand(ist, quelle.farbe_schalter2);
    if (abstand2 < abstand) abstand = abstand2;
    abstand_r = rnd(sqr(x - (quelle.d2[0].x + quelle.d2[1].x) / 2) + sqr(y - (quelle.d2[0].y + quelle.d2[1].y) / 2));
    if (abstand < min_abstand && abstand_r < 1000) { min_abstand = abstand; gemeint = 'quell_schalt'; }
    abstand = this.rgb_abstand(ist, blende.farbe); if (abstand < min_abstand) { min_abstand = abstand; gemeint = 'blend'; }
    abstand = this.rgb_abstand(ist, quelle.farbe); if (abstand < min_abstand) { min_abstand = abstand; gemeint = 'quell'; }
    abstand = this.rgb_abstand(ist, this.farbe); if (abstand < min_abstand) { min_abstand = abstand; gemeint = 'hintergrund'; }
    abstand = this.rgb_abstand(ist, bank.farbe); if (abstand < min_abstand) { min_abstand = abstand; gemeint = 'balk'; }
    // Treffer/Theorie: statt Pixel der Hintergrundbitmaps -> Punkt im Schirmpolygon
    if (inPoly(x, y, schirm.d2.slice(0, 4)) && (versuch.trefferzahl[0] > 0 || schirm.anzeige_fotos)) gemeint = 'schir';
    return gemeint;
  },

  zeichnung() {                                      // Z. 1061
    G.pen = clBtnFace; G.brush = clBtnFace; G.clear(clBtnFace); G.pen = clBlack;
    if (sicht.wz < 0) { bank.zeichnung(); quelle.zeichnung(); blende.zeichnung(); lampe.zeichnung(); schirm.zeichnung(); }
    else { bank.zeichnung(); schirm.zeichnung(); lampe.zeichnung(); blende.zeichnung(); quelle.zeichnung(); }
  },
  umrechnung() {                                     // Z. 1094
    blende.umrechnung(0, 13); schirm.umrechnung(); bank.umrechnung(); quelle.umrechnung(); lampe.umrechnung();
    versuch.aktualisiere_treffer(); schirm.aktualisiere_fotos();
    versuch.theo_berechnen_aktuell();
  },
};

/* ---------- Blende (Z. 1396-1570) ---------- */
const blende = {
  farbe: F(0x20, 0x20, 0x20), sb: 0, sa: 0, sa_max: 0, sa_min: 0, sb_max: 0, sb_min: 0,
  sb_smallchange: 1, sb_largechange: 1, sa_smallchange: 1, sa_largechange: 1,
  faktor: 1, einheit: '', grafikfaktor: 1, s1: true, s2: true,
  d3: [], d2: [], t: [], t_gesamt: 0,
  init() {
    const d3 = this.d3;
    for (let i = 0; i < 14; i++) { d3[i] = P(0, 0, 0); this.d2[i] = { x: 0, y: 0 }; this.t[i] = 0; }
    d3[0] = P(300, 200, 200); d3[1] = P(300, -200, 200); d3[2] = P(300, -200, -204); d3[3] = P(300, 200, -204);
    d3[4].x = 300; d3[4].z = d3[2].z; d3[5].x = 300; d3[5].z = 55; d3[6].x = 300; d3[6].z = d3[5].z;
    d3[7].x = 300; d3[7].z = -d3[5].z; d3[8].x = 300; d3[8].z = d3[7].z;
    for (let i = 9; i <= 13; i++) { d3[i].x = d3[i - 5].x; d3[i].z = d3[i - 5].z; }
  },
  grafikfaktor_berechnen() { this.grafikfaktor = this.sa_max > this.sb_max ? 30 / this.sa_max : 30 / this.sb_max; },
  spalt_y_berechnen() {
    const d3 = this.d3, gf = this.grafikfaktor;
    d3[4].y = rnd((gf * (this.sa - this.sb) / 2) + gf * this.sb) + 0;
    d3[6].y = rnd(gf * (this.sa - this.sb) / 2) + 0;
    d3[5].y = d3[4].y; d3[8].y = d3[4].y; d3[7].y = d3[6].y;
    d3[11].y = -d3[4].y; d3[9].y = -d3[6].y; d3[10].y = d3[9].y; d3[13].y = d3[10].y; d3[12].y = d3[11].y;
  },
  umrechnung(start, ende) {
    const d2 = this.d2;
    for (let j = start; j <= ende; j++) { const r = labor.proj(this.d3[j]); d2[j] = { x: r.x, y: r.y }; this.t[j] = r.t; }
    d2[11].x = d2[10].x - (d2[5].x - d2[6].x);
    d2[12].x = d2[13].x - (d2[8].x - d2[7].x);
    this.t_gesamt = labor.mittelwert(this.t, 0, 13);
    if (labor.glaetten) {
      d2[0].x = d2[3].x; d2[1].x = d2[2].x;
      if (d2[0].x < d2[1].x) { if (d2[6].x - d2[5].x < 2) d2[5].x -= (2 - d2[6].x + d2[5].x); }
      else { if (d2[5].x - d2[6].x < 2) d2[5].x += (2 - d2[5].x + d2[6].x); }
      d2[8].x = d2[5].x; d2[7].x = d2[6].x; d2[13].x = d2[10].x;
      d2[11].x = d2[10].x + (d2[6].x - d2[5].x); d2[12].x = d2[11].x;
    }
  },
  zeichnung() {
    const d2 = this.d2;
    G.penW = 1; G.pen = this.farbe; G.brush = this.farbe;
    if (this.s1 && this.s2) G.polygon([d2[0], d2[1], d2[2], d2[4], d2[8], d2[5], d2[6], d2[7], d2[8], d2[4], d2[9], d2[13], d2[10], d2[11], d2[12], d2[13], d2[9], d2[3]], 'blende');
    else if (this.s1) G.polygon([d2[0], d2[1], d2[2], d2[4], d2[8], d2[5], d2[6], d2[7], d2[8], d2[4], d2[3]], 'blende');
    else if (this.s2) G.polygon([d2[0], d2[1], d2[2], d2[9], d2[13], d2[10], d2[11], d2[12], d2[13], d2[9], d2[3]], 'blende');
    else G.polygon([d2[0], d2[1], d2[2], d2[3]], 'blende');
    G.penW = 2;
  },
};

/* ---------- Pixel-Bitmaps 400x500 (bmp_treffer, bmp_fotos) ---------- */
function neueBitmap() { return { w: 400, h: 500, px: new Uint32Array(400 * 500).fill(0xFFFFFFFF), version: 0 }; }
// Pixelwert als TColor ($00BBGGRR) – entspricht dem Speicherlayout von ImageData (little endian)
function bmpGet(b, x, y) { if (x < 0 || y < 0 || x >= b.w || y >= b.h) return -1; return b.px[y * b.w + x] & 0xFFFFFF; }
function bmpSet(b, x, y, tc) { if (x < 0 || y < 0 || x >= b.w || y >= b.h) return; b.px[y * b.w + x] = (0xFF000000 | tc) >>> 0; }
function bmpPunkt2x2(b, x, y, tc) { bmpSet(b, x, y - 1, tc); bmpSet(b, x + 1, y - 1, tc); bmpSet(b, x, y, tc); bmpSet(b, x + 1, y, tc); }
function bmpFill(b, tc) { b.px.fill((0xFF000000 | tc) >>> 0); b.version++; }
function bmpLinie(b, x0, y0, x1, y1, tc) {         // Bresenham, wie GDI ohne Endpunkt
  let dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1, err = dx + dy;
  while (!(x0 === x1 && y0 === y1)) { bmpSet(b, x0, y0, tc); const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } }
}
function bmpPolygon(b, pts, fill, pen) {
  let ymin = Infinity, ymax = -Infinity;
  for (const p of pts) { ymin = Math.min(ymin, p.y); ymax = Math.max(ymax, p.y); }
  for (let y = Math.max(0, ymin); y <= Math.min(b.h - 1, ymax); y++) {
    const xs = [], cy = y + 0.5;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i], q = pts[j];
      if ((a.y > cy) !== (q.y > cy)) xs.push(a.x + (cy - a.y) * (q.x - a.x) / (q.y - a.y));
    }
    xs.sort((u, v) => u - v);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.ceil(xs[k] - 0.5); x <= Math.floor(xs[k + 1] - 0.5); x++) bmpSet(b, x, y, fill);
  }
  for (let i = 0; i < pts.length; i++) { const a = pts[i], q = pts[(i + 1) % pts.length]; bmpLinie(b, a.x, a.y, q.x, q.y, pen); }
}

/* ---------- Schirm (Z. 1575-1961) ---------- */
const schirm = {
  farbe: F(255, 255, 255), farbe_theo: F(0, 0, 255), farbe_auswert: F(200, 15, 15), farbe_foto: F(0xF0, 0xF0, 0xF0),
  bmp_treffer: neueBitmap(), bmp_fotos: neueBitmap(),
  theoBild: null,            // Ersatz für bmp_theo: Liste von Liniensegmenten (relativ zu bx0,by0)
  bx0: 0, by0: 0, bdx: 0, bdy: 0,
  zoomfaktor: 10000, autoloeschen: true,
  anzeige_theo: false, anzeige_theo_massiv: false, anzeige_auswert: false, anzeige_treffer: true,
  anzeige_skala: true, anzeige_fotos: false, anzeige_legende: false,
  zahl: '5', einheit: '[µm]',
  d3: [], d2: [], t: [], t_gesamt: 0,
  leer: true, resetMoeglich: false,
  trefferzahl_foto: [0, 0, 0, 0], d3_foto: [null, [], [], []], d2_foto: [null, [], [], []],
  anzahl_fotos: 0, foto_vorhanden: [false, false, false, false],
  legende: [null, null, null, null],     // Fotolegende (GroupBox_Fotolegende)
  init() {
    const ys = [[200, 196], [-200, 196], [-200, -204], [200, -204]];
    const d3 = this.d3;
    for (let i = 0; i < 4; i++) d3[i] = P(-300, ys[i][0], ys[i][1]);
    const zs = [180, 90, 0, -90, -180];
    for (let k = 0; k < 5; k++) { d3[4 + 2 * k] = P(-300, 200, zs[k]); d3[5 + 2 * k] = P(-300, -200, zs[k]); }
    const sk = [150, 100, 50, 0, -50, -100, -150];
    for (let k = 0; k < 7; k++) { d3[14 + 2 * k] = P(-300, sk[k], -177); d3[15 + 2 * k] = P(-300, sk[k], -185); }
    for (let i = 0; i < 28; i++) { this.d2[i] = { x: 0, y: 0 }; this.t[i] = 0; }
  },
  aktualisiere_fotos() { if (this.anzeige_fotos) { this.loesche_fotos(); this.umrechnung_fotos(); this.zeichnung_fotos(); } },
  zeichnung_skala() {                               // Z. 1720
    const d2 = this.d2;
    G.penW = 1; G.pen = clBlack;
    G.line(d2[12].x, d2[12].y, d2[13].x, d2[13].y);
    for (let i = 14; i <= 26; i += 2) G.line(d2[i].x, d2[i].y, d2[i + 1].x, d2[i + 1].y);
    G.penW = 2;
    switch (this.zoomfaktor) {
      case 1: this.zahl = '50'; this.einheit = '[cm]'; break;
      case 10: this.zahl = '5'; this.einheit = '[cm]'; break;
      case 100: this.zahl = '5'; this.einheit = '[mm]'; break;
      case 1000: this.zahl = '0,5'; this.einheit = '[mm]'; break;
      case 10000: this.zahl = '50'; this.einheit = '[µm]'; break;
      case 100000: this.zahl = '5'; this.einheit = '[µm]'; break;
    }
    const winkel = (d2[2].x - d2[3].x) !== 0 ? rnd(Math.atan((d2[3].y - d2[2].y) / (d2[2].x - d2[3].x)) * 180 / Math.PI) : 90;
    const groesse = rnd(9 * sicht.faktor_grafik);
    if (Math.abs(winkel) < 35 && sicht.wx < 40) {
      km_textout(d2[21].x, d2[21].y, winkel, groesse, '0');
      km_textout(d2[17].x, d2[17].y, winkel, groesse, this.zahl);
      km_textout(d2[25].x, d2[25].y, winkel, groesse, this.zahl);
      if ((Math.abs(d2[15].x - d2[12].x) + 2) > Math.round(hooks.textBreite(this.einheit, groesse * 96 / 72)))
        km_textout(rnd((d2[15].x + d2[12].x) / 2), rnd((d2[15].y + d2[12].y) / 2 + 2), winkel, groesse, this.einheit);
    }
  },
  umrechnung_fotos() {
    for (let j = 1; j <= 3; j++) if (this.foto_vorhanden[j])
      for (let i = 1; i <= this.trefferzahl_foto[j]; i++) this.d2_foto[j][i] = versuch.optional_geglaettete_treffer(this.d3_foto[j][i]);
  },
  loesche_fotos() { bmpFill(this.bmp_fotos, 0xFFFFFF); },
  zeichnung_fotos() {                               // Z. 1810
    const b = this.bmp_fotos, d2 = this.d2, ox = this.bx0, oy = this.by0;
    const q = (i) => ({ x: d2[i].x - ox, y: d2[i].y - oy });
    const ff = (this.farbe_foto.b << 16) | (this.farbe_foto.g << 8) | this.farbe_foto.r;
    bmpPolygon(b, [q(4), q(5), q(7), q(6)], ff, 0);
    bmpPolygon(b, [q(6), q(7), q(9), q(8)], ff, 0);
    bmpPolygon(b, [q(8), q(9), q(11), q(10)], ff, 0);
    for (let j = 1; j <= 3; j++) if (this.foto_vorhanden[j])
      for (let i = 1; i <= this.trefferzahl_foto[j]; i++) {
        const hp2 = this.d2_foto[j][i], x = hp2.x - ox, y = hp2.y - oy;
        let farbe = bmpGet(b, x, y);
        if ((farbe & 0xFF) !== 255) farbe = 0xFFFFFF - 0x505000;       // getRValue<>255
        else if (farbe > 0x2020FF) farbe = farbe - 0x202000;
        bmpPunkt2x2(b, x, y, farbe);
      }
    const L = (a, z) => bmpLinie(b, q(a).x, q(a).y, q(z).x, q(z).y, 0);
    if (this.foto_vorhanden[1]) { L(4, 5); L(7, 6); }
    if (this.foto_vorhanden[2]) { L(6, 7); L(9, 8); }
    if (this.foto_vorhanden[3]) { L(8, 9); L(11, 10); }
    b.version++;
  },
  umrechnung() {                                     // Z. 1905
    const d2 = this.d2;
    for (let j = 0; j <= 27; j++) { const r = labor.proj(this.d3[j]); d2[j] = { x: r.x, y: r.y }; this.t[j] = r.t; }
    this.t_gesamt = labor.mittelwert(this.t, 0, 3);
    this.bx0 = labor.min(d2[0].x, d2[1].x, d2[2].x, d2[3].x);
    this.by0 = labor.min(d2[0].y, d2[1].y, d2[2].y, d2[3].y);
    this.bdx = labor.max(d2[0].x, d2[1].x, d2[2].x, d2[3].x) - this.bx0;
    this.bdy = labor.max(d2[0].y, d2[1].y, d2[2].y, d2[3].y) - this.by0;
    if (labor.glaetten) {
      for (const i of [0, 4, 6, 8, 10]) d2[i].x = d2[3].x;
      for (const i of [1, 5, 7, 9, 11]) d2[i].x = d2[2].x;
      for (let i = 14; i <= 26; i += 2) d2[i].x = d2[i + 1].x;
    }
  },
  zeichnung() {                                      // Z. 1945
    const d2 = this.d2;
    G.penW = 1; G.pen = clBlack; G.brush = this.farbe;
    G.polygon([d2[0], d2[1], d2[2], d2[3]], 'schirm');
    G.penW = 2;
    if (this.anzeige_auswert && !this.anzeige_fotos) versuch.zeichnung_exp(versuch.kurve_exp, -196, 196);
    if (this.anzeige_treffer || this.anzeige_fotos) G.bmp('treffer');
    if (this.anzeige_theo && (!this.anzeige_fotos || !this.anzeige_theo_massiv)) G.bmp('theo');
    if (this.anzeige_fotos) G.bmp('fotos');
    if (this.anzeige_skala) this.zeichnung_skala();
  },
};

/* ---------- Text (U_Scale.pas) ---------- */
function dc_textout(x, y, winkel, groesse, txt) {     // gedrehter Text, Hintergrund opak (Brush-Farbe)
  if (!txt) return;
  const tw = Math.round(hooks.textBreite(txt, 13));   // canvas.textwidth mit 10pt-Font
  const w = winkel * Math.PI / 180;
  const sx = rnd(x + Math.sin(w) * 2 - Math.cos(w) * (0.5 * tw));
  const sy = rnd(y + Math.cos(w) * 2 + Math.sin(w) * (0.5 * tw));
  G.text({ x: sx, y: sy, ang: winkel, px: groesse, txt, bg: G.brush, color: clBlack });
}
function km_textout(x, y, winkel, groesse, txt) {     // zeichenweise Text, transparent
  if (!txt) return;
  const px = groesse * 96 / 72, tw = (s) => Math.round(hooks.textBreite(s, px));
  const w = winkel * Math.PI / 180;
  let sx = rnd(x - 0.5 * tw(txt));
  const sy = rnd(y + 0.5 * tw(txt) * Math.sin(w));
  for (let l = 1; l <= txt.length; l++) {
    G.text({ x: sx, y: sy - rnd(Math.sin(w) * (tw(txt.substr(0, l)) + tw(txt.substr(0, l - 1))) / 2), ang: 0, px, txt: txt.substr(l - 1, 1), bg: null, color: clBlack });
    sx += tw(txt.substr(l - 1, 1));
  }
}

/* ---------- Optische Bank (Z. 3353-3607) ---------- */
const bank = {
  farbe: F(0x80, 0x80, 0x80), d3: [], d2: [], t: [],
  init() {
    const b = 18, d3 = this.d3;
    d3[0] = P(-400, b, -205); d3[1] = P(-400, -b, -205); d3[2] = P(650, -b, -205); d3[3] = P(650, b, -205);
    d3[4] = P(-400, 50, -255); d3[5] = P(-400, -50, -255); d3[6] = P(650, -50, -255); d3[7] = P(650, 50, -255);
    for (let k = 0; k <= 10; k++) { d3[8 + 2 * k] = P(-400 + 100 * k, -b, -205); d3[9 + 2 * k] = P(-400 + 100 * k, b, -205); }
  },
  umrechnung() { for (let j = 0; j <= 29; j++) { const r = labor.proj(this.d3[j]); this.d2[j] = { x: r.x, y: r.y }; this.t[j] = r.t; } },
  zeichnung() {
    const d2 = this.d2, wz = sicht.wz, wx = sicht.wx;
    G.brush = this.farbe; G.pen = clBlack;
    G.polygon([d2[4], d2[5], d2[6], d2[7]], 'bank');
    if (Math.abs(wz) > 90) { G.polygon([d2[0], d2[3], d2[7], d2[4]], 'bank'); G.polygon([d2[1], d2[2], d2[6], d2[5]], 'bank'); }
    else { G.polygon([d2[1], d2[2], d2[6], d2[5]], 'bank'); G.polygon([d2[0], d2[3], d2[7], d2[4]], 'bank'); }
    G.polygon([d2[0], d2[1], d2[2], d2[3]], 'bank');
    G.penW = 1;
    for (let i = 8; i <= 28; i += 2) G.line(d2[i].x, d2[i].y, d2[i + 1].x, d2[i + 1].y);
    G.penW = 2;
    const winkel = (d2[0].x - d2[3].x) !== 0 ? rnd(Math.atan((d2[3].y - d2[0].y) / (d2[0].x - d2[3].x)) * 180 / Math.PI) : 90;
    const schrift = rnd(Math.sqrt(Math.sqrt(sqr(d2[0].x - d2[7].x) + sqr(d2[0].y - d2[7].y))) / 2 * sicht.faktor_grafik);
    const quant = quelle.modus === 'quant';
    const txt = quant ? ['0,5 m', '1 m', '1,5 m', '2 m', '2,5 m', '3 m', '3,5 m', '4 m', '4,5 m', '5 m']
      : ['5 cm', '10 cm', '15 cm', '20 cm', '25 cm', '30 cm', '35 cm', '40 cm', '45 cm', '50 cm'];
    const g1 = quant ? 80 : 70, g2 = quant ? 100 : 110, gx = quant ? 5 : 10;
    if (Math.abs(wz) < 90) { if (Math.abs(wz) < g1 || Math.abs(wx) > gx) for (let k = 0; k < 10; k++) dc_textout(d2[11 + 2 * k].x, d2[11 + 2 * k].y, winkel, schrift, txt[k]); }
    else { if (Math.abs(wz) > g2 || Math.abs(wx) > gx) for (let k = 0; k < 10; k++) dc_textout(d2[10 + 2 * k].x, d2[10 + 2 * k].y, winkel, schrift, txt[k]); }
  },
};

/* ---------- Quelle (Z. 3610-4294) ---------- */
const quelle = {
  aktiv: false, modus: 'quant', teiltyp: 'Elektron', energie: 100,
  masse: 9.1095e-31, broglie: 0, faktor_broglie: 1e12, faktor_energie: keV,
  einheit_broglie: ' pm', einheit_energie: ' keV',
  farbe: F(200, 5, 5), farbe_kanten: F(0x11, 0x77, 0x77), farbe_leucht: F(0xFF, 0xFF, 0),
  farbe_schalter1: F(200, 200, 0), farbe_schalter2: F(90, 90, 70),
  leuchtet: false,
  d3: [], d2: [], t: [], t_gesamt: 0, t_unten: 0, t_oben: 0, t_links: 0, t_rechts: 0, t_hinten: 0, t_vorne: 0,
  erzeugen() { for (let i = 0; i <= 22; i++) { this.d3[i] = P(0, 0, 0); this.d2[i] = { x: 0, y: 0 }; this.t[i] = 0; } },
  init() {                                          // Z. 3615
    const d3 = this.d3, S = (i, x, y, z) => { d3[i] = P(x, y, z); };
    if (this.teiltyp === 'Kugel') {
      S(2, 520, 0, 0); S(1, d3[2].x + 95, 0, 0); S(0, d3[1].x, 0, -200);
      const x = d3[2].x;
      S(3, x, 4, 4); S(4, x, -4, 4); S(5, x + 200, -9, 6); S(6, x + 200, 9, 6);
      S(7, x, 4, -4); S(8, x, -4, -4); S(9, x + 200, -9, -22); S(10, x + 200, 9, -22);
      S(11, x + 160, 9, -19); S(12, x + 160, -9, -19); S(13, x + 120, 9, -6); S(14, x + 120, -9, -6);
      S(15, d3[12].x, 0, d3[12].z + 2); S(16, d3[13].x - 8, 0, d3[12].z + 4); S(17, d3[13].x - 22, 0, -3);
    } else if (this.teiltyp === 'Farbspray') {
      S(2, 520, 0, 0); S(1, d3[2].x + 10, 0, -115); S(0, d3[1].x, 0, -200);
      S(3, d3[1].x, 0, -30);
      S(4, d3[3].x, d3[3].y, d3[3].z); S(5, d3[3].x, d3[3].y, d3[3].z);
      S(6, d3[1].x, d3[1].y, d3[1].z); S(7, d3[1].x, d3[1].y, d3[1].z);
      S(8, d3[3].x, 0, 16); S(9, d3[3].x, 0, -16);
      S(10, d3[8].x, d3[8].y, d3[8].z); S(11, d3[8].x, d3[8].y, d3[8].z);
      S(12, d3[9].x, d3[9].y, d3[9].z); S(13, d3[9].x, d3[9].y, d3[9].z);
    } else {   // Kasten
      S(2, 520, 0, 0); S(1, d3[2].x + 50, 0, 0); S(0, d3[1].x, 0, -200);
      const x = d3[2].x;
      S(3, x, 30, 30); S(4, x, -30, 30); S(5, x + 100, -30, 30); S(6, x + 100, 30, 30);
      S(7, x, 30, -30); S(8, x, -30, -30); S(9, x + 100, -30, -30); S(10, x + 100, 30, -30);
      const x5 = d3[5].x;
      S(11, x5 - 10, 30, 25); S(12, x5 - 10, 30, -25); S(13, x5 - 20, 30, 25); S(14, x5 - 20, 30, -25);
      S(15, x5 - 30, 30, 25); S(16, x5 - 30, 30, -25); S(17, x5 - 10, -30, 25); S(18, x5 - 10, -30, -25);
      S(19, x5 - 20, -30, 25); S(20, x5 - 20, -30, -25); S(21, x5 - 30, -30, 25); S(22, x5 - 30, -30, -25);
    }
    this.umrechnung();
  },
  umrechnung() {                                    // Z. 3818
    const d2 = this.d2, d3 = this.d3, t = this.t, wz = sicht.wz;
    const pj = (j) => { const r = labor.proj(d3[j]); d2[j] = { x: r.x, y: r.y }; t[j] = r.t; };
    if (this.teiltyp !== 'Farbspray') {
      for (let j = 0; j <= 22; j++) pj(j);
      this.t_gesamt = labor.mittelwert(t, 3, 10);
      this.t_oben = labor.mittelwert(t, 3, 6);
      this.t_unten = labor.mittelwert(t, 7, 10);
      this.t_rechts = labor.mittelwert([t[4], t[5], t[9], t[8], t[12]], 0, 4);
      this.t_links = labor.mittelwert([t[3], t[6], t[10], t[7], t[11]], 0, 4);
      this.t_vorne = labor.mittelwert([t[3], t[4], t[8], t[7]], 0, 3);
      this.t_hinten = labor.mittelwert([t[6], t[5], t[10], t[9]], 0, 3);
      if (labor.glaetten) {
        d2[3].x = d2[7].x; d2[4].x = d2[8].x; d2[5].x = d2[9].x; d2[6].x = d2[10].x;
        if (this.teiltyp !== 'Kugel') { d2[11].x = d2[12].x; d2[13].x = d2[14].x; d2[15].x = d2[16].x; d2[17].x = d2[18].x; d2[19].x = d2[20].x; d2[21].x = d2[22].x; }
      }
    } else {
      const dr = 40, kr = 17, co = Math.cos(Math.PI * (45 - wz) / 180), si = Math.sin(Math.PI * (45 - wz) / 180);
      const set = (i, m, r, sg) => { d3[i].x = d3[m].x + sg * rnd(r * co); d3[i].y = d3[m].y + sg * rnd(r * si); };
      set(4, 3, dr, -1); set(5, 3, dr, 1); set(6, 1, dr, -1); set(7, 1, dr, 1);
      set(10, 8, kr, -1); set(11, 8, kr, 1); set(12, 9, kr, -1); set(13, 9, kr, 1);
      for (let j = 0; j <= 13; j++) pj(j);
      d2[4].y -= 1; d2[7].y += 1; d2[10].y -= 1; d2[13].y += 1;
    }
    if (labor.glaetten) d2[0].x = d2[1].x;
  },
  zeichnung() {                                     // Z. 3898
    const d2 = this.d2, kug = this.teiltyp === 'Kugel';
    const vorne = () => { G.polygon([d2[3], d2[4], d2[8], d2[7]], 'quelle'); G.ellipse(d2[2].x - 2, d2[2].y - 2, d2[2].x + 2, d2[2].y + 2, 'muendung'); };
    const hinten = () => G.polygon([d2[5], d2[6], d2[10], d2[9]], 'quelle');
    const rechts = () => {
      if (kug) G.polygon([d2[4], d2[5], d2[9], d2[12], d2[13], d2[8]], 'quelle');
      else { G.polygon([d2[4], d2[5], d2[9], d2[8]], 'quelle'); G.polygon([d2[17], d2[18]], 'schlitz17'); G.polygon([d2[19], d2[20]], 'schlitz19'); G.polygon([d2[21], d2[22]], 'schlitz21'); }
    };
    const links = () => {
      if (kug) G.polygon([d2[3], d2[6], d2[10], d2[11], d2[14], d2[7]], 'quelle');
      else { G.polygon([d2[3], d2[6], d2[10], d2[7]], 'quelle'); G.polygon([d2[11], d2[12]], 'schlitz11'); G.polygon([d2[13], d2[14]], 'schlitz13'); G.polygon([d2[15], d2[16]], 'schlitz15'); }
    };
    const oben = () => G.polygon([d2[3], d2[4], d2[5], d2[6]], 'quelle');
    const abzug = () => G.polygon([d2[15], d2[16], d2[17], d2[16]], 'quelle');
    const schalter = () => {
      if (sicht.LeinwandUrsprung < 1000) {
        const mx = rnd((d2[0].x + d2[1].x) / 2), my = rnd((d2[0].y + d2[1].y) / 2);
        G.brush = this.farbe_schalter2; G.ellipse(mx - 15, my - 15, mx + 15, my + 15, 'qschalter');
        G.brush = this.farbe_schalter1; G.pen = this.farbe_schalter1;
        if (this.aktiv) G.polygon([{ x: mx - 3, y: my - 11 }, { x: mx + 3, y: my - 11 }, { x: mx + 3, y: my + 11 }, { x: mx - 3, y: my + 11 }], 'qschalter');
        else G.polygon([{ x: mx - 11, y: my - 3 }, { x: mx + 11, y: my - 3 }, { x: mx + 11, y: my + 3 }, { x: mx - 11, y: my + 3 }], 'qschalter');
        G.pen = this.farbe_kanten; G.brush = this.farbe;
      }
    };
    G.penW = 8; G.pen = this.farbe_kanten;
    G.polygon([d2[0], d2[1]], 'staender');
    G.brush = this.farbe; G.penW = 2;
    if (this.teiltyp !== 'Farbspray') {
      schalter();
      if (kug) abzug();
      const th = this.t_hinten, tv = this.t_vorne, tr = this.t_rechts, tl = this.t_links;
      if (th <= tv && tr <= tl) { hinten(); vorne(); links(); }
      else if (th >= tv && tr < tl) { vorne(); hinten(); links(); }
      else if (th >= tv && tr >= tl) { vorne(); hinten(); rechts(); }
      else { hinten(); vorne(); rechts(); }
      oben();
    } else {
      schalter();
      const dose = (a, b2, c1, c2) => {
        const h1 = { x: d2[a].x, y: rnd((d2[a].y + d2[b2].y) / 2) + 1 }, h2 = { x: d2[b2].x, y: h1.y };
        const h3 = { x: d2[c1].x, y: rnd((d2[c1].y + d2[c2].y) / 2) - 1 }, h4 = { x: d2[c2].x, y: h3.y };
        G.ellipse(d2[c1].x, d2[c1].y, d2[c2].x, d2[c2].y, 'quelle');
        G.pen = this.farbe; G.polygon([h1, h2, h4, h3], 'quelle');
        G.pen = this.farbe_kanten; G.line(h3.x, h3.y, h1.x, h1.y, 'quelle'); G.line(h4.x, h4.y, h2.x, h2.y, 'quelle');
        G.ellipse(d2[a].x, d2[a].y, d2[b2].x, d2[b2].y, 'quelle');
      };
      dose(4, 5, 6, 7);
      G.penW = 4; G.polygon([d2[3], d2[8]], 'quelle');
      G.penW = 2; dose(10, 11, 12, 13);
      if (sicht.wz < 30 || sicht.wz > 150) G.ellipse(d2[2].x - 2, d2[2].y - 2, d2[2].x + 2, d2[2].y + 2, 'muendung');
    }
  },
  // Z. 4107 anschalten: Mündung/Lüftungsschlitze gelb; Verdeckungstest über Displayliste statt Pixel
  anschalten(liste) {
    const d2 = this.d2, quant = this.modus === 'quant';
    G.pen = this.farbe_leucht; G.brush = this.farbe_leucht; G.penW = 2;
    const mund = () => G.ellipse(d2[2].x - 2, d2[2].y - 2, d2[2].x + 2, d2[2].y + 2, 'leucht');
    const sl = (a) => G.polygon([d2[a], d2[a + 1]], 'leucht');
    const sichtbar = (tag, pts) => pts.every(p => { const o = obersteAn(liste, p.x, p.y).cmd; return o && o.tag === tag; });
    switch (labor.perspektive) {
      case 1: break;
      case 2: mund(); if (quant) { sl(17); sl(19); sl(21); } break;
      case 3: mund(); if (quant) { sl(11); sl(13); sl(15); } break;
      case 4: if (quant) { sl(17); sl(19); sl(21); } break;
      default:
        if (sichtbar('muendung', [d2[2]])) mund();
        if (quant && this.teiltyp !== 'Farbspray') {
          const s = this.t[16] > this.t[22] ? [11, 13, 15] : [17, 19, 21];
          for (const a of s) if (sichtbar('schlitz' + a, [d2[a], d2[a + 1]])) sl(a);
        }
    }
    G.pen = this.farbe_kanten; G.brush = this.farbe;
  },
  schussintervall() { return 10; },                // Z. 4291
};

/* ---------- Lampe (Z. 4297-4423) ---------- */
const lampe = {
  moeglich: true, sichtbar: false, aktiv: false, intens: 85, welllang: 750, faktor: 1000000000,
  farbe_aus: F(100, 100, 100), farbe_an: F(0, 0, 0), farbe_schalter1: F(200, 200, 0), farbe_schalter2: F(90, 90, 70),
  farbe: F(100, 100, 100), r16: 0, r24: 0, r32: 0,
  d3: [], d2: [], t: [], t_gesamt: 0,
  init() {
    const d3 = this.d3;
    d3[2] = P(120, -220, -70); d3[1] = P(120, -220, -205); d3[0] = P(120, 0, -205);
    d3[3] = P(120, -220, -70 + 16); d3[4] = P(120, -220, -70 + 52); d3[5] = P(120, -220, -70 + 64);
  },
  lampenfarbe(int, wl) {                            // Z. 4324
    if (wl >= 380 && wl <= 480) return F(0, rnd(int * (wl - 380) / 100 * 255), rnd(int * 255));
    if (wl >= 481 && wl <= 580) return F(0, rnd(int * 255), rnd(int * (255 - (wl - 480) / 100 * 255)));
    if (wl >= 581 && wl <= 680) return F(rnd(int * (wl - 580) / 100 * 255), rnd(int * 255), 0);
    return F(rnd(int * 255), rnd(int * (255 - (wl - 680) / 100 * 255)), 0);
  },
  umrechnung() {
    for (let j = 0; j <= 5; j++) { const r = labor.proj(this.d3[j]); this.d2[j] = { x: r.x, y: r.y }; this.t[j] = r.t; }
    this.t_gesamt = labor.mittelwert(this.t, 3, 5);
    this.r16 = labor.radius_rechnen(this.d3[3], 16); this.r24 = labor.radius_rechnen(this.d3[3], 24); this.r32 = labor.radius_rechnen(this.d3[3], 32);
  },
  zeichnung() {
    if (!this.sichtbar) return;
    const d2 = this.d2;
    G.penW = 4; G.pen = quelle.farbe_kanten;
    G.polygon([d2[0], d2[1]], 'lstaender'); G.polygon([d2[1], d2[2]], 'lstaender');
    G.penW = 2;
    if (sicht.LeinwandUrsprung < 1000) {
      const mx = rnd((d2[2].x + d2[1].x) / 2), my = rnd((d2[2].y + d2[1].y) / 2);
      G.brush = this.farbe_schalter2; G.ellipse(mx - 15, my - 15, mx + 15, my + 15, 'lschalter');
      G.brush = this.farbe_schalter1; G.pen = this.farbe_schalter1;
      if (this.aktiv) G.polygon([{ x: mx - 3, y: my - 11 }, { x: mx + 3, y: my - 11 }, { x: mx + 3, y: my + 11 }, { x: mx - 3, y: my + 11 }], 'lschalter');
      else G.polygon([{ x: mx - 11, y: my - 3 }, { x: mx + 11, y: my - 3 }, { x: mx + 11, y: my + 3 }, { x: mx - 11, y: my + 3 }], 'lschalter');
      G.pen = F(0, 0x77, 0x77); G.brush = this.farbe;        // $00777700
    }
    G.brush = quelle.farbe_kanten;
    G.ellipse(d2[3].x - this.r16, d2[3].y - this.r32, d2[3].x + this.r16, d2[3].y + this.r16, 'lampe');
    G.pen = this.farbe; G.brush = this.farbe;
    G.ellipse(d2[4].x - this.r24, d2[4].y - this.r32, d2[4].x + this.r24, d2[4].y + this.r32, 'lampe');
    G.ellipse(d2[5].x - this.r32, d2[5].y - this.r32, d2[5].x + this.r32, d2[5].y + this.r32, 'lampe');
  },
};

/* ---------- Versuch (Z. 240-289, 1964-2864) ---------- */
const versuch = {
  akt_streifen: 1, trefferzahl: [0, 0, 0, 0, 0], speed_start: [0, 0, 0, 0, 0], speed_ende: [0, 0, 0, 0, 0],
  speed: false, voll: false,
  d3: [null, [P(0, 0, 0)], [P(0, 0, 0)], [P(0, 0, 0)], [P(0, 0, 0)]],
  d2: [null, [{ x: 0, y: 0 }], [{ x: 0, y: 0 }], [{ x: 0, y: 0 }], [{ x: 0, y: 0 }]],
  kurve_s1: new Array(401).fill(0), kurve_s2: new Array(401).fill(0), kurve_welle: new Array(401).fill(0),
  kurve_exp: new Array(401).fill(0),        // Index = Wert + 200
  faktor_makro: 1, faktor_welle: 0,
  blitze: [],                                // Aufblitzen (aufblitzen_Blende/_Schirm) für den nächsten Frame
  rueckfaelle: 0,                            // Statistik: Rückfälle aufschlag_makro -> aufschlag_quant

  theo_berechnen_aktuell() {
    this.theo_berechnen(blende.sb, blende.sa, quelle.broglie, lampe.intens, lampe.welllang, blende.s1, blende.s2);
  },
  // Z. 1980
  theo_berechnen(sb, sa, q_lamda, l_intens, l_lamda, s1, s2) {
    const k1 = this.kurve_s1, k2 = this.kurve_s2, k3 = this.kurve_welle, korr = labor.korrigiert;
    let gesamt_max = 0;
    const formel = (p, I0, b, lamda, d_x, d_y, g) => {
      let alpha = Math.atan(d_y / d_x);
      if (alpha === 0) alpha = 1e-10;
      const zahler = Math.sin(Math.PI * b * Math.sin(alpha) / lamda) * Math.sin(p * Math.PI * g * Math.sin(alpha) / lamda);
      const nenner = (Math.PI * b * Math.sin(alpha) / lamda) * Math.sin(Math.PI * g * Math.sin(alpha) / lamda);
      return nenner === 0 ? 10 * I0 : sqr(zahler / nenner) * I0;
    };
    // b_m, g_m: Spaltbreite/-abstand in Metern (Original: sb/blende.faktor, sa/blende.faktor)
    const welle_theo_berechnen = (kurve, b_m, g_m, dx0, qx, bx, sx, lamda, ss1, ss2) => {
      const spaltanzahl = (ss1 && ss2) ? 2 : 1;
      const von = korr ? -200 : -196, bis = korr ? 200 : 196;
      for (let z1 = von; z1 <= bis; z1++) {
        kurve[z1 + 200] = rnd(formel(spaltanzahl, 3600, b_m, lamda, (bx - sx) * schirm.zoomfaktor, z1 - dx0, g_m));
        if (kurve[z1 + 200] > gesamt_max * 10) gesamt_max = rnd(kurve[z1 + 200] / 10);
      }
      // Korrektur 2: auf das tatsächliche Maximum (alpha->0 relativ zum Spaltzentrum) normieren
      const max = korr ? spaltanzahl * spaltanzahl * 3600
        : rnd(formel(spaltanzahl, 3600, b_m, lamda, (bx - sx) * schirm.zoomfaktor, 0, g_m));
      for (let z1 = -200; z1 <= 200; z1++) kurve[z1 + 200] = (max === 0 || !isFinite(max)) ? 0 : rnd(kurve[z1 + 200] / max * 360);
    };
    const makro_theo_berechnen = (breite, abstand, qx, bx, sx, sp1, sp2) => {
      for (let z = -196; z <= 196; z++) { k1[z + 200] = 0; k2[z + 200] = 0; }
      const zf = schirm.zoomfaktor;
      const kurve = (k, xl, xr, mitTrunc) => {
        for (let z = -196; z <= 196; z++) {
          let v;
          if (z > xl) v = rnd(344 * Math.exp(-(z - xl) / 10));
          else if ((xl - z) < 9) v = mitTrunc ? Math.trunc(360 - sqr(0.5 * (8 - (xl - z)))) + 1 : rnd(360 - sqr(0.5 * (8 - (xl - z))));
          else if (z > xr + 8) v = rnd(360);
          else if (z >= xr) v = mitTrunc ? Math.trunc(360 - sqr(0.5 * (8 - (z - xr)))) : rnd(360 - sqr(0.5 * (8 - (z - xr))));
          else v = rnd(344 * Math.exp(-(xr - z) / 10));
          k[z + 200] = v;
          if (gesamt_max < v) gesamt_max = v;
        }
      };
      if (sp2) kurve(k2, -rnd((abstand - breite) / 2 * (qx - sx) * zf / (qx - bx)), -rnd((abstand + breite) / 2 * (qx - sx) * zf / (qx - bx)), true);
      if (sp1) kurve(k1, rnd((abstand + breite) / 2 * (qx - sx) * zf / (qx - bx)), rnd((abstand - breite) / 2 * (qx - sx) * zf / (qx - bx)), false);
    };
    const faktoren_berechnen = () => {
      let f1, f3;
      if (quelle.modus === 'makro') { f1 = 1; f3 = 0; }
      else if (lampe.aktiv) {
        const f_intens = l_intens / 100;
        let f_wellang;
        if ((l_lamda / 2 / lampe.faktor) <= ((sa - sb) / blende.faktor)) f_wellang = 1;
        else if ((l_lamda / 2 / lampe.faktor) > (sa / blende.faktor)) f_wellang = 0;
        else f_wellang = 1 - (l_lamda / 2 / lampe.faktor - (sa - sb) / blende.faktor) / (sb / blende.faktor);
        f1 = f_intens * f_wellang; f3 = 1 - f1;
      } else { f1 = 0; f3 = 1; }
      this.faktor_makro = f1; this.faktor_welle = f3;
    };

    faktoren_berechnen();
    const d_x0_q = rnd((sa / 2) / blende.faktor * 200 * schirm.zoomfaktor);
    const qx = quelle.d3[2].x, bx = blende.d3[0].x, sx = schirm.d3[0].x;
    const b_m = sb / blende.faktor, g_m = sa / blende.faktor;
    if (this.faktor_welle !== 0) {
      if (s1 && s2) welle_theo_berechnen(k3, b_m, g_m, 0, qx, bx, sx, q_lamda, s1, s2);
      else if (s1) welle_theo_berechnen(k3, b_m, g_m, d_x0_q, qx, bx, sx, q_lamda, s1, s2);
      else if (s2) welle_theo_berechnen(k3, b_m, g_m, -d_x0_q, qx, bx, sx, q_lamda, s1, s2);
    }
    if (this.faktor_makro !== 0) {
      if (quelle.modus === 'makro') makro_theo_berechnen(sb, sa, qx, bx, sx, s1, s2);
      else {
        // Z. 2139. Original: nm-Zahl der Lampe gegen sb in Blenden-Einheit, Ergebnis als Blenden-Einheit.
        // Korrektur 1: Vergleich und Übergabe in Metern.
        let dmin_m;
        if (korr) dmin_m = Math.min(l_lamda / lampe.faktor, sb / blende.faktor);
        else dmin_m = (l_lamda < sb ? l_lamda : sb) / blende.faktor;
        if (s1 && s2) {
          welle_theo_berechnen(k1, dmin_m, g_m, d_x0_q, qx, bx, sx, q_lamda, true, false);
          welle_theo_berechnen(k2, dmin_m, g_m, -d_x0_q, qx, bx, sx, q_lamda, false, true);
        } else if (s1) {
          welle_theo_berechnen(k1, dmin_m, g_m, d_x0_q, qx, bx, sx, q_lamda, true, false);
          welle_theo_berechnen(k2, dmin_m, g_m, d_x0_q, qx, bx, sx, q_lamda, true, false);
        } else if (s2) {
          welle_theo_berechnen(k1, dmin_m, g_m, -d_x0_q, qx, bx, sx, q_lamda, false, true);
          welle_theo_berechnen(k2, dmin_m, g_m, -d_x0_q, qx, bx, sx, q_lamda, false, true);
        }
      }
    }
    this.gesamt_max = gesamt_max;
    if (gesamt_max < 13) { labor.zoomWarnung = true; labor.timerAktiv = false; }
    else { labor.zoomWarnung = false; labor.timerAktiv = quelle.aktiv; }
    this.zeichnung_theo();
  },

  // Korrektur 3: exakte Ziehung aus der Verteilung mit Gewichten min(k,400) für h=-199..198
  ziehe_exakt(k) {
    let sum = 0;
    for (let h1 = -199; h1 <= 198; h1++) sum += Math.max(0, Math.min(k[h1 + 200], 400));
    if (sum <= 0) return null;
    let r = Math.random() * sum;
    for (let h1 = -199; h1 <= 198; h1++) { r -= Math.max(0, Math.min(k[h1 + 200], 400)); if (r < 0) return h1; }
    return 198;
  },
  streifen_eintragen(h1, x, z) {
    this.kurve_exp[h1 + 200]++;
    const hp3 = P(x, h1, z);
    if (z >= 90 && z <= 180) this.akt_streifen = 1;
    else if (z >= -1 && z <= 89) this.akt_streifen = 2;
    else if (z >= -90 && z <= -2) this.akt_streifen = 3;
    else if (z >= -180 && z <= -91) this.akt_streifen = 4;
    const s = this.akt_streifen;
    this.trefferzahl[s]++;
    if (this.trefferzahl[s] > 9000) this.voll = true;
    this.d3[s][this.trefferzahl[s]] = hp3;
    if (!this.speed) this.aufblitzen_Schirm(hp3);
    return true;
  },
  // Z. 2170; Rückgabe false = kein Treffer (nur korrigierter Modus)
  aufschlag_makro(px, pz, durch_1) {
    if (labor.korrigiert) {
      const h1 = this.ziehe_exakt(durch_1 ? this.kurve_s1 : this.kurve_s2);
      if (h1 === null) return false;
      return this.streifen_eintragen(h1, px, pz);
    }
    let zahler = 0, h1;
    do { zahler++; h1 = random(398) - 199; }
    while (!((durch_1 && (random(400) < this.kurve_s1[h1 + 200])) || (!durch_1 && (random(400) < this.kurve_s2[h1 + 200])) || (zahler === 500)));
    if (zahler === 500) { this.rueckfaelle++; return this.aufschlag_quant(px, pz); }
    return this.streifen_eintragen(h1, px, pz);
  },
  aufschlag_quant(x, z) {                           // Z. 2217
    let h1;
    if (labor.korrigiert) { h1 = this.ziehe_exakt(this.kurve_welle); if (h1 === null) return false; }
    else {
      let n = 0;
      do { h1 = random(398) - 199; if (++n > 100000) return false; } while (!(random(400) < this.kurve_welle[h1 + 200]));
      // nach 100000 erfolglosen Versuchen: Abbruch ohne Treffer (Original würde endlos schleifen)
    }
    return this.streifen_eintragen(h1, x, z);
  },

  schuss() {                                        // Z. 2256
    if (this.voll) {
      PlaySound('voll');
      quelle.aktiv = false; labor.timerAktiv = false;
      if (this.speed) {
        this.speed = false;
        for (let i = 0; i <= 4; i++) this.speed_ende[i] = this.trefferzahl[i];
        this.zeichnung_treffer_nach_speed();
      }
      hooks.anzeige();
      hooks.nachSchuss();                           // Lehrgang-Teil am Ende von schuss (Z. 2390)
      return;
    }
    let zahler = -1;
    quelle.leuchtet = true;                         // quelle.anschalten
    this.blitze = [];
    do {
      let fy, fz, hp3a;
      do {
        fy = random(160 * 2) - 160;
        fz = random(180 * 2) - 180;
        const f = (quelle.d3[3].x - blende.d3[0].x) / (quelle.d3[3].x - schirm.d3[0].x);
        hp3a = P(blende.d3[0].x, rnd(f * fy), rnd(f * fz));
      } while (!(((hp3a.y <= blende.d3[5].y) && (hp3a.y >= blende.d3[6].y) && blende.s1) ||
                 (blende.s2 && (hp3a.y <= blende.d3[10].y) && (hp3a.y >= blende.d3[11].y))));
      const durch_1 = hp3a.y > 0;
      this.trefferzahl[0]++;
      if (this.trefferzahl[0] < 31) {
        schirm.leer = false;
        hooks.imSchuss(this.trefferzahl[0]);        // Z. 2313-2317: Lehrgang (SL bzw. OST in soll_aktionen)
        if (this.trefferzahl[0] === 30 && schirm.anzeige_theo) aktionen.setAnzeigeTheo(false, true);
        if (this.trefferzahl[0] < 3) schirm.resetMoeglich = true;
      }
      zahler++;
      const px = schirm.d3[0].x, pz = fz;
      let ok;
      if (lampe.aktiv) {
        if (quelle.modus !== 'makro') {
          if (random(100) < lampe.intens) {
            if (!this.speed) this.aufblitzen_Blende(hp3a);
            const lw = lampe.welllang / 2 / lampe.faktor;
            if (lw <= ((blende.sa - blende.sb) / blende.faktor)) ok = this.aufschlag_makro(px, pz, durch_1);
            else if (lw > (blende.sa / blende.faktor)) ok = this.aufschlag_quant(px, pz);
            else if (random() < (1 - (lw - (blende.sa - blende.sb) / blende.faktor) / (blende.sb / blende.faktor))) ok = this.aufschlag_makro(px, pz, durch_1);
            else ok = this.aufschlag_quant(px, pz);
          } else ok = this.aufschlag_quant(px, pz);
        } else {
          if (random(100) < lampe.intens && !this.speed) this.aufblitzen_Blende(hp3a);
          ok = this.aufschlag_makro(px, pz, durch_1);
        }
      } else {
        ok = quelle.modus === 'makro' ? this.aufschlag_makro(px, pz, durch_1) : this.aufschlag_quant(px, pz);
      }
      if (ok === false) this.trefferzahl[0]--;      // korrigiert: Teilchen außerhalb des Schirms
    } while (this.speed && zahler !== 150);
    labor.status[2] = STR.s_Treffer + ': ' + this.trefferzahl[0];
    if (!this.speed) {
      this.umrechnung_treffer(1);
      this.zeichnung_treffer(1);
      quelle.leuchtet = false;                      // quelle.ausschalten (Leuchten bleibt im Blitz-Frame sichtbar)
      this.zeichnung_labor_nach_schuss();
    }
    hooks.nachSchuss();                             // Z. 2390-2402 (QZ, automatisch_weiter)
  },
  optional_geglaettete_treffer(d3) {               // Z. 2407 -> {x,y,t}
    if (labor.glaetten) {
      const r = labor.proj(d3), hh = labor.proj(P(d3.x, d3.y, -180));
      return { x: hh.x, y: r.y, t: hh.t };
    }
    return labor.proj(d3);
  },
  umrechnung_treffer(anzahl) {
    for (let j = 1; j <= 4; j++) if (j === 4 || !schirm.foto_vorhanden[j] || !schirm.anzeige_fotos) {
      const n = this.trefferzahl[j], d3 = this.d3[j], d2 = this.d2[j];
      if (anzahl === 0) for (let i = 1; i <= n; i++) d2[i] = this.optional_geglaettete_treffer(d3[i]);
      else if (anzahl === 1) d2[n] = this.optional_geglaettete_treffer(d3[n]);
      else for (let i = this.speed_start[j]; i <= this.speed_ende[j]; i++) d2[i] = this.optional_geglaettete_treffer(d3[i]);
    }
  },
  loesche_treffer() { bmpFill(schirm.bmp_treffer, 0xFFFFFF); this.voll = false; },
  zeichnung_treffer(anzahl) {                      // Z. 2463
    const b = schirm.bmp_treffer, ox = schirm.bx0, oy = schirm.by0;
    const einzel = (hp2) => {
      const x = hp2.x - ox, y = hp2.y - oy;
      let farbe = bmpGet(b, x, y);
      if (farbe === 0xFFFFFF) farbe = farbe - 0x505000;
      else if (farbe > 0x2020FF) farbe = farbe - 0x202000;
      if (farbe < 0) return;
      bmpPunkt2x2(b, x, y, farbe);
    };
    for (let j = 1; j <= 4; j++) if (j === 4 || !schirm.anzeige_fotos) {
      const d2 = this.d2[j];
      if (anzahl === 0) for (let i = 1; i <= this.trefferzahl[j]; i++) einzel(d2[i]);
      else if (anzahl === 1) { if (this.akt_streifen === j) einzel(d2[this.trefferzahl[j]]); }
      else for (let i = this.speed_start[j]; i <= this.speed_ende[j]; i++) einzel(d2[i]);
    }
    b.version++;
  },
  aktualisiere_treffer() { this.loesche_treffer(); this.umrechnung_treffer(0); this.zeichnung_treffer(0); },
  zeichnung_exp(k, start, ende) {                  // Z. 2523
    G.pen = schirm.farbe_auswert;
    const p3 = P(schirm.d3[2].x, 0, 0), p3a = P(schirm.d3[2].x, 0, schirm.d3[12].z);
    for (let z1 = start; z1 <= ende; z1++) {
      p3.y = z1; p3a.y = z1;
      p3.z = p3a.z + k[z1 + 200]; if (p3.z > 190) p3.z = 190;
      const p2 = this.optional_geglaettete_treffer(p3), p2a = labor.proj(p3a);
      if (p2a.y !== p2.y) G.line(p2a.x, p2a.y, p2.x, p2.y, 'exp');
    }
  },
  zeichnung_theo() {                               // Z. 2568 -> schirm.theoBild (Segmente relativ zu bx0,by0)
    const segs = [], ox = schirm.bx0, oy = schirm.by0, k1 = this.kurve_s1, k2 = this.kurve_s2, k3 = this.kurve_welle;
    const f1 = this.faktor_makro, f3 = this.faktor_welle;
    if (schirm.anzeige_theo_massiv) {
      const p3 = P(schirm.d3[2].x, -190, schirm.d3[12].z + rnd(f1 * 0.5 * (k1[10] + k2[10]) + f3 * k3[10]));
      let p2 = labor.proj(p3), pts = [{ x: p2.x - ox, y: p2.y - oy }];
      for (let z1 = -196; z1 <= 196; z1++) {
        p3.y = z1;
        p3.z = schirm.d3[12].z + rnd(f1 * 0.5 * (k1[z1 + 200] + k2[z1 + 200]) + f3 * k3[z1 + 200]);
        if (p3.z > 180) p3.z = 180;
        p2 = this.optional_geglaettete_treffer(p3); pts.push({ x: p2.x - ox, y: p2.y - oy });
      }
      schirm.theoBild = { art: 'kurve', pts, farbe: schirm.farbe_theo };
    } else {
      const x = schirm.d3[2].x, za = schirm.d3[4].z + 1, zb = schirm.d3[10].z, zc = schirm.d3[12].z;
      for (let z1 = -196; z1 <= 196; z1++) {
        let rg = rnd(255 - (f1 * 0.5 * (k1[z1 + 200] + k2[z1 + 200]) + f3 * k3[z1 + 200]));
        if (rg < 0) rg = 0;
        const p1 = labor.proj(P(x, z1, za)), p2 = labor.proj(P(x, z1, zb)), p3 = labor.proj(P(x, z1, zc));
        if (labor.glaetten) { p1.x = p3.x; p2.x = p3.x; }
        const ziel = schirm.anzeige_fotos ? p2 : p1;
        segs.push({ x1: p3.x - ox, y1: p3.y - oy, x2: ziel.x - ox, y2: ziel.y - oy, rg });
      }
      schirm.theoBild = { art: 'verlauf', segs };
    }
    schirm.theoBild.version = (this._tv = (this._tv || 0) + 1);
  },
  zeichnung_labor_nach_schuss() { quelle.leuchtet = false; hooks.anzeige(); },   // Z. 2683 (Vollbild-Neuzeichnung)
  zeichnung_treffer_nach_speed() {
    this.umrechnung_treffer(2); this.zeichnung_treffer(2); this.zeichnung_labor_nach_schuss();
  },
  aufblitzen_Blende(d3) {                          // Z. 2719
    if (labor.perspektive !== 1) {
      const r = labor.proj(d3);
      let radius = rnd(0.5 * lampe.welllang / lampe.faktor * blende.faktor * blende.grafikfaktor);
      radius = labor.radius_rechnen(d3, radius);
      if (radius === 0) radius = 2;
      this.blitze.push({ art: 'blende', x: r.x, y: r.y, tiefe: r.t, radius, farbe: lampe.farbe });
    }
  },
  aufblitzen_Schirm(d3) {                          // Z. 2762
    if (!schirm.anzeige_fotos || this.akt_streifen === 4) {
      const r = this.optional_geglaettete_treffer(d3);
      this.blitze.push({ art: 'schirm', x: r.x, y: r.y, tiefe: r.t });
    }
    PlaySound('qclick');
  },
  reset() {                                        // Z. 2809
    if (schirm.autoloeschen) {
      this.loesche_treffer();
      schirm.resetMoeglich = false;
      for (let z = 0; z <= 4; z++) this.trefferzahl[z] = 0;
      schirm.leer = true;
      this.kurve_exp.fill(0);
      labor.status[2] = STR.s_Treffer + ': 0';
    }
    hooks.anzeige();
  },
  broglie_berechnen() {                            // Z. 2868
    if (quelle.teiltyp === 'Photon') quelle.broglie = c * h / (quelle.energie * quelle.faktor_energie);
    else quelle.broglie = h / Math.sqrt(2 * quelle.masse * quelle.energie * quelle.faktor_energie);
  },
  anpassen_auf_Teilchentyp() {                     // Z. 2875
    const T = quelle.teiltyp, B = blende, Q = quelle, S = schirm;
    const lampStatus = () => lampe.aktiv ? STR.s_Lampe + ': ' + lampe.welllang + ' nm' : STR.s_Lampe + ': (' + STR.s_aus + ')';
    const grenzen = (sbmin, sbmax, sblg, samin, samax, salg, sbdef, sadef) => {
      B.sb_max = sbmax; B.sb_min = sbmin; B.sb_smallchange = 1; B.sb_largechange = sblg;
      B.sa_max = samax; B.sa_min = samin; B.sa_smallchange = 1; B.sa_largechange = salg;
      if (B.sb > B.sb_max || B.sb < B.sb_min) B.sb = sbdef;
      if (B.sa > B.sa_max || B.sa < B.sa_min) B.sa = sadef;
    };
    const lampeZeigen = () => { if (lampe.moeglich) lampe.sichtbar = true; };
    const lampeVerstecken = () => { if (lampe.aktiv) aktionen.lampeSchalten(true); lampe.sichtbar = false; };
    const quantTyp = (zoom) => { if (S.zoomfaktor < 100) S.zoomfaktor = zoom; };
    switch (T) {
      case 'Elektron':
        grenzen(100, 1000, 100, 100, 2000, 100, 600, 700); B.faktor = 1000000000; B.einheit = ' nm';
        Q.faktor_broglie = 1e+12; Q.einheit_broglie = ' pm'; Q.masse = 9.1095e-31; Q.faktor_energie = keV; Q.einheit_energie = ' keV';
        quantTyp(10000); labor.status[0] = STR.s_Elektronen; labor.status[5] = lampStatus(); lampeZeigen(); break;
      case 'Neutron': case 'Proton':
        grenzen(1, 100, 10, 1, 200, 10, 20, 50); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+9; Q.einheit_broglie = ' nm'; Q.masse = 1.67495e-27; Q.faktor_energie = ueV; Q.einheit_energie = ' µeV';
        quantTyp(1000); labor.status[0] = T === 'Proton' ? STR.s_Protonen : STR.s_Neutronen; labor.status[5] = lampStatus(); lampeZeigen(); break;
      case 'Myon':
        grenzen(1, 100, 10, 1, 200, 10, 25, 50); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+12; Q.einheit_broglie = ' pm'; Q.masse = 1.884e-28; Q.faktor_energie = meV; Q.einheit_energie = ' meV';
        quantTyp(1000); labor.status[0] = STR.s_Myonen; labor.status[5] = lampStatus(); lampeZeigen(); break;
      case 'Helium':
        grenzen(1, 50, 10, 1, 100, 10, 5, 35); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+12; Q.einheit_broglie = ' pm'; Q.masse = 6.6423e-27; Q.faktor_energie = meV; Q.einheit_energie = ' meV';
        quantTyp(1000); labor.status[0] = STR.s_Heliumatome; labor.status[5] = lampStatus(); lampeZeigen(); break;
      case 'Natrium':
        grenzen(1, 100, 10, 1, 200, 10, 25, 50); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+12; Q.einheit_broglie = ' pm'; Q.masse = 7.6352e-26; Q.faktor_energie = meV; Q.einheit_energie = ' meV';
        quantTyp(1000); labor.status[0] = STR.s_Natriummolekuele; labor.status[5] = lampStatus(); lampeZeigen(); break;
      case 'Caesium':
        grenzen(1, 100, 10, 1, 200, 10, 25, 50); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+12; Q.einheit_broglie = ' pm'; Q.masse = 2.2086e-25; Q.faktor_energie = meV; Q.einheit_energie = ' meV';
        quantTyp(1000); labor.status[0] = STR.s_Caesiumatome; labor.status[5] = lampStatus(); lampeZeigen();
        labor.status[1] = Q.energie + Q.einheit_energie; break;
      case 'Photon':
        lampeVerstecken();
        grenzen(100, 1000, 100, 100, 2000, 100, 600, 700); B.faktor = 1000000; B.einheit = ' µm';
        Q.faktor_broglie = 1e+9; Q.einheit_broglie = ' nm'; Q.faktor_energie = eV; Q.einheit_energie = ' eV';
        quantTyp(1000); labor.status[0] = STR.s_Photonen; labor.status[5] = '-'; break;
      case 'Kugel': case 'Farbspray':
        grenzen(1, 25, 5, 1, 25, 5, 10, 20); B.faktor = 1000; B.einheit = ' mm';
        Q.faktor_broglie = 1e+18; Q.einheit_broglie = ' am'; Q.masse = 1e-3; Q.faktor_energie = keV; Q.einheit_energie = ' keV';
        S.zoomfaktor = 1; labor.status[5] = '-'; labor.status[0] = T === 'Kugel' ? STR.s_Kugeln : STR.s_Farbspray;
        lampeVerstecken(); break;
    }
    this.broglie_berechnen();
    labor.statusleiste_aktualisieren();
    blende.grafikfaktor_berechnen();
    blende.spalt_y_berechnen();
  },
};

/* ---------- Zentrale Benutzeraktionen (Ersatz für die Formular-Handler) ---------- */
const aktionen = {
  // Quelle (U_QUELLE.PAS)
  setTeilchentyp(typ) {                            // RadioGroup_quellenartClick
    if (typeof typ === 'number') typ = TEILCHEN[typ];
    if (!TEILCHEN.includes(typ) || typ === quelle.teiltyp || !erlaubt('QT')) return;
    quelle.modus = (typ === 'Kugel' || typ === 'Farbspray') ? 'makro' : 'quant';
    quelle.teiltyp = typ;
    this._radioTag = 1;
    quelle.init();
    versuch.anpassen_auf_Teilchentyp();
    this._radioTag = 0;
    versuch.theo_berechnen_aktuell();
    blende.spalt_y_berechnen(); blende.umrechnung(4, 13);
    versuch.reset();
    fertig('QT', typ);
  },
  setEnergie(e) {                                  // ScrollBar_energieChange (1..500)
    e = Math.max(1, Math.min(500, Math.round(e)));
    if (quelle.modus !== 'quant' || e === quelle.energie || !erlaubt('QE')) return;
    quelle.energie = e;
    versuch.broglie_berechnen();
    labor.status[1] = quelle.energie + quelle.einheit_energie;
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig('QE', e);
  },
  quelleSchalten() {                               // SpeedButton_AnAusClick (U_QUELLE)
    if (!erlaubt('QS') || labor.zoomWarnung) return;
    if (quelle.aktiv) {
      quelle.aktiv = false; labor.timerAktiv = false;
      if (versuch.speed) this.speedEnde();
    } else {
      quelle.aktiv = true; labor.timerAktiv = true; schirm.resetMoeglich = true;
    }
    hooks.anzeige();
    PlaySound('pswitch2');
    fertig('QS', quelle.aktiv);
  },
  setQuelleAktiv(b) { if (!!b !== quelle.aktiv) this.quelleSchalten(); },
  // Blende (U_BLENDE.PAS)
  spaltSchalten(n) {                               // Knopf_Spalt_1Click / _2Click
    if (!erlaubt(n === 1 ? 'B1' : 'B2')) return;
    PlaySound('spalt');
    if (n === 1) { blende.s1 = !blende.s1; blende.umrechnung(5, 9); }
    else { blende.s2 = !blende.s2; blende.umrechnung(9, 13); }
    if (!blende.s1 && !blende.s2) this.spaltSchalten(n === 1 ? 2 : 1);
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig(n === 1 ? 'B1' : 'B2', n === 1 ? blende.s1 : blende.s2);
  },
  setSpalt1(b) { if (!!b !== blende.s1) this.spaltSchalten(1); },
  setSpalt2(b) { if (!!b !== blende.s2) this.spaltSchalten(2); },
  setSpaltbreite(v) {                              // ScrollBar_SpaltbreiteChange
    v = Math.max(blende.sb_min, Math.min(blende.sb_max, Math.round(v)));
    if (v === blende.sb || !erlaubt('BB')) return;
    if (v > blende.sa && !this._spaltKopplung) { this._spaltKopplung = true; this.setSpaltabstand(v); this._spaltKopplung = false; }   // Schutz gegen Endlosrekursion, wenn sb > sa_max
    blende.sb = v;
    labor.status[3] = STR.s_Spaltbreite + ': ' + blende.sb + blende.einheit;
    blende.spalt_y_berechnen(); blende.umrechnung(4, 13);
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig('BB', v);
  },
  setSpaltabstand(v) {                             // ScrollBar_SpaltabstandChange
    v = Math.max(blende.sa_min, Math.min(blende.sa_max, Math.round(v)));
    if (v === blende.sa || !erlaubt('BA')) return;
    if (v < blende.sb && !this._spaltKopplung) { this._spaltKopplung = true; this.setSpaltbreite(v); this._spaltKopplung = false; }
    blende.sa = v;
    labor.status[4] = STR.s_Spaltabstand + ': ' + blende.sa + blende.einheit;
    blende.spalt_y_berechnen(); blende.umrechnung(4, 13);
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig('BA', v);
  },
  // Lampe (U_Lampe.pas)
  lampeSchalten(intern) {                          // SpeedButton_AnAusClick (U_Lampe)
    if (!intern && !erlaubt('LS')) return;   // Reihenfolge: interner Aufruf (Teilchenwechsel, RadioGroup.tag=1) fragt nicht
    if (!lampe.sichtbar && !lampe.aktiv) return;
    if (lampe.aktiv) {
      lampe.aktiv = false; labor.status[5] = STR.s_Lampe + ': (' + STR.s_aus + ')'; lampe.farbe = lampe.farbe_aus;
    } else {
      lampe.aktiv = true; labor.status[5] = STR.s_Lampe + ': ' + lampe.welllang + ' nm ' + STR.s_bei + ' ' + lampe.intens + '%'; lampe.farbe = lampe.farbe_an;
    }
    versuch.theo_berechnen_aktuell();
    if (quelle.modus === 'quant') versuch.reset();
    if (quelle.modus === 'makro') hooks.anzeige();
    PlaySound('pswitch3');
    fertig('LS', lampe.aktiv);
  },
  setLampeAktiv(b) { if (!!b !== lampe.aktiv) this.lampeSchalten(); },
  _lampeParam(code) {
    labor.status[5] = lampe.aktiv ? STR.s_Lampe + ': ' + lampe.welllang + ' nm ' + STR.s_bei + ' ' + lampe.intens + '%' : STR.s_Lampe + ': (' + STR.s_aus + ')';
    lampe.farbe_an = lampe.lampenfarbe((lampe.intens + 100) / 200, lampe.welllang);
    if (lampe.aktiv) {
      lampe.farbe = lampe.farbe_an;
      if (quelle.modus === 'quant') { versuch.theo_berechnen_aktuell(); versuch.reset(); } else hooks.anzeige();
    }
    hooks.anzeige();
    fertig(code);
  },
  setLampeIntensitaet(v) { v = Math.max(1, Math.min(100, Math.round(v))); if (v === lampe.intens || !erlaubt('LI')) return; lampe.intens = v; this._lampeParam('LI'); },
  setLampeWellenlaenge(v) { v = Math.max(380, Math.min(780, Math.round(v))); if (v === lampe.welllang || !erlaubt('LW')) return; lampe.welllang = v; this._lampeParam('LW'); },
  // Schirm (U_SCHIRM.PAS)
  setAnzeigeTheo(b, intern) {                      // CheckBox_Anzeige_theoClick
    if (!intern && !erlaubt('ST')) return;
    schirm.anzeige_theo = !!b;
    if (b) versuch.zeichnung_theo();
    hooks.anzeige(); fertig('ST', !!b);
  },
  setAuswertung(b) {                               // CheckBox_Anzeige_AuswertClick
    if (!erlaubt('SA')) return;
    schirm.anzeige_auswert = !!b; schirm.anzeige_theo_massiv = !!b; schirm.anzeige_treffer = !b;
    versuch.theo_berechnen_aktuell(); hooks.anzeige(); fertig('SA', !!b);
  },
  setZoom(z) {                                     // ComboBox_ZoomChange
    z = Number(z);
    if (![1, 10, 100, 1000, 10000, 100000].includes(z) || !erlaubt('SZ')) return;
    schirm.zoomfaktor = z;
    labor.statusleiste_aktualisieren();
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig('SZ', z);
  },
  zoomWeiter() { const L = [1, 10, 100, 1000, 10000, 100000]; this.setZoom(L[(L.indexOf(schirm.zoomfaktor) + 1) % 6]); },
  setAutoLoeschen(b) {                             // AutoloeschenClick (Rückfrage macht die UI)
    if (!erlaubt('SAL')) return;
    schirm.autoloeschen = !!b; fertig('SAL', !!b);
  },
  resetVersuch() {                                 // BitBtn_Versuch_loeschenClick
    if (!erlaubt('SL')) return;
    const hb = schirm.autoloeschen; schirm.autoloeschen = true; versuch.reset(); schirm.autoloeschen = hb;
    fertig('SL');
  },
  setFotosAnzeigen(b) {                            // CheckBox_anzeige_FotosClick
    if (!erlaubt('SF')) return;
    schirm.anzeige_fotos = !!b;
    versuch.aktualisiere_treffer();
    if (schirm.anzeige_fotos) schirm.aktualisiere_fotos();
    versuch.zeichnung_theo(); hooks.anzeige(); fertig('SF', !!b);
  },
  setLegende(b) { if (!erlaubt('SFL')) return; schirm.anzeige_legende = !!b; hooks.anzeige(); fertig('SFL', !!b); },
  fotoMachen(n) {                                  // BitBtn_foto_machenClick
    if (!erlaubt('SF' + n)) return;
    PlaySound('foto');
    if (!schirm.foto_vorhanden[n]) { schirm.anzahl_fotos++; schirm.foto_vorhanden[n] = true; }
    const alt = schirm.legende[n] || {};
    const L = { typ: labor.status[0], energie: alt.energie || '' };
    if (quelle.modus === 'quant') L.energie = quelle.energie + ' ' + quelle.einheit_energie + ' = ' + rnd(quelle.broglie * quelle.faktor_broglie) + quelle.einheit_broglie;
    L.treffer = STR.s_Treffer + ': ' + versuch.trefferzahl[0];
    if (blende.s1 && blende.s2) { L.spalten = STR.s_doppelspalt; L.sa = STR.s_abstand + ': ' + blende.sa + ' ' + blende.einheit; }
    else { L.spalten = STR.s_einfachspalt; L.sa = ''; }
    L.sb = STR.s_breite + ': ' + blende.sb + ' ' + blende.einheit;
    L.beleuchtung = STR.s_beleuchtung + ':';
    L.beleuchtungsdaten = lampe.aktiv ? lampe.welllang + ' nm ' + STR.s_bei + ' ' + lampe.intens + ' % ' + STR.s_Intensitaet : STR.s_aus;
    L.zoom = STR.s_zoomfaktor + ':'; L.zoomwert = schirm.zoomfaktor + '-' + STR.s_fach;
    schirm.legende[n] = L;
    schirm.trefferzahl_foto[n] = versuch.trefferzahl[n];
    schirm.d3_foto[n] = []; schirm.d2_foto[n] = [];
    for (let i = 1; i <= versuch.trefferzahl[n]; i++) { schirm.d3_foto[n][i] = versuch.d3[n][i]; schirm.d2_foto[n][i] = versuch.d2[n][i]; }
    if (schirm.anzeige_fotos) { schirm.aktualisiere_fotos(); hooks.anzeige(); }
    fertig('SF' + n);
  },
  fotoLoeschen(n) {                                // BitBtn_foto_loeschenClick / Foto_entfernen
    if (!schirm.foto_vorhanden[n] || !erlaubt('SL' + n)) return;
    if (schirm.anzeige_fotos && schirm.trefferzahl_foto[n] > 500) PlaySound('eraser');
    schirm.anzahl_fotos--; schirm.foto_vorhanden[n] = false; schirm.trefferzahl_foto[n] = 0; schirm.legende[n] = null;
    if (schirm.anzeige_fotos) { schirm.aktualisiere_fotos(); hooks.anzeige(); }
    fertig('SL' + n);
  },
  // Steuerung (ZULA_1.PAS)
  speedStart() {                                   // SpeedButton_SpeedMouseDown
    if (!quelle.aktiv || versuch.speed) return;
    versuch.speed = true;
    for (let i = 0; i <= 4; i++) versuch.speed_start[i] = versuch.trefferzahl[i];
    PlaySound('qclick1', { loop: true });
    fertig('speed', true);
  },
  speedEnde() {                                    // SpeedButton_SpeedMouseUp
    if (!versuch.speed) return;
    PlaySound('qclick1');
    versuch.speed = false;
    for (let i = 0; i <= 4; i++) versuch.speed_ende[i] = versuch.trefferzahl[i];
    versuch.zeichnung_treffer_nach_speed();
    fertig('speed', false);
  },
  setPerspektive(p) {                              // Timer_drehTimer, Hotkeys v/o/n/h
    const W = { 1: [-90, 0], 2: [0, 90], 3: [-35, 12], 4: [140, 8] }[p];
    if (!W) return;
    const [ndx, ndy] = perspektivVerschiebung(p);
    const ok = sicht.dx === ndx && sicht.dy === ndy && labor.perspektive === p;
    sicht.wz = W[0]; sicht.wx = W[1]; sicht.dx = ndx; sicht.dy = ndy; labor.perspektive = p;
    if (!ok) { this._nachDrehung(); PlaySound('dreh'); }
    fertig('sicht', p);
  },
  setBlickwinkel(wz, wx, still) {                  // freies Drehen (Joystick-Ersatz)
    wz = Math.round(wz); wx = Math.round(wx);
    while (wz > 180) wz -= 360; while (wz < -180) wz += 360;
    wx = Math.max(0, Math.min(90, wx));
    if (wz === sicht.wz && wx === sicht.wx) return;
    if (labor.perspektive > 0) labor.perspektive = -labor.perspektive;
    sicht.wz = wz; sicht.wx = wx;
    this._nachDrehung();
    if (!still) PlaySound('dreh', { nurWennFrei: true });
  },
  verschieben(ddx, ddy) { sicht.dx += Math.round(ddx); sicht.dy += Math.round(ddy); this._nachDrehung(); },   // optische Bank ziehen
  _nachDrehung() {
    labor.glaetten = sicht.wx < 30;
    labor.umrechnung(); hooks.anzeige();
  },
  setTon(b) { labor.sound_an = !!b; if (!b) hooks.ton('__stop', {}); fertig('ton', !!b); },
  setKorrigiert(b) {                               // Zusatz: Physik Original / korrigiert
    labor.korrigiert = !!b;
    versuch.theo_berechnen_aktuell(); versuch.reset();
    fertig('korrigiert', !!b);
  },
};

/* ---------- Initialisierung (FormCreate Z. 4951ff, FormShow) ---------- */
function initLabor() {
  blende.init(); schirm.init(); bank.init(); lampe.init(); quelle.erzeugen();
  quelle.modus = 'quant'; quelle.teiltyp = 'Elektron';
  quelle.init();
  quelle.energie = 100; quelle.faktor_energie = keV; quelle.einheit_energie = ' keV';
  lampe.farbe = lampe.farbe_aus;
  lampe.farbe_an = lampe.lampenfarbe((lampe.intens + 100) / 200, lampe.welllang);
  versuch.anpassen_auf_Teilchentyp();
  labor.status[2] = STR.s_Treffer + ': 0';
  labor.umrechnung();
}

/* ---------- Schuss-Takt (Timer_schuss) ---------- */
// Windows-Timer hatten eine Auflösung von ~10-55 ms; hier wird WinNT-typisch 15,625 ms angenommen.
const TIMER_AUFLOESUNG_MS = 15.625;
function timerPeriode() {
  const iv = versuch.speed ? 1 : quelle.schussintervall();
  return Math.max(1, Math.ceil(iv / TIMER_AUFLOESUNG_MS)) * TIMER_AUFLOESUNG_MS;
}

const Doppelspalt = { STR, TEILCHEN, TEILCHEN_NAME, sicht, labor, blende, schirm, bank, quelle, lampe, versuch, aktionen, hooks, G, initLabor, timerPeriode, obersteAn, rnd };
if (typeof module !== 'undefined') module.exports = Doppelspalt;
// ==KERN-ENDE==
