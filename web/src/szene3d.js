/* 3D-Ansicht des Labors (Testseite). Liest Geometrie und Zustand aus kern.js und ändert dort nichts:
   Physik, Treffer, Klick- und Positionslogik bleiben die der 2D-Ansicht. Die Kamera bildet labor.proj() nach,
   damit die unsichtbare 2D-Zeichnung weiter als Klickfläche dient.
   Koordinaten: Welt X = kern x (Bank), Y = kern z (hoch), Z = kern y (zum Betrachter der Sicht „norm“). */
S3D = (function () {
  const T = window.DS3;
  if (!T) return null;
  const wrap = $('canvasWrap');
  const param = new URLSearchParams(location.search);
  const schwach = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const stufe = param.has('q') ? Math.max(0, Math.min(2, +param.get('q') || 0)) : (schwach ? 1 : 2);   // 2 voll, 1 geringere Auflösung und Schatten, 0 ohne Schatten
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  const cv3 = renderer.domElement; cv3.id = 'labor3d'; cv3.setAttribute('aria-hidden', 'true');
  wrap.insertBefore(cv3, wrap.firstChild);

  const stil = document.createElement('style');
  stil.textContent = `
    #labor3d { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
    #canvasWrap:not(.s3d) #labor3d { display: none !important; }
    #canvasWrap.s3d #labor { opacity: 0; }
    .s3dLeiste { position: absolute; right: 8px; top: 8px; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; z-index: 2; }
    .s3dLeiste button { min-height: 36px; padding: 6px 12px; font-size: 13px; }
    #kopf { filter: drop-shadow(0 3px 3px rgba(0,0,0,.28)); }
    #kopf .gesicht { border: 1.5px solid #5a4500; background: radial-gradient(ellipse 70% 62% at 38% 28%, #fff9a8 0%, #ffe21f 46%, #f2b705 82%, #d99a00 100%); box-shadow: inset 0 -5px 8px rgba(150,95,0,.35); }
    #kopf.lime .gesicht { border-color: #17580f; background: radial-gradient(ellipse 70% 62% at 38% 28%, #d9ffb0 0%, #5fe62a 46%, #2fbf1a 82%, #1f9a12 100%); box-shadow: inset 0 -5px 8px rgba(10,80,0,.35); }
    #kopf .auge { top: 2px; width: 27px; height: 21px; border: 1.5px solid #3a2f10; background: radial-gradient(circle at 40% 30%, #fff 55%, #d9dde2 100%); overflow: hidden; }
    #kopf .auge + .auge { margin-left: -1px; }
    #kopf .pupille { width: 10px; height: 10px; margin: 1px 0 0 0; background: radial-gradient(circle at 34% 30%, #fff 0 15%, #111 22%); }
    #kopf #mund { display: none; }
    #kopf .mund3d { position: absolute; left: 20px; top: 38px; width: 54px; height: 30px; overflow: visible; }
    #kopf .mund3d g { display: none; }
    #mund[data-n="1"] ~ .mund3d .m1, #mund[data-n="2"] ~ .mund3d .m2, #mund[data-n="3"] ~ .mund3d .m3, #mund[data-n="4"] ~ .mund3d .m4 { display: inline; }
    .testmarke { margin-left: auto; align-self: center; padding: 3px 10px; border: 1px solid var(--line); border-radius: 4px; color: var(--muted); font-size: 12.5px; white-space: nowrap; }`;
  document.head.appendChild(stil);

  const api = { aktiv: true };
  const L = { left: 0, top: 0, skal: 1, bw: 2, bh: 2 };
  const UP = new T.Vector3(0, 1, 0);
  const V = (p) => new T.Vector3(p.x, p.z, p.y);
  const farbe = (f) => new T.Color().setRGB(f.r / 255, f.g / 255, f.b / 255, T.SRGBColorSpace);

  renderer.toneMapping = T.NeutralToneMapping;
  renderer.shadowMap.enabled = stufe > 0; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  scene.background = new T.Color(0x0b0f12);
  scene.fog = new T.Fog(0x0b0f12, 5600, 7600);
  { const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; pm.dispose(); }
  const cam = new T.PerspectiveCamera(); cam.matrixAutoUpdate = false;

  /* ---------- Texturen ---------- */
  let saat = 7; const zuf = () => (saat = (saat * 16807) % 2147483647) / 2147483647;
  function leinwand(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function textur(c, o = {}) {
    const t = new T.CanvasTexture(c); t.colorSpace = o.daten ? T.NoColorSpace : T.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    if (o.rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(o.rep[0], o.rep[1]); }
    return t;
  }
  const tischTex = (() => { const c = leinwand(512, 512), g = c.getContext('2d');
    g.fillStyle = '#d2d2d2'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${zuf() < .5 ? '255,255,255' : '0,0,0'},${zuf() * .05})`; g.fillRect(zuf() * 512, zuf() * 512, 2 + zuf() * 70, 1); }
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 128 + 64, cy = y * 128 + 64;
      const r = g.createRadialGradient(cx, cy, 2, cx, cy, 13); r.addColorStop(0, '#0a0a0a'); r.addColorStop(.6, '#161616'); r.addColorStop(.72, '#8a8a8a'); r.addColorStop(.9, '#bdbdbd'); r.addColorStop(1, 'rgba(210,210,210,0)');
      g.fillStyle = r; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill(); }
    return textur(c, { rep: [45, 45] }); })();
  const buersteTex = (() => { const c = leinwand(512, 256), g = c.getContext('2d');
    g.fillStyle = '#7c7c7c'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 5000; i++) { const v = 90 + zuf() * 80 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(zuf() * 512, zuf() * 256, 30 + zuf() * 200, 1); }
    return textur(c, { rep: [4, 1], daten: true }); })();
  const punktHell = (() => { const c = leinwand(10, 10), g = c.getContext('2d'); const r = g.createRadialGradient(5, 5, 0, 5, 5, 5);
    r.addColorStop(0, 'rgba(170,12,12,.9)'); r.addColorStop(.5, 'rgba(180,20,20,.55)'); r.addColorStop(1, 'rgba(190,30,30,0)'); g.fillStyle = r; g.fillRect(0, 0, 10, 10); return c; })();
  const punktDunkel = (() => { const c = leinwand(14, 14), g = c.getContext('2d'); const r = g.createRadialGradient(7, 7, 0, 7, 7, 7);
    r.addColorStop(0, 'rgba(230,255,240,.95)'); r.addColorStop(.3, 'rgba(120,255,180,.5)'); r.addColorStop(1, 'rgba(40,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, 14, 14); return c; })();
  const blitzTex = (() => { const c = leinwand(64, 64), g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.6)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return textur(c); })();

  /* ---------- Materialien ---------- */
  const M = {
    alu: new T.MeshStandardMaterial({ color: 0xc6cacf, metalness: 1, roughness: 0.55, roughnessMap: buersteTex, envMapIntensity: 0.45 }),
    stahl: new T.MeshStandardMaterial({ color: 0xdfe3e6, metalness: 1, roughness: 0.2 }),
    eloxal: new T.MeshStandardMaterial({ color: 0x111315, metalness: 0.8, roughness: 0.45 }),
    platte: new T.MeshStandardMaterial({ color: 0x24272a, metalness: 0.6, roughness: 0.5 }),
    rot: new T.MeshPhysicalMaterial({ color: farbe(quelle.farbe), metalness: 0.15, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
    messing: new T.MeshStandardMaterial({ color: 0xc9a145, metalness: 1, roughness: 0.28 }),
    waffe: new T.MeshStandardMaterial({ color: 0x2a2d31, metalness: 0.9, roughness: 0.38 }),
    kappe: new T.MeshStandardMaterial({ color: 0xe9e9e6, metalness: 0, roughness: 0.5 }),
    tuerkis: new T.MeshPhysicalMaterial({ color: farbe(quelle.farbe_kanten), metalness: 0.3, roughness: 0.42, clearcoat: 0.5 }),
    schalter: new T.MeshStandardMaterial({ color: farbe(quelle.farbe_schalter2), metalness: 0.2, roughness: 0.6 }),
    knebel: new T.MeshStandardMaterial({ color: farbe(quelle.farbe_schalter1), metalness: 0.1, roughness: 0.45 }),
    schlitz: new T.MeshStandardMaterial({ color: 0x1a0505, metalness: 0, roughness: 0.8, emissive: farbe(quelle.farbe_leucht), emissiveIntensity: 0 }),
    muendung: new T.MeshStandardMaterial({ color: 0x050505, metalness: 0, roughness: 0.9, emissive: farbe(quelle.farbe_leucht), emissiveIntensity: 0 }),
    glas: new T.MeshPhysicalMaterial({ color: 0x9aa0a4, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.5, clearcoat: 1, emissive: 0x000000, emissiveIntensity: 0 }),
    tisch: new T.MeshStandardMaterial({ map: tischTex, roughness: 0.8, metalness: 0.15 }),
  };

  const sch = (m, wirft = true) => { m.castShadow = wirft; m.receiveShadow = true; return m; };
  const kasten = (w, h, d, mat, r = 2) => sch(new T.Mesh(new T.RoundedBoxGeometry(w, h, d, 3, r), mat));
  const zyl = (r1, r2, h, mat, seg = 32) => sch(new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), mat));
  function stab(a, b, r, mat) {
    const d = new T.Vector3().subVectors(b, a), len = d.length(), m = zyl(r, r, len, mat, 20);
    m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
  }
  function viereck(a, b, c, d, mat) {                 // a unten links, b unten rechts, c oben rechts, d oben links (von außen gesehen)
    const g = new T.PlaneGeometry(1, 1), p = g.attributes.position;
    [d, c, a, b].forEach((v, i) => p.setXYZ(i, v[0], v[1], v[2])); p.needsUpdate = true; g.computeVertexNormals();
    const m = new T.Mesh(g, mat); m.receiveShadow = true; return m;
  }
  function leeren(gr) { for (const k of [...gr.children]) { gr.remove(k); k.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } }
  function reiter(gr, X) {                           // Klemmreiter auf der Bank
    const k = kasten(30, 26, 76, M.eloxal, 3); k.position.set(X, -216, 0); gr.add(k);
    const s = zyl(6.5, 6.5, 12, M.stahl, 20); s.rotation.x = Math.PI / 2; s.position.set(X, -214, 42); gr.add(s);
    const s2 = s.clone(); s2.position.z = -42; gr.add(s2);
  }
  function kippschalter(pos) {                       // Schalter am Ständer; Knebel senkrecht = an
    const g = new T.Group(); g.position.copy(pos);
    const d = zyl(15, 15, 12, M.schalter, 32); d.rotation.x = Math.PI / 2; g.add(d);
    const k = new T.Group();
    for (const z of [6.6, -6.6]) { const b = kasten(22, 6, 2.4, M.knebel, 1); b.position.z = z; b.castShadow = false; k.add(b); }
    g.add(k); g.userData.knebel = k; return g;
  }

  /* ---------- Feste Teile: Tisch, Bank ---------- */
  const tisch = new T.Mesh(new T.PlaneGeometry(9000, 9000), M.tisch); tisch.rotation.x = -Math.PI / 2; tisch.position.y = -255.3; tisch.receiveShadow = true; scene.add(tisch);
  { const s = new T.Shape(); s.moveTo(-50, -255); s.lineTo(50, -255); s.lineTo(18, -205); s.lineTo(-18, -205); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 1050, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(-400, 0, 0);
    scene.add(sch(new T.Mesh(g, M.alu))); }
  const bankC = { v: leinwand(2100, 120), h: leinwand(2100, 120), o: leinwand(2100, 72) };
  const bankT = { v: textur(bankC.v), h: textur(bankC.h), o: textur(bankC.o) };
  const schrift = (px, fett = 600) => `${fett} ${px}px system-ui, -apple-system, "Segoe UI", Arial, sans-serif`;
  { const mat = (t) => new T.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.6, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    scene.add(viereck([-400, -255, 50], [650, -255, 50], [650, -205, 18], [-400, -205, 18], mat(bankT.v)));
    scene.add(viereck([650, -255, -50], [-400, -255, -50], [-400, -205, -18], [650, -205, -18], mat(bankT.h)));
    scene.add(viereck([-400, -205, 18], [650, -205, 18], [650, -205, -18], [-400, -205, -18], mat(bankT.o))); }
  let bankSig = '';
  function bankBeschriften() {
    const quant = quelle.modus === 'quant';
    if (bankSig === String(quant)) return; bankSig = String(quant);
    const txt = quant ? ['0,5 m', '1 m', '1,5 m', '2 m', '2,5 m', '3 m', '3,5 m', '4 m', '4,5 m', '5 m'] : ['5 cm', '10 cm', '15 cm', '20 cm', '25 cm', '30 cm', '35 cm', '40 cm', '45 cm', '50 cm'];
    for (const seite of ['v', 'h']) { const g = bankC[seite].getContext('2d'); g.clearRect(0, 0, 2100, 120); g.fillStyle = '#0b0c0d'; g.font = schrift(34); g.textBaseline = 'alphabetic';
      for (let k = 0; k <= 10; k++) { const X = -400 + 100 * k, x = seite === 'v' ? (X + 400) * 2 : (650 - X) * 2; g.fillRect(x - 1.5, 0, 3, 26); if (k >= 1) g.fillText(txt[k - 1], x + 9, 52); }
      bankT[seite].needsUpdate = true; }
    const g = bankC.o.getContext('2d'); g.clearRect(0, 0, 2100, 72); g.fillStyle = '#0b0c0d';
    for (let k = 0; k <= 10; k++) g.fillRect(k * 200 - 1.5, 0, 3, 72);
    bankT.o.needsUpdate = true;
  }

  /* ---------- Schirm ---------- */
  const schirmC = leinwand(800, 800), schirmG = schirmC.getContext('2d'), schirmT = textur(schirmC);
  const trefferC = leinwand(800, 800), trefferG = trefferC.getContext('2d');
  const schirmMat = new T.MeshStandardMaterial({ map: schirmT, emissiveMap: schirmT, emissive: 0xffffff, roughness: 0.3, metalness: 0, side: T.DoubleSide });
  function schirmBauen() { const SX = schirm.d3[0].x;
    const p = new T.Mesh(new T.PlaneGeometry(400, 400), schirmMat); p.rotation.y = -Math.PI / 2; p.position.set(SX, -4, 0); p.castShadow = true; scene.add(p);
    for (const [w, h, y, z] of [[7, 408, -4, 201], [7, 408, -4, -201], [408, 7, 197, 0], [408, 7, -205, 0]]) { const b = kasten(6, h === 408 ? 408 : 7, w === 408 ? 408 : 7, M.eloxal, 1.5); b.position.set(SX, y, z); scene.add(b); }
    reiter(scene, SX); }
  const px = (ky) => (ky + 200) * 2, py = (kz) => (196 - kz) * 2;
  const stand = { dunkel: null, kopf: null, gez: [0, 0, 0, 0, 0], erst: [null, null, null, null, null], sig: '' };
  function punkt(g, p, dunkel) { if (dunkel) g.drawImage(punktDunkel, px(p.y) - 7, py(p.z) - 7); else g.drawImage(punktHell, px(p.y) - 5, py(p.z) - 5); }
  function schirmZeichnen(dunkel, vonHinten) {
    const fotos = schirm.anzeige_fotos, zeigeTreffer = schirm.anzeige_treffer || fotos;
    // Trefferebene: neue Treffer anhängen, bei Reset oder geänderter Darstellung neu aufbauen
    const kopf = dunkel + '|' + fotos;
    let neu = stand.kopf !== kopf;
    for (let j = 1; j <= 4 && !neu; j++) if (versuch.trefferzahl[j] < stand.gez[j] || (stand.gez[j] > 0 && versuch.d3[j][1] !== stand.erst[j])) neu = true;
    if (neu) { trefferG.clearRect(0, 0, 800, 800); stand.gez = [0, 0, 0, 0, 0]; stand.kopf = kopf; }
    trefferG.globalCompositeOperation = dunkel ? 'lighter' : 'source-over';
    for (let j = 1; j <= 4; j++) {
      const n = versuch.trefferzahl[j], d3 = versuch.d3[j];
      if (j === 4 || !fotos) for (let i = stand.gez[j] + 1; i <= n; i++) if (d3[i]) punkt(trefferG, d3[i], dunkel);
      stand.gez[j] = n; stand.erst[j] = n > 0 ? d3[1] : null;
    }
    const tb = schirm.theoBild, theo = schirm.anzeige_theo && (!fotos || !schirm.anzeige_theo_massiv);
    const sig = [dunkel, vonHinten, fotos, zeigeTreffer, schirm.anzeige_auswert, theo, schirm.anzeige_theo_massiv, schirm.anzeige_skala, schirm.zahl, schirm.einheit,
      versuch.trefferzahl.join(), tb && tb.version, schirm.trefferzahl_foto.join(), schirm.foto_vorhanden.join()].join('|');
    if (sig === stand.sig && !neu) return;
    stand.sig = sig;
    const g = schirmG; g.globalCompositeOperation = 'source-over';
    g.fillStyle = dunkel ? '#05080a' : '#f6f6f3'; g.fillRect(0, 0, 800, 800);
    if (fotos) {                                      // Fotostreifen (zeichnung_fotos)
      g.fillStyle = dunkel ? '#0e1417' : '#ecece8';
      for (const [o, u] of [[180, 90], [90, 0], [0, -90]]) g.fillRect(0, py(o), 800, py(u) - py(o));
      g.globalCompositeOperation = dunkel ? 'lighter' : 'source-over';
      for (let j = 1; j <= 3; j++) if (schirm.foto_vorhanden[j]) for (let i = 1; i <= schirm.trefferzahl_foto[j]; i++) { const p = schirm.d3_foto[j][i]; if (p) punkt(g, p, dunkel); }
      g.globalCompositeOperation = 'source-over'; g.fillStyle = dunkel ? '#8f989b' : '#000';
      const zs = [180, 90, 0, -90];
      for (let j = 1; j <= 3; j++) if (schirm.foto_vorhanden[j]) { g.fillRect(0, py(zs[j - 1]) - 1, 800, 2); g.fillRect(0, py(zs[j]) - 1, 800, 2); }
    }
    if (schirm.anzeige_auswert && !fotos) {           // Auswertung (zeichnung_exp)
      g.fillStyle = dunkel ? 'rgba(255,110,90,.85)' : css(schirm.farbe_auswert);
      for (let z1 = -196; z1 <= 196; z1++) { const k = Math.min(versuch.kurve_exp[z1 + 200], 370); if (k > 0) g.fillRect(px(z1) - 1, py(-180 + k), 2, k * 2); }
    }
    if (zeigeTreffer) g.drawImage(trefferC, 0, 0);
    if (theo) {                                       // Theorie (zeichnung_theo)
      const k1 = versuch.kurve_s1, k2 = versuch.kurve_s2, k3 = versuch.kurve_welle, f1 = versuch.faktor_makro, f3 = versuch.faktor_welle;
      const wert = (z1) => f1 * 0.5 * (k1[z1 + 200] + k2[z1 + 200]) + f3 * k3[z1 + 200];
      if (schirm.anzeige_theo_massiv) {
        g.strokeStyle = dunkel ? '#7fb6ff' : css(schirm.farbe_theo); g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath();
        for (let z1 = -196; z1 <= 196; z1++) { const kz = Math.min(180, -180 + Math.round(wert(z1))); if (z1 === -196) g.moveTo(px(z1), py(kz)); else g.lineTo(px(z1), py(kz)); }
        g.stroke();
      } else {
        const oben = py(fotos ? -90 : 181), hoch = py(-180) - oben;
        g.globalCompositeOperation = dunkel ? 'lighter' : 'multiply';
        for (let z1 = -196; z1 <= 196; z1++) { const rg = Math.max(0, Math.round(255 - wert(z1)));
          g.fillStyle = dunkel ? `rgba(70,130,255,${((255 - rg) / 255 * 0.6).toFixed(3)})` : `rgb(${rg},${rg},255)`; g.fillRect(px(z1) - 1, oben, 2, hoch); }
        g.globalCompositeOperation = 'source-over';
      }
    }
    if (schirm.anzeige_skala) {                       // Skala (zeichnung_skala)
      g.fillStyle = dunkel ? '#d7dcdd' : '#000'; g.fillRect(0, py(-180) - 1, 800, 2);
      for (const ky of [150, 100, 50, 0, -50, -100, -150]) g.fillRect(px(ky) - 1, py(-177), 2, 16);
      g.font = schrift(22, 500); g.textAlign = 'center'; g.textBaseline = 'top';
      const text = (t, ky) => { g.save(); g.translate(px(ky), py(-186) + 1); if (vonHinten) g.scale(-1, 1); g.fillText(t, 0, 0); g.restore(); };
      text('0', 0); text(schirm.zahl, 100); text(schirm.zahl, -100); text(schirm.einheit, 176);
    }
    schirmT.needsUpdate = true;
  }

  /* ---------- Blende ---------- */
  const blendeGr = new T.Group(); scene.add(blendeGr);
  let blendeSig = '';
  function blendeBauen() {
    const d3 = blende.d3, sig = [blende.s1, blende.s2, d3[4].y, d3[6].y].join('|');
    if (sig === blendeSig) return false; blendeSig = sig; leeren(blendeGr);
    const BX = d3[0].x, s = new T.Shape(); s.moveTo(-200, -204); s.lineTo(200, -204); s.lineTo(200, 200); s.lineTo(-200, 200); s.closePath();
    const loch = (a, b) => { const lo = Math.min(a, b), hi = Math.max(Math.max(a, b), lo + 0.6); const p = new T.Path(); p.moveTo(lo, -55); p.lineTo(hi, -55); p.lineTo(hi, 55); p.lineTo(lo, 55); p.closePath(); s.holes.push(p); };
    if (blende.s1) loch(d3[6].y, d3[4].y);
    if (blende.s2) loch(-d3[4].y, -d3[6].y);
    const g = new T.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false }); g.translate(0, 0, -2); g.rotateY(-Math.PI / 2);
    const p = sch(new T.Mesh(g, M.platte)); p.position.x = BX; blendeGr.add(p);
    for (const [hoch, y, z] of [[true, -2, 201], [true, -2, -201], [false, 201, 0], [false, -205, 0]]) { const b = kasten(7, hoch ? 413 : 7, hoch ? 7 : 409, M.alu, 1.5); b.position.set(BX, y, z); blendeGr.add(b); }
    reiter(blendeGr, BX);
    return true;
  }

  /* ---------- Quelle ---------- */
  const quelleGr = new T.Group(); scene.add(quelleGr);
  let quelleSig = '', quelleSchalter = null;
  function quelleBauen() {
    const d3 = quelle.d3, typ = quelle.teiltyp === 'Kugel' ? 'K' : quelle.teiltyp === 'Farbspray' ? 'F' : 'Q', sig = typ + '|' + d3[0].x + '|' + d3[1].z;
    if (sig === quelleSig) return false; quelleSig = sig; leeren(quelleGr);
    const fuss = V(d3[0]), x0 = d3[2].x;
    reiter(quelleGr, fuss.x);
    quelleSchalter = kippschalter(new T.Vector3(fuss.x, (d3[0].z + d3[1].z) / 2, 0)); quelleGr.add(quelleSchalter);
    const mund = sch(new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 0.8, 20), M.muendung), false); mund.rotation.z = Math.PI / 2;
    if (typ === 'Q') {                               // Kasten mit Lüftungsschlitzen
      quelleGr.add(stab(new T.Vector3(fuss.x, -203, 0), new T.Vector3(fuss.x, -29, 0), 4, M.tuerkis));
      const k = kasten(100, 60, 60, M.rot, 4); k.position.set(x0 + 50, 0, 0); quelleGr.add(k);
      for (const dx of [10, 20, 30]) for (const z of [30.3, -30.3]) { const sl = new T.Mesh(new T.BoxGeometry(2.4, 50, 1), M.schlitz); sl.position.set(x0 + 100 - dx, 0, z); quelleGr.add(sl); }
      const ring = sch(new T.Mesh(new T.TorusGeometry(5, 1.7, 12, 32), M.messing)); ring.rotation.y = Math.PI / 2; ring.position.set(x0 - 0.5, 0, 0); quelleGr.add(ring);
      mund.position.set(x0 - 0.5, 0, 0);
    } else if (typ === 'K') {                        // Kugelkanone
      quelleGr.add(stab(new T.Vector3(fuss.x, -203, 0), new T.Vector3(fuss.x, -6, 0), 4, M.tuerkis));
      const s = new T.Shape(); s.moveTo(x0, 4); s.lineTo(x0 + 200, 6); s.lineTo(x0 + 200, -22); s.lineTo(x0 + 160, -19); s.lineTo(x0 + 120, -6); s.lineTo(x0, -4); s.closePath();
      const g = new T.ExtrudeGeometry(s, { depth: 12, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 1.5, bevelSegments: 2 }); g.translate(0, 0, -6);
      quelleGr.add(sch(new T.Mesh(g, M.waffe)));
      const lauf = zyl(4.6, 4.6, 120, M.waffe, 24); lauf.rotation.z = Math.PI / 2; lauf.position.set(x0 + 60, 0, 0); quelleGr.add(lauf);
      mund.position.set(x0 - 0.3, 0, 0);
    } else {                                         // Spraydose
      const X = d3[1].x;
      quelleGr.add(stab(new T.Vector3(fuss.x, -203, 0), new T.Vector3(X, d3[1].z, 0), 4, M.tuerkis));
      const dose = zyl(40, 40, 85, M.rot, 48); dose.position.set(X, (d3[1].z + d3[3].z) / 2, 0); quelleGr.add(dose);
      const schulter = zyl(17, 40, 10, M.stahl, 48); schulter.position.set(X, d3[3].z + 5, 0); quelleGr.add(schulter);
      const kappe = zyl(17, 17, 32, M.kappe, 32); kappe.position.set(X, 0, 0); quelleGr.add(kappe);
      mund.position.set(x0 - 7.4, 0, 0);
    }
    quelleGr.add(mund);
    return true;
  }

  /* ---------- Lampe ---------- */
  const lampeGr = new T.Group(); scene.add(lampeGr);
  let lampeSchalter = null;
  function lampeBauen() { const d3 = lampe.d3, a = V(d3[0]), b = V(d3[1]), c = V(d3[2]);
    a.y = b.y = -201;
    lampeGr.add(stab(a, b, 3.2, M.tuerkis)); lampeGr.add(stab(b, c, 3.2, M.tuerkis));
    const eck = sch(new T.Mesh(new T.SphereGeometry(3.2, 16, 12), M.tuerkis)); eck.position.copy(b); lampeGr.add(eck);
    reiter(lampeGr, a.x);
    lampeSchalter = kippschalter(new T.Vector3(b.x, (d3[1].z + d3[2].z) / 2, b.z)); lampeGr.add(lampeSchalter);
    const sockel = zyl(15, 13, 24, M.tuerkis, 32); sockel.position.set(c.x, d3[3].z - 22, c.z); lampeGr.add(sockel);
    const gewinde = zyl(12, 14, 14, M.messing, 32); gewinde.position.set(c.x, d3[3].z - 3, c.z); lampeGr.add(gewinde);
    const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, r = t < 0.25 ? 11 + t * 18 : 32 * Math.sin(Math.acos(Math.max(-1, Math.min(1, (t - 0.6) / 0.4)))); pts.push(new T.Vector2(Math.max(r, 0.2), t * 78)); }
    const birne = new T.Mesh(new T.LatheGeometry(pts, 40), M.glas); birne.position.set(c.x, d3[3].z + 2, c.z); birne.castShadow = true; lampeGr.add(birne);
  }
  const lampLicht = new T.PointLight(0xffffff, 0, 900, 0); scene.add(lampLicht);

  /* ---------- Licht ---------- */
  const hemi = new T.HemisphereLight(0xffffff, 0x50555a, 1); scene.add(hemi);
  const key = new T.DirectionalLight(0xfff4e6, 2); key.position.set(-650, 1400, 1100); key.target.position.set(120, -150, 0); scene.add(key, key.target);
  if (stufe > 0) { key.castShadow = true; const sc = key.shadow.camera; sc.left = -950; sc.right = 950; sc.top = 750; sc.bottom = -750; sc.near = 300; sc.far = 3600; sc.updateProjectionMatrix();
    key.shadow.mapSize.set(stufe === 2 ? 2048 : 1024, stufe === 2 ? 2048 : 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 1.2; key.shadow.radius = 3; }
  const rueck = new T.DirectionalLight(0xdde8ff, 0.8); rueck.position.set(800, 800, -1100); scene.add(rueck);
  const schirmLicht = new T.PointLight(0x66ffaa, 0, 520, 0); scene.add(schirmLicht);

  /* ---------- Aufblitzen ---------- */
  const blitzListe = [];
  function blitz(pos, f, groesse, dauer) {
    const s = new T.Sprite(new T.SpriteMaterial({ map: blitzTex, color: f, blending: istDunkel ? T.AdditiveBlending : T.NormalBlending, depthWrite: false, transparent: true }));
    s.position.copy(pos); s.scale.setScalar(groesse); scene.add(s); blitzListe.push({ s, t0: performance.now(), dauer });
  }
  function aufEbene(x2, y2, X) {                     // 2D-Punkt der Zeichnung -> Punkt auf der Ebene x = X
    const nx = 2 * (L.left + L.skal * x2) / L.bw - 1, ny = 1 - 2 * (L.top + L.skal * y2) / L.bh;
    const a = new T.Vector3(nx, ny, -1).unproject(cam), b = new T.Vector3(nx, ny, 1).unproject(cam), dx = b.x - a.x;
    if (Math.abs(dx) < 1e-3 * a.distanceTo(b)) return null;
    const p = a.clone().lerp(b, (X - a.x) / dx); return p.addScaledVector(a.sub(b).normalize(), 4);
  }

  /* ---------- Kamera wie labor.proj() ---------- */
  const viewM = new T.Matrix4(), projM = new T.Matrix4();
  function kamera() {
    const wz = sicht.wz * Math.PI / 180, wx = sicht.wx * Math.PI / 180, f = sicht.AugeLeinwand, D = f + sicht.LeinwandUrsprung;
    const cz = Math.cos(wz), sz = Math.sin(wz), cx = Math.cos(wx), sx = Math.sin(wx);
    viewM.set(cz, 0, -sz, 0, -sz * sx, cx, -cz * sx, 0, sz * cx, sx, cz * cx, -D, 0, 0, 0, 1);
    cam.matrix.copy(viewM).invert(); cam.updateMatrixWorld(true);
    const a = 2 * L.skal * f / L.bw, b = 2 * L.skal * f / L.bh, mx = 2 * (L.left + L.skal * sicht.dx) / L.bw - 1, my = 1 - 2 * (L.top + L.skal * sicht.dy) / L.bh;
    const n = D - 1600, w = D + 2600;
    projM.set(a, 0, -mx, 0, 0, b, -my, 0, 0, 0, -(w + n) / (w - n), -2 * w * n / (w - n), 0, 0, -1, 0);
    cam.projectionMatrix.copy(projM); cam.projectionMatrixInverse.copy(projM).invert();
    scene.fog.near = D + 500; scene.fog.far = D + 2500;
    return D * sz * cx;                               // Welt-X des Auges
  }

  /* ---------- Hell / Dunkel ---------- */
  const dunkelJetzt = () => { const a = document.documentElement.dataset.theme; return a ? a === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); };
  let istDunkel = null;
  function thema() {
    const d = dunkelJetzt(); if (d === istDunkel) return; istDunkel = d;
    scene.background.set(d ? 0x12171a : 0xdfe1e1); scene.fog.color.copy(scene.background);
    M.tisch.color.set(d ? 0x3d4246 : 0xe4e6e6);
    hemi.intensity = d ? 0.45 : 0.75; key.intensity = d ? 2.6 : 3.1; rueck.intensity = d ? 0.9 : 0.8;
    scene.environmentIntensity = d ? 0.9 : 0.75; renderer.toneMappingExposure = d ? 1.1 : 1.0;
    schirmMat.color.set(d ? 0x101213 : 0xffffff); schirmMat.emissiveIntensity = d ? 1.25 : 0.3;
  }
  /* ---------- Knöpfe: hell/dunkel, einfache Ansicht ---------- */
  const TEXT = { Deutsch: ['Dunkles Labor', 'Helles Labor', 'Einfache Ansicht', '3D-Ansicht', 'Testseite · 3D-Ansicht'],
    English: ['Dark lab', 'Bright lab', 'Simple view', '3D view', 'Test page · 3D view'], Svenska: ['Mörkt labb', 'Ljust labb', 'Enkel vy', '3D-vy', 'Testsida · 3D-vy'] };
  const leiste = document.createElement('div'); leiste.className = 's3dLeiste';
  const bThema = document.createElement('button'), bAnsicht = document.createElement('button'); bThema.type = bAnsicht.type = 'button';
  leiste.append(bThema, bAnsicht); wrap.appendChild(leiste);
  document.getElementById('mund').insertAdjacentHTML('afterend', '<svg class="mund3d" viewBox="0 0 64 38" aria-hidden="true">'
    + '<g class="m1"><path d="M11 18Q32 28 53 18" fill="none" stroke="#2a1c08" stroke-width="3" stroke-linecap="round"/></g>'
    + '<g class="m2"><path d="M10 15Q32 20 54 15Q32 34 10 15Z" fill="#2a1208" stroke="#2a1208" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="21.5" rx="11" ry="2.2" fill="#e8281c"/></g>'
    + '<g class="m3"><path d="M9 15Q32 9 55 15Q32 38 9 15Z" fill="#2a1208" stroke="#2a1208" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="20" rx="13" ry="4" fill="#e8281c"/></g>'
    + '<g class="m4"><path d="M8 14Q32 4 56 14Q32 44 8 14Z" fill="#2a1208" stroke="#2a1208" stroke-width="2" stroke-linejoin="round"/><ellipse cx="32" cy="19" rx="15" ry="6.5" fill="#e8281c"/></g></svg>');
  const marke = document.createElement('span'); marke.className = 'testmarke'; document.querySelector('header').appendChild(marke);
  let knopfSig = '';
  function knoepfe() {
    const t = TEXT[sprache] || TEXT.English, sig = sprache + istDunkel + api.aktiv; if (sig === knopfSig) return; knopfSig = sig;
    bThema.textContent = istDunkel ? t[1] : t[0]; bAnsicht.textContent = api.aktiv ? t[2] : t[3]; marke.textContent = t[4]; bThema.hidden = !api.aktiv;
  }
  bThema.onclick = () => { const neu = dunkelJetzt() ? 'light' : 'dark'; document.documentElement.dataset.theme = neu; speicher.schreib('thema', neu); renderNoetig = true; };
  bAnsicht.onclick = () => { api.aktiv = !api.aktiv; wrap.classList.toggle('s3d', api.aktiv); knoepfe(); renderNoetig = true; };
  { const g = speicher.lies('thema', null); if (g === 'light' || g === 'dark') document.documentElement.dataset.theme = g; }
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { renderNoetig = true; });
  cv3.addEventListener('webglcontextlost', (e) => { e.preventDefault(); api.aktiv = false; wrap.classList.remove('s3d'); knopfSig = ''; knoepfe(); renderNoetig = true; });
  wrap.classList.add('s3d');

  /* ---------- Schnittstelle ---------- */
  let dprAlt = 0;
  api.groesse = function (left, top, skalNeu, bw, bh, dpr) {
    L.left = left; L.top = top; L.skal = skalNeu; L.bw = Math.max(2, bw); L.bh = Math.max(2, bh);
    const pr = Math.min(dpr, stufe === 2 ? 2 : stufe === 1 ? 1.5 : 1);
    if (pr !== dprAlt) { renderer.setPixelRatio(pr); dprAlt = pr; }
    renderer.setSize(L.bw, L.bh, false);
  };
  let leuchtBis = 0, gebaut = false;
  api.zeichne = function (blitze) {
    if (!gebaut) {                                  // erst nach initLabor() stehen die Koordinaten fest
      gebaut = true; schirmBauen(); lampeBauen();
      lampLicht.position.set(lampe.d3[5].x, lampe.d3[5].z, lampe.d3[5].y);
      schirmLicht.position.set(schirm.d3[0].x - 90, -110, 60);
      renderer.shadowMap.needsUpdate = true;
    }
    thema(); knoepfe();
    const augeX = kamera(), jetzt = performance.now();
    let schatten = blendeBauen(); if (quelleBauen()) schatten = true;
    bankBeschriften();
    if (lampeGr.visible !== lampe.sichtbar) { lampeGr.visible = lampe.sichtbar; schatten = true; }
    quelleSchalter.userData.knebel.rotation.z = quelle.aktiv ? Math.PI / 2 : 0;
    lampeSchalter.userData.knebel.rotation.z = lampe.aktiv ? Math.PI / 2 : 0;
    const an = lampe.sichtbar && lampe.aktiv;
    if (an) { const f = farbe(lampe.farbe); M.glas.emissive.copy(f); M.glas.emissiveIntensity = 1.6; M.glas.opacity = 0.92; lampLicht.color.copy(f); lampLicht.intensity = istDunkel ? 2.2 : 0.55; }
    else { M.glas.emissiveIntensity = 0; M.glas.opacity = 0.5; lampLicht.intensity = 0; }
    schirmZeichnen(istDunkel, augeX > schirm.d3[0].x);
    schirmLicht.intensity = istDunkel ? Math.min(1, versuch.trefferzahl[0] / 1500) * 0.9 : 0;
    // Quelle leuchtet beim Schuss, Aufblitzen an Blende und Schirm (render() in der Seite)
    if (quelle.leuchtet || blitze.length) leuchtBis = jetzt + 70;
    const gluht = jetzt < leuchtBis;
    M.muendung.emissiveIntensity = gluht ? 3 : 0; M.schlitz.emissiveIntensity = gluht && quelle.modus === 'quant' ? 1.4 : 0;
    for (const b of blitze) {
      const p = aufEbene(b.x, b.y, b.art === 'blende' ? blende.d3[0].x : schirm.d3[0].x); if (!p) continue;
      if (b.art === 'blende') blitz(p, farbe(b.farbe), Math.max(14, b.radius * 5), 140);
      else blitz(p, istDunkel ? new T.Color(0.7, 1, 0.8) : new T.Color(0.85, 0.02, 0.02), istDunkel ? 20 : 11, 110);
    }
    for (let i = blitzListe.length - 1; i >= 0; i--) { const e = blitzListe[i], k = (jetzt - e.t0) / e.dauer;
      if (k >= 1) { scene.remove(e.s); e.s.material.dispose(); blitzListe.splice(i, 1); } else e.s.material.opacity = 1 - k * k; }
    if (blitzListe.length || gluht) renderNoetig = true;
    if (schatten) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, cam);
  };
  return api;
})();
