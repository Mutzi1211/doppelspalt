const D=require('./kern.js'); const {labor,versuch,blende,schirm,quelle,lampe,aktionen}=D;
D.initLabor();
const k=versuch.kurve_welle;
function info(name,arr){ let mx=-1,mi=0; for(let z=-196;z<=196;z++){ if(arr[z+200]>mx){mx=arr[z+200];mi=z;} }
  // lokale Minima
  const mins=[]; for(let z=-150;z<=150;z++){ const v=arr[z+200]; if(v<arr[z+199]&&v<=arr[z+201]) mins.push(z);} 
  console.log(name,'max',mx,'bei',mi,'minima',mins.slice(0,12).join(','),'...', 'gesamt_max',versuch.gesamt_max); return mins;}
console.log('Elektron', quelle.energie+quelle.einheit_energie, 'lambda',quelle.broglie, 'sb',blende.sb,'sa',blende.sa,'zoom',schirm.zoomfaktor,'korrigiert',labor.korrigiert);
let m=info('Doppelspalt',k);
const erwartet=600*schirm.zoomfaktor*quelle.broglie/(blende.sa/blende.faktor);
let d=[]; for(let i=1;i<m.length;i++) d.push(m[i]-m[i-1]); console.log('Minima-Abstand Mittel',(m[m.length-1]-m[0])/(m.length-1),'erwartet lambda*L/g =',erwartet.toFixed(2));
// Einzelspalt
aktionen.spaltSchalten(2); console.log('s1',blende.s1,'s2',blende.s2); info('Einzelspalt',k);
console.log('Einzel erwartet erstes Min bei +-', (600*schirm.zoomfaktor*quelle.broglie/(blende.sb/blende.faktor)).toFixed(1),'um Zentrum', Math.round(blende.sa/2/blende.faktor*200*schirm.zoomfaktor));
aktionen.spaltSchalten(2);
// Lampe an
aktionen.lampeSchalten(); console.log('Lampe aktiv',lampe.aktiv,'f_m',versuch.faktor_makro.toFixed(3),'f_w',versuch.faktor_welle.toFixed(3));
info('k1 (Lampe)',versuch.kurve_s1); info('k2 (Lampe)',versuch.kurve_s2);
aktionen.lampeSchalten();
// Einzelspalt hoher Zoom: Normierung
aktionen.spaltSchalten(2); aktionen.setZoom(100000);
for (const kor of [false,true]) { aktionen.setKorrigiert(kor); info('Einzelspalt zoom 1e5 korr='+kor,k); console.log(' zoomWarnung',labor.zoomWarnung); }
aktionen.setZoom(10000); aktionen.spaltSchalten(2);
// Neutronen + Lampe in beiden Modi
aktionen.setTeilchentyp('Neutron'); aktionen.lampeSchalten();
for (const kor of [false,true]) { aktionen.setKorrigiert(kor); console.log('Neutron+Lampe korr='+kor,'sb',blende.sb,blende.einheit,'f_m',versuch.faktor_makro.toFixed(3)); const a=info(' k1',versuch.kurve_s1); console.log(' k1[200..210]',versuch.kurve_s1.slice(195,215).join(' ')); }
// Schüsse
aktionen.setKorrigiert(true); aktionen.setTeilchentyp('Elektron');
aktionen.quelleSchalten(); console.log('quelle',quelle.aktiv,'timer',labor.timerAktiv);
aktionen.speedStart(); for(let i=0;i<300;i++) versuch.schuss(); aktionen.speedEnde();
console.log('Treffer',versuch.trefferzahl.join(','),'voll',versuch.voll, labor.status.join(' | '));
for(let i=0;i<5;i++) versuch.schuss(); console.log('nach voll: quelle aktiv',quelle.aktiv);
// Kugeln
aktionen.resetVersuch(); aktionen.setTeilchentyp('Kugel'); console.log('Kugel', labor.status.join(' | '), 'warn',labor.zoomWarnung);
info('Kugel k1',versuch.kurve_s1); 
aktionen.quelleSchalten(); for(let i=0;i<2000;i++) versuch.schuss(); console.log('Kugel Treffer',versuch.trefferzahl.join(','),'rueckfaelle',versuch.rueckfaelle);
aktionen.setZoom(100); console.log('Kugel zoom 100 warn',labor.zoomWarnung,'gesamt_max',versuch.gesamt_max);
aktionen.setPerspektive(1); aktionen.setPerspektive(2); aktionen.setPerspektive(4); aktionen.setBlickwinkel(30,45);
D.G.neu(); labor.zeichnung(); console.log('Displayliste', D.G.liste.length,'Pos', labor.position_auf_schirm(schirm.d2[20].x, schirm.d2[20].y-50));
