// ==ASSI-START==
// Der Assistent "Quantus": Port von TAssi (ZULA_1.PAS Z. 344-410, 4426-4860), dialog (U_lehrg.pas Z. 2569),
// Assi_weiter/_back/assi_ja/_nein (ZULA_1 Z. 5525-5597), reset_fuer_lehrgang (Z. 2828), Lehrgang-Teile der
// Formular-Handler (U_QUELLE/U_BLENDE/U_Lampe/U_SCHIRM) und Menü-Handler (Z. 6159-6362).
// Die Logik ist UI-frei; Anzeige, Ton und Zeitsteuerung laufen über das Objekt "ui" (Browser oder Test).
'use strict';

const ASSI_OPT = ['O', 'OQ', 'OQS', 'OQT', 'OQE', 'OB', 'OB1', 'OB2', 'OBA', 'OBB', 'OL', 'OLS', 'OLI', 'OLW',
  'OS', 'OST', 'OSA', 'OSZ', 'OSF', 'OSF2', 'OSAL', 'OSL', 'OSFL', 'frei'];          // TAssi.Create Z. 4429

// Lehrgang-Menü (ZULA_1.dfm, Lehrgang1) mit Sprungzielen der Menü-Handler (Z. 6261-6343)
const LEKTIONEN = [
  { titel: 'Labor', liste: 'labor', items: [
    { id: 'LUeberblick', titel: 'Überblick', pos: 20 },
    { id: 'LSteuerung', titel: 'Steuerung', pos: 30 },      // Original-Menü ruft hier Steuerung4Click (=Hilfe 1030) auf; gemeint ist Steuerung3Click (30)
    { id: 'LQuelle', titel: 'Quelle', pos: 40 },
    { id: 'LBlende', titel: 'Blende', pos: 50 },
    { id: 'LLampe', titel: 'Lampe', pos: 60 },
    { id: 'LSchirm', titel: 'Schirm', pos: 70 }] },
  { titel: 'Klassische Teilchen', liste: 'klassik', items: [
    { id: 'LKlassischeTeilchen', titel: 'Klassische Teilchen', pos: 100 }] },
  { titel: 'Quantenobjekte', liste: 'quanten', items: [
    { id: 'LElektroneninterferenz', titel: 'Elektroneninterferenz', pos: 110 },
    { id: 'LNeutroneninterferenz', titel: 'Neutroneninterferenz', pos: 161 },
    { id: 'LAtominterferenz', titel: 'Atominterferenz', pos: 170 },
    { id: 'LEigenschaften', titel: 'Eigenschaften von Quantenobjekten', pos: 200 },
    { id: 'LReduktion', titel: 'Zustandsreduktion', pos: 270 }] },
];
// Hilfe-Menü (Hilfe2) mit Sprungzielen (Z. 6159-6259)
const HILFE = [
  { titel: 'Labor', items: [
    { titel: 'Steuerung', pos: 1030 }, { titel: 'Quelle', pos: 1040 }, { titel: 'Blende', pos: 1050 },
    { titel: 'Lampe', pos: 1060 }, { titel: 'Schirm: aktueller Versuch', pos: 1070 }, { titel: 'Schirm: Fotoarchiv', pos: 1090 }] },
  { titel: 'Lexikon', items: ['Cäsium', 'de Broglie', 'Elektron', 'Energie (kinetisch)', 'Helium', 'Interferenz', 'Myon',
    'Natrium', 'Neutron', 'Photon', 'Proton'].map(t => ({ titel: t, pos: 1100 })) },
];

function erzeugeAssi(D, LG, ui) {
  const { labor, quelle, blende, lampe, schirm, versuch, aktionen, hooks } = D;
  const A = {
    LEKTIONEN, HILFE,
    labor, quelle, blende, lampe, schirm, versuch,
    lehrgang: false, lehrgang_moeglich: true,
    anwender: '',
    dialogposition: 1, ja_nein: false, fehlerzaehler: 0,
    dialogeintrag_aktuell: { position: 1, entscheidung: false, last: null },
    dialogeintrag_merker: { position: 1, entscheidung: false, last: null },
    soll_aktionen: new Set(), look_aktionen: new Set(), opt_aktionen: new Set(ASSI_OPT),
    tastaturaktionen: new Set(),
    lektionen: { labor: new Set(['LUeberblick', 'LSteuerung', 'LQuelle', 'LBlende', 'LLampe', 'LSchirm']),
                 klassik: new Set(['LKlassischeTeilchen']),
                 quanten: new Set(['LElektroneninterferenz', 'LNeutroneninterferenz', 'LAtominterferenz', 'LEigenschaften', 'LReduktion']) },
    // Sollwerte (Pascal-Felder sind mit 0/false bzw. dem ersten Aufzählungswert vorbelegt)
    soll: { quelle_teiltyp: 'Kugel', quelle_energie: 0, quelle_aktiv: false, quelle_sichtbar: false,
            blende_s1: false, blende_s2: false, blende_sa: 0, blende_sb: 0, blende_sichtbar: false,
            lampe_aktiv: false, lampe_sichtbar: false, lampe_intens: 0, lampe_welllang: 0,
            schirm_theo: false, schirm_zoomfaktor: 0, schirm_auswert: false, schirm_autoloeschen: false,
            schirm_leer: false, schirm_fotos: false, schirm_foto1: false, schirm_foto2: false, schirm_foto3: false,
            schirm_legende: false, schirm_sichtbar: false, schirm_trefferzahl: 0 },
    // Zustand des Assi-Panels (Assipanel, Knöpfe)
    panel: { sichtbar: true, breite: 550, blase: true, farbe: 'gelb' },
    modus: 'pfeile',                                // vor_zurueck_einblenden / ja_nein_einblenden
    btn: { weiter: false, back: false, ja: false, nein: false },
    menueLampeEnabled: true,
    text: '',                                       // gesamter Sprechblasentext (für Tests)
    generation: 0, colaGezeigt: false,
    Form: {},
  };

  /* ---------- Mengen ---------- */
  const ohneOpt = () => [...A.soll_aktionen].filter(a => !A.opt_aktionen.has(a));
  A.soll_plus = (l) => l.forEach(a => A.soll_aktionen.add(a));
  A.soll_minus = (l) => l.forEach(a => A.soll_aktionen.delete(a));
  const hatEins = (l) => l.some(a => A.soll_aktionen.has(a));

  /* ---------- Sprechen (sagen/fragen/sprich, Z. 4462-4521) ---------- */
  A.vor_zurueck_einblenden = () => { A.modus = 'pfeile'; };
  A.ja_nein_einblenden = () => { A.modus = 'janein'; };
  A.sagen = (t) => { A.vor_zurueck_einblenden(); A.sprich(t); };
  A.fragen = (t) => { A.ja_nein_einblenden(); A.sprich(t); };
  A.sprich = (text) => {
    const ops = [];
    let i = 0;
    while (i < text.length) {
      if (text[i] === '#') {
        const z = text[i + 1];
        if (z === 'a') {
          if (A.anwender) ops.push({ t: 'text', s: A.anwender });
          else ops.push({ t: 'trim' });              // ohne Namen entfällt "#a" samt Leerzeichen davor
        } else if (z === 'd') ops.push({ t: 'clear' });
        else if (z === 'u') ops.push({ t: 'text', s: '\n' });
        else if (z >= '1' && z <= '9') ops.push({ t: 'pause', ms: 100 * (+z) });
        i += 3;                                       // wie im Original: Sonderzeichen + folgendes Zeichen
      } else {
        let j = text.indexOf('#', i); if (j < 0) j = text.length;
        ops.push({ t: 'text', s: text.slice(i, j) }); i = j;
      }
    }
    for (const o of ops) {
      if (o.t === 'clear') A.text = '';
      else if (o.t === 'trim') A.text = A.text.replace(/ +$/, '');
      else if (o.t === 'text') A.text += o.s;
    }
    ui.sprich(ops);
  };
  // Panel-Steuerung aus den Dialogpositionen (zeitlich im Sprechablauf eingereiht)
  const panelOp = () => ui.sprich([{ t: 'panel', p: Object.assign({}, A.panel) }]);
  A.panel_sichtbar = (b) => { A.panel.sichtbar = b; panelOp(); };
  A.panel_breite = (w) => { A.panel.breite = w; panelOp(); };
  A.blase_sichtbar = (b) => { A.panel.blase = b; panelOp(); };
  A.update = () => {};
  A.sleep = (ms) => ui.sprich([{ t: 'pause', ms }]);

  /* ---------- Knöpfe (Z. 4537-4598) ---------- */
  A.knoepfe_aktivieren = () => {
    if (A.panel.sichtbar) {
      A.btn.ja = true; A.btn.nein = true;
      A.btn.weiter = ohneOpt().length === 0 && A.dialogposition % 1000 !== 999;
      A.btn.back = A.dialogeintrag_aktuell.last !== null;
      A.tastaturaktionen = new Set();
      if (A.modus === 'janein') { A.tastaturaktionen.add('Tja'); A.tastaturaktionen.add('Tnein'); }
      if (A.btn.back) A.tastaturaktionen.add('Tback');
      if (A.modus === 'pfeile' && A.btn.weiter) A.tastaturaktionen.add('Tweiter');
    }
    ui.knoepfe();
  };
  A.knoepfe_deaktivieren = () => { A.btn = { weiter: false, back: false, ja: false, nein: false }; ui.knoepfe(); };

  /* ---------- aktion_in_soll (Z. 4628) ---------- */
  A.aktion_in_soll = () => {
    const L = A.look_aktionen, S = A.soll, add = (a) => A.soll_aktionen.add(a);
    if (L.has('Q') && A.Form.Q.visible !== S.quelle_sichtbar) add('Q');
    if (L.has('QS') && quelle.aktiv !== S.quelle_aktiv) add('QS');
    if (L.has('QE') && quelle.energie !== S.quelle_energie) add('QE');
    if (L.has('QT') && quelle.teiltyp !== S.quelle_teiltyp) add('QT');
    if (L.has('QZ') && versuch.trefferzahl[0] < S.schirm_trefferzahl) add('QZ');
    if (L.has('B') && A.Form.B.visible !== S.blende_sichtbar) add('B');
    if (L.has('B1') && blende.s1 !== S.blende_s1) add('B1');
    if (L.has('B2') && blende.s2 !== S.blende_s2) add('B2');
    if (L.has('BA') && blende.sa !== S.blende_sa) add('BA');
    if (L.has('BB') && blende.sb !== S.blende_sb) add('BB');
    if (L.has('L') && A.Form.L.visible !== S.lampe_sichtbar) add('L');
    if (L.has('LS') && lampe.aktiv !== S.lampe_aktiv) add('LS');
    if (L.has('LI') && lampe.intens !== S.lampe_intens) add('LI');
    if (L.has('LW') && lampe.welllang !== S.lampe_welllang) add('LW');
    if (L.has('S') && A.Form.S.visible !== S.schirm_sichtbar) add('S');
    if (L.has('ST') && schirm.anzeige_theo !== S.schirm_theo) add('ST');
    if (L.has('SA') && schirm.anzeige_auswert !== S.schirm_auswert) add('SA');
    if (L.has('SZ') && schirm.zoomfaktor !== S.schirm_zoomfaktor) add('SZ');
    if (L.has('SF') && schirm.anzeige_fotos !== S.schirm_fotos) add('SF');
    for (const n of [1, 2, 3]) if (L.has('SF' + n) && schirm.foto_vorhanden[n] !== S['schirm_foto' + n]) add(schirm.foto_vorhanden[n] ? 'SL' + n : 'SF' + n);
    if (L.has('SFL') && schirm.anzeige_legende !== S.schirm_legende) add('SFL');
    if (L.has('SAL') && schirm.autoloeschen !== S.schirm_autoloeschen) add('SAL');
    if (L.has('SL') && (versuch.trefferzahl[0] === 0) !== S.schirm_leer) add('SL');
  };

  /* ---------- aktion_ok (Z. 4688) ---------- */
  A.aktion_ok = (ist) => {
    const ok = A.pruefe(ist);
    if (!ok) A.no();
    return ok;
  };
  A.pruefe = (ist) => {                              // aktion_ok ohne Abweisung (für die Anzeige "gesperrt")
    let ok;
    if (!A.lehrgang || A.soll_aktionen.has('frei')) ok = true;
    else if (ist === 'Q') ok = hatEins(['Q', 'QE', 'QT', 'OQ', 'OQT', 'OQE']);
    else if (ist === 'B') ok = hatEins(['B', 'B1', 'B2', 'BB', 'BA', 'OB', 'OB1', 'OB2', 'OBB', 'OBA']);
    else if (ist === 'L') ok = hatEins(['L', 'LW', 'LI', 'OL', 'OLW', 'OLI']);
    else if (ist === 'S') ok = hatEins(['S', 'ST', 'SA', 'SZ', 'SF', 'SF1', 'SF2', 'SF3', 'SFL', 'SAL', 'SL', 'SL1', 'SL2', 'SL3', 'OS', 'OST', 'OSA', 'OSZ', 'OSF', 'OSL', 'OSFL']);
    else switch (ist) {
      case 'QS': case 'QE': case 'QT': case 'B1': case 'B2': case 'BA': case 'BB': case 'LI': case 'LW':
      case 'ST': case 'SA': case 'SZ': case 'SF': case 'SFL': case 'SAL': case 'SL':
        ok = hatEins([ist, 'O' + ist]); break;
      case 'LS': ok = hatEins(['LS', 'OLS']) || aktionen._radioTag === 1; break;
      case 'SF1': case 'SF2': case 'SF3': case 'SL1': case 'SL2': case 'SL3': ok = A.soll_aktionen.has(ist); break;
      default: ok = false;
    }
    return ok;
  };

  /* ---------- no / hinweis / automatisch_weiter (Z. 4742-4810) ---------- */
  A.no = () => {
    ui.no();                                         // beep.wav + Mund-Animation + beep(700,200)
    A.fehlerzaehler++;
    if (A.fehlerzaehler > 2 && A.lehrgang) A.hinweis();
  };
  const HINWEISE = [['Q', 'Bedienfenster Quelle'], ['QS', 'Quelle-Schalter'], ['QE', 'Energie'], ['QT', 'Teiltyp'],
    ['QZ', 'mehr Treffer'], ['B', 'Bedienfenster Blende'], ['B1', 'Spalt 1'], ['B2', 'Spalt 2'], ['BA', 'Spaltabstand'],
    ['BB', 'Spaltbreite'], ['L', 'Bedienfenster Lampe'], ['LS', 'Lampe-Schalter'], ['LI', 'Lampenintensität'],
    ['LW', 'Lampenwellenlänge'], ['S', 'Bedienfenster Schirm'], ['ST', 'theo. Verlauf'], ['SA', 'Schirmauswertung'],
    ['SZ', 'Zoomfaktor'], ['SF', 'Fotoarchiv'], ['SF1', 'Foto 1'], ['SF2', 'Foto 2'], ['SF3', 'Foto 3'],
    ['SFL', 'Fotolegende'], ['SAL', 'Autolöschen'], ['SL', 'Löschen'], ['SL1', 'Foto 1 löschen'], ['SL2', 'Foto 2 löschen'],
    ['SL3', 'Foto 3 löschen']];
  A.hinweisText = () => {
    const t = HINWEISE.filter(([a]) => A.soll_aktionen.has(a)).map(([, s]) => s).join(', ');
    if (t === '') return A.modus !== 'janein' ? 'Quantus wartet wahrscheinlich auf ein zurück/weiter...'
                                              : 'Quantus wartet wahrscheinlich auf ein Ja/Nein...';
    return 'An folgenden Komponenten müssen Sie noch Änderungen vornehmen: \n' + t;
  };
  A.hinweis = () => ui.hinweis('HINWEIS', A.hinweisText());
  A.automatisch_weiter = () => {
    if (quelle.aktiv) ui.ton('qclick');
    if (ohneOpt().length === 0 && !A.soll_aktionen.has('O')) {
      A.btn.weiter = false; ui.knoepfe();
      const g = A.generation;
      if (A._autoGen === g) return;                 // schon angestoßen
      A._autoGen = g;
      ui.zeitplan(() => {                           // sleep(400); assi_weiter.enabled:=true; assi_weiterClick
        if (A.generation !== g) return;             // inzwischen anderweitig weitergeschaltet
        A.btn.weiter = true; A.assi_weiterClick();
      }, 400);
    }
  };

  /* ---------- schon_passiert (Z. 4524) ---------- */
  A.schon_passiert = (aufford) => {
    A.aktion_in_soll();
    if (ohneOpt().length === 0) { A.sagen('#u Ach so, das paßt ja schon. Dann bitte weiter... #9 '); A.knoepfe_aktivieren(); }
    else if (aufford) A.sagen('#u Bitte stellen Sie das so ein... #9 ');
  };

  /* ---------- Lektionen / Menü ---------- */
  A.lektion_erledigt = (id) => { for (const k of ['labor', 'klassik', 'quanten']) A.lektionen[k].delete(id); ui.lektionen(); };
  A.lektion_offen = (id) => ['labor', 'klassik', 'quanten'].some(k => A.lektionen[k].has(id));
  A.checked_angleichen = () => {                    // Z. 932
    if (A.lektionen.labor.size + A.lektionen.klassik.size + A.lektionen.quanten.size === 0) A.cola();
    ui.menue();
  };
  A.cola = () => { if (A.colaGezeigt) return; A.colaGezeigt = true; ui.cola(); };   // Z. 7063 (form_Intro.tag)
  A.menue_lampe_unterdruecken_enabled = (b) => { A.menueLampeEnabled = b; ui.menue(); };
  A.lampe_unterdrueckt = () => !lampe.moeglich;    // MainMenu1.items[2].items[4].checked
  A.lampe_unterdruecken_click = () => {             // Lampeunterdrcken1Click Z. 6481
    if (!lampe.moeglich) {
      lampe.moeglich = true;
      if (!['Kugel', 'Farbspray', 'Photon'].includes(quelle.teiltyp)) lampe.sichtbar = true;
    } else {
      if (lampe.aktiv) aktionen.lampeSchalten();    // formlampe.speedbutton_anausClick (mit aktion_ok)
      lampe.moeglich = false; lampe.sichtbar = false;
      if (A.Form.L.visible) A.Form.L.close();
    }
    hooks.anzeige(); ui.menue(); ui.fenster();
  };

  /* ---------- Einstellfenster Q/B/L/S (FormActivate/FormClose, MyButton_*Click, Image1Click) ---------- */
  const SICHTBAR = { Q: 'quelle_sichtbar', B: 'blende_sichtbar', L: 'lampe_sichtbar', S: 'schirm_sichtbar' };
  for (const X of ['Q', 'B', 'L', 'S']) {
    const F = A.Form[X] = { visible: X === 'Q' };     // freier Modus: nur die Quelle offen
    F.show = () => {                                // FormActivate
      if (F.visible) return;
      if (X === 'L' && !lampe.sichtbar) return;     // MyButton_lampe.enabled=false
      // immer nur ein Bereich offen (im Original nur im Lehrgang, im Port auch im freien Modus)
      for (const Y of ['Q', 'B', 'L', 'S']) if (Y !== X && A.Form[Y].visible) A.Form[Y].close();
      F.visible = true;
      if (A.lehrgang) {
        if (A.look_aktionen.has(X)) {
          if (A.soll[SICHTBAR[X]] === F.visible) A.soll_aktionen.delete(X); else A.soll_aktionen.add(X);
        }
        A.knoepfe_aktivieren();
        if (A.look_aktionen.has(X)) A.automatisch_weiter();
      }
      ui.fenster(X, true);
    };
    F.close = () => {                               // FormClose (Formular ist dabei noch sichtbar)
      if (!F.visible) return;
      if (A.lehrgang && A.look_aktionen.has(X)) {
        // U_BLENDE.FormClose vergleicht (Original-Fehler) soll_Schirm_sichtbar mit FormSchirm.visible
        const gleich = X === 'B' ? A.soll.schirm_sichtbar === A.Form.S.visible : A.soll[SICHTBAR[X]] === true;
        if (gleich) A.soll_aktionen.add(X); else A.soll_aktionen.delete(X);
        F.visible = false;
        A.knoepfe_aktivieren();
      } else F.visible = false;
      ui.fenster(X, false);
    };
    F.klick = () => { if (F.visible) F.close(); else if (X === 'L' && !lampe.sichtbar) return; else if (A.aktion_ok(X)) F.show(); };
  }
  A.Form.Q.SpeedButton_AnAusClick = () => aktionen.quelleSchalten();
  A.MyButton_SchirmClick = () => A.Form.S.klick();
  A.hintergrundKlick = () => { for (const X of ['L', 'B', 'Q', 'S']) A.Form[X].close(); };

  /* ---------- Lehrgang-Teil der Bedien-Handler ---------- */
  const SOLL = { QT: ['quelle_teiltyp', () => quelle.teiltyp], QE: ['quelle_energie', () => quelle.energie],
    QS: ['quelle_aktiv', () => quelle.aktiv], B1: ['blende_s1', () => blende.s1], B2: ['blende_s2', () => blende.s2],
    BA: ['blende_sa', () => blende.sa], BB: ['blende_sb', () => blende.sb], LI: ['lampe_intens', () => lampe.intens],
    LW: ['lampe_welllang', () => lampe.welllang], ST: ['schirm_theo', () => schirm.anzeige_theo],
    SA: ['schirm_auswert', () => schirm.anzeige_auswert], SZ: ['schirm_zoomfaktor', () => schirm.zoomfaktor],
    SF: ['schirm_fotos', () => schirm.anzeige_fotos], SFL: ['schirm_legende', () => schirm.anzeige_legende],
    SAL: ['schirm_autoloeschen', () => schirm.autoloeschen], SL: ['schirm_leer', () => schirm.leer] };
  const standard = (code) => {
    const [k, ist] = SOLL[code];
    if (A.soll[k] === ist()) A.soll_aktionen.delete(code);
    else if (A.look_aktionen.has(code)) A.soll_aktionen.add(code);
  };
  A._zoom = schirm.zoomfaktor;
  A.nachAktion = (code) => {
    const zoomAlt = A._zoom; A._zoom = schirm.zoomfaktor;
    if (!A.lehrgang) return;
    if (SOLL[code]) {
      if (code === 'QT' && zoomAlt !== schirm.zoomfaktor) standard('SZ');   // anpassen_auf_Teilchentyp Z. 2914
      standard(code);
      if (code === 'QS' && A.look_aktionen.has('QZ') && A.soll.schirm_trefferzahl <= versuch.trefferzahl[0]) A.soll_aktionen.delete('QZ');
      A.knoepfe_aktivieren();
      if (A.look_aktionen.has(code)) A.automatisch_weiter();
    } else if (code === 'LS') {                     // U_Lampe Z. 164
      if (A.look_aktionen.has('LS')) { if (A.soll.lampe_aktiv === lampe.aktiv) A.soll_aktionen.delete('LS'); else A.soll_aktionen.add('LS'); }
      A.knoepfe_aktivieren();
      if (A.look_aktionen.has('LS')) A.automatisch_weiter();
    } else if (/^S[FL][123]$/.test(code)) {         // Foto machen / löschen (U_SCHIRM Z. 334, 469)
      const n = +code[2], machen = code[1] === 'F';
      if (A.soll['schirm_foto' + n] === schirm.foto_vorhanden[n]) A.soll_aktionen.delete((machen ? 'SF' : 'SL') + n);
      else if (A.look_aktionen.has('SF' + n)) A.soll_aktionen.add((machen ? 'SL' : 'SF') + n);
      A.knoepfe_aktivieren();
      A.automatisch_weiter();
    }
  };
  A.imSchuss = () => {                               // schuss Z. 2313
    if (A.soll.schirm_leer) A.soll_aktionen.add('SL');
    if (versuch.trefferzahl[0] === 30 && schirm.anzeige_theo) A.soll_aktionen.add('OST');
  };
  A.nachSchuss = () => {                             // schuss Z. 2390
    if (!A.lehrgang) return;
    if (A.soll.schirm_trefferzahl <= versuch.trefferzahl[0] && A.soll_aktionen.has('QZ')) {
      A.soll_aktionen.delete('QZ'); A.automatisch_weiter();
    } else if (A.look_aktionen.has('QZ')) A.soll_aktionen.add('QZ');
    if (ohneOpt().length === 0 && !A.btn.weiter) A.knoepfe_aktivieren();
  };

  /* ---------- reset_fuer_lehrgang (Z. 2828) ---------- */
  A.reset_fuer_lehrgang = () => {
    A.lehrgang = false;
    aktionen.resetVersuch();
    if (schirm.anzeige_theo) aktionen.setAnzeigeTheo(false);
    if (schirm.anzeige_fotos) aktionen.setFotosAnzeigen(false);
    if (schirm.anzeige_legende) aktionen.setLegende(false);
    if (quelle.aktiv) aktionen.quelleSchalten();
    if (lampe.aktiv) aktionen.lampeSchalten();
    for (const n of [1, 2, 3]) if (schirm.foto_vorhanden[n]) aktionen.fotoLoeschen(n);
    A.lehrgang = true;
    A.menue_lampe_unterdruecken_enabled(false);
  };

  /* ---------- dialog (U_lehrg.pas Z. 2569) ---------- */
  A.dialog = () => {
    A.generation++;
    A.panel.breite = 550; A.panel.sichtbar = true; A.panel.blase = true;
    ui.sprich([{ t: 'neu' }, { t: 'panel', p: Object.assign({}, A.panel) }]);
    const warLehrgang = A.lehrgang;
    // Port: Beim Eintritt in den Lehrgang sind (wie die Fenster im Original) alle Einstellbereiche zu
    if (!warLehrgang) for (const X of ['Q', 'B', 'L', 'S']) A.Form[X].visible = false;
    A.lehrgang = true;
    A.menueLampeEnabled = false;
    A.soll_aktionen = new Set(); A.look_aktionen = new Set(); A.fehlerzaehler = 0;
    let gefunden, schutz = 0;
    do {
      if (A.dialogposition > 1999 || ++schutz > 5000) A.dialogposition = 1999;
      const lg = A.dialogposition <= 1000;
      A.panel.farbe = lg ? 'gelb' : 'lime';
      const f = (lg ? LG.lehrgang : LG.hilfe)[A.dialogposition];
      if (f) { f(A); gefunden = true; } else { A.dialogposition++; gefunden = false; }
    } while (!gefunden);
    if (A.dialogposition % 1000 !== 999) A.positionAnzeige = A.dialogposition;
    // Port: im freien Modus ist zu Beginn nur die Quelle offen; ein weiterer Bereich klappt die anderen zu
    if (!A.lehrgang) for (const X of ['Q', 'B', 'L', 'S']) A.Form[X].visible = X === 'Q';
    A._zoom = schirm.zoomfaktor;
    A.aktion_in_soll();
    A.knoepfe_aktivieren();
    ui.dialogFertig(warLehrgang, A.lehrgang);
  };

  /* ---------- Knopf-Handler (ZULA_1 Z. 5525-5597) ---------- */
  const neuerEintrag = (entscheidung) => {
    A.dialogeintrag_aktuell = { position: A.dialogposition, entscheidung, last: A.dialogeintrag_aktuell };
  };
  A.assi_weiterClick = () => {
    ui.ton('blaetter');
    A.dialogposition++;
    neuerEintrag(A.ja_nein);   // Original: entscheidung bleibt uninitialisiert; hier der aktuelle ja_nein-Wert
    A.knoepfe_deaktivieren();
    A.dialog();
  };
  A.assi_backClick = () => {
    ui.ton('blaetter');
    A.dialogeintrag_aktuell = A.dialogeintrag_aktuell.last;
    A.ja_nein = A.dialogeintrag_aktuell.entscheidung;
    A.dialogposition = A.dialogeintrag_aktuell.position;
    A.knoepfe_deaktivieren();
    A.dialog();
  };
  const antwort = (jn) => {
    ui.ton('blaetter');
    A.ja_nein = jn;
    A.dialogposition++;
    neuerEintrag(jn);
    A.vor_zurueck_einblenden();
    A.knoepfe_deaktivieren();
    A.dialog();
  };
  A.assi_jaClick = () => antwort(true);
  A.assi_neinClick = () => antwort(false);
  // Klick auf einen gesperrten Knopf -> no (AssipanelClick Z. 5925)
  A.knopf = (k) => {
    if (k === 'weiter') { if (A.btn.weiter && A.modus === 'pfeile') A.assi_weiterClick(); else A.no(); }
    else if (k === 'back') { if (A.btn.back) A.assi_backClick(); else A.no(); }
    else if (k === 'ja') { if (A.btn.ja && A.modus === 'janein') A.assi_jaClick(); else A.no(); }
    else if (k === 'nein') { if (A.btn.nein && A.modus === 'janein') A.assi_neinClick(); else A.no(); }
  };

  /* ---------- Menü (Z. 6159-6362) ---------- */
  A.lektionStarten = (pos) => { A.reset_fuer_lehrgang(); A.dialogposition = pos; A.assi_weiterClick(); };
  A.hilfeStarten = (pos) => { A.dialogposition = pos; A.assi_weiterClick(); };
  A.freiesExperimentieren = () => { labor.anzeige_hints = false; A.ja_nein = true; A.dialogposition = 1; A.assi_weiterClick(); };
  A.alleAbhaken = () => {                            // Taste '§' (Z. 5880)
    A.lektionen.labor.clear(); A.lektionen.klassik.clear(); A.lektionen.quanten = new Set(['LReduktion']);
    ui.lektionen(); A.checked_angleichen();
  };

  /* ---------- Start (FormCreate Z. 5193, FormShow Z. 5790) ---------- */
  A.start = () => {
    A.dialogeintrag_aktuell = { position: A.lehrgang_moeglich ? 1 : 0, entscheidung: false, last: null };
    if (A.lehrgang_moeglich) { A.dialogposition = 1; A.panel.sichtbar = true; A.dialog(); }
    else A.startFrei();
  };
  // Port: Start ohne Quantus (im Original kam der Lehrgang nur mit dem Aufrufparameter /l)
  A.startFrei = () => {
    A.generation++;
    A.dialogeintrag_aktuell = { position: 0, entscheidung: false, last: null };
    A.dialogposition = 0; LG.lehrgang[0](A); A.panel.sichtbar = false;
    for (const X of ['Q', 'B', 'L', 'S']) A.Form[X].visible = X === 'Q';
    ui.dialogFertig(false, false); ui.knoepfe();
  };
  /* ---------- Menü Lehrgang: aktivieren / pausieren (nicht im Original) ---------- */
  A.pause = null;
  A.quantusDa = () => A.panel.sichtbar && A.panel.breite >= 550;
  A.lehrgangPausieren = () => {
    const p = A.dialogposition;
    // gemerkt wird der Dialogeintrag (wie beim Zurück-Pfeil), damit beim Fortsetzen dieselbe Station erneut abläuft
    A.pause = p > 0 && p % 1000 !== 999 && A.dialogeintrag_aktuell && A.dialogeintrag_aktuell.position > 0 ? A.dialogeintrag_aktuell : null;
    A.startFrei();
  };
  A.lehrgangAktivieren = () => {
    const p = A.pause; A.pause = null;
    if (p) { A.dialogeintrag_aktuell = p; A.dialogposition = p.position; A.ja_nein = p.entscheidung; }
    else { A.dialogposition = 1; A.dialogeintrag_aktuell = { position: 1, entscheidung: false, last: null }; }
    A.dialog();
  };

  // Andocken an den Kern
  hooks.aktionErlaubt = (code) => A.aktion_ok(code);
  hooks.imSchuss = () => A.imSchuss();
  hooks.nachSchuss = () => A.nachSchuss();
  return A;
}

if (typeof module !== 'undefined') module.exports = { erzeugeAssi, LEKTIONEN, HILFE };
// ==ASSI-ENDE==
