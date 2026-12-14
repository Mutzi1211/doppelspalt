# Der quantenmechanische Doppelspaltversuch

Browser-Fassung des Simulationsprogramms „Der quantenmechanische Doppelspaltversuch“ von Klaus Muthsam. Das Original entstand 1999 als Zulassungsarbeit am Lehrstuhl für Didaktik der Physik der LMU München und lief unter Windows 95/NT (Delphi).

**Im Browser starten: https://mutzi1211.github.io/doppelspalt/**

Kostenlos nutzbar für Unterricht, Studium und privat. Der Quelltext ist einsehbar, aber nicht frei verwendbar: siehe [Lizenz und Nutzung](#lizenz-und-nutzung).

## Was das Programm kann

- Labor: Quelle, Blende mit Doppelspalt, Schirm und Lampe frei einstellbar; Treffer bauen das Interferenzbild Teilchen für Teilchen auf
- Lehrgang mit dem Assistenten „Quantus“ (nur Deutsch), über das Menü Lehrgang aktivieren und pausieren
- Hilfe, Feineinstellungen, Fotos des Schirmbilds, Speichern des Stands im Browser oder als Datei
- Oberfläche auf Deutsch, Englisch und Schwedisch (Texte aus den Sprachdateien des Originals)
- Physik mit den Korrekturen gegenüber dem Original von 1999

Die Seite ist eine einzige HTML-Datei ohne externe Abhängigkeiten. `web/doppelspalt.html` lässt sich herunterladen und offline öffnen.

## Testseite: 3D-Ansicht

Unter **https://mutzi1211.github.io/doppelspalt/test/** läuft eine Versuchsfassung, die das Labor als 3D-Szene zeigt (helles und dunkles Labor, umschaltbar auf die einfache Ansicht). Physik, Lehrgang und Bedienung sind dieselben wie auf der Hauptseite; nur die Darstellung ist anders. Die Testseite kann sich jederzeit ändern.

## Windows-Version

Das ursprüngliche Windows-Programm (Version 4.0, eine einzelne `.exe`) gibt es hier zum Herunterladen:

**[Doppelspaltversuch-Windows-4.0.zip](https://github.com/Mutzi1211/doppelspalt/releases/download/windows-v4.0/Doppelspaltversuch-Windows-4.0.zip)** (0,8 MB, enthält die `.exe` und eine Liesmich-Datei)

Die `.exe` ist dieselbe Datei, die auch [milq.info](https://www.milq.info/materialien/simulationsprogramme/) anbietet.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `web/src/` | Quellen des Ports: `kern.js` (Physik und Logik), `lehrgang.js`, `assi.js`, `stand.js`, `template.html` (Oberfläche) |
| `web/img/`, `web/wav/` | Bilder und Töne, aus dem Original übernommen |
| `web/doppelspalt.html` | fertig gebaute Seite |
| `web/src/szene3d.js`, `web/src/vendor/` | 3D-Ansicht der Testseite und der dafür gebündelte Auszug aus three.js |
| `web/src/sprachen/` | Sprachdateien des Originals (Kodierung cp1252), aus ihnen liest der Build die Texte |

## Bauen und Testen

Benötigt Python 3 und Node.js, sonst nichts.

```sh
python3 web/src/build.py      # erzeugt web/doppelspalt.html
node web/src/test.js
node web/src/test2.js
node web/src/test_lehrgang.js # braucht den Delphi-Quelltext, läuft daher nur lokal
```

Der Delphi-Quelltext des Originals ist nicht Teil dieses Repositorys. Es gibt ihn nur auf Anfrage beim Autor; bitte dazu ein [Issue](https://github.com/Mutzi1211/doppelspalt/issues) anlegen.

Bei jedem Push auf `main` baut GitHub Actions die Seite, lässt die ersten beiden Tests laufen und veröffentlicht sie über GitHub Pages.

## Bekannte Lücken

- Die türkische Fassung des Originals fehlt, weil ihre Sprachdatei eine eigene Schriftkodierung voraussetzt.
- Touch-Bedienung, Safari und die Tonausgabe sind noch nicht gründlich geprüft.

## Lizenz und Nutzung

© 1999 Klaus Muthsam (Programm, Texte, Bilder, Töne, Lehrgang).

Browser-Fassung (2026): gebaut von Lukas Muthsam mit KI-Unterstützung, veröffentlicht mit Zustimmung des Autors.

**Alle Rechte vorbehalten. Das ist keine Open-Source-Lizenz.** Der genaue Wortlaut steht in [LICENSE](LICENSE).

| Erlaubt, ohne nachzufragen | Nur nach Rücksprache mit dem Autor |
| --- | --- |
| Im Unterricht, im Studium und privat kostenlos benutzen | Quelltext oder Teile davon weiterverwenden |
| Auf die Seite verlinken, sie im Unterricht vorführen | Veränderte Fassungen weitergeben oder veröffentlichen |
| Die unveränderte `doppelspalt.html` kostenlos weitergeben | Texte, Bilder oder Töne anderswo verwenden |
| | Jede kommerzielle Nutzung |

Der Delphi-Quelltext des Originalprogramms von 1999 ist hier nicht veröffentlicht. Der Autor gibt ihn nur auf Anfrage weiter.

Anfragen, auch nach dem Original-Quelltext, bitte als [Issue](https://github.com/Mutzi1211/doppelspalt/issues) stellen.

Die Testseite enthält einen Auszug aus [three.js](https://threejs.org) (MIT-Lizenz, © three.js authors). Für diesen Teil gilt dessen Lizenz.

## Besucherzählung

Die veröffentlichte Seite kann Aufrufe über [GoatCounter](https://www.goatcounter.com) zählen: ohne Cookies, ohne gespeicherte IP-Adressen. Die Zählung ist nur aktiv, wenn in `web/src/template.html` ein `GOATCOUNTER_CODE` eingetragen ist, und nur auf der GitHub-Pages-Adresse, nicht in der heruntergeladenen Datei.
