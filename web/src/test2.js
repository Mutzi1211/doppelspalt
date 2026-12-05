const D=require('./kern.js'); const {labor,versuch,blende,schirm,quelle,lampe,aktionen}=D;
D.initLabor();
const maxima=(k)=>{const m=[];for(let z=-190;z<=190;z++){const v=k[z+200];if(v>5&&v>=k[z+199]&&v>k[z+201])m.push(z);}return m;};
const argmax=(k,a=-196,b=196)=>{let mx=-1,mi=0;for(let z=a;z<=b;z++)if(k[z+200]>mx){mx=k[z+200];mi=z;}return [mx,mi];};
// (1) Doppelspalt Elektronen, sb=100 nm, sa=700 nm
aktionen.setSpaltbreite(100);
const k=versuch.kurve_welle, erw=600*schirm.zoomfaktor*quelle.broglie/(blende.sa/blende.faktor);
const M=maxima(k); console.log('Elektronen 100 keV, λ=%s pm, sb=%d nm, sa=%d nm, Zoom %d', (quelle.broglie*1e12).toFixed(3), blende.sb, blende.sa, schirm.zoomfaktor);
console.log(' Maximum',argmax(k),' Nebenmaxima',M.join(','));
console.log(' mittl. Abstand der Maxima', ((M[M.length-1]-M[0])/(M.length-1)).toFixed(2), ' erwartet λ·L/g (Schirm-Einheiten) =', erw.toFixed(2));
console.log(' Symmetrie k(z)=k(-z):', [...Array(197).keys()].every(z=>k[200+z]===k[200-z]));
// (2) Einzelspalt
aktionen.spaltSchalten(2); const [mx2,mi2]=argmax(k); console.log('Einzelspalt: Max',mx2,'bei',mi2,'Spaltzentrum d_x0 =',Math.round(blende.sa/2/blende.faktor*200*schirm.zoomfaktor));
aktionen.spaltSchalten(2);
// (3) Normierung: Neutronen, Einzelspalt, Zoom 1000, sa=200 -> Zentrum 20 Einheiten neben 0
aktionen.setTeilchentyp('Kugel'); aktionen.setTeilchentyp('Neutron'); console.log('Neutron Zoom',schirm.zoomfaktor);
aktionen.setSpaltabstand(200); aktionen.spaltSchalten(2);
for (const kor of [false,true]) { aktionen.setKorrigiert(kor); const [m,i]=argmax(k); console.log(' Einzelspalt Neutron sa=200µm korrigiert=%s: Maximum %d bei z=%d', kor, m, i); }
aktionen.setZoom(100000); for (const kor of [false,true]) { aktionen.setKorrigiert(kor); const [m,i]=argmax(k); console.log(' ... Zoom 100000 korrigiert=%s: Maximum %d bei z=%d, Warnung %s', kor, m, i, labor.zoomWarnung); }
aktionen.setZoom(1000); aktionen.spaltSchalten(2); aktionen.setSpaltabstand(50);
// (4) Neutronen + Lampe: k1/k2 in beiden Modi
aktionen.setLampeAktiv(true);
for (const kor of [false,true]) { aktionen.setKorrigiert(kor); console.log(' Neutron+Lampe korrigiert=%s f_m=%s k1[-40..40 step 10]=%s', kor, versuch.faktor_makro.toFixed(3), [-40,-30,-20,-10,0,10,20,30,40].map(z=>versuch.kurve_s1[z+200]).join(' ')); }
// (5) Rückfall-Statistik + leere Kurve
aktionen.setKorrigiert(false); aktionen.setTeilchentyp('Kugel'); aktionen.setZoom(10); console.log('Kugel Zoom 10 Warnung',labor.zoomWarnung,'gesamt_max',versuch.gesamt_max);
quelle.aktiv=true; versuch.rueckfaelle=0; for(let i=0;i<2000;i++) versuch.schuss(); console.log(' Original: 2000 Schüsse -> Rückfälle auf aufschlag_quant:',versuch.rueckfaelle,'Treffer',versuch.trefferzahl[0]);
aktionen.setKorrigiert(true); quelle.aktiv=true; for(let i=0;i<2000;i++) versuch.schuss(); console.log(' korrigiert: 2000 Schüsse -> Treffer',versuch.trefferzahl[0],'(Teilchen ausserhalb zählen nicht)');
versuch.kurve_s1.fill(0); versuch.kurve_s2.fill(0); versuch.kurve_welle.fill(0); const t0=versuch.trefferzahl[0]; for(let i=0;i<50;i++) versuch.schuss(); console.log(' korrigiert, alle Kurven 0: Treffer vorher/nachher',t0,versuch.trefferzahl[0]);
aktionen.setKorrigiert(false); versuch.kurve_s1.fill(0); versuch.kurve_s2.fill(0); versuch.kurve_welle.fill(0); let tt=Date.now(); versuch.schuss(); console.log(' original, alle Kurven 0: kein Hänger, ms',Date.now()-tt);
// (6) Performance Umrechnung 36000 Treffer
aktionen.setKorrigiert(true); aktionen.setTeilchentyp('Elektron'); aktionen.resetVersuch(); quelle.aktiv=true; labor.timerAktiv=true; aktionen.speedStart(); while(!versuch.voll) versuch.schuss(); aktionen.speedEnde();
tt=Date.now(); aktionen.setBlickwinkel(-50,20,true); console.log('Umrechnung mit',versuch.trefferzahl[0],'Treffern:',Date.now()-tt,'ms');
