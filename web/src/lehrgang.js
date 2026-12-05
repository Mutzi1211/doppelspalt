// ==LEHRGANG-START==
// Dialogpositionen des Lehrgangs (lehrgang_verzweiger) und der Hilfe (hilfe_verzweiger) aus U_lehrg.pas,
// (c) Klaus Muthsam, März 1999. Maschinell aus dem Pascal übersetzt (Struktur 1:1), Texte wörtlich.
// Textänderungen für die Browser-Bedienung sind mit 'ANPASSUNG' und dem Originaltext markiert.
// Zeilenangaben = U_lehrg.pas. 'A' ist der Assistent (assi.js) mit Zugriff auf Labor und Fenster.
'use strict';
const LEHRGANG = { lehrgang: {}, hilfe: {} };

/* ======== lehrgang_verzweiger ======== */
LEHRGANG.lehrgang[0] = function (A) {   // Z. 67
  A.lehrgang = false;
  A.menue_lampe_unterdruecken_enabled(true);
  A.soll_aktionen = new Set(['frei']);
  A.panel_sichtbar(false);
  A.tastaturaktionen = new Set();
};
LEHRGANG.lehrgang[1] = function (A) {   // Z. 74
  A.sagen('#d Hallo #a ! #u Ich bin Quantus und ');
  A.sagen('das Doppelspaltlabor ist mein Zuhause. Ich würde Sie gerne bei Ihren "Forschungen" unterstützen! ');
  A.sagen('#u Sie können das Programm aber auch allein untersuchen. #5 #u #u Soll ich mich "dünn machen"?');
  A.fragen('#u (Bitte "antworten" Sie mit den Ja/Nein-Buttons links.)');
};
LEHRGANG.lehrgang[2] = function (A) {   // Z. 80
  if (A.ja_nein) {
    A.dialogposition = 999;
    A.lehrgang = false;
    A.menue_lampe_unterdruecken_enabled(true);
    A.soll_aktionen = new Set(['frei']);
    A.sagen('#d Viel Spaß... #9 ');
    A.update();
    A.sleep(500);
    A.panel_breite(107);
    A.blase_sichtbar(false);
  } else {
    A.dialogposition = 10;
    A.lehrgang = true;
    A.menue_lampe_unterdruecken_enabled(false);
    A.fragen('#d Soll ich Ihnen erst einmal die Versuchsanordnung und ihre Steuerung erklären, #3 oder können wir gleich starten? #3 #u #u Erklärung - ja oder nein?');
  }
};
LEHRGANG.lehrgang[11] = function (A) {   // Z. 103
  if (A.ja_nein) {
    A.sagen('#d Unter mir sind - je nach Bedarf - Knöpfe mit Pfeilen oder Ja/Nein-Beschriftung eingeblendet. ');
    A.sagen(' (Momentan Pfeile!)');
    A.sagen('#u Mit Hilfe dieser Pfeil-Knöpfe bewegen Sie sich schrittweise durch den Lehrgang. ');
    A.sagen('#u #u Bitte einen Schritt weiter mit "Pfeil-nach-rechts"...');
  } else {
    A.dialogposition = 100;
    A.sagen('#d In Ordnung, dann gehen wir gleich ans Experimentieren... ');
  }
  A.labor.anzeige_hints = false;
};
LEHRGANG.lehrgang[12] = function (A) {   // Z. 118
  A.sagen('#d Wenn der Knopf mit "Pfeil-nach-rechts" zwar sichtbar, aber farblos und nicht anwählbar ist, ');
  A.sagen('müssen Sie noch gemäß meinen Anweisungen im Text Änderungen an den Labor- komponenten vornehmen. ');
  A.sagen('#u Jetzt ist der Pfeil rot und aktivierbar und zeigt damit, daß Sie weiter');
  A.sagen('klicken können...');
};
LEHRGANG.lehrgang[13] = function (A) {   // Z. 124
  A.sagen('#d Wie Sie schon festgestellt haben, können Sie durch die Ja/Nein-Knöpfe meine Fragen beantworten. ');
  A.sagen('Wenn Ihnen das Anklicken mit der Maus zu umständlich ist, können Sie auch mit Hilfe ');
  A.sagen('der ´J´- und ´N´-Tasten antworten. ');
  A.sagen('#u Entsprechend können Sie auch die Pfeiltasten der Tastatur (Cursortasten) zum Vor- und Zurückschalten ');
  A.sagen('einsetzten. ');
};
LEHRGANG.lehrgang[14] = function (A) {   // Z. 131
  A.sagen('#d Der Menüpunkt Lehrgang enthält ein Verzeichnis aller ');
  A.sagen('Inhalte, zu denen ich etwas erzählen kann. #6 ');
  A.sagen('So können Sie schnell zu den Themen gelangen, die Sie speziell interessieren. ');
  A.sagen('#u Wenn Sie zum ersten Mal am Doppelspalt arbeiten, sollten Sie sich aber lieber komplett von mir führen lassen. ');
};
LEHRGANG.lehrgang[15] = function (A) {   // Z. 137
  A.sagen('#d Zur besseren Orientierung wird jedes vollständig von Ihnen ');
  A.sagen('bearbeitete Themengebiet im Verzeichnis durch einen Haken gekennzeichnet. ');
  A.sagen('#u Wenn Sie also das Hin- und Herspringen vorziehen, haben Sie auf diese ');
  A.sagen('Weise dennoch einen Überblick, mit welchen Bereichen Sie sich noch nicht ');
  A.sagen('beschäftigt haben. ');
};
LEHRGANG.lehrgang[16] = function (A) {   // Z. 144
  A.sagen('#d Ganz unten finden Sie den Eintrag "Freies Experimentieren". ');
  A.sagen('#u Hiermit beenden Sie den Lehrgang, können jedoch während der aktuellen ');
  A.sagen('Sitzung jederzeit mit Hilfe der "Pfeil-nach-links-Taste" an der entsprechenden Stelle wieder ');
  A.sagen('einsteigen. ');
};
LEHRGANG.lehrgang[17] = function (A) {   // Z. 150
  A.sagen('#d Wollen Sie den Lehrgang nicht in einer Sitzung durcharbei- ten, oder möchten Sie ');
  A.sagen('Versuchskonstellationen für spätere Sitzungen "aufbewahren", so finden Sie unter ');
  A.sagen('Menüpunkt "Datei" Speicher- und Lade-Funktionen (Speicherplätze im Browser). ');   // ANPASSUNG, Original: 'Menüpunkt "Datei" die von Windows-Anwendungen her bekannten Speicher- und Lade-Funktionen. '
};
LEHRGANG.lehrgang[18] = function (A) {   // Z. 155
  A.sagen('#d Der Menüpunkt "Datei/Neu..." setzt das gesamte ');
  A.sagen('Labor- system in den Startzustand zurück. ');
  A.sagen('#u Wird das Programm im Lehrgang-Modus betrieben, so startet auch der ');
  A.sagen('Dialog anschließend wieder beim Begrüßungstext. ');
};
LEHRGANG.lehrgang[19] = function (A) {   // Z. 161
  A.sagen('#d Bevor Sie sich aber Gedanken über Speichern und Laden machen, sollten wir erst ');
  A.sagen('ein Stück im Lehrgang voran- kommen. Ich schlage vor, daß Sie sich zunächst einen ');
  A.sagen('Überblick über das virtuelle Labor verschaffen. ');
  A.sagen('#u #u Bitte drücken Sie die rechte Cursortaste der Tastatur oder entsprechend unter mir ');
  A.sagen('auf den "Pfeil-nach-rechts". ');
  A.dialogposition = 20;
};
LEHRGANG.lehrgang[21] = function (A) {   // Z. 171
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Im Wesentlichen ist dieser Aufbau wohl schon vom Physik- unterricht her bekannt: ');
  A.sagen('#u Auf einer optischen Bank sind eine Quelle (z.B. ein Laser), eine Blendenvorrichtung (incl. Spalt/Gitter) und ein Schirm montiert. ');
  A.sagen('#u Bitte stellen Sie den Mauszeiger auf die verschiedenen Bauteile bevor Sie weiterklicken... ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
  A.labor.anzeige_hints = true;
};
LEHRGANG.lehrgang[22] = function (A) {   // Z. 181
  A.sagen('#d Mit diesem Aufbau können im praktischen Schulversuch Beugungs- und Interferenzerscheinungen von Licht unter- sucht werden. ');
  A.sagen('#7 #u Die Bedeutung der Lampe zwischen Blende und Schirm wird noch klar werden...');
  A.labor.anzeige_hints = false;
};
LEHRGANG.lehrgang[23] = function (A) {   // Z. 186
  A.sagen('#d Im Jahre 1802 hat Thomas Young auf diese Weise die Wellennatur des Lichts bewiesen. ');
  A.sagen('#u Heute - beinahe 200 Jahre später - ermöglichen die prinzi- piell gleichen Apparaturen ');
  A.sagen('die praktische Demonstration der ');
  A.sagen('für unsere "klassische Denkweise" mehr als seltsamen Phänomene der modernen Quantenphysik.');
};
LEHRGANG.lehrgang[24] = function (A) {   // Z. 192
  A.sagen('#d Während bei den Interferenzversuchen mit Licht Spalte verwendet werden, ');
  A.sagen('die beispielsweise durch einfaches Einritzen in lichtundurchlässig beschichtete Glasplatten ');
  A.sagen('hergestellt werden können, benötigt man im Quantenbereich Strukturen, ');
  A.sagen('deren Herstellung selbst heute größte Anstrengungen erfordert. ');
};
LEHRGANG.lehrgang[25] = function (A) {   // Z. 198
  A.sagen('#d Aus diesem Grund waren die Phänomene am Doppelspalt theoretisch schon ');
  A.sagen('Jahrzehnten lang verstanden, bevor es Experimentalphysikern erstmals gelang, die Effekte ');
  A.sagen('im Realexperiment zu demonstrieren.  ');
  A.sagen('#u Bis heute beschäftigen sich Forschergruppen auf der ganzen Welt mit der Realisierung ');
  A.sagen('solcher Versuche.');
};
LEHRGANG.lehrgang[26] = function (A) {   // Z. 205
  A.sagen('#d Da aber sogar Universitätslabore und ähnliche Forschungs- einrichtungen ');
  A.sagen('vom apparativen Aufwand her an die Grenzen ihrer Möglichkeiten stoßen, ');
  A.sagen('sehen wir uns mit einem typischen Problem der modernen Physik konfrontiert: ');
  A.sagen('#u #u An eine praktische Demonstration im Schulversuch ist nicht zu denken!');
};
LEHRGANG.lehrgang[27] = function (A) {   // Z. 211
  A.sagen('#d Hier versucht dieses Programm Abhilfe zu schaffen. Ziel war es dabei, den Versuchsaufbau ');
  A.sagen('möglichst realitätsnah am Computer umzusetzen und auch die Bedienung den Arbeitsabläufen im ');
  A.sagen('Realexperiment möglichst anzupassen. ');
  A.lektion_erledigt('LUeberblick');
  A.checked_angleichen();
  A.dialogposition = 30;
};
LEHRGANG.lehrgang[31] = function (A) {   // Z. 221
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Wie im echten Labor läßt sich auch hier die Apparatur von allen Seiten betrachten. Frei drehen um ');   // ANPASSUNG, Original: '#d Wie im echten Labor läßt sich auch hier die Apparatur von allen Seiten betrachten. Unten '
  A.sagen('x- und z-Achse können Sie durch Ziehen mit der Maus (bzw. dem Finger) direkt im Labor, ');   // ANPASSUNG, Original: 'rechts befindet sich das Bedienpanel mit "Pfeilkreuz" zum freien Drehen um x- und '
  A.sagen('unter "Steuerung" gibt es 4 "Shortcut-Tasten" für sinnvolle Perspek- tiven. Probieren Sie das doch mal aus... ');   // ANPASSUNG, Original: 'z-Achse sowie 4 "Shortcut-Tasten" für sinnvolle Perspek- tiven. Probieren Sie das doch mal aus... '
  A.sagen('#u #9 #9 Je weiter Sie ziehen, desto stärker wird gedreht. ');   // ANPASSUNG, Original: '#u #9 #9 Je weiter außen am "Joystick" gedrückt wird, desto größer werden die Drehschritte. '
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
  A.labor.anzeige_hints = false;
};
LEHRGANG.lehrgang[32] = function (A) {   // Z. 232
  A.sagen('#d Ein Mausklick auf die Knöpfe "Schirm", "Lampe", "Blende" oder "Quelle" öffnet ein Fenster ');
  A.sagen('mit den Einstellungsmöglich- keiten der einzelnen Komponenten. #5 ');
  A.sagen('#u Dieselbe Wirkung hat ein Klick direkt auf die gewünschte Komponente im Bild. #8 ');
  A.sagen('Bitte testen Sie das mal! #9 #9 ');
  A.sagen('#u Das Fenster verschwindet bei Klick auf den Hintergrund ... #9 ');
  A.soll_aktionen = new Set(['O', 'OS', 'OB', 'OL', 'OQ']);
};
LEHRGANG.lehrgang[33] = function (A) {   // Z. 240
  A.sagen('#d Rechts neben "Quelle" und "Lampe" befinden sich kleine Knöpfe mit entsprechenden Symbolen, ');
  A.sagen('die diese Geräte (de-)aktivieren. ');
  A.sagen('#u Zusätzlich finden Sie in den Zuleitungen runde Schalter. ');
  A.sagen('#u #u Testen Sie die Schalter mal für die Quelle... (danach wieder ausschalten!)');
  A.look_aktionen = new Set(['QS', 'SAL']);
  A.soll.schirm_autoloeschen = true;
  A.soll.quelle_aktiv = false;
  A.soll_aktionen = new Set(['O', 'OQS']);
};
LEHRGANG.lehrgang[34] = function (A) {   // Z. 252
  A.sagen('#d Die wichtigsten Funktionen lassen sich auch über die Tastatur steuern. Durch Druck auf die F1-Taste ');
  A.sagen('wird eine Liste der verfügbaren Tastenkürzel ein- und ausgeblendet. ');
  A.sagen('#u Damit sollte die grundsätzliche Steuerung klar sein, und wir können uns jetzt mit den ');
  A.sagen('einzelnen Komponenten etwas intensiver beschäftigen.');
  A.lektion_erledigt('LSteuerung');
  A.checked_angleichen();
  A.dialogposition = 40;
};
LEHRGANG.lehrgang[41] = function (A) {   // Z. 265
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d An einem Ende der optischen Bank befindet sich die Quelle. #6 ');
  A.sagen('Bei den bekannten Optik-Versuchen wird hier in aller Regel eine Laser eingesetzt. #7 ');
  A.sagen('#u Hier haben wir es aber mit einer wesentlich universelleren Quelle zu tun: #9 ');
  A.sagen('Neben den Photonen des optischen Versuchs nach Young können eine ganze Reihe von ');
  A.sagen('Quantenobjekten emittiert werden...');
  A.dialogposition = 42;
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[42] = function (A) {   // Z. 277
};
LEHRGANG.lehrgang[43] = function (A) {   // Z. 279
  A.sagen('#d Mit Elektronen, Neutronen, Protonen und Myonen sind diese Versuche schon länger realisiert. #8 ');
  A.sagen('#u Erst seit kurzem gelingen die Experimente aber auch mit Atomen wie He und Na und sogar mit Na2-Molekülen! #8 ');
  A.sagen('#u Bitte öffnen Sie jetzt das Fenster für die Quellenein- stellungen. ');
  A.look_aktionen = new Set(['Q', 'SAL']);
  A.soll.quelle_sichtbar = true;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[44] = function (A) {   // Z. 290
  A.sagen('#d Im oberen Teil des Fensters wird bei Bedarf durch Anklicken der verwendete Teilchentyp geändert. ');
  A.sagen('#u Mit dem Schiebe-Regler darunter läßt sich die (kinetische) Energie der emittierten Teilchen einstellen. ');
  A.sagen('#7 Neben der Energie wird die entsprechende de-Broglie-Wellenlänge angezeigt. Hierzu später mehr. ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
  A.soll.quelle_sichtbar = true;
};
LEHRGANG.lehrgang[45] = function (A) {   // Z. 299
  A.sagen('#d Wie man sieht, stehen neben den schon erwähnten Teil- chentypen noch zwei typische Vertreter ');
  A.sagen('für makroskopi- #u sche Teilchen zur Verfügung: Kugeln und Farbspray. ');
  A.sagen('#u Hier müssen natürlich andere Quellen herhalten. #u #u Bitte probieren Sie mal ');
  A.sagen('bevor Sie weiterklicken...');
  A.soll_aktionen = new Set(['O', 'OQT']);
};
LEHRGANG.lehrgang[46] = function (A) {   // Z. 306
  A.sagen('#d Die Quelle "schießt" in einem festen Rhythmus Teilchen durch die Spaltanordnung. ');
  A.sagen('Aus diesen Einzeltreffern setzt sich langsam das endgültige Muster zusammen. ');
  A.sagen('#u Diesen Vorgang können sie mit Hilfe des "Speed"-Buttons unter "Steuerung" beschleunigen. ');   // ANPASSUNG, Original: '#u Diesen Vorgang können sie mit Hilfe des "Speed"-Buttons unten rechts beschleunigen. '
  A.sagen('Solange dieser Knopf gedrückt ist, werden die Treffer lediglich berechnet und anschließend ');
  A.sagen('gemeinsam gezeichnet. ');
  A.soll_aktionen = new Set(['O', 'OQS', 'OQT']);
  A.lektion_erledigt('LQuelle');
  A.checked_angleichen();
  A.dialogposition = 50;
};
LEHRGANG.lehrgang[51] = function (A) {   // Z. 318
  if (A.quelle.aktiv) {
    A.soll.quelle_aktiv = false;
    A.soll_aktionen = new Set(['O', 'QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Zwischen Quelle und Schirm befindet sich die Blende. #4 ');
  A.sagen('#u Sie läßt sich als Einfach- oder Doppelspalt betreiben. Im entsprechenden ');
  A.sagen('Bedienfenster befindet sich für jeden Spalt ein Knopf. Ein Spalt ist offen, wenn der ');
  A.sagen('entsprechende Knopf gedrückt ist.');
  A.sagen('#u Bitte stellen sie jetzt einen Einfachspalt (nur Spalt 1) her.');
  A.soll_aktionen = new Set(['OB']);
  A.look_aktionen = new Set(['B1', 'B2', 'SAL']);
  A.soll.schirm_autoloeschen = true;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[52] = function (A) {   // Z. 341
  A.sagen('#d In Ordnung. ');
  A.sagen('Mit den Schiebereglern lassen sich Spaltbreite und -abstand einstellen.');
  A.sagen('#u Zur Übung stellen Sie jetzt bitte einen Doppelspalt für Farbspray mit Spaltbreite 5 mm und Spaltabstand ');
  A.sagen('25 mm ein. ');
  if (A.quelle.teiltyp !== 'Farbspray') {
    A.sagen('#u Vorsicht: Bei falschem Quellentyp kann es Ärger mit den einstellbaren Spaltmaßen geben!');
  }
  A.soll_aktionen = new Set(['OB']);
  A.look_aktionen = new Set(['B1', 'B2', 'BA', 'BB', 'QT', 'SAL']);
  A.soll.schirm_autoloeschen = true;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sa = 25;
  A.soll.blende_sb = 5;
  A.soll.quelle_teiltyp = 'Farbspray';
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[53] = function (A) {   // Z. 361
  A.sagen('#d Gut! #4 #u ');
  A.sagen('#u Soviel zu Quelle und Blende. ');
  A.soll_aktionen = new Set(['O']);
  A.lektion_erledigt('LBlende');
  A.checked_angleichen();
  A.dialogposition = 60;
};
LEHRGANG.lehrgang[61] = function (A) {   // Z. 372
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Auch wenn die Bedeutung der Lampe an dieser Stelle noch ');
  A.sagen('unklar sein dürfte, sollten wir der Vollständigkeit halber einen kurzen Blick auf ihre Bedienung werfen. #5');
  if (A.quelle.modus !== 'quant') {
    A.sagen('#u Um die Lampe überhaupt sichtbar zu machen, müssen Sie die Quelle auf ein ');
    A.sagen('Quantenobjekt ab dem Elektron einstellen. ');
    A.sagen('#u #u Öffnen Sie dann bitte das Einstellungsfenster für die Lampe.');
    A.soll_plus(['OQT']);
  } else {
    A.sagen('#u Bitte öffnen Sie das entsprechende Einstellungsfenster.');
  }
  A.look_aktionen = new Set(['L', 'SAL']);
  A.soll.lampe_sichtbar = true;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[62] = function (A) {   // Z. 394
  A.sagen('#d Hier gibt es lediglich einen Regler für die Intensität und einen für die Wellenlänge der Lampe.');
  A.sagen('#u Die Intensität bestimmt die Helligkeit, die Wellenlänge die Farbe des emittierten Lichtes. ');
  A.sagen('#u #u Wenn Sie wollen, können Sie mal rumspielen... ');
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OLS']);
};
LEHRGANG.lehrgang[63] = function (A) {   // Z. 400
  A.sagen('#d Momentan verwirrt diese Lampe aber nur. Wir wählen des- wegen eine Quelle für klassische ');
  A.sagen('Teilchen. Hier spielt die Lampe keine Rolle und wird deswegen ausgeblendet. ');
  A.sagen('#u #u Bitte wählen Sie im Einstellungsfenster der Quelle die Kugeln als Teilchentyp.');
  A.look_aktionen = new Set(['QT', 'SAL']);
  A.soll.quelle_teiltyp = 'Kugel';
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[64] = function (A) {   // Z. 412
  A.sagen('#d Damit können wir uns jetzt ungestört dem Schirm als letzter wesentlicher Komponente ');
  A.sagen('unseres virtuellen Labors zuwenden... ');
  A.lektion_erledigt('LLampe');
  A.checked_angleichen();
  A.dialogposition = 70;
};
LEHRGANG.lehrgang[71] = function (A) {   // Z. 421
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Von großer Bedeutung in jedem Experiment ist die Möglichkeit, Phänomene und Resultate ');
  A.sagen('erkennen und ablesen zu können. #4 ');
  A.sagen('#u Im Realversuch kommen hier je nach verwendetem Teilchentyp unterschiedliche Detektoren ');
  A.sagen('zum Einsatz, deren "Anzeige" oft erst nach Aufarbeitung durch einen Computer für den ');
  A.sagen('Experimentator sichtbar wird.');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[72] = function (A) {   // Z. 434
  A.sagen('#d Hier im virtuellen Labor sind die Ergebnisse direkt am Schirm ablesbar. ');
  A.sagen('#u Außerdem sind noch einige Features enthalten, die das Experimentieren ');
  A.sagen('und vor allem die vergleichende Auswertung unterstützen...');
};
LEHRGANG.lehrgang[73] = function (A) {   // Z. 440
  A.sagen('#d Benötigen Sie beispielsweise zu einer angezeigten Verteilung einen genauen x-Wert, so drücken ');
  A.sagen('Sie an der relevanten Stelle des Schirms die rechte Maustaste (am Touchscreen: antippen). Der gewünschte Wert ');   // ANPASSUNG, Original: 'Sie an der relevanten Stelle des Schirms die rechte Maustaste. Der gewünschte Wert '
  A.sagen('wird dann eingeblendet. ');
  A.sagen('#u Bitte probieren Sie das aus und öffnen anschließend das ');
  A.sagen('Einstellungsfenster für den Schirm... ');
  A.look_aktionen = new Set(['S', 'SAL']);
  A.soll.schirm_sichtbar = true;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[74] = function (A) {   // Z. 454
  A.sagen('#d Es fällt auf, daß dieses Fenster zweigeteilt ist. Oben die Einstellmöglichkeiten ');   // ANPASSUNG, Original: '#d Es fällt auf, daß dieses Fenster zweigeteilt ist. Links die Einstellmöglichkeiten '
  A.sagen('zum aktuellen Versuch, unten ein Fotoarchiv. ');   // ANPASSUNG, Original: 'zum aktuellen Versuch, rechts ein Fotoarchiv. '
  A.sagen('#u #u Lassen wir das Archiv zunächst beiseite und betrachten den oberen Teil: aktueller Versuch');   // ANPASSUNG, Original: '#u #u Lassen wir das Archiv zunächst beiseite und betrachten den linken Teil: aktueller Versuch'
  A.look_aktionen = new Set(['S', 'SAL']);
  A.soll.schirm_sichtbar = true;
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[75] = function (A) {   // Z. 463
  A.sagen('#d Um die Einstellarbeiten komfortabler zu gestalten, läßt sich der theoretische Verlauf ');
  A.sagen('zum aktuellen Stand der einzelnen Komponenten einblenden. ');
  A.sagen('#u #u Machen Sie das mal und spielen dann mit den Spaltmaßen... ');
  A.soll_aktionen = new Set(['O', 'OBB', 'OBA', 'OB1', 'OB2', 'OST']);
  A.look_aktionen = new Set(['ST']);
  A.soll.schirm_theo = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[76] = function (A) {   // Z. 474
  A.sagen('#d Das Einblenden des theoretischen Verlaufs entspricht natürlich nicht der angestrebte Realitätsnähe des virtuellen Labors. ');
  A.sagen('#u Es spart aber viel Zeit, weil bei der Suche nach aussage- fähigen Versuchskonstellationen nicht ständig ');
  A.sagen('die Quelle aktiviert und abgewartet werden muß, bis sich ein erkenn- bares Ergebnis ablesen läßt.');
};
LEHRGANG.lehrgang[77] = function (A) {   // Z. 479
  A.versuch.reset();
  if (A.quelle.aktiv) {
    A.look_aktionen = new Set(['QS']);
    A.soll_aktionen = new Set(['QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  A.sagen('#d Wird die Quelle aktiviert, so verschwindet die theoretische Verteilung nach 30 Treffern ');
  A.sagen('automatisch, um die Erkennbar- keit der (roten) "Einschläge" nicht zu stören. Bei Bedarf kann ');
  A.sagen('sie aber wieder zusätzlich eingeblendet werden. ');
  A.sagen('#u #u Probieren Sie mal: Theo. Verlauf an - Quelle an - abwarten bis blauer Verlauf verschwindet (Quelle bitte an lassen!)');
  A.look_aktionen = new Set(['QS', 'SAL']);
  A.soll_aktionen = new Set(['O']);
  A.soll.schirm_theo = true;
  A.soll.quelle_aktiv = true;
  A.soll.schirm_autoloeschen = true;
  if (A.soll.schirm_theo !== A.schirm.anzeige_theo) {
    A.soll_plus(['ST']);
  }
};
LEHRGANG.lehrgang[78] = function (A) {   // Z. 500
  A.sagen('#d Um die horizontale Verteilung der Treffer besser erkennen zu können, läßt sich ein ');
  A.sagen('Versuch direkt am Schirm auswerten: ');
  A.sagen('#u Zu jedem x-Wert werden die entsprechenden Treffer aufsummiert und als Balken dargestellt - der theoretische ');
  A.sagen('Verlauf wird (sofern eingeblendet) entsprechend als Kurve dargestellt. ');
  A.soll_aktionen = new Set(['O', 'OSA', 'OST']);
};
LEHRGANG.lehrgang[79] = function (A) {   // Z. 507
  if (A.schirm.anzeige_auswert) {
    A.sagen('#d Hoppla, Sie haben ja gleich entdeckt, wie die Auswertung eingeblendet wird! ');
  } else {
    A.sagen('#d Probieren Sie das mal aus! ');
    if (! A.Form.S.visible) {
      A.sagen('#u Drücken Sie dafür zunächst auf den Schirm um das Einstellungsfenster zu aktivieren und markieren hier die Funktion "Auswertung".');
    } else {
      A.sagen('#u Markieren Sie hierfür die Schirmfunktion "Auswertung".');
    }
  }
  A.soll_aktionen = new Set(['O', 'OST', 'OSA', 'OSL']);
  A.look_aktionen = new Set(['QS', 'SAL']);
  A.soll.quelle_aktiv = true;
  A.soll.schirm_auswert = true;
  A.soll.schirm_autoloeschen = true;
  if (A.schirm.anzeige_auswert !== A.soll.schirm_auswert) {
    A.soll_plus(['SA']);
  }
  A.sagen('#u #u Eventuell sollten Sie mit "Speed" mehr Treffer erzeugen. ');
};
LEHRGANG.lehrgang[80] = function (A) {   // Z. 529
  A.sagen('#d Der "Reset"-Knopf mit dem roten Kreuz löscht den aktuellen Versuch. Er ist nur verfügbar, wenn ');
  A.sagen('Treffer am Schirm registriert sind. Der aktuelle Trefferstand wird übrigens in der Statusleiste ');
  A.sagen('unterhalb des Labors angezeigt. ');
  A.sagen('#u #u Löschen Sie bitte den aktuellen Versuch... ');
  A.soll_aktionen = new Set(['OSL', 'OST']);
  A.look_aktionen = new Set(['SL', 'SAL']);
  A.soll.schirm_leer = true;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[81] = function (A) {   // Z. 541
  A.sagen('#d Rechts neben dem "Reset"-Knopf befindet sich ein Schalter mit der ');
  A.sagen('Aufschrift "A". Hier wird die Funktion "Automatisches Löschen" de- und aktiviert. ');
  A.sagen('In gedrücktem Zustand sorgt dieser Schalter dafür, daß der Schirm bei Änderung ');
  A.sagen('eines Versuchsparameters automatisch gelöscht wird. ');
  A.soll_aktionen = new Set(['O', 'OSAL']);
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_leer = false;
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[82] = function (A) {   // Z. 551
  A.sagen('#d In der Regel sollte diese Funktion aktiviert sein, da ansonsten ');
  A.sagen('"Mischbilder" am Schirm entstehen, die mit den aktuell angezeigten ');
  A.sagen('Versuchsparametern nichts zu tun haben müssen. Nur in speziellen Fällen - ');
  A.sagen('wie auch einmal im Verlauf des Lehrgangs - sollte dieser Schalter deaktiviert werden. ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[83] = function (A) {   // Z. 559
  A.sagen('#d OK!');
  A.soll_aktionen = new Set(['OST', 'OSL']);
  A.look_aktionen = new Set(['QS', 'SL', 'SAL']);
  A.soll.quelle_aktiv = false;
  A.soll.schirm_leer = true;
  A.soll.schirm_autoloeschen = true;
  if (A.quelle.aktiv) {
    A.sagen('#u #u Bitte stellen Sie die Quelle aus und löschen dann nochmal... ');
  }
  A.sagen('#u #u Dann kann´s weitergehen! ');
};
LEHRGANG.lehrgang[84] = function (A) {   // Z. 577
  A.sagen('#d Die zu beobachtenden Strukturen sind in der Regel so klein, daß es einer leistungsfähigen ');
  A.sagen('Vergrößerung bedarf. Aus diesem Grund stellt der Schirm Zoomfaktoren von 1-fach bis 100.000-fach ');
  A.sagen('zur Verfügung. Beim Umschalten zwischen den Modi wird jedoch der aktuelle Versuch gelöscht. ');
  A.fragen('#u #u Wollen Sie zur Zoomfunktion ein Beispiel?  ');
};
LEHRGANG.lehrgang[85] = function (A) {   // Z. 583
  if (A.ja_nein) {
    A.sagen('#d Gut, dann stellen Sie mal folgendes ein:');
    A.sagen('#u #u 100µeV-Protonen an einem Doppelspalt mit 50µm Spaltbreite und 100µm Spaltabstand. ');
    A.sagen('Das ganze mit Anzeige des theoretischen Verlaufs, 10.000-facher Vergrößerung und ohne Auswertung.');
    A.soll_aktionen = new Set(['OQ', 'OB', 'OS']);
    A.look_aktionen = new Set(['QT', 'B1', 'B2', 'BB', 'BA', 'ST', 'SA', 'SZ', 'SAL']);
    A.soll.quelle_teiltyp = 'Proton';
    A.soll.blende_s1 = true;
    A.soll.blende_s2 = true;
    A.soll.blende_sb = 50;
    A.soll.blende_sa = 100;
    A.soll.schirm_theo = true;
    A.soll.schirm_auswert = false;
    A.soll.schirm_zoomfaktor = 10000;
    A.soll.schirm_autoloeschen = true;
    A.schon_passiert(false);
  } else {
    A.dialogposition = 90;
    A.sagen('#d In Ordnung, dann überspringen wir diese Beispiel und Sie können gleich weitermachen... ');
  }
};
LEHRGANG.lehrgang[86] = function (A) {   // Z. 610
  A.sagen('#d Gut, das ist jetzt die 10.000-fache Vergrößerung. ');
  A.sagen('#u #u Testen Sie jetzt bitte die 100-fache Vergrößerung... ');
  A.look_aktionen = new Set(['SZ']);
  A.soll.schirm_zoomfaktor = 100;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[87] = function (A) {   // Z. 619
  A.sagen('#d #u #u ... und jetzt die 1.000-fache Vergrößerung.');
  A.look_aktionen = new Set(['SZ']);
  A.soll.schirm_zoomfaktor = 1000;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[91] = function (A) {   // Z. 627
  if (! A.Form.S.visible) {
    A.soll.schirm_sichtbar = true;
    A.soll_aktionen = new Set(['O', 'OS']);
    A.MyButton_SchirmClick();
  }
  A.sagen('#d Betrachten wir jetzt den unteren Teil des Einstellungs- fensters für den Schirm. ');   // ANPASSUNG, Original: '#d Betrachten wir jetzt den rechten Teil des Einstellungs- fensters für den Schirm. '
  A.sagen('#u Bei einem Realversuch würde man die Ergebnisse wohl in irgendeiner Form ausgeben, um sie archivieren ');
  A.sagen('und gege- benenfalls miteinander vergleichen zu können. ');
  A.sagen('#u In unserem virtuellen Labor lassen sich bis zu 3 Versuche "abfotografieren" und auf dem Schirm ');
  A.sagen('"einblenden". ');
};
LEHRGANG.lehrgang[92] = function (A) {   // Z. 639
  A.fragen('#d Wollen Sie die Handhabung dieses "Photoarchivs" jetzt ausprobieren? ');
};
LEHRGANG.lehrgang[93] = function (A) {   // Z. 642
  if (A.ja_nein) {
    A.sagen('#d Dann schalten Sie bitte die Quelle ein und warten, bis mindestens 1.000 Treffer registriert worden sind. ');
    A.sagen('#u Evtl. solltest Sie mit der Speed-Taste nachhelfen... ');
    A.soll_aktionen = new Set(['OST', 'OQS']);
    A.look_aktionen = new Set(['QZ']);
    A.soll.quelle_aktiv = true;
    A.soll.schirm_trefferzahl = 1000;
    A.soll.schirm_leer = false;
    A.schon_passiert(false);
  } else {
    A.lektion_erledigt('LSchirm');
    A.checked_angleichen();
    A.dialogposition = 99;
    A.sagen('#d In Ordnung, dann überspringen wir diese Beispiel... ');
  }
};
LEHRGANG.lehrgang[94] = function (A) {   // Z. 665
  A.sagen('#d Jetzt drücken Sie im Schirm-Fenster auf den 1. Fotoapparat. ');
  A.soll_aktionen = new Set(['OQS']);
  A.look_aktionen = new Set(['SF1']);
  A.soll.schirm_foto1 = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[95] = function (A) {   // Z. 674
  if (A.quelle.aktiv) {
    A.sagen('#d Warten sie ab, bis 5.000 Treffer registriert sind. ');
  } else {
    A.sagen('#d Bitte schalten Sie die Quelle an und warten ab, bis 5.000 Treffer registriert sind. ');
  }
  A.soll_aktionen = new Set(['OQS']);
  A.look_aktionen = new Set(['QZ']);
  A.soll.quelle_aktiv = true;
  A.soll.schirm_trefferzahl = 5000;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[96] = function (A) {   // Z. 686
  A.sagen('#d Aktivieren Sie jetzt das Kästchen "Fotostreifen" und drücken auf den 2. Fotoapparat...');
  A.soll_aktionen = new Set(['OQS']);
  A.look_aktionen = new Set(['SF2', 'SF']);
  A.soll.schirm_foto2 = true;
  A.soll.schirm_fotos = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[97] = function (A) {   // Z. 696
  A.sagen('#d Gut, das Prinzip dürfte klar geworden sein. ');
  A.sagen('#u #u Wenn Sie möchten, können Sie noch probieren, weitere Fotos zu schießen und zu löschen.');
  A.sagen('#u #u Ansonsten können wir auch weitermachen... ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.lehrgang[98] = function (A) {   // Z. 702
  A.sagen('#d Wenn Sie die Funktion "Legende" aktivieren, ');
  A.sagen('wird ein entsprechendes Fenster angezeigt, dem entnommen werden kann, bei welcher Versuchskonstellation ');
  A.sagen('die Aufnahmen gemacht worden sind. ');
  A.sagen('#u #u Schauen Sie das mal an... ');
  A.look_aktionen = new Set(['SF', 'SFL']);
  A.soll.schirm_fotos = true;
  A.soll.schirm_legende = true;
};
LEHRGANG.lehrgang[99] = function (A) {   // Z. 711
  A.sagen('#d Damit kennen Sie nun alle Schirmfunktionen!');
  A.sagen('#u #u Bitte deaktivieren Sie die Legende jetzt und blenden die Fotostreifen aus - sie würde momentan nur stören...');
  A.soll_aktionen = new Set(['OSFL', 'OSF']);
  A.look_aktionen = new Set(['SF']);
  A.soll.schirm_fotos = false;
};
LEHRGANG.lehrgang[100] = function (A) {   // Z. 718
  if (A.quelle.aktiv) {
    A.soll.quelle_aktiv = false;
    A.soll_aktionen = new Set(['O', 'QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  A.sagen('#d Wenn ich Sie bis hierher leiten durfte, sollten Sie jetzt mit allen ');
  A.sagen('Labor-Komponenten vertraut sein, ');
  A.sagen('und Sie können nun mit dem "Experimentieren" beginnen. ');
  A.sagen('#u #u (An dieser Stelle können Sie sich durch einen Blick in Menüpunkt Lehrgang/Labor ');
  A.sagen('darüber informieren, wie weit das Thema Labor mit seinen Unterpunkten nun "abgehakt" ist.) ');
  A.lektion_erledigt('LSchirm');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[101] = function (A) {   // Z. 735
  if ((A.lampe_unterdrueckt() === false)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Wir betrachten zunächst klassische Teilchen: Bitte wählen Sie als Quelle die Spraydose (Teilchentyp: Farbspray). ');
  A.sagen('#u Die Blende verwenden Sie als Einfachspalt (nur Spalt 1 offen) mit Spaltbreite 11 mm und Spaltabstand 19 mm.');
  A.sagen('#u Am Schirm sollte der theoretische Verlauf eingeblendet und die 1-fache Vergrößerung aktiviert sein.');
  A.soll_aktionen = new Set(['OSA', 'OQ', 'OB', 'OS']);
  A.look_aktionen = new Set(['QT', 'B1', 'B2', 'BA', 'BB', 'ST', 'SZ', 'SAL']);
  A.soll.quelle_teiltyp = 'Farbspray';
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = false;
  A.soll.blende_sa = 19;
  A.soll.blende_sb = 11;
  A.soll.schirm_theo = true;
  A.soll.schirm_zoomfaktor = 1;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(true);
};
LEHRGANG.lehrgang[102] = function (A) {   // Z. 756
  A.sagen('#d Wie zu erwarten war, zeigt der theoretische Intensitätsverlauf ein relativ scharfes ');
  A.sagen('Maximum hinter Spalt 1. ');
  if (! A.schirm.anzeige_auswert) {
    A.sagen('#u Versuchsweise können Sie auch die Schirmoption "Aus- wertung" aktivieren.');
  }
  A.sagen('#u Schließt man Spalt 1 und öffnet dadurch Spalt 2 so erhält man natürlich ein entsprechendes Bild. ');
  A.soll_aktionen = new Set(['OB1', 'OB2', 'OSA']);
  A.look_aktionen = new Set(['B1', 'B2', 'ST']);
  A.soll.blende_s1 = false;
  A.soll.blende_s2 = true;
  A.soll.schirm_theo = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[103] = function (A) {   // Z. 769
  A.sagen('#d Sind beide Spalte geöffnet, so ergibt sich die additive Über- lagerung der Einzelspaltverteilungen. ');
  A.sagen('#u #u Bitte probieren Sie das noch aus... ');
  if (A.schirm.anzeige_auswert) {
    A.sagen('#u #u Schalten Sie anschließend bitte die Auswertungsoption aus.');
  }
  A.soll_aktionen = new Set(['OB1', 'OB2']);
  A.look_aktionen = new Set(['B1', 'B2', 'SA', 'ST']);
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.schirm_theo = true;
  A.soll.schirm_auswert = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[104] = function (A) {   // Z. 783
  A.sagen('#d Um die Praxis nicht zu vernachlässigen, sollten Sie den Versuch ');
  A.sagen('jetzt auch anlaufen lassen. #u Bitte starten Sie die Quelle, erzeugen (evtl. mit SPEED) ');
  A.sagen('gut 8.000 Treffer und schalten die Quelle dann wieder aus. ');
  A.soll_aktionen = new Set(['OST', 'OSFL', 'OSF', 'OQS']);
  A.look_aktionen = new Set(['QS', 'QZ']);
  A.soll.quelle_aktiv = false;
  A.soll.schirm_trefferzahl = 7900;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[105] = function (A) {   // Z. 794
  A.sagen('#d Man stellt auch jetzt fest, daß die Färbung jeweils direkt hinter den beiden Spalten am ');
  A.sagen('intensivsten ist. #u Durch "Streueffekte" an den Spaltkanten verwischt sich aber ');
  A.sagen('der Übergang in den zu erwartenden "geometrischen Schatten".');
  A.sagen('#u (Beim Blick auf die Apparatur von oben wird dieser Effekt besonders deutlich.)');
  A.soll_aktionen = new Set(['OSA']);
  A.look_aktionen = new Set([]);
};
LEHRGANG.lehrgang[106] = function (A) {   // Z. 802
  A.sagen('#d Dieser Versuch läßt sich mit Karton und Farbspray leicht realisieren. ');
  A.sagen('#u Da das Ergebnis aber den Alltagserfahrungen und damit den Erwartungen entspricht, kann ');
  A.sagen('man auf die reale Durchführung wohl verzichten und sich statt dessen hier im virtuellen Labor ');
  A.sagen('den Quantenteilchen widmen. ');
  A.soll_aktionen = new Set(['OST', 'OSA']);
  A.lektion_erledigt('LKlassischeTeilchen');
  A.checked_angleichen();
  A.dialogposition = 110;
};
LEHRGANG.lehrgang[111] = function (A) {   // Z. 813
  if ((A.lampe_unterdrueckt() === false)) {
    A.lampe_unterdruecken_click();
  }
  if (A.quelle.aktiv) {
    A.look_aktionen = new Set(['QS']);
    A.soll_aktionen = new Set(['QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  A.sagen('#d Erstmals gelang die praktische Durchführung des quanten- mechanischen Doppelspaltversuches im ');
  A.sagen('Jahre 1960. #u Der in Tübingen arbeitende Professor Claus Jönsson verwen- dete damals ');
  A.sagen('Elektronen, deren elektrische Ladung allerdings Coulombkräfte verursacht. Um die damit verbundenen ');
  A.sagen('stören- den Einflüsse zu minimieren, kamen hochenergetische 50keV-Elektronen ');
  A.sagen('zum Einsatz. ');
  A.look_aktionen = new Set(['SAL', 'OQT', 'OQE']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[112] = function (A) {   // Z. 832
  A.sagen('#d Die Entwicklung eines Verfahrens zur Herstellung von Feinspalten, die von dem verwendeten ');
  A.sagen('Elektronenstrahl noch gleichmäßig "ausgeleuchtet" werden können, war eine wesentliche Aufgabe der ');
  A.sagen('Experimentatoren. ');
  A.fragen('#u #u Soll ich dazu mehr erzählen? ');
};
LEHRGANG.lehrgang[113] = function (A) {   // Z. 838
  if (A.ja_nein) {
    A.sagen('#d Ein ganz wesentliches Problem bei der Herstellung der benötigten Spaltanordnungen war ');
    A.sagen('die Tatsache, daß es keine für Elektronen "durchsichtigen" Substanzen gibt. Man benötigt ');
    A.sagen('also materiefreie und damit freitragende Spalte. ');
    A.sagen('#u #u Hierzu auszugsweise der Originaltext von Jönsson: (Zeitschrift für Physik 161, 454-474 (1961))');
  } else {
    A.dialogposition = 118;
    A.sagen('#d In Ordnung, dann können wir gleich weitermachen...');
    A.sagen('#u #u Stellen Sie bitte einen Einfachspalt (nur Spalt 1 offen) her. ');
    A.soll_aktionen = new Set(['OB']);
    A.look_aktionen = new Set(['B1', 'B2']);
    A.soll.blende_s1 = true;
    A.soll.blende_s2 = false;
    A.schon_passiert(false);
  }
};
LEHRGANG.lehrgang[114] = function (A) {   // Z. 860
  A.sagen('#d "Es [das Verfahren] beruht darauf, daß an der Auftreffstelle eines Elektronenstrahls ');
  A.sagen('infolge der Anwesenheit von Fettdämpfen eine Kohlenwasserstoff-Polymerisatschicht ');
  A.sagen('entsteht, die sich unter anderem durch eine weitgehende chemische Unangreifbarkeit und eine sehr geringe elektrische Leitfähigkeit auszeichnet. ');
  A.sagen('Diese Eigenschaften werden hier in folgender Weise ausgenutzt: "');
};
LEHRGANG.lehrgang[115] = function (A) {   // Z. 866
  A.sagen('#d "Eine Glasplatte, die als vorläufiger Träger dient, wird im Hochvakuum mit einer dünnen ');
  A.sagen('Silberschicht bedampft, um sie elektrisch leitend zu machen. Auf die Silberschicht werden ');
  A.sagen('mit einem darauf eingerichteten Elektronenstrahlge- rät Kohlenwasserstoff-Polymerisatstreifen ');
  A.sagen('gedruckt, deren Zahl, Breite, Länge und Abstand sich nach der gewünsch- ten Zahl, Breite, Länge ');
  A.sagen('und Abstand der Spalte richten [...]"');
};
LEHRGANG.lehrgang[116] = function (A) {   // Z. 873
  A.sagen('#d "Die so präparierte Glasplatte wird anschließend in einem elektrolytischen Bad mit einer ');
  A.sagen('Kupferschicht versehen, wobei die durch die Polymerisatschicht abgedeckten Stellen der ');
  A.sagen('Silberschicht von Kupfer frei bleiben und damit in der aufwachsenden Kupferschicht Spalte ');
  A.sagen('entstehen. "');
};
LEHRGANG.lehrgang[117] = function (A) {   // Z. 879
  A.sagen('#d "Beim mechanischen Abheben der Kupferfolie von der Glasunterlage bleiben an den Stellen ');
  A.sagen('der Spalte unter gewissen Bedingungen sowohl die Silberschicht als auch die Polymerisatschicht auf der Glasunterlage ');
  A.sagen('zurück, so daß man auf diese Weise eine Kupferfolie mit materiefreien Spalten erhält."');
};
LEHRGANG.lehrgang[118] = function (A) {   // Z. 885
  A.sagen('#d Der Originaltext spricht anschließend noch ausführlich aufgetretene Probleme und Grenzen ');
  A.sagen('des Verfahrens an - hier soll diese prinzipielle Darstellung jedoch genügen. ');
  A.sagen('#u #u Bitte stellen Sie jetzt einen Einfachspalt (nur Spalt 1 offen) her. ');
  A.soll_aktionen = new Set(['OB']);
  A.look_aktionen = new Set(['B1', 'B2']);
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[119] = function (A) {   // Z. 896
  A.sagen('#d Jönsson und seine Mitarbeiter verwendeten also 50 keV Elektronen und Spalte mit Spaltbreite 500 nm ');
  A.sagen('und 2000 nm Spaltabstand. ');
  A.sagen('#u Am Schirm sollte die theoretische Verteilung ohne Auswertung bei 10.000-facher Vergrößerung gewählt sein. #u ');
  A.soll_aktionen = new Set(['OB', 'OQ', 'OS']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BA', 'BB', 'ST', 'SA', 'SZ']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = false;
  A.soll.blende_sb = 500;
  A.soll.blende_sa = 2000;
  A.soll.schirm_theo = true;
  A.soll.schirm_auswert = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.schon_passiert(true);
};
LEHRGANG.lehrgang[120] = function (A) {   // Z. 916
  A.sagen('#d Die Verteilung sieht aus wie im klassischen Fall: ');
  A.sagen('Ein relativ scharfes Maximum, aufgrund der Spaltmaße diesmal zentral hinter den Spalten. #u ');
  A.fragen('#u Können Sie das bestätigen? ');
};
LEHRGANG.lehrgang[121] = function (A) {   // Z. 921
  if (A.ja_nein) {
    A.sagen('#d Gut, das wollte ich hören. ');
    A.dialogposition = 130;
  } else {
    A.sagen('#d Ich nehme an, Sie haben die schwachen Nebenmaxima links und rechts des zentralen ');
    A.sagen('Hauptmaximums entdeckt. ');
    A.sagen('Auf diesen Effekt wollte ich an dieser Stelle eigentlich noch nicht eingehen, wenn ');
    A.sagen('Sie aber darauf bestehen, kann ich versuchen, schon jetzt eine Erklärung zu liefern. ');
    A.fragen('#u Wollen Sie noch warten, bis sich der Effekt quasi von selbst erklärt? ');
  }
};
LEHRGANG.lehrgang[122] = function (A) {   // Z. 936
  if (A.ja_nein) {
    A.sagen('#d Da bin ich Ihnen dankbar!  ');
    A.sagen('#u #u Sie werden sehen, daß Sie nicht lange auf eine Erklärung warten müssen. ');
    A.dialogposition = 130;
  } else {
    A.sagen('#d Ein Hauptmaximum und schwache Nebenmaxima - diese Erscheinung erinnert stark ');
    A.sagen('an die Intensitätsverteilung von Licht hinter einem Einfachspalt. ');
    A.sagen('Diese Versuche sollten vom Optik-Physikunterricht her bekannt sein. Dort wurden ');
    A.sagen('die auftretenden Beugungs- und Interferenzeffekte am Einfach- und Doppelspalt bzw. ');
    A.sagen('am Gitter durch die Wellennatur des Lichtes erklärt. ');
  }
};
LEHRGANG.lehrgang[123] = function (A) {   // Z. 952
  A.sagen('#d Aber wie kann diese Beugungserscheinung bei Elektronen gedeutet werden? ');
  A.sagen('#u Der klassisch denkende Mensch wird sich zunächst weigern im Zusammenhang mit teilchenhaften ');
  A.sagen('Objekten wie Elektro- nen auf wellentheoretische Erklärungen zurückzugreifen. ');
  A.fragen('#u Ist diese Erklärung aber wirklich so weit hergeholt? ');
};
LEHRGANG.lehrgang[124] = function (A) {   // Z. 958
  if (A.ja_nein) {
    A.sagen('#d Soweit auch wieder nicht: ');
  } else {
    A.sagen('#d Stimmt tatsächlich: ');
  }
  A.sagen('#u Obwohl seit Youngs Interferenzversuchen im Jahre 1802 niemand dem Licht ernsthaft ');
  A.sagen('seine Wellennatur absprechen wird, gibt es eine Reihe von Phänomenen, die nur erklärbar sind, ');
  A.sagen('wenn man teilchenhafte Lichtquanten, die sogenannten Photonen, zugrunde legt. ');
};
LEHRGANG.lehrgang[125] = function (A) {   // Z. 967
  A.sagen('#d Einstein legte im Jahr 1905 den Grundstein zu dieser Erkenntnis, ');
  A.sagen('indem er unter Annahme von Lichtquanten eine elegante Erklärung des Photoeffektes lieferte. ');
  A.sagen('Dennoch begann er schon sehr früh damit, sein Unbehagen über die erkenntnistheoretischen ');
  A.sagen('Schwierigkeiten im Zusammenhang mit diesem "Welle-Teilchen-Dualismus" zu formulieren. ');
};
LEHRGANG.lehrgang[126] = function (A) {   // Z. 973
  A.sagen('#d Obwohl also dieser Dualismus schon bei Licht keineswegs unumstritten war, machte 1924 der ');
  A.sagen('französische Physiker deBroglie im Rahmen seiner Dissertation ');
  A.sagen('den kühnen Ansatz, umgekehrt den bisher klassisch ');
  A.sagen('verstandenen Objekten eine Wellenlänge zuzuschreiben. ');
  A.sagen('#u Der Versuch hatte so durchschlagenden Erfolg, daß deBroglie 1929 mit dem Nobelpreis ausgezeichnet wurde. ');
};
LEHRGANG.lehrgang[127] = function (A) {   // Z. 980
  A.sagen('#d Wir dürfen und müssen also davon ausgehen, daß materiebehafteten Teilchen eine Wellenlänge ');
  A.sagen('zugeschrieben werden kann. Sie wird nach Ihrem Entdecker als deBroglie-Wellenlänge bezeichnet. ');
  A.sagen('#u Diese Wellenlänge ist indirekt proportional zum Impuls der Teilchen; die Proportionalitätskonstante ');
  A.sagen('ist das evtl. bekannte Plancksche Wirkungsquant h. (lambda=h/p) ');
};
LEHRGANG.lehrgang[128] = function (A) {   // Z. 986
  A.sagen('#d Eindrucksvoll läßt sich die daraus resultierende Beugungs- und Interferenzfähigkeit von Elektronen auch ');
  A.sagen('im Schulversuch demonstrieren - die hierfür benötigte Elektronenbeugungs- röhre sollte in jeder ');
  A.sagen('Physiksammlung vorhanden sein. ');
  A.sagen('#u Die hier (am Schirm) auftretenden schwachen Nebenmaxima sind also eine Beugungserscheinung. ');
};
LEHRGANG.lehrgang[129] = function (A) {   // Z. 992
  A.sagen('#d Wenn aber die Intensitätsverteilung am Einfachspalt schon den wellentheoretischen Erwartungen ');
  A.sagen('entspricht, wie werden sich Elektronen dann am Doppelspalt verhalten? ');
  A.sagen('#u #u Bitte öffnen Sie den zweiten Spalt... ');
  A.soll_aktionen = new Set(['OB', 'OQ', 'OS']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BA', 'BB', 'ST', 'SA', 'SZ']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 500;
  A.soll.blende_sa = 2000;
  A.soll.schirm_theo = true;
  A.soll.schirm_auswert = false;
  A.soll.schirm_zoomfaktor = 10000;
  if (A.soll.schirm_theo !== A.schirm.anzeige_theo) {
    A.soll_plus(['ST']);
    A.sagen('#u (Bitte blenden Sie den theo. Verlauf ein...)');
  }
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[130] = function (A) {   // Z. 1017
  A.sagen('#d Wie nicht anders zu erwarten war, zeigt sich ein deutliches Interferenzmuster. ');
  A.sagen('');
  A.sagen('');
  A.dialogposition = 140;
};
LEHRGANG.lehrgang[131] = function (A) {   // Z. 1025
  A.sagen('#d Was erwarten Sie, wenn nun auch der zweite Spalt geöffnet wird? ');
  A.fragen('#u #u Analog zum Versuch mit klassischen Teilchen eine Überlagerung zweier zentraler Maxima zu einem großen Maximum? ');
};
LEHRGANG.lehrgang[132] = function (A) {   // Z. 1029
  if (A.ja_nein) {
    A.sagen('#d Damit befinden Sie sich in guter Gesellschaft mit vielen namhaften Wissenschaftlern ');
    A.sagen('Anfang unseres Jahrhunderts. ');
    A.sagen('#u #u Trotzdem sollten Sie das mal überprüfen. #u #u Bitte öffnen Sie jetzt beide Spalte. #u ');
  } else {
    A.sagen('#d Nein? Sie würden also einem Elektron ein grundsätzlich anderes Verhalten zuschreiben, ');
    A.sagen('als wir es beim klassischen Teilchen festgestellt haben? ');
    A.sagen('#u #u Gratulation, damit liegen Sie richtig!!! #u #u Bitte öffnen Sie beide Spalte. #u ');
  }
  A.soll_aktionen = new Set(['OB', 'OQ', 'OS']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BA', 'BB', 'ST', 'SA', 'SZ']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 500;
  A.soll.blende_sa = 2000;
  A.soll.schirm_theo = true;
  A.soll.schirm_auswert = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[133] = function (A) {   // Z. 1058
  A.sagen('#d Die entstehende Intensitätsverteilung erinnert stark an das Interferenzmuster von Licht hinter ');
  A.sagen('einem Doppelspalt. Interferenz ist aber ein typisches Wellenphänomen. ');
  A.sagen('#u #u Sind Sie mit der Theorie der "Materiewelle" ');
  A.fragen('nach deBroglie vertraut und erkennen hier einen weiteren Beleg für deren Richtigkeit?  ');
};
LEHRGANG.lehrgang[134] = function (A) {   // Z. 1064
  if (A.ja_nein) {
    A.sagen('#d Schön! ');
    A.sagen('Wenn Sie wollen, können Sie Ihre Kenntnisse zur Beugung am Doppelspalt auffrischen. ');
    A.sagen('#u Was passiert zum Beispiel, wenn die Spaltmaße variiert werden, oder sich die Energie der ');
    A.sagen('Teilchen und damit deren de-Broglie-Wellenlänge ändert? ');
    A.sagen('#u #u Probieren Sie doch mal das eine oder andere aus... ');
    A.soll_aktionen = new Set(['OSA', 'OST', 'OSZ', 'OBA', 'OBB', 'OB1', 'OB2', 'OQE', 'OQT', 'O']);
    A.dialogposition = 140;
  } else {
    A.sagen('#d Wie muß man diese Interferenzerscheinung bei Elektronen deuten? ');
    A.sagen('#u Der klassisch denkende Mensch wird sich zunächst weigern im Zusammenhang mit teilchenhaften ');
    A.sagen('Objekten wie Elektro- nen auf wellentheoretische Erklärungen zurückzugreifen. ');
    A.fragen('#u Ist diese Erklärung aber wirklich so weit hergeholt? ');
  }
};
LEHRGANG.lehrgang[135] = function (A) {   // Z. 1083
  if (A.ja_nein) {
    A.sagen('#d Nicht unbedingt: ');
  } else {
    A.sagen('#d Stimmt tatsächlich: ');
  }
  A.sagen('#u Obwohl seit Youngs Interferenzversuchen im Jahre 1802 niemand dem Licht ernsthaft ');
  A.sagen('seine Wellennatur absprechen wird, gibt es eine Reihe von Phänomenen, die nur erklärbar sind, ');
  A.sagen('wenn man teilchenhafte Lichtquanten, die sogenannten Photonen, zugrunde legt. ');
};
LEHRGANG.lehrgang[136] = function (A) {   // Z. 1093
  A.sagen('#d Einstein legte im Jahr 1905 den Grundstein zu dieser Erkenntnis, ');
  A.sagen('indem er unter Annahme von Lichtquanten eine elegante Erklärung des Photoeffektes lieferte. ');
  A.sagen('Dennoch begann er schon sehr früh damit, sein Unbehagen über die erkenntnistheoretischen ');
  A.sagen('Schwierigkeiten im Zusammenhang mit diesem "Welle-Teilchen-Dualismus" zu formulieren. ');
};
LEHRGANG.lehrgang[137] = function (A) {   // Z. 1099
  A.sagen('#d Obwohl dieser Dualismus schon bei Licht also keineswegs unumstritten war, machte 1924 der ');
  A.sagen('französische Physiker deBroglie im Rahmen seiner Doktorarbeit ');
  A.sagen('den kühnen Ansatz, umgekehrt den bisher klassisch ');
  A.sagen('verstandenen Objekten eine Wellenlänge zuzuschreiben. ');
  A.sagen('#u Der Versuch hatte so durchschlagenden Erfolg, daß deBroglie 1929 mit dem Nobelpreis ausgezeichnet wurde. ');
};
LEHRGANG.lehrgang[138] = function (A) {   // Z. 1106
  A.sagen('#d Wir dürfen und müssen also davon ausgehen, daß materie- behafteten Teilchen eine Wellenlänge ');
  A.sagen('zugeschrieben werden kann. Sie wird nach Ihrem Entdecker als deBroglie-Wellen- länge bezeichnet. ');
  A.sagen('#u Diese Wellenlänge ist indirekt proportional zum Impuls p der Teilchen; die Proportionalitätskonstante ');
  A.sagen('ist das evtl. bekann- te Plancksche Wirkungsquant h. (lambda=h/p) ');
};
LEHRGANG.lehrgang[139] = function (A) {   // Z. 1112
  A.sagen('#d Eindrucksvoll läßt sich die daraus resultierende Beugungs- und Interferenzfähigkeit von Elektronen auch ');
  A.sagen('im Schulver- such demonstrieren - die hierfür benötigte Elektronen- beugungsröhre sollte in jeder ');
  A.sagen('Physiksammlung vorhanden sein. ');
};
LEHRGANG.lehrgang[140] = function (A) {   // Z. 1117
  A.sagen('#d Die Intensitätsverteilung am Doppelspalt ist also ');
  A.sagen('wellen- theoretisch zu deuten.');
  A.sagen('#u Zur Erinnerung: An einem Punkt x entsteht ein Maximum, wenn der Wegunterschied von Spalt 1 bzw. ');
  A.sagen('Spalt 2 zu die- sem Punkt ein Vielfaches der Wellenlänge ist. #u Das so entstehende reine Interferenzbild ');
  A.sagen('wird von der Inten- sitätsverteilung des Einzelspaltes überlagert.');
  A.soll_aktionen = new Set(['OSA', 'OST']);
};
LEHRGANG.lehrgang[141] = function (A) {   // Z. 1127
  A.sagen('#d Nie aus den Augen verlieren sollte man, daß der blau eingeblendete Verlauf ');
  A.sagen('lediglich die zu erwartende Verteilung wiedergibt. ');
  A.sagen('Um die Praxis nicht zu kurz kommen zu lassen, sollten Sie den Versuch ');
  A.sagen('jetzt auch anlaufen lassen. #u Bitte starten Sie die Quelle, erzeugen (evtl. mit SPEED) ');
  A.sagen('gut 8.000 Treffer und schalten die Quelle dann wieder aus. ');
  A.soll_aktionen = new Set(['OST', 'OSFL', 'OSF', 'OQS']);
  A.look_aktionen = new Set(['QZ', 'QS']);
  A.soll.quelle_aktiv = false;
  A.soll.schirm_trefferzahl = 8000;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[142] = function (A) {   // Z. 1141
  A.sagen('#d Wie Sie sehen, werden einzelne Treffer registriert. #u Während die Punkte zunächst ');
  A.sagen('scheinbar wahllos über den ganzen Schirm verteilt sind, wird im weiteren Verlauf ');
  A.sagen('deutlich, daß ihre Dichte der Intensität der theoretischen Verteilung entspricht. ');
  A.sagen('#u Der theoretische Verlauf gibt also die Wahrscheinlichkeits- dichte für die Einzeltreffer an. ');
};
LEHRGANG.lehrgang[143] = function (A) {   // Z. 1147
  A.sagen('#d Man kann zusammenfassend feststellen, daß Quanten- objekten (z.B. Elektronen) eine impuls- und damit ');
  A.sagen('energie- abhängige Wellenlänge zugeschrieben werden muß. ');
  A.sagen('#u Ausgehend von dieser Wellenlänge lassen sich Quanten- objekte durch eine Wellenfunktion ');
  A.sagen('beschreiben. ');
};
LEHRGANG.lehrgang[144] = function (A) {   // Z. 1154
  A.sagen('#d Auch wenn mit diesen Wellenfunktionen wie mit klassischen Wellen gerechnet werden kann, ');
  A.sagen('sind sie keineswegs als Beschreibung eines klassischen Schwingungs- oder Wellenvorgangs ');
  A.sagen('zu deuten. Vielmehr handelt es sich hier um einen mathematischen Formalismus, der sämtliche ');
  A.sagen('Informationen über den Zustand eines Quantenobjekts enthält. ');
};
LEHRGANG.lehrgang[145] = function (A) {   // Z. 1160
  A.sagen('#d Weniger mißverständlich ist vielleicht der auch verwendete Begriff "Zustandsvektor". ');
  A.sagen('#u Der Zustand der Elektronen, der sich einstellt, wenn nur Spalt 1 geöffnet ist, wird ');
  A.sagen('also durch einen bestimmten Zustandsvektor charakterisiert. Analog beschreibt ein zweiter ');
  A.sagen('Zustandsvektor die Situation, wenn nur Spalt 2 offen ist. ');
};
LEHRGANG.lehrgang[146] = function (A) {   // Z. 1166
  A.sagen('#d Das Verhalten der Quantenobjekte beim Doppelspalt- experiment wird durch die ');
  A.sagen('Summe dieser beiden Zustandsvektoren charakterisiert, geht also durch Superposition aus ');
  A.sagen('den Einzelzuständen hervor. ');
};
LEHRGANG.lehrgang[147] = function (A) {   // Z. 1171
  A.sagen('#d Wichtig ist jedoch, daß erst das Betragsquadrat der Zu- standsvektoren die ');
  A.sagen('Wahrscheinlichkeitsdichte angibt, ein Teilchen am entsprechenden Ort zu finden. ');
  A.sagen('#u Eine vollständige Herleitung dieser Zusammenhänge ist nur mit Hilfe ');
  A.sagen('aufwendiger mathematischer Methoden möglich. Statt dessen möchte ich lediglich einige qualitative Argumen- te ');
  A.sagen('nennen: ');
  A.dialogposition = 150;
};
LEHRGANG.lehrgang[148] = function (A) {   // Z. 1179
  A.sagen('#d Zunächst könnte man sich versucht fühlen, die Interferenz in Analogie ');
  A.sagen('zur vollständigen Auslöschung bei Wasserwellen durch Aufeinandertreffen ');
  A.sagen('von Maxima und Minima zu erklä- ren. #u Da sich in der Quantenmechanik ');
  A.sagen('jedoch keine Materiewellen überlagern, versagt dieser Ansatz. ');
};
LEHRGANG.lehrgang[149] = function (A) {   // Z. 1185
  A.sagen('#d Statt dessen haben wir es mit Wahrscheinlichkeitsdichten ');
  A.sagen('für das Auffinden von Teilchen zu tun. Da Wahrscheinlichkei- ten aber stets größer oder ');
  A.sagen('gleich Null sind, kann destruktive Interferenz - wie bei Wasserwellen - nicht auftreten. ');
  A.sagen('#u Warum beobachtet man dann aber nicht lediglich konstruk- tive Addition der ');
  A.sagen('Wahrscheinlichkeitsdichten wie im klassi- schen Fall, sondern Interferenz? ');
};
LEHRGANG.lehrgang[151] = function (A) {   // Z. 1192
  A.sagen('#d Durch das Quadrieren der Wellenfunktionen ergibt sich zweierlei: Zum Einen ');
  A.sagen('erhalten wir nur noch Wahrscheinlich- keitsdichten größer oder gleich Null - was wir ');
  A.sagen('oben schon intuitiv vorausgesetzt hatten. ');
  A.sagen('#u Zum anderen ergeben sich beim Quadrieren von Summen Mischterme (vgl. Binomische Formeln), ');
  A.sagen('welche die Minima im Interferenzmuster mathematisch erklären. ');
};
LEHRGANG.lehrgang[152] = function (A) {   // Z. 1199
  A.sagen('#d Die Wellenfunktion liefert natürlich eine kontinuierliche Ver- teilung. Sie ');
  A.sagen('entspricht der hier im virtuellen Labor bei Bedarf eingeblendeten theoretischen Verteilung. ');
  A.sagen('#u Am Schirm kann man jetzt gut sehen, daß sich im Experi- ment das entsprechende ');
  A.sagen('Interferenzmuster erst aus vielen diskreten Einzeltreffern zusammensetzt. ');
  A.soll_aktionen = new Set(['OST', 'OSA']);
};
LEHRGANG.lehrgang[157] = function (A) {   // Z. 1212
  A.sagen('#d Mit Jönssons Versuchen war es also erstmals ');
  A.sagen('möglich, die theoretischen Vorhersagen der Quantenmechanik experimentell zu bestätigen. ');
};
LEHRGANG.lehrgang[158] = function (A) {   // Z. 1216
  A.sagen('#d Prinzipiell kennt die Quantenmechanik keine Grenze, ab der Objekte kein Wellenverhalten ');
  A.sagen('mehr zeigen. Für den Experimentalphysiker ist es somit eine faszinierende Herausforderung, ');
  A.sagen('Phänomene wie Beugung und Interferenz an immer größeren Objekten zu realisieren. ');
  A.sagen('#u Tatsächlich werden hier bis heute immer wieder neue Erfolge gemeldet... ');
  A.lektion_erledigt('LElektroneninterferenz');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[159] = function (A) {   // Z. 1225
  A.sagen('#d Ich kann Ihnen hier noch Versuche zur Neutroneninterferenz am Institut Laue-Langevin in Grenoble und zur ');
  A.sagen('Atominter- ferenz an der Uni Konstanz vorführen. Wenn Sie an weiteren Interferenzversuchen ');
  A.sagen('im Moment kein Interesse haben, würde ich Ihnen anhand des Elektronenversuchs einige extrem ');
  A.sagen('"unklassische" Eigenschaften von Quantenobjekten demonstrieren. ');
  A.fragen('Erst noch ein oder zwei Interferenzversuche? ');
};
LEHRGANG.lehrgang[160] = function (A) {   // Z. 1232
  if (A.ja_nein) {
    A.fragen('#d Möchten sie den Versuch zur Neutroneninterferenz nachstellen? ');
  } else {
    A.dialogposition = 200;
    A.sagen('#d In Ordnung, dann überspringen wir die weiteren Beispiele und Sie können sich gleich den ');
    A.sagen('wirklich interessanten Phänomenen der Quantenmechanik widmen... ');
  }
};
LEHRGANG.lehrgang[161] = function (A) {   // Z. 1244
  if (A.ja_nein) {
    A.sagen('#d Neutronen kommen in der Natur als Bestandteile von Atomkernen vor. ');
    A.sagen('Im Vergleich zum Elektron besitzt das Neutron eine ca. 2000-mal höhere Masse, was ');
    A.sagen('wegen lambda=h/mv prinzipiell eine geringere deBroglie-Wellenlänge zur Folge hat und damit ');
    A.sagen('noch feinere Spaltstrukturen bzw. noch ausgefeiltere Nachvergrößerungen nötig machen sollte. ');
  } else {
    A.sagen('#d Dann gehe ich davon aus, daß Sie an den Versuchen der Uni Konstanz zur Interferenzfähigkeit ');
    A.sagen('von ganzen Atomen interessiert sind. ');
    A.dialogposition = 170;
  }
};
LEHRGANG.lehrgang[162] = function (A) {   // Z. 1259
  if ((A.lampe_unterdrueckt() === false)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Wie schon erwähnt, war aber gerade die Herstellung der Feinspalte ein wesentliches ');
  A.sagen('Problem, mit dem Jönsson bei seinen Experimenten mit Elektronen zu kämpfen hatte. ');
  A.sagen('#u Erfreulicherweise kann man jedoch bei Neutronen vor allem dank ihrer elektrischen ');
  A.sagen('Neutralität mit deutlich geringeren kinetischen Energien bzw. Geschwindigkeiten arbeiten, ');
  A.sagen('als dies bei Elektronen nötig ist. ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[163] = function (A) {   // Z. 1270
  A.sagen('#d Tatsächlich wird die Geschwindigkeit der Neutronen, die in speziellen Reaktoren durch Kernspaltung ');
  A.sagen('freigesetzt werden, mit Hilfe geeigneter Verfahren von etwa 20.000 km/s auf ungefähr 200 m/s reduziert. ');
  A.sagen('Das entspricht einer kinetischen Energie von lediglich 200 µeV - im Gegensatz zu 50 keV beim ');
  A.sagen('Doppelspaltversuch mit Elektronen! ');
  A.soll_aktionen = new Set(['OQT', 'OQE']);
};
LEHRGANG.lehrgang[164] = function (A) {   // Z. 1277
  A.sagen('#d Auf diese Art ergibt sich trotz der höheren Masse eine deutlich größere deBroglie-Wellenlänge, ');
  A.sagen('als dies bei Elektronen der Fall war. Statt mit Spaltanordnungen im nm-Bereich hantieren zu müssen, ');
  A.sagen('können bei den Neutronenversuchen deswegen vergleichsweise einfach herstellbare Spaltstrukturen im ');
  A.sagen('µm-Bereich zum Einsatz kommen. ');
};
LEHRGANG.lehrgang[165] = function (A) {   // Z. 1283
  A.sagen('#d Zwei absorbierende Glasbacken im Abstand von 150 µm und dazwischen ein Bohrdraht von 104 µm ');
  A.sagen('Durchmesser fungieren hier als Doppelspalt - es ergibt sich somit eine Spaltbreite von 23 µm ');
  A.sagen('und ein Spaltabstand (Spaltmitte bis Spaltmitte) von 127 µm. ');
  A.soll_aktionen = new Set(['OBB', 'OBA']);
};
LEHRGANG.lehrgang[166] = function (A) {   // Z. 1289
  A.sagen('#d Damit Sie diesen Versuch bequem simulieren können, fasse ich nochmals zusammen: ');
  A.sagen('Neutronen mit einer Energie von 200 µeV, ein Doppelspalt mit ');
  A.sagen('23 µm Spaltbreite und 127 µm Spaltabstand. ');
  A.sagen('#u Die Schirmeinstellungen nehmen Sie bitte nach eigenem Geschmack vor... ');
  A.soll_aktionen = new Set(['O', 'OB', 'OQ', 'OS', 'OST', 'OSA', 'OSZ', 'OQS']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BA', 'BB']);
  A.soll.quelle_teiltyp = 'Neutron';
  A.soll.quelle_energie = 200;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 23;
  A.soll.blende_sa = 127;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[167] = function (A) {   // Z. 1307
  if ((A.schirm.anzeige_theo) && (A.schirm.zoomfaktor > 100) && (A.schirm.zoomfaktor < 100000)) {
    A.sagen('#d Soweit scheint das alles zu passen... ');
  } else {
    A.sagen('#d An den Schirmeinstellungen sollten Sie noch etwas feilen, aber sonst paßt´s! ');
  }
  A.sagen('#u #u Sie können jetzt nach Belieben mit den einzelnen Parametern spielen, ');
  A.sagen('evtl. mal die Quelle anschalten, vergleichende Fotos machen - ');
  A.sagen('und weiterklicken, wenn Sie genug gesehen haben. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.lehrgang[168] = function (A) {   // Z. 1319
  if (A.quelle.aktiv) {
    A.soll.quelle_aktiv = false;
    A.soll_aktionen = new Set(['O', 'QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  A.sagen('#d Soviel zum Thema Neutroneninterferenz. ');
  A.sagen('#u #u Auch wenn sich prinzipiell wenig Neues zeigen wird, ');
  A.sagen('möchte ich Ihnen noch die relativ aktuellen Experimente zur Atominterferenz ans Herz legen. ');
  A.fragen('#u #u Wollen Sie sich das ansehen? ');
  A.soll_aktionen = new Set([]);
  A.lektion_erledigt('LNeutroneninterferenz');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[169] = function (A) {   // Z. 1334
  if (A.ja_nein) {
    A.sagen('#d Bis Anfang der 90er Jahre wurde das quantenmechanische Doppelspaltexperiment lediglich ');
    A.sagen('mit Elementarteilchen (Elektronen und Neutronen) durchgeführt. ');
    A.sagen('#u Neben der Herausforderung, diese Versuche nun auch für größere Teilchen durchzuführen, ');
    A.sagen('sprechen eine Reihe von experimentellen Gründen für die Verwendung von Atomen: ');
    A.dialogposition = 170;
  } else {
    A.dialogposition = 200;
    A.sagen('#d In Ordnung, dann überspringen wir den Versuch aus Konstanz und Sie können sich gleich den ');
    A.sagen('wirklich interessanten Phänomenen der Quantenmechanik widmen... ');
  }
};
LEHRGANG.lehrgang[171] = function (A) {   // Z. 1353
  if ((A.lampe_unterdrueckt() === false)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Die von Jönsson Anfang der 60er Jahre verwendeten Elektronen lassen sich zwar ohne großen ');
  A.sagen('Aufwand erzeugen, sind aber aufgrund ihrer elektrischen Ladung störenden Coulomb-Wechselwirkungen ');
  A.sagen('ausgesetzt. ');
  A.sagen('#u Neutronen bieten zwar den Vorteil elektrischer Neutralität, als Neutronenquelle kommen ');
  A.sagen('aber nur große Forschungsreaktoren in Frage. ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[172] = function (A) {   // Z. 1365
  A.sagen('#d Atomstrahlen hoher Intensität sind dagegen in kompakten Apparaturen herstellbar und ');
  A.sagen('zeichnen sich zusätzlich durch ihre fehlende elektrische Ladung aus. ');
  A.sagen('#u 1991 gelang es einem Forscherteam der Universität Konstanz erstmals, die Interferenzfähigkeit ');
  A.sagen('von Helium- atomen zu demonstrieren - mit verhältnismäßig geringem apparativen Aufwand. ');
};
LEHRGANG.lehrgang[173] = function (A) {   // Z. 1371
  A.sagen('#d Mit Hilfe einer Überschall-Gasexpansion wird ein intensiver Strahl von Heliumatomen ');
  A.sagen('erzeugt, der sich durch eine relativ schmale Geschwindigkeitsverteilung auszeichnet. ');
  A.sagen('#u Über die Ausgangstemperatur des Heliumgases läßt sich die Energie bzw. ');
  A.sagen('die Endgeschwindigkeit der Atome und damit deren deBroglie-Wellenlänge beeinflussen. ');
};
LEHRGANG.lehrgang[174] = function (A) {   // Z. 1377
  A.sagen('#d Durch Elektronenstöße werden die Atome in einen ange- regten Zustand versetzt, was ');
  A.sagen('anschließend einen sehr empfindlichen Nachweis ermöglicht. ');
  A.sagen('#u Wieder erweisen sich aufgrund der ');
  A.sagen('relativ großen deBroglie- Wellenlänge Spaltstrukturen im µm-Bereich als ausreichend ');
  A.sagen('und zweckmäßig. Dünne Goldfolien mit entsprechend dimensionierten Schlitzen finden hier Verwendung. ');
};
LEHRGANG.lehrgang[175] = function (A) {   // Z. 1384
  A.sagen('#d Als Schirm kommt ebenfalls eine Goldfolie zum Einsatz, an die die auftreffenden Atome ihre ');
  A.sagen('Anregungsenergie abgeben. ');
  A.sagen('Diese Energie wird spaltenweise gemessen - in Schritten von 1,88 µm wird der Schirm ');
  A.sagen('bei laufendem Versuch von einem geeignetem Nachweissystem abgefahren. Das entstehende "Bild" ');
  A.sagen('entspricht unserer Schirmanzeige bei aktivierter Auswertung. ');
  A.soll_aktionen = new Set(['O', 'OB', 'OQ', 'OS', 'OQS', 'OST', 'OSA', 'OSZ']);
};
LEHRGANG.lehrgang[176] = function (A) {   // Z. 1392
  A.sagen('#d Wird das He-Gas mit flüssigem Stickstoff gekühlt, ergibt sich eine Energie von ca. 20 meV, ');
  A.sagen('verwendet wird ein Doppelspalt mit 1 µm Spaltbreite und 8 µm Spaltabstand. ');
  A.sagen('#u Die Schirmeinstellungen nehmen Sie bitte wieder nach Geschmack vor. ');
  A.soll_aktionen = new Set(['O', 'OB', 'OQ', 'OS', 'OST', 'OSA', 'OSZ', 'OSF', 'OSL']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BA', 'BB']);
  A.soll.quelle_teiltyp = 'Helium';
  A.soll.quelle_energie = 20;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 1;
  A.soll.blende_sa = 8;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[177] = function (A) {   // Z. 1408
  if ((A.schirm.anzeige_theo) && (A.schirm.zoomfaktor > 100) && (A.schirm.zoomfaktor < 100000)) {
    A.sagen('#d Soweit scheint alles korrekt eingestellt zu sein... ');
  } else {
    A.sagen('#d An den Schirmeinstellungen sollten Sie noch etwas feilen, aber sonst paßt´s! ');
  }
  A.sagen('#u #u Sie können wieder mit diesem Versuch experimentieren ');
  A.sagen('und weiterklicken, wenn Sie genug gesehen haben. ');
  A.soll_aktionen = new Set(['O', 'frei']);
  A.lektion_erledigt('LAtominterferenz');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[178] = function (A) {   // Z. 1422
  if (A.quelle.aktiv) {
    A.soll_aktionen = new Set(['O', 'QS']);
    A.Form.Q.SpeedButton_AnAusClick();
  }
  A.sagen('#d Wie Sie gesehen ');
  A.sagen('haben, ermöglicht unsere Quelle noch Versuche mit diversen weiteren Objekten. ');
  A.sagen('#u An den entsprechenden Realexperimenten wird bis heute gearbeitet. So wurde beispielsweise erst 1995 aus ');
  A.sagen('Amerika der Nachweis von Interferenz mit Na-Molekülen gemeldet. ');
  A.soll_aktionen = new Set(['OQ']);
};
LEHRGANG.lehrgang[179] = function (A) {   // Z. 1433
  A.sagen('#d Hier im virtuellen Labor können Sie Ihrem Forscherdrang problemlos nachgehen und ');
  A.sagen('mit allen zur Verfügung stehenden Objekten experimentieren.  ');
  A.sagen('#u Sie sollten dabei aber nicht die Tatsache aus den Augen verlieren, daß ');
  A.sagen('die experimentelle Wirklichkeit leider bei Weitem nicht so anschaulich und greifbar ');
  A.sagen('ist, wie sie unser vereinfachendes Modellabor darstellt. ');
  A.soll_aktionen = new Set(['frei']);
};
LEHRGANG.lehrgang[180] = function (A) {   // Z. 1441
  A.sagen('#d Daß die Teilchenerzeugung nicht immer in einem kleinen Kasten geschieht, wird ');
  A.sagen('mit Blick auf die Neutronenversuche klar (Reaktoren). ');
  A.sagen('Statt (be)greifbarer mechanischer Spaltblenden werden z.B. teilweise "Lichtspalte" ');
  A.sagen('aus Laserstrahlen verwendet, und der klassische Schirm muß normalerweise Detektoren ');
  A.sagen('weichen, deren Meßergebnisse direkt am Computer weiterverarbeitet werden. ');
};
LEHRGANG.lehrgang[181] = function (A) {   // Z. 1448
  A.sagen('#d Trotzdem wird das Grundprinzip all dieser Versuchen korrekt ');
  A.sagen('wiedergegeben: Teilchen werden an einem Ort emittiert und an einer ');
  A.sagen('anderen Stelle registriert. Dazwischen befindet sich eine Apparatur, die ');
  A.sagen('klassisch betrachtet auf zwei verschie- denen Wegen passiert werden kann. ');
};
LEHRGANG.lehrgang[182] = function (A) {   // Z. 1454
  A.sagen('#d Daß bei diesen Versuchen neben der erkannten Interferenzfähigkeit ');
  A.sagen('der Quantenobjekte noch merkwürdige Effekte auftreten, die den ');
  A.sagen('führenden Wissenschaftlern in der ersten Hälfte unseres Jahrhunderts ');
  A.sagen('reichlich Kopfzerbrechen bereitet haben, darf ich Ihnen jetzt demonstrieren. ');
  A.dialogposition = 200;
};
LEHRGANG.lehrgang[201] = function (A) {   // Z. 1462
  if ((A.lampe_unterdrueckt() === false)) {
    A.lampe_unterdruecken_click();
  }
  A.reset_fuer_lehrgang();
  A.sagen('#d Bitte stellen Sie zunächst einen Doppelspalt für 50 keV Elektronen mit ');
  A.sagen('Spaltbreite 200 nm und Spaltabstand 400 nm her. ');
  A.sagen('#u Am Schirm wählen Sie bitte die 10.000-fache Vergrößerung. ');
  A.soll_aktionen = new Set(['OQ', 'OB', 'OS', 'OST', 'OSA']);
  A.look_aktionen = new Set(['QE', 'QT', 'B1', 'B2', 'BB', 'BA', 'SZ', 'SAL', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.lampe_aktiv = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[202] = function (A) {   // Z. 1484
  A.sagen('#d Sehr gut! #u #u Jetzt aktivieren Sie bitte die Quelle und erzeugen gut 10.000 Treffer. ');
  A.soll_aktionen = new Set(['OST', 'OQS']);
  A.look_aktionen = new Set(['QZ']);
  A.soll.schirm_trefferzahl = 10000;
  A.soll.schirm_leer = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[203] = function (A) {   // Z. 1494
  A.sagen('#d Gut, das reicht! Sie erkennen deutlich das bekannte Interferenzbild. ');
  if (A.quelle.aktiv) {
    A.sagen('#u Bitte schalten Sie die Quelle jetzt aus und ');
    A.sagen('belichten Fotostreifen 1. Sie müssen das Archiv momentan noch nicht ');
  } else {
    A.sagen('#u Bitte belichten Sie nun Fotostreifen 1. Sie müssen das Archiv momentan noch nicht ');
  }
  A.sagen('einblenden - schaden würde es aber auch nicht. ');
  A.soll_aktionen = new Set(['OSF', 'OSFL']);
  A.look_aktionen = new Set(['SF1', 'QS']);
  A.soll.quelle_aktiv = false;
  A.soll.schirm_foto1 = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[204] = function (A) {   // Z. 1513
  A.sagen('#d Mit Blick auf die demonstrierten Interferenzerscheinungen gerät man leicht in ');
  A.sagen('Versuchung, Quantenobjekten ein Verhalten gemäß der klassischen Wellentheorie ');
  A.sagen('zuzu- schreiben - Quantenobjekte also quasi als Wellenerschei- nung aufzufassen. ');
  A.soll_aktionen = new Set(['O', 'OSF']);
};
LEHRGANG.lehrgang[205] = function (A) {   // Z. 1519
  A.sagen('#d Wenn dem so wäre, müßte im Versuch aber eine kontinuierliche Verteilung ');
  A.sagen('entstehen - vergleichbar mit dem blau einblendbaren theoretischen Verlauf. ');
  A.sagen('Das entstehende (Interferenz-)Bild müßte sofort in seiner endgültigen Form ');
  A.sagen('erkennbar sein und während des Versuchs lediglich an Intensität gewinnen. ');
  A.soll_aktionen = new Set(['OST']);
};
LEHRGANG.lehrgang[206] = function (A) {   // Z. 1526
  A.sagen('#d Tatsächlich setzt es sich in unserem virtuellen Labor und auch im Realversuch ');
  A.sagen('aber aus diskreten "Flecken" zusammen. #u Erst eine große Anzahl von Einzelereignissen ');
  A.sagen('liefert die wellentheoretische Struktur des Beugungsmusters. Allein mit Hilfe ');
  A.sagen('der klassischen Wellenlehre ist dieses Verhalten nicht erklärbar. ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[207] = function (A) {   // Z. 1533
  A.sagen('#d Quantenobjekte verhalten sich also weder wie klassische Teilchen noch wie ');
  A.sagen('klassische Wellen. #u Vielmehr scheint es sich - wie schon angedeutet - um teilchenhafte Objekte zu ');
  A.sagen('handeln, deren Aufenthaltswahr- scheinlichkeit durch eine Wellenfunktion gegeben ist, ');
  A.sagen('die ihrerseits tatsächlich der klassischen Wellenlehre gehorcht. ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[208] = function (A) {   // Z. 1540
  A.sagen('#d Lassen Sie uns diese Beschreibung anhand des Doppel- spaltes etwas näher ');
  A.sagen('untersuchen: #u Wenn es sich bei Quantenobjekten tatsächlich um teilchenhafte ');
  A.sagen('Objekte handelt, so muß man - den Erfahrungen mit klassischen Teilchen folgend - ');
  A.sagen('davon ausgehen, daß ungefähr die Hälfte der Teilchen Spalt 1, die andere Hälfte Spalt 2 passiert hat. ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[209] = function (A) {   // Z. 1547
  A.sagen('#d Hier geht es lediglich um eine statistische Betrachtung - wir wollen ');
  A.sagen('momentan keine Aussage darüber machen, welchen Weg ein ');
  A.sagen('bestimmtes Teilchen genommen hat. ');
  A.sagen('#u #u Das Interferenzmuster auf dem Schirm setzt sich dann aus den Beiträgen ');
  A.sagen('beider Spalte zusammen. ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[210] = function (A) {   // Z. 1555
  A.sagen('#d Wenn jedes Teilchen also einen bestimmten Spalt passiert, so ');
  A.sagen('sollte es prinzipiell keinen Unterschied machen, wenn man die Gesamtheit der Teilchen so ');
  A.sagen('in zwei Gruppen - man spricht auch von Teilensembles - sortiert, daß zuerst alle Teilchen den Doppelspalt passieren, die ');
  A.sagen('Spalt 1 benutzen, und erst danach jene, die durch Spalt 2 gehen.');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[211] = function (A) {   // Z. 1562
  A.sagen('#d Betrachten wir ein Teilchen, welches Spalt 1 passiert: ');
  A.sagen('Klassisch gesehen kann diesen Teilchen nicht davon beeinflußt werden, ob Spalt 2 offen oder geschlossen ist.');
  A.sagen('#u Unter dieser Voraussetzung - man bezeichnet sie auch als Lokalitätsannahme - ');
  A.sagen('läßt sich das Experiment simulieren: ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[212] = function (A) {   // Z. 1569
  A.sagen('#d Statt die Teilchen tatsächlich zu sortieren, können wir im ersten ');
  A.sagen('Teil des Versuchs Spalt 2 schließen und auf diese Weise Teilensemble 1 ');
  A.sagen('simulieren. ');
  A.sagen('#u #u Bitte schließen Sie Spalt 2 und lassen alle anderen Einstellungen unberührt.');
  A.soll_aktionen = new Set(['OB', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QE', 'QT', 'B1', 'B2', 'BB', 'BA', 'SZ', 'SAL']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = false;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[213] = function (A) {   // Z. 1588
  A.sagen('#d Okay! #u #u Jetzt aktivieren Sie bitte wieder die Quelle und erzeugen gut 5.000 Treffer. ');
  A.soll_aktionen = new Set(['OST', 'OSFL', 'OSF', 'OQS']);
  A.look_aktionen = new Set(['QZ']);
  A.soll.schirm_trefferzahl = 5000;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[214] = function (A) {   // Z. 1596
  A.sagen('#d Danke, das reicht. ');
  if (A.quelle.aktiv) {
    A.sagen('#u Bitte schalten Sie die Quelle aus und belichten Streifen 2.');
  } else {
    A.sagen('#u Bitte belichten Sie nun Streifen 2.');
  }
  A.soll_aktionen = new Set(['OSF', 'OSFL']);
  A.look_aktionen = new Set(['QS', 'SF2']);
  A.soll.schirm_foto2 = true;
  A.soll.quelle_aktiv = false;
  A.soll_plus(['SF2']);
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[215] = function (A) {   // Z. 1609
  A.sagen('#d Wie nicht anders zu erwarten, zeigt sich jetzt kein Interferenzmuster. ');
  A.sagen('Vielmehr ist das bekannte Beugungsbild des Einfachspaltes entstanden. ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
  if (! A.schirm.anzeige_fotos) {
    A.sagen('#u #u Bitte blenden Sie jetzt das Fotoarchiv (Fotostreifen) ein. ');
    A.soll_minus(['O']);
    A.look_aktionen = new Set(['SF']);
    A.soll.schirm_fotos = true;
  }
};
LEHRGANG.lehrgang[216] = function (A) {   // Z. 1621
  A.sagen('#d Vergleicht man Streifen 1 und Streifen 2 bei x = 20 µm, so ');
  A.sagen('wird sofort klar, daß auch der noch ausstehende Beschuß mit den Teilchen von ');
  A.sagen('Ensemble 2 die Interferenz nicht mehr retten kann. Erstaunlicherweise ');
  A.sagen('führte für diesen Bereich nämlich das Schließen von Spalt 2 - also die ');
  A.sagen('Reduzierung der Zugangsmöglichkeiten - zu einer deutlichen Steigerung der Trefferwahrscheinlichkeit. ');
  A.soll_aktionen = new Set(['O', 'OSFL']);
};
LEHRGANG.lehrgang[217] = function (A) {   // Z. 1629
  A.sagen('#d Auch wenn Sie schon erkannt haben, daß die Teilchen aus Ensemble 2 ');
  A.sagen('qualitativ keine Änderung bringen werden, sollten Sie der Vollständigkeit ');
  A.sagen('halber diesen Versuch noch zu Ende bringen. ');
  A.fragen('#u #u Wollen Sie das Experiment abbrechen? ');
  A.soll_aktionen = new Set(['O']);
};
LEHRGANG.lehrgang[218] = function (A) {   // Z. 1636
  if (A.ja_nein) {
    A.sagen('#d Schade, aber der Beschuß durch die übrigen Teilchen hätte tatsächlich ');
    A.sagen('nur eine Intensitätsverstärkung des bereits entstandenen Bildes bewirkt. ');
    A.sagen('Aufgrund des geringen Spaltabstandes ist eine Verschiebung des Maximums nicht ');
    A.sagen('erkennbar. ');
    A.soll_aktionen = new Set(['O']);
    A.dialogposition = 224;
  } else {
    A.sagen('#d Schön! Wir wollen die Teilchen des zweiten Ensembles durch Schließen von Spalt 1 ');
    A.sagen('und Öffnen von Spalt 2 erzeugen. Sie sollen zusätzlich zu ');
    A.sagen('den bereits registrierten Teilchen von Ensemble 1 am Schirm erfaßt werden. ');
    A.sagen('Hierfür schalten Sie bitte im Schirmfenster die Funktion "Automatisches Löschen" aus. ');
    A.sagen('#u (Knopf mit "A" - Warnmeldung mit OK bestätigen...) ');
    A.look_aktionen = new Set(['SAL']);
    A.soll.schirm_autoloeschen = false;
    A.schon_passiert(false);
  }
};
LEHRGANG.lehrgang[219] = function (A) {   // Z. 1660
  A.sagen('#d Gut, jetzt schließen Sie bitte Spalt 1, Spalt 2 öffnet dann automatisch... ');
  A.soll_aktionen = new Set(['OB', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QT', 'QE', 'B1', 'B2', 'BB', 'BA', 'SZ', 'SAL']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.blende_s1 = false;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[220] = function (A) {   // Z. 1675
  A.sagen('#d Gut! #u #u Jetzt aktivieren Sie bitte wieder die Quelle und schießen bis gut 10.000 Treffer registriert sind. ');
  A.soll_aktionen = new Set(['OST', 'OSF', 'OSFL', 'OQS']);
  A.look_aktionen = new Set(['QZ']);
  A.soll.schirm_trefferzahl = 10000;
  A.soll.schirm_leer = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[221] = function (A) {   // Z. 1684
  if (A.quelle.aktiv) {
    A.sagen('#d Danke! #u #u Bitte schalten Sie die Quelle aus und belichten Streifen 2 noch einmal.');
  } else {
    A.sagen('#d Danke! #u Bitte belichten Sie Streifen 2 jetzt noch einmal.');
  }
  A.soll_aktionen = new Set(['OSF', 'OSFL']);
  A.look_aktionen = new Set(['QS', 'SF2']);
  A.soll.schirm_foto2 = true;
  A.soll.quelle_aktiv = false;
  A.soll_plus(['SF2']);
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[222] = function (A) {   // Z. 1695
  A.sagen('#d Wie Sie wohl schon erwartet haben, ist die Verteilung von Einfachspalt 1 ');
  A.sagen('qualitativ unverändert erhalten geblieben - lediglich die Intensität hat sich ');
  A.sagen('verstärkt. ');
  A.sagen('#u Aufgrund des geringen Spaltabstandes ist auch eine Verschiebung des Maximums, ');
  A.sagen('wie sie z.B. bei Gewehrkugeln beobachtbar wäre, nicht zu erkennen. ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[223] = function (A) {   // Z. 1703
  A.sagen('#d Bevor wir uns Gedanken über die Interpretation dieses Ergebnisses machen, ');
  A.sagen('sollten Sie die Funktion "Automatisches Löschen" wieder aktivieren. ');
  A.look_aktionen = new Set(['SAL']);
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
  A.dialogposition = 224;
};
LEHRGANG.lehrgang[225] = function (A) {   // Z. 1714
  A.sagen('#d Wie läßt sich das Verschwinden der Interferenz erklären? ');
  A.sagen('#u Wir waren davon ausgegangen, daß das Teilchen am Doppelspalt einen der ');
  A.sagen('beiden möglichen Wege wählen muß - ihm in der Spaltebene also die  ');
  A.sagen('Eigenschaft "Ort" zuge- schrieben werden kann. ');
  A.sagen('#u Ganz offensichtlich war diese Annahme aber falsch! ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[226] = function (A) {   // Z. 1722
  A.sagen('#d Dies erscheint höchst erstaunlich, zumal wir doch aus geeigneten Versuchen ');
  A.sagen('(beispielsweise zum Photoeffekt) wissen, daß die verwendeten Elektronen durchaus ');
  A.sagen('teilchenhaften Charakter besitzen und somit ');
  A.sagen('ihr Ort relativ problemlos meßbar ist.');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[227] = function (A) {   // Z. 1729
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  if (A.lampe_unterdrueckt() === true) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Überprüfen wir, was bei einer entsprechenden Ortsmessung in der Spaltebene tatsächlich geschieht: ');
  A.sagen('#u Hierfür kommt die Lampe zwischen Blende und Schirm zum Einsatz. Sie beleuchtet ');
  A.sagen('den Bereich hinter dem Doppelspalt. ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[228] = function (A) {   // Z. 1738
  A.sagen('#d Die Quantenobjekte streuen nun beim Durchqueren der Spaltanordnung ');
  A.sagen('das Lampenlicht und erzeugen auf diese Weise einen Lichtblitz, der ihre Position ');
  A.sagen('verrät. #u #u Bitte öffnen Sie jetzt das Fenster für die Bedienung der Lampe. ');
  A.soll_aktionen = new Set(['OSF', 'OSFL']);
  A.look_aktionen = new Set(['L', 'SAL']);
  A.soll.lampe_sichtbar = true;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[229] = function (A) {   // Z. 1749
  A.sagen('#d Wie Sie sehen, lassen sich hier Intensität und Wellenlänge des Lichtes ');
  A.sagen('einstellen. Die Intensität ist ein Maß für die Anzahl der emittierten Photonen ');
  A.sagen('und ihre Prozentangabe entspricht dem Anteil der angeleuchteten Teilchen. ');
  A.sagen('#u #u Bitte wählen Sie 100% und eine Wellenlänge von 400 nm. ');
  if (A.schirm.anzeige_theo) {
    A.sagen('#u Bitte schalten sie die Anzeige des theo. Verlaufs aus. ');
  }
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QE', 'QT', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 400;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[230] = function (A) {   // Z. 1771
  A.sagen('#d Öffnen Sie nun bitte beide Spalte und aktivieren die Lampe - die übrigen Versuchsparameter ');
  A.sagen('übernehmen wir von vorher, um die Ergebnisse vergleichen zu können. ');
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QE', 'QT', 'B1', 'B2', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 400;
  A.soll.lampe_aktiv = true;
  A.soll.blende_s1 = true;
  A.soll.blende_s2 = true;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[231] = function (A) {   // Z. 1791
  A.fragen('#d Erwarten Sie nun wieder ein Interferenzmuster? ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[232] = function (A) {   // Z. 1795
  if (A.ja_nein) {
    A.sagen('#d Klassisch betrachtet sollte das Aktivieren der Lampe den Ausgang des Experimentes tatsächlich nicht beeinflussen... ');
  } else {
    A.sagen('#d Das würde bedeuten, daß sich der Ausgang unseres Experimentes durch das Aktivieren der Lampe grundlegend ändert... ');
  }
  A.sagen('#u #u Bitte starten Sie die Quelle und erzeugen gut 8.000 Treffer.');
  A.sagen('#u Beachten Sie hierbei das Aufblitzen der Teilchen am Spalt! ');
  A.soll_aktionen = new Set(['OQS']);
  A.look_aktionen = new Set(['QZ', 'LS']);
  A.soll.lampe_aktiv = true;
  A.soll.schirm_trefferzahl = 8000;
  A.soll.schirm_leer = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[233] = function (A) {   // Z. 1814
  if (A.ja_nein) {
    A.sagen('#d So kann man sich irren! ');
  } else {
    A.sagen('#d Respekt, Sie haben richtig getippt! ');
  }
  A.sagen('#u Ganz offensichtlich ist die Interferenzfähigkeit wieder verloren gegangen. ');
  if (A.quelle.aktiv) {
    A.sagen('#u #u Bitte schalten Sie jetzt die Quelle aus und belichten Fotostreifen 3. ');
  } else {
    A.sagen('#u #u Bitte belichten Sie nun Fotostreifen 3. ');
  }
  A.look_aktionen = new Set(['QS', 'SF3']);
  A.soll.schirm_foto3 = true;
  A.soll.quelle_aktiv = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[234] = function (A) {   // Z. 1835
  A.sagen('#d Wie müssen wir dieses Ergebnis deuten? ');
  A.sagen('#u Offensichtlich geht die Interferenzfähigkeit der Elektronen verloren, ');
  A.sagen('wenn wir ihnen in der Spaltebene durch Lichtstreu- ung die Eigenschaft "Ort" aufzwingen. ');
  A.sagen('#u Dieses Phänomen ist mikrophysikalisch sogar zu erklären: ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[235] = function (A) {   // Z. 1842
  A.sagen('#d Bei der ');
  A.sagen('Streuung der Photonen kommt es zum Impulsüber- trag auf die Elektronen, wodurch ');
  A.sagen('diese aus der Bahn gewor- fen werden und somit nicht mehr korrekt zur Interferenz ');
  A.sagen('bei- tragen können. ');
  A.sagen('#u Hier könnte aber eine Chance liegen, die Interferenz trotz Beobachtung ');
  A.sagen('in der Spaltebene zu erhalten: ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[236] = function (A) {   // Z. 1851
  A.sagen('#d Wenn die Interferenz verloren geht, weil die Photonen zu viel Impuls ');
  A.sagen('auf die Elektronen übertragen, so kann dieser Effekt evtl. vermindert oder ');
  A.sagen('gar vermieden werden, indem Photonen geringerer Energie verwendet werden. ');
  A.sagen('#u Um diese These zu untersuchen, stellen Sie die Wellen- länge der Lampe bitte ');
  A.sagen('auf 780 nm ein. ');
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QE', 'QT', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.lampe_aktiv = true;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 780;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[237] = function (A) {   // Z. 1873
  A.sagen('#d Gut so! #u #u Bitte aktivieren Sie jetzt die Quelle und erzeugen wieder gut 8.000 Treffer. ');
  A.sagen('#u (Bitte schalten Sie die Quelle vorerst nicht aus!)');
  A.look_aktionen = new Set(['QZ', 'QS']);
  A.soll.quelle_aktiv = true;
  A.soll.schirm_trefferzahl = 8000;
  A.soll.schirm_leer = false;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[238] = function (A) {   // Z. 1883
  A.sagen('#d Ganz deutlich ist jetzt ein Interferenzmuster zu erkennen. ');
  A.sagen('Das langwellige Licht hat offensichtlich zuwenig kinetische Energie, um ');
  A.sagen('die Elektronen wesentlich abzulenken. ');
  A.sagen('#u Damit konnten wir die Interferenzfähigkeit der Elektronen erhalten und ');
  A.sagen('ihnen in der Spaltebene trotzdem die Eigenschaft "Ort" zuweisen. ');
  A.fragen('#u Stimmen Sie dem zu?');
  A.soll_aktionen = new Set(['O', 'OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QT', 'QS', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_aktiv = true;
  A.soll.quelle_energie = 50;
  A.soll.lampe_aktiv = true;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 780;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[239] = function (A) {   // Z. 1904
  if (A.ja_nein) {
    A.sagen('#d Leider muß ich Ihnen widersprechen. Betrachten Sie bitte die Lichtblitze ');
    A.sagen('am Doppelspalt etwas genauer. Mit der größeren Wellenlänge des eingesetzten ');
    A.sagen('Lichtes haben sich auch die Blitze ausgedehnt. #u Hier spiegelt sich ein optisches ');
    A.sagen('Gesetz wieder, demzufolge die optische Auflösung von der verwendeten ');
    A.sagen('Wellenlänge abhängt: ');
  } else {
    A.sagen('#d Entweder Sie bringen schon ein erhebliches Vorwissen mit, oder ');
    A.sagen('Sie beobachten sehr konzentriert und scharf, was in unserem Labor vor sich geht. ');
    A.sagen('#u Mit der Erhöhung der Wellenlänge ist die Ortsauflösung schlechter, ');
    A.sagen('und die Lichtblitze entsprechend größer geworden. ');
    A.dialogposition = 244;
  }
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QT', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.lampe_aktiv = true;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 780;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[240] = function (A) {   // Z. 1934
  A.sagen('#d Je kürzer die verwendete Wellenlänge, desto geringer die unerwünschten Beugungseffekte ');
  A.sagen('in optischen Geräten und dem menschlichen Auge und ');
  A.sagen('desto präziser die Auflösung. #u Aus diesem Grund kommen in Wissenschaft ');
  A.sagen('und Technik heute neben Lichtmikroskopen auch Ultraviolett-, Röntgen- und ');
  A.sagen('Elektronenmikroskope zum Einsatz. ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
};
LEHRGANG.lehrgang[241] = function (A) {   // Z. 1942
  A.sagen('#d Die Lichtblitze geben entsprechend einen Bereich an, in dem sich das Teilchen ');
  A.sagen('aufhält - man darf also nicht davon ausgehen, daß es sich im Zentrum ');
  A.sagen('befindet. ');
  A.fragen('#u Können Sie wirklich noch sagen, welchen Spalt ein Teilchen passiert? ');
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL']);
  A.look_aktionen = new Set(['QT', 'BB', 'BA', 'ST', 'SZ', 'SAL', 'LI', 'LW', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.lampe_aktiv = true;
  A.soll.lampe_intens = 100;
  A.soll.lampe_welllang = 780;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
};
LEHRGANG.lehrgang[242] = function (A) {   // Z. 1960
  if (A.ja_nein) {
    A.sagen('#d Diese Antwort muß ich wohl als Provokation auffassen... ');
  } else {
    A.sagen('#d Ein "Ja" hätte ich auch nicht gelten lassen! ');
  }
  A.sagen('#u #u Die Lichtblitze überdecken beide Spalte, eine Zuordnung zu Spalt 1 oder ');
  A.sagen('Spalt 2 ist somit unmöglich und den Teilchen ist die Eigenschaft "Ort" ');
  A.sagen('in der Spaltebene nicht mehr zuzuschreiben. ');
  A.soll_aktionen = new Set(['O', 'OSF', 'OSFL']);
  A.dialogposition = 245;
};
LEHRGANG.lehrgang[246] = function (A) {   // Z. 1975
  A.sagen('#d Um sich ein umfassenderes Bild zu machen, wie sich die Interferenzfähigkeit ');
  A.sagen('von Quantenobjekten in Abhängigkeit von den Lampenparametern verhält, greifen ');
  A.sagen('Sie am besten auf die Anzeige des theo. Verlaufs zurück. ');
  A.sagen('#u Schalten Sie zunächst die Quelle ab, blenden das Archiv aus, löschen die Fotos ');
  A.sagen('und aktivieren "theo. Verlauf" und "Auswertung". ');
  A.soll_aktionen = new Set(['OB', 'OL', 'OQ', 'OS', 'OSF', 'OSFL', 'OSL']);
  A.look_aktionen = new Set(['QT', 'BB', 'BA', 'ST', 'SA', 'SF', 'SF1', 'SF2', 'SF3', 'QS', 'SZ', 'SAL', 'LS']);
  A.soll.quelle_teiltyp = 'Elektron';
  A.soll.quelle_energie = 50;
  A.soll.quelle_aktiv = false;
  A.soll.lampe_aktiv = true;
  A.soll.blende_sb = 200;
  A.soll.blende_sa = 400;
  A.soll.schirm_theo = true;
  A.soll.schirm_auswert = true;
  A.soll.schirm_fotos = false;
  A.soll.schirm_foto1 = false;
  A.soll.schirm_foto2 = false;
  A.soll.schirm_foto3 = false;
  A.soll.schirm_zoomfaktor = 10000;
  A.soll.schirm_autoloeschen = true;
  A.schon_passiert(false);
};
LEHRGANG.lehrgang[247] = function (A) {   // Z. 2000
  A.sagen('#d Jetzt können Sie sehr bequem verfolgen, wie sich Manipulationen an Lampenintensität ');
  A.sagen('und -wellenlänge auf das Interferenzverhalten auswirken. ');
  A.sagen('#u #u Bitte experimentieren Sie ganz nach Belieben - und klicken dann weiter.');
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OSA', 'OST', 'OQS', 'OBA', 'OBB']);
};
LEHRGANG.lehrgang[248] = function (A) {   // Z. 2006
  A.sagen('#d Wenn die Lampe mit einer Wellenlänge betrieben wird, die deutlich größer als die Summe ');
  A.sagen('aus Spaltabstand und Spaltbreite ist, so ist keine Spaltauflösung mehr möglich - ');
  A.sagen('alle Teilchen tragen zur Interferenz bei. Ist die Wellenlänge kleiner als der Spaltabstand, ');
  A.sagen('so tragen die registrierten Teilchen zum Einzelspaltbild bei. Zwischen diesen ');
  A.sagen('Extremen beobachtet man einen fließenden Übergang. ');
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OSA', 'OST', 'OQS', 'OBA', 'OBB']);
};
LEHRGANG.lehrgang[249] = function (A) {   // Z. 2014
  A.sagen('#d Verwendet man eine Wellenlänge kleiner als die Spaltbreite, so entsteht ');
  A.sagen('ein breiteres Einzelspaltbeugungsbild als es beim unbeleuchteten ');
  A.sagen('Einzelspalt der Fall ist. Hier wird durch die geringe Ausdehnung des Lichtblitzes ');
  A.sagen('die Position des Teilchens genauer festgelegt als der Spalt das könnte. ');
  A.sagen('Das Beugungsbild entspricht demnach dem Bild eines schmäleren Spaltes. ');
  A.soll_aktionen = new Set(['frei']);
};
LEHRGANG.lehrgang[250] = function (A) {   // Z. 2022
  A.sagen('#d Der Einfluß der Lampenintensität ist leicht durchschaubar: Sie gibt den ');
  A.sagen('Anteil der registrierten Teilchen an, die - abhängig von der verwendeten ');
  A.sagen('Wellenlänge - nur bedingt zur Interferenz beitragen können. Der nicht ');
  A.sagen('registrierte Anteil trägt vollständig zur Interferenz bei. Nichtinterferierender ');
  A.sagen('und interferierender Anteil überlagern sich entsprechend der gewählten Intensität. ');
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OSA', 'OST', 'OQS', 'OBA', 'OBB', 'OB1', 'OB2']);
};
LEHRGANG.lehrgang[251] = function (A) {   // Z. 2030
  A.sagen('#d Fassen wir zusammen: Unser Versuch, den interferierenden Teilchen in der ');
  A.sagen('Spaltebene die Eigenschaft "Ort" zuzuweisen ist gescheitert. Interferenzfähigkeit ');
  A.sagen('und Ortseigenschaft schließen sich offensichtlich gegenseitig aus. ');
  A.sagen('#u Damit mußten wir erkennen, daß quantenmechanische ');
  A.sagen('Objekte klassisch wohldefinierte Eigenschaften wie z.B. den Ort nicht ');
  A.sagen('besitzen müssen. ');
};
LEHRGANG.lehrgang[252] = function (A) {   // Z. 2038
  A.sagen('#d J.A. Wheeler - Professor an der Universität Princeton und "Altmeister" im ');
  A.sagen('Bereich der Quantenmechanik - illustrierte diese aus klassischer Sicht unbefriedigende ');
  A.sagen('Situation folgen- dermaßen: Das Teilchen ist wie "ein großer, verräucherter Drache", ');
  A.sagen('der nur am Schwanz, bei der Quelle und am Maul, das den Detektor beißt, deutlich scharf ');
  A.sagen('ist. Über den Rumpf des Drachen läßt sich nichts sagen. ');
};
LEHRGANG.lehrgang[253] = function (A) {   // Z. 2045
  A.sagen('#d Eine weitere wichtige Erkenntnis ist die Tatsache, daß die Ergebnisse ');
  A.sagen('quantenphysikalischer Experimente empfindlich von der genauen Versuchsanordnung ');
  A.sagen('abhängen. So hat hier das Einschalten einer Lichtquelle oder gar die Änderung ');
  A.sagen('der Lichtintensität genügt, das Versuchsergebnis qualitativ ganz gravierend zu ');
  A.sagen('verändern. ');
  A.dialogposition = 270;
  A.lektion_erledigt('LEigenschaften');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[271] = function (A) {   // Z. 2057
  if ((A.lampe_unterdrueckt() === true)) {
    A.lampe_unterdruecken_click();
  }
  A.sagen('#d Was war beim Einsatz der Lampe überhaupt unsere Absicht und was ist tatsächlich ');
  A.sagen('passiert? #u Inspiriert durch das klassische Teilchenbild wollten wir in der ');
  A.sagen('Spaltebene eine Ortsmessung an den Teilchen vornehmen. Wir hatten uns vorgestellt, ');
  A.sagen('mit Hilfe der Lichtblitze den Ort der passierenden Teilchen "zur Kenntnis zu nehmen". ');
};
LEHRGANG.lehrgang[272] = function (A) {   // Z. 2065
  A.sagen('#d Wir mußten aber feststellen, daß interferierende Teilchen in der Spaltebene ');
  A.sagen('offensichtlich gar keine Ortseigenschaft besitzen. Es hat sich somit die kuriose ');
  A.sagen('Situation ergeben, daß wir an einem Quantenobjekt eine Größe messen wollten, die ');
  A.sagen('diesem gar nicht zukommt! ');
};
LEHRGANG.lehrgang[273] = function (A) {   // Z. 2071
  A.sagen('#d Trotzdem können wir in unserem Versuch für jedes passie- rende Teilchen ');
  A.sagen('genau einen Lichtblitz hinter einem der bei- den Spalte beobachten. Das beobachtete ');
  A.sagen('Teilchen muß sich in diesem Moment tatsächlich an dieser Stelle befinden. ');
  A.sagen('Falsch wäre es aber, zu behaupten das Teilchen habe sich unmittelbar vor dem ');
  A.sagen('Aufblitzen auch schon hinter dem entsprechenden Spalt befunden! ');
};
LEHRGANG.lehrgang[274] = function (A) {   // Z. 2078
  A.sagen('#d Erst durch die Ortsmessung "zwingen" wir das beobachtete Teilchen, ');
  A.sagen('sich für einen möglichen Ort zu "entscheiden". Vor diesem Ereignis gibt es ');
  A.sagen('keine "Bahn", auf der sich das Teilchen von der Quelle zum Schirm bewegt und ');
  A.sagen('in deren Verlauf das Teilchen Spalt 1 oder Spalt 2 passieren müßte. ');
};
LEHRGANG.lehrgang[275] = function (A) {   // Z. 2084
  A.sagen('#d Vielmehr wird das Teilchen vor der Messung lediglich durch einen ');
  A.sagen('quantenphysikalischen Zustand repräsentiert, der die Möglichkeiten Spalt 1 ');
  A.sagen('und Spalt 2 zu passieren gleichbe- rechtigt enthält. ');
  A.sagen('#u Erst im Meßprozeß wird eine der beiden Möglichkeiten zur Realität. ');
};
LEHRGANG.lehrgang[276] = function (A) {   // Z. 2090
  A.sagen('#d Hier wird noch einmal sehr schön deutlich, daß für ein Quantenobjekt ');
  A.sagen('ein wesentlicher Unterschied darin besteht, ob es eine Eigenschaft ');
  A.sagen('besitzt, oder ob man an ihm eine Eigenschaft mißt. ');
  A.sagen('#u Die Messung stellt sozusagen den "Übergang vom Mögli- chen ');
  A.sagen('zum Faktischen dar". (Heisenberg) ');
};
LEHRGANG.lehrgang[277] = function (A) {   // Z. 2097
  A.sagen('#d Im Zusammenhang mit der Elektroneninterferenz hatten wir erkannt, daß ');
  A.sagen('die Superposition der beiden möglichen Zustände (Spalt 1 und Spalt 2) für ');
  A.sagen('das Auftreten der Interferenz verantwortlich ist. Entsprechend läßt sich ');
  A.sagen('auch der Verlust der Interferenzfähigkeit erklären: ');
};
LEHRGANG.lehrgang[278] = function (A) {   // Z. 2103
  A.sagen('#d Während der Zustandsvektor ohne bzw. vor der Messung beide Möglichkeiten ');
  A.sagen('gleichermaßen enthält, wird durch den Meßvorgang eine ');
  A.sagen('Möglichkeit ausgewählt, die anschließend allein im Zustandsvektor vertreten ist. ');
  A.sagen('#u Der Zustandsvektor - zuvor eine Summe aus möglichen Zuständen - wird somit ');
  A.sagen('auf einen einzelnen Summand reduziert. ');
};
LEHRGANG.lehrgang[279] = function (A) {   // Z. 2110
  A.sagen('#d Physikalische Relevanz - nämlich ein Maß für die Aufent- haltswahrscheinlichkeit ');
  A.sagen('eines Teilchens - hatte erst das Betragsquadrat des Zustandsvektors. #u Bei der ');
  A.sagen('Quadrierung einer Summe möglicher Zustände kam es zu Mischtermen, die für die ');
  A.sagen('Interferenz verantwortlich waren. ');
};
LEHRGANG.lehrgang[280] = function (A) {   // Z. 2116
  A.sagen('#d Beim Quadrieren des reduzierten Zustandsvektors, der ja nur noch aus einem Term besteht, können diese Mischterme ');
  A.sagen('natürlich nicht entstehen - der Verlust der Interferenzfähigkeit ist somit ');
  A.sagen('erklärt. ');
};
LEHRGANG.lehrgang[281] = function (A) {   // Z. 2121
  A.sagen('#d Interessant ist vielleicht die Betrachtung der quanten- physikalischen ');
  A.sagen('Vorgänge in der Schirmebene: ');
  A.sagen('#u Auch hier werden die Teilchen bis unmittelbar vor dem Auf- treffen ');
  A.sagen('durch einen quantenphysikalischen Zustandsvektor repräsentiert, der ');
  A.sagen('jetzt ein ganzes Spektrum möglicher Meßwerte enthält. ');
};
LEHRGANG.lehrgang[282] = function (A) {   // Z. 2128
  A.sagen('#d Erst beim Auftreffen wird einer dieser Meßwerte realisiert. ');
  A.sagen('#u Da die Teilchen bei dieser Messung für weitere Betrach- tungen quasi ');
  A.sagen('verloren gehen, ist der Effekt hier allerdings schlecht demonstrierbar. ');
  A.dialogposition = 300;
};
LEHRGANG.lehrgang[301] = function (A) {   // Z. 2137
  A.sagen('#d Der einführende Lehrgang endet an dieser Stelle. ');
  A.sagen('#u #u Ich hoffe, Ihnen mit dieser neuen Art des Unterrichts und mit ');
  A.sagen('Hilfe des Doppelspaltes - wie Feynman es ausdrückte - das Herz der ');
  A.sagen('Quantenmechanik etwas näher gebracht zu haben. ');
};
LEHRGANG.lehrgang[302] = function (A) {   // Z. 2143
  A.sagen('#d Auf nichtmathematischer Ebene wollte ich Ihnen einen Einstieg in die ');
  A.sagen('Quantenmechanik bieten, der ein erstes Gespür für dieses ');
  A.sagen('relativ junge und vielleicht gerade deswegen so spannende Gebiet ');
  A.sagen('der Physik vermitteln sollte. ');
};
LEHRGANG.lehrgang[303] = function (A) {   // Z. 2149
  A.sagen('#d Wenn Sie Spaß an der Materie gewonnen haben, darf ich Ihnen ein ');
  A.sagen('Buch empfehlen, daß auf vergleichbarem Niveau eine wesentlich umfassendere ');
  A.sagen('Einführung in die Quanten- physik bieten kann: ');
  A.sagen('#u John Gribbin, "In Search of Schrödinger´s Cat", #u ISBN 0-553-34103-0 ');
};
LEHRGANG.lehrgang[304] = function (A) {   // Z. 2155
  A.sagen('#d Unabhängig davon, ob dieses Programm Ihren persönlichen Geschmack ');
  A.sagen('getroffen hat, würde ich mich über eine kurze Stellungnahme, evtl. mit ');
  A.sagen('Verbesserungsvorschlägen freuen! ');
  A.sagen('#u #u Rückmeldung: github.com/Mutzi1211/doppelspalt/issues '); // ANPASSUNG, Original: '#u #u e-mail: <adresse> '
};
LEHRGANG.lehrgang[305] = function (A) {   // Z. 2161
  A.soll_aktionen = new Set(['frei']);
  A.sagen('#d Sie haben jetzt die Möglichkeit, im virtuellen Labor frei zu experimentieren. ');
  A.sagen('#u #u         Viel Spaß! ');
  A.sagen('#u             Klaus Muthsam  ');
  A.sagen('#u #u (Bitte klicken Sie ein letztes Mal auf den Weiter-Pfeil...)');
};
LEHRGANG.lehrgang[306] = function (A) {   // Z. 2169
  A.dialogposition = 999;
  A.lehrgang = false;
  A.panel_breite(107);
  A.blase_sichtbar(false);
  A.menue_lampe_unterdruecken_enabled(true);
  A.lektion_erledigt('LReduktion');
  A.checked_angleichen();
};
LEHRGANG.lehrgang[999] = function (A) {   // Z. 2179
  A.sagen('#d Fehler !!! ');
  A.sagen('#u #u In diesem Bereich gibt es keine Dialogelemente mehr... ');
};

/* ======== hilfe_verzweiger ======== */
LEHRGANG.hilfe[1031] = function (A) {   // Z. 2196
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Der Versuchsaufbau läßt sich in Anlehnung ans reale Labor von allen Seiten betrachten. ');
  A.sagen('Frei drehen um x- und z-Achse können Sie durch Ziehen mit der Maus (bzw. dem Finger) direkt im Labor, ');   // ANPASSUNG, Original: 'Hierfür befindet sich rechts unten das Bedienpanel mit "Pfeilkreuz" zum freien Drehen um x- und '
  A.sagen('unter "Steuerung" gibt es 4 "Shortcut-Tasten" für sinnvolle Perspektiven.');   // ANPASSUNG, Original: 'z-Achse sowie 4 "Shortcut-Tasten" für sinnvolle Perspektiven.'
  A.sagen('#u Je weiter Sie ziehen, desto stärker wird gedreht. ');   // ANPASSUNG, Original: '#u Je weiter außen am "Pfeilkreuz" gedrückt wird, desto größer werden die Drehschritte. '
  A.soll_aktionen = new Set(['O']);
  A.labor.anzeige_hints = true;
};
LEHRGANG.hilfe[1032] = function (A) {   // Z. 2205
  A.sagen('#d Ein Mausklick auf die Knöpfe "Schirm", "Lampe", "Blende" oder "Quelle" öffnet ein Fenster ');
  A.sagen('mit den Einstellungsmöglichkeiten der einzelnen Komponenten. ');
  A.sagen('#u Dieselbe Wirkung hat ein Klick direkt auf die gewünschte Komponente im Bild. ');
  A.sagen('#u Das Fenster verschwindet bei Klick auf den Hintergrund ... ');
  A.soll_aktionen = new Set(['O', 'OQ', 'OB', 'OL', 'OS']);
};
LEHRGANG.hilfe[1033] = function (A) {   // Z. 2212
  A.sagen('#d Rechts neben "Lampe" und "Quelle" befinden sich kleine Knöpfe mit Glühbirne, die das ');
  A.sagen('entsprechende Gerät (de-)aktivieren. ');
  A.sagen('Entsprechende Schalter zum direkten Anklicken befinden sich in den Zuleitungen zu Lampe und Quelle. ');
  A.soll_aktionen = new Set(['O', 'OQS', 'OB', 'OLS', 'OS']);
};
LEHRGANG.hilfe[1034] = function (A) {   // Z. 2218
  A.sagen('#d Die meisten Funktionen lassen sich auch über die Tastatur steuern. Bei gedrückter F1-Taste ');
  A.sagen('wird eine Liste der verfügbaren Tastenkürzel eingeblendet. ');
  A.soll_aktionen = new Set(['O', 'OQS', 'OB', 'OLS', 'OS']);
};
LEHRGANG.hilfe[1035] = function (A) {   // Z. 2223
  A.sagen('#d Damit sollte die grundsätzliche Steuerung klar sein. Detailliertere Informationen zu ');
  A.sagen('den einzelnen Komponenten stehen unter den entsprechenden Hilfeeinträgen zur Verfügung.');
  A.sagen('#u #u                                               Ende des Hilfeeintrags');
  A.soll_aktionen = new Set(['frei']);
  A.dialogposition = 1299;
  A.labor.anzeige_hints = false;
};
LEHRGANG.hilfe[1041] = function (A) {   // Z. 2232
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d An einem Ende der optischen Bank befindet sich die Quelle. #6 ');
  A.sagen('Bei den bekannten Optik-Versuchen wird hier in aller Regel eine Laser eingesetzt. #7 ');
  A.sagen('#u Hier haben wir es aber mit einer wesentlich universelleren Quelle zu tun: #9 ');
  A.sagen('Neben den Photonen des optischen Versuchs nach Young können eine ganze Reihe von ');
  A.sagen('Quantenobjekten emittiert werden...');
};
LEHRGANG.hilfe[1042] = function (A) {   // Z. 2240
  A.sagen('#d Mit Elektronen, Neutronen, Protonen und Myonen sind diese Versuche schon länger realisiert. #8 ');
  A.sagen('#u Erst seit Kurzem gelingen die Experimente aber auch mit Atomen wie He und Na und sogar mit Di-Natrium-Molekülen! #8 ');
  A.sagen('#u Das Problem liegt hier in der de-Broglie-Wellenlänge, die sich indirekt zur Masse verhält. #4 ');
};
LEHRGANG.hilfe[1043] = function (A) {   // Z. 2245
  A.sagen('#d Damit machen Objekte "großer" Masse wie Cäsium (Massenzahl 133) Spaltstrukturen ');
  A.sagen('notwendig, die nicht mehr auf herkömmliche Art herstellbar sind. ');
  A.sagen('#u #u Bitte öffnen Sie jetzt das Fenster für die Quellen- Einstellungen. ');
  A.look_aktionen = new Set(['Q']);
  A.soll.quelle_sichtbar = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1044] = function (A) {   // Z. 2255
  A.sagen('#d Im oberen Teil des Fensters wird bei Bedarf durch Anklicken der verwendete Teilchentyp geändert. ');
  A.sagen('#u Mit dem Schieberegler darunter läßt sich die (kinetische) Energie der emittierten Teilchen einstellen. ');
  A.sagen('#7 Neben der Energie wird die entsprechende de-Broglie-Wellenlänge angezeigt. ');
  A.look_aktionen = new Set(['Q']);
  A.soll.quelle_sichtbar = true;
};
LEHRGANG.hilfe[1045] = function (A) {   // Z. 2263
  A.sagen('#d Wie man sieht, stehen neben den schon erwähnten Teilchentypen noch zwei typische Vertreter ');
  A.sagen('für makroskopische Teilchen zur Verfügung: #u Kugeln und Farbspray. ');
  A.sagen('#u Hier müssen natürlich andere Quellen herhalten. ');
  A.sagen('#u #u                                               Ende des Hilfeeintrags');
  A.soll_aktionen = new Set(['O', 'OQT']);
  A.dialogposition = 1299;
};
LEHRGANG.hilfe[1051] = function (A) {   // Z. 2273
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Zwischen Quelle und Schirm befindet sich die Blende. ');
  A.sagen('#u #u Bitte öffnen Sie jetzt das Fenster für die Blendeneinstellungen. ');
  A.look_aktionen = new Set(['B']);
  A.soll.blende_sichtbar = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1052] = function (A) {   // Z. 2283
  A.sagen('#d Die Blende läßt sich als Einfach- oder Doppelspalt betreiben. ');
  A.sagen('#u Für jeden Spalt gibt es einen Knopf, der bei geöffnetem Spalt gedrückt ist ');
  A.sagen('und umgekehrt.');
  A.sagen('#u Mit den Schiebereglern lassen sich Spaltbreite und -abstand einstellen.');
  A.soll_aktionen = new Set(['O', 'OST', 'OSA', 'OB1', 'OB2', 'OBA', 'OBB']);
  A.sagen('#u                                               Ende des Hilfeeintrags');
  A.dialogposition = 1299;
};
LEHRGANG.hilfe[1061] = function (A) {   // Z. 2294
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Mit Hilfe der Lampe kann durch Lichtstreuung festgestellt werden, ');
  A.sagen('welchen Spalt ein Teilchen passiert. ');
  A.sagen('#u #u Bitte öffnen Sie das Fenster für die Lampeneinstellungen.');
  A.look_aktionen = new Set(['L']);
  A.soll.lampe_sichtbar = true;
  if (A.quelle.modus !== 'quant') {
    A.sagen('#u Um die Lampe überhaupt sichtbar zu machen, müssen Sie die Quelle auf einen ');
    A.sagen('Teilchentyp ab dem Elektron einstellen. ');
    A.soll_plus(['OQT']);
  }
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1062] = function (A) {   // Z. 2312
  A.sagen('#d Hier gibt es lediglich einen Regler für die Intensität und einen für die Wellenlänge der Lampe.');
  A.sagen('#u Die Intensität bestimmt die Helligkeit, die Wellenlänge die Farbe des emittierten Lichtes. ');
  A.sagen('#u Die Lampe wird entweder über den Schalter in der Zuleitung oder über den Knopf "Lampe" unter "Steuerung" aktiviert. ');   // ANPASSUNG, Original: '#u Die Lampe wird entweder über den Schalter in der Zuleitung oder über den Knopf im Bedienfeld unten rechts aktiviert. '
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OLS']);
};
LEHRGANG.hilfe[1063] = function (A) {   // Z. 2319
  A.sagen('#d Wenn Sie die Quelle aktivieren, können Sie am Doppelspalt das Aufblitzen der passierenden ');
  A.sagen('Teilchen beobachten... ');
  if (! A.lampe.aktiv) {
    A.sagen('#u Natürlich müssen Sie zuerst die Lampe anschalten. ');
  }
  A.sagen('#u Bei 100% Intensität wird jedes Teilchen registriert, bei 0% überhaupt keines. ');
  A.soll_aktionen = new Set(['O', 'OLI', 'OLW', 'OLS', 'OQS']);
};
LEHRGANG.hilfe[1064] = function (A) {   // Z. 2327
  A.sagen('#d Die verwendete Wellenlänge wirkt sich auf die Genauigkeit der Ortsbestimmung aus: ');
  A.sagen('Die Wellenlänge entspricht dem "Radius" des reflektierten Lichtblitzes. ');
  A.sagen('Überlappt der Lichtblitz beide Spalten, so ist eine Zuordnung zu einem der Spalte nicht mehr möglich. ');
  A.sagen('#u #u                                               Ende des Hilfeeintrags');
  A.soll_aktionen = new Set(['O', 'frei']);
  A.dialogposition = 1299;
};
LEHRGANG.hilfe[1071] = function (A) {   // Z. 2336
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Am Schirm lassen sich die Ergebnisse des Versuchs ablesen und interpretieren. ');
  A.sagen('#u Um Ihnen diesen wichtigen Teil der Arbeit zu erleichtern und eine ');
  A.sagen('möglichst effektive Auswertung zu ermöglichen, werden hier einige Extras geboten... ');
};
LEHRGANG.hilfe[1072] = function (A) {   // Z. 2343
  A.sagen('#d Wenn Sie beispielsweise bei einer Verteilung einen genauen x-Wert benötigen, so drücken ');
  A.sagen('Sie an der relevanten Stelle des Schirms die rechte Maustaste (am Touchscreen: antippen). Der gewünschte Wert ');   // ANPASSUNG, Original: 'Sie an der relevanten Stelle des Schirms die rechte Maustaste. Der gewünschte Wert '
  A.sagen('wird dann eingeblendet. ');
  A.sagen('#u Bitte probieren Sie das aus und öffnen anschließend das ');
  A.sagen('Einstellungsfenster für den Schirm... ');
  A.look_aktionen = new Set(['S']);
  A.soll.schirm_sichtbar = true;
  A.schon_passiert(false);
  A.dialogposition = 1073;
};
LEHRGANG.hilfe[1074] = function (A) {   // Z. 2355
  A.sagen('#d Dieses Fenster ist zweigeteilt: Oben die Einstellmöglich- keiten ');
  A.sagen('zum aktuellen Versuch, unten eine Fotogalerie. ');
  A.sagen('#u #u Wir betrachten hier nur den oberen Teil: aktueller Versuch');
  A.soll_aktionen = new Set(['O', 'OS']);
};
LEHRGANG.hilfe[1075] = function (A) {   // Z. 2362
  A.sagen('#d Auch wenn es ein gewisses Zugeständnis an die Realitätsnähe darstellt, läßt sich der theoretische ');
  A.sagen('Verlauf zum aktuellen Stand der einzelnen Komponenten einblenden. Das spart ');
  A.sagen('viel Zeit, weil bei der Suche nach aussagefähigen Versuchskonstellationen nicht ständig ');
  A.sagen('die Quelle aktiviert und abgewartet werden muß, bis sich ein erkennbares Ergebnis ablesen läßt.');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1076] = function (A) {   // Z. 2369
  A.sagen('#d Wird die Quelle aktiviert, so verschwindet die theoretische Verteilung nach 30 Treffern ');
  A.sagen('automatisch, um die Erkennbarkeit der (roten) "Einschläge" nicht zu stören. Bei Bedarf kann ');
  A.sagen('sie aber wieder zusätzlich eingeblendet werden. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1077] = function (A) {   // Z. 2375
  A.sagen('#d Um diese horizontale Verteilung der Treffer besser erkennen zu können, läßt sich ein ');
  A.sagen('Versuch direkt am Schirm "auswerten": ');
  A.sagen('zu jedem x-Wert werden die entsprechenden Treffer aufsummiert - der theoretische ');
  A.sagen('Verlauf wird entsprechend als Kurve dargestellt. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1078] = function (A) {   // Z. 2383
  A.sagen('#d Die zu beobachtenden Strukturen sind in der Regel so klein, daß es einer leistungsfähigen ');
  A.sagen('Vergrößerung bedarf. Aus diesem Grund stellt der Schirm Zoomfaktoren von 1-fach bis 100.000-fach ');
  A.sagen('zur Verfügung. Beim Umschalten zwischen den Modi wird jedoch der aktuelle Versuch gelöscht. ');
  A.fragen('#u #u Wollen Sie zur Zoomfunktion ein Beispiel?  ');
};
LEHRGANG.hilfe[1079] = function (A) {   // Z. 2389
  if (A.ja_nein) {
    A.sagen('#d Gut, dann stellen Sie mal Folgendes ein:');
    A.sagen('#u #u Protonen an einem Doppelspalt mit 50µm Spaltbreite und 100µm Spaltabstand. ');
    A.sagen('Das ganze mit Anzeige des theoretischen Verlaufs bei 10.000-facher Vergrößerung ohne Auswertung.');
    A.look_aktionen = new Set(['QT', 'B1', 'B2', 'BB', 'BA', 'ST', 'SA', 'SZ']);
    A.soll.quelle_teiltyp = 'Proton';
    A.soll.blende_s1 = true;
    A.soll.blende_s2 = true;
    A.soll.blende_sb = 50;
    A.soll.blende_sa = 100;
    A.soll.schirm_theo = true;
    A.soll.schirm_auswert = false;
    A.soll.schirm_zoomfaktor = 10000;
    A.schon_passiert(false);
  } else {
    A.sagen('#d In Ordnung, dann überspringen wir diese Beispiel... ');
    A.sagen('#u #u Bitte klicken Sie weiter. ');   // ANPASSUNG, Original: '#u #u Bitte klicken Sie . '
    A.soll_aktionen = new Set(['O', 'frei']);
    A.dialogposition = 1080;   // KORREKTUR, Original: 1078 (Weiter führte wieder zu 1079/Nein: Endlosschleife)
  }
};
LEHRGANG.hilfe[1080] = function (A) {   // Z. 2416
  A.sagen('#d Jetzt können Sie mal testen, wie sich der Zoom auswirkt...');
  A.sagen('#u #u Bitte klicken Sie anschließend weiter. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1081] = function (A) {   // Z. 2423
  A.sagen('#d Der "Reset"-Knopf mit dem roten Kreuz löscht den aktuellen Versuch. Er ist nur verfügbar, wenn ');
  A.sagen('Treffer am Schirm registriert sind. Der aktuelle Trefferstand wird übrigens in der Statusleiste ');
  A.sagen('unterhalb des Labors angezeigt. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1082] = function (A) {   // Z. 2430
  A.sagen('#d Rechts neben dem "Reset"-Knopf befindet sich ein Schalter mit der ');
  A.sagen('Aufschrift "A". Hier wird die Funktion "Automatisches Löschen" de- und aktiviert. ');
  A.sagen('In gedrücktem Zustand sorgt dieser Schalter dafür, daß der Schirm bei Änderung ');
  A.sagen('eines Versuchsparameters automatisch gelöscht wird. ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1083] = function (A) {   // Z. 2437
  A.sagen('#d In der Regel sollte diese Funktion aktiviert sein, da ansonsten ');
  A.sagen('"Mischbilder" am Schirm entstehen, die speziell mit den aktuell angezeigten ');
  A.sagen('Versuchsparametern nichts zu tun haben müssen. Nur in speziellen Fällen ');
  A.sagen('sollte dieser Schalter deaktiviert werden. ');
  A.sagen('#u #u                                                    Ende des Hilfeeintrags');
  A.dialogposition = 1299;
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1091] = function (A) {   // Z. 2449
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Um verschiedene Versuche miteinander vergleichen zu können, lassen sich drei Schirminhalte ');
  A.sagen('streifenweise abfotografieren und zusätzlich zum aktuellen Versuch einblenden. ');
  A.sagen('#u #u Bitte öffnen Sie das Einstellungsfenster für den Schirm... ');
  A.look_aktionen = new Set(['S']);
  A.soll.schirm_sichtbar = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1092] = function (A) {   // Z. 2459
  A.sagen('#d Die drei Fotostreifen werden im oberen Bereich des Schirmes angezeigt. Für den aktuellen ');
  A.sagen('Versuch steht noch das untere Viertel zur Verfügung. Aus Platzgründen ist eine Darstellung ');
  A.sagen('des aktuellen Versuchs im Auswertungsmodus dann nicht möglich');
  A.sagen('#u #u Bitte aktivieren Sie jetzt die Fotoanzeige. ');
  A.look_aktionen = new Set(['SF']);
  A.soll.schirm_fotos = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1093] = function (A) {   // Z. 2470
  A.sagen('#d Vielleicht haben Sie´s schon zufällig gemerkt: Wenn bei eingeblendeten Fotostreifen die Funktion ');   // ANPASSUNG, Original: '#d Vielleicht haben Sie´s schon zufällig gemerkt: Wenn die Maus auf den Fotostreifen am Schirm '
  A.sagen('"Legende" aktiviert ist, wird eine Legende eingeblendet, der entnommen werden kann, bei welcher Versuchskonstellation ');   // ANPASSUNG, Original: 'steht, wird eine Legende eingeblendet, der entnommen werden kann, bei welcher Versuchskonstellation '
  A.sagen('die Aufnahmen gemacht worden sind. ');
  A.fragen('#u Wollen Sie die Handhabung des Photoarchivs jetzt ausprobieren? ');
  A.soll_aktionen = new Set(['O', 'frei']);
};
LEHRGANG.hilfe[1094] = function (A) {   // Z. 2478
  if (A.ja_nein) {
    A.sagen('#d Dann schalten mal die Quelle ein und warte, bis mindestens 1.000 Treffer registriert worden sind. ');
    A.sagen('#u #u Evtl. solltest Sie mit der Speed-Taste nachhelfen... ');
    A.look_aktionen = new Set(['QZ', 'QS']);
    A.soll.quelle_aktiv = true;
    A.soll.schirm_trefferzahl = 1000;
    A.schon_passiert(false);
  } else {
    A.dialogposition = 1299;
    A.sagen('#d In Ordnung, dann überspringen wir diese Beispiel. ');
    A.sagen('#u #u                                               Ende des Hilfeeintrags');
  }
};
LEHRGANG.hilfe[1095] = function (A) {   // Z. 2498
  A.sagen('#d Jetzt drücken Sie im Schirmfenster auf den 1. Fotoapparat. ');
  A.look_aktionen = new Set(['SF1']);
  A.soll.schirm_foto1 = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1096] = function (A) {   // Z. 2506
  A.sagen('#d Die Fotostreifen können jederzeit ein- und ausgeblendet werden... ');
  A.sagen('#u #u Warten sie jetzt bitte ab, bis 5.000 Treffer registriert sind. ');
  A.soll_aktionen = new Set(['OSF']);
  A.look_aktionen = new Set(['QS', 'QZ']);
  A.soll.quelle_aktiv = true;
  A.soll.schirm_trefferzahl = 5000;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1097] = function (A) {   // Z. 2517
  if (A.schirm.anzeige_fotos) {
    A.sagen('#d ');
  } else {
    A.sagen('#d Jetzt sollten die Fotostreifen wieder eingeblendet werden. #u #u ');
  }
  A.sagen('Drücken Sie bitte auf den 2. Fotoapparat...');
  A.soll_aktionen = new Set(['OSF2']);
  A.look_aktionen = new Set(['SF2', 'SF']);
  A.soll.schirm_foto2 = true;
  A.soll.schirm_fotos = true;
  A.schon_passiert(false);
};
LEHRGANG.hilfe[1098] = function (A) {   // Z. 2529
  A.sagen('#d Gut, das Prinzip dürfte klar geworden sein. ');
  A.sagen('#u #u                                                    Ende des Hilfeeintrags');
  A.soll_aktionen = new Set(['O', 'frei']);
  A.dialogposition = 1299;
};
LEHRGANG.hilfe[1101] = function (A) {   // Z. 2537
  if (A.dialogeintrag_aktuell.last.position < 1000) {
    A.dialogeintrag_merker = A.dialogeintrag_aktuell.last;
  }
  A.sagen('#d Leider sind die Lexikoneinträge noch nicht verfügbar... ');
  A.sagen('#u #u                                                    Ende des Hilfeeintrags');
  A.dialogposition = 1299;
};
LEHRGANG.hilfe[1300] = function (A) {   // Z. 2545
  A.dialogeintrag_aktuell = A.dialogeintrag_merker;
  A.ja_nein = A.dialogeintrag_merker.entscheidung;
  A.dialogposition = A.dialogeintrag_aktuell.position - 1;
  A.dialogeintrag_aktuell = A.dialogeintrag_aktuell.last;
  A.labor.anzeige_hints = false;
  A.assi_weiterClick();
};
LEHRGANG.hilfe[1999] = function (A) {   // Z. 2555
  A.sagen('#d Fehler !!! ');
  A.sagen('#u #u In diesem Bereich gibt es keine Dialogelemente mehr... ');
};
if (typeof module !== 'undefined') module.exports = LEHRGANG;
// ==LEHRGANG-ENDE==
