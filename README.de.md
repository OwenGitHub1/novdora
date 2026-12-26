[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Русский](README.ru.md)

# Novdora

**Eine private, lokal-first Startseite und ein Arbeitsbereich für neue Tabs.**

Verwandle jeden neuen Tab in eine aufgeräumte, schnelle Lesezeichen-Seite, die deine Daten auf dem Gerät hält: Lesezeichen-Import & Migration, beliebig tiefe Gruppen, Tags, Offline-Sofortsuche, Schnellspeichern per Klick, Massen öffnen, lokale Tools und optionale Cloud-Synchronisierung mit Gerätezugriff.

![Novdora-Arbeitsbereich](https://novdora.uk/lp/media/novdora-app.webp)

> Dieses Repository veröffentlicht die Produktbeschreibung, die Erweiterungs-Pakete jeder Version und Open-Source-Entwicklerwerkzeuge (TypeScript-/Python-SDKs, CLI, MCP, Integrationsbeispiele und OpenAPI). Der Quellcode der Novdora-Web-App und des Synchronisierungsservers bleibt privat; siehe [Developer tools](README.md#open-source-developer-tools).

## Online-Seiten

| Einstieg | Adresse |
|---|---|
| Web-App (neuer Tab / Navigation) | https://novdora.uk/ |
| Landingpage | https://novdora.uk/lp/ |
| Hilfe | https://novdora.uk/help/ |
| Datenschutzrichtlinie | https://novdora.uk/privacy/ |
| Rückerstattungsrichtlinie | https://novdora.uk/refund/ |
| Nutzungsbedingungen | https://novdora.uk/terms/ |
| 30-Sekunden-Demo | https://novdora.uk/lp/media/novdora-demo.mp4 |

## Erweiterungs-Downloads

Neueste Version: **v1.2.15** · alle älteren Versionen: [Releases](https://github.com/OwenGitHub1/novdora/releases)

| Browser | Empfohlen | Offline-Paket (v1.2.15) |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [Edge-Paket herunterladen](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [Firefox-Paket herunterladen](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 ist das Novdora-Markenupdate (nav-man wird Novdora; die Seite ist auf novdora.uk umgezogen).
> Der Chrome Web Store-Eintrag ist live (Novdora — Private Start Page). Wenn die Store-Prüfung hinter GitHub Releases liegt, nutze das v1.2.15-Offline-Paket oder die Releases-Seite.
> Firefox ist auch auf AMO verfügbar (bestehender Eintrag, derzeit „nav-man — Private Start Page“): https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/. Edge Add-ons ist noch nicht gelistet; nutze vorerst das GitHub-Release-Paket.

### Das Offline-Paket installieren

**Chrome / Edge**

1. Lade `novdora-chrome-<version>.zip` oder `novdora-edge-<version>.zip` herunter und entpacke sie.
2. Öffne `chrome://extensions` (bei Edge `edge://extensions`) und aktiviere den Entwicklermodus.
3. Klicke auf «Entpackte Erweiterung laden / Load unpacked» und wähle den entpackten Ordner.
4. Öffne einen neuen Tab — Novdora übernimmt ihn.

**Firefox (142 oder neuer)**

1. Lade `novdora-firefox-<version>.zip` herunter und entpacke sie.
2. Öffne `about:debugging#/runtime/this-firefox`.
3. Klicke auf «Temporäres Add-on laden / Load Temporary Add-on» und wähle `manifest.json` im entpackten Ordner.
4. Ein neuer Tab öffnet Novdora. Temporäre Add-ons verschwinden beim Neustart; für dauerhafte Nutzung warte auf die von der AMO signierte Version (oder hebe die Signaturpflicht in Developer Edition / Nightly auf).
5. Das Firefox-Paket nutzt eine MV3-Ereignisseite (`background.scripts`), Mindestversion `142.0`; die Datenerhebungserklärung steht unter «Datenschutz & Berechtigungen».

### Versionshistorie

Komplette Artefakte liegen in jedem GitHub Release. Releases vor v1.2.8 enthielten nur Chrome; ab v1.2.8 werden alle drei Plattformen (Chrome / Edge / Firefox) veröffentlicht.

| Version | Artefakte | Änderungen |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **Popup- & Login-Fixes**: Aktions-Popup fest 360px, Baum-Gruppenauswahl, automatisches Schließen nach dem Speichern; Extension-Login nutzt das integrierte Formular mit Google; Popup-Sprache folgt automatisch der Browsersprache. |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **Pro-Hinweis für Widgets korrigiert**: Nicht-Mitglieder sehen beim Hinzufügen eines Widgets jetzt einen leichten Toast über dem Einstellungsdialog statt einer roten Fehlerleiste. |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **Mehr KI-Anbieter** (15+ OpenAI-kompatibel, Logos, BYOK). **KI-Organisation und Tracking-Bereinigung sind kostenlos** (ohne Premium). Landing-/Preistexte an tatsächliche Rechte angepasst; Store-Screenshots aktualisiert. |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + Desktop & Mobile | **Explore-Seite**: kuratierte Sammlungen nach Beruf & Interesse (11 Personas, 344 Links, Klick-Speichern); **eingebautes Blog** (mehrsprachige Artikel); **native Desktop- & Mobile-Clients** (macOS / Windows / Linux / Android); **KI-Organisieren & Umbenennen** mit eigenem API-Key; **Widgets & Live-Wetter** (Mitgliedsfunktion); Taschenrechner und erweiterte lokale Tools; gestaffelte Karten-Animationen und View-Transition-Menüwechsel |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Novdora-Markenupdate**: nav-man wird Novdora; Erweiterung und Seite ziehen auf novdora.uk um; Route-Design-System sitzeweit; redaktionelle Landingpage-Neugestaltung; UI in 13 Sprachen, Abo-Verwaltung und Kontolöschung; Login-Neugestaltung mit Turnstile-Fix; Verbesserungen an den Einstellungen |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | Edge-/Firefox-Paketierung und -Installation; Raindrop-HTML/CSV-, Pocket-CSV- und Standard-HTML-Migrationsassistent; Tag-System mit `#Tag`- / `tag:`- / exakter-Phrase-Suche; mobile PWA `share_target` und Schnell-Hinzufügen-Panel; Toter-Link-Prüfer mit archive.org-Suche; gemessene Sync-Kapazität (10MB ≈ 171.800 Lesezeichen); Rückerstattungsrichtlinie, AGB und echte Landingpage-Screenshots / -Demo |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | Neuestes Frontend mit Mitgliedschaft / Sync; Store-Compliance-Pflege |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | Japanische und koreanische UI — insgesamt 10 Sprachen |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | Drei Mitgliedschafts-Theme-Packs (Vergoldet / Samt / Porzellan) |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | `tabs`-Berechtigung entfernt; das Popup liest per `activeTab` nur den aktiven Tab; Berechtigungs-Compliance-Fix |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | Direkte Berechtigungs-API-Aufrufe und Compliance-Packaging-Gate; neueste UI, Tool-Marktplatz, Mitgliedschaft und Auto-Sync |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | Die Suche nutzt die Standard-Suchmaschine (`chrome.search.query`), wenn lokal keine Treffer — keine hart kodierte Suchmaschine |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | Site-Metadaten per Laufzeit-Freigaben (`optional_host_permissions`); verbesserter Login der Erweiterung |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | Schnellspeichern aus der Toolbar-Popup und Tab-Gruppen-Verwaltung |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | Erste öffentliche Version: New-Tab-Arbeitsbereich, verschachtelte Gruppen, lokaler Speicher und Basis-Suche |

## Desktop- & Mobile-Apps

Native Clients auf nsh-Runtime teilen Speicher, Themes und Cloud-Sync mit der Web-App.

| Plattform | Paket |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## Funktionen

- **New-Tab-Arbeitsbereich**: ein neuer Tab öffnet Novdora direkt, offline-fähig; Suche im Arbeitsbereich, Link-Schnellzugriffe, Gruppen und zuletzt benutzt.
- **Lesezeichen-Migration**: Chrome-/Firefox-/Edge-Lesezeichen-HTML, Raindrop HTML/CSV, Pocket CSV und Standard-Netscape-HTML; die Quelle wird automatisch erkannt, Ordnerhierarchie und Tags bleiben erhalten, der Import kann zusammenführen oder eine eigene Wurzelgruppe anlegen.
- **Gruppen & Tags**: beliebig tiefe Verschachtelung, Drag-and-drop-Organisation, Favoriten, Massen öffnen und Massenmodus; jeder Link kann Tags tragen, Karten zeigen `#Tags`, der Arbeitsbereich filtert per Tag mit einem Klick.
- **Suche**: Offline-Suche über Titel, URLs, Gruppen und Tags; exakte Filter `#Tag`, `tag:Tag`, `tag:"Tag mit mehreren Wörtern"` und zitierte exakte Phrasen, kombiniert per UND.
- **Schnellspeichern**: das Toolbar-Symbol öffnet ein vorausgefülltes Panel mit Titel, URL und Icon des aktiven Tabs; vorhandene Lesezeichen lassen sich aktualisieren. Nur der aktive Tab wird gelesen.
- **Mobil speichern**: PWA `share_target` nimmt Links aus dem System-Share-Menü an; unteres Schnell-Hinzufügen-Panel und schwebender Button mit Zwischenablage-Einfügen, Gruppen und Tags.
- **Toter-Link-Prüfer**: prüft pro Domain und meldet lebt / tot / unbekannt; jeder tote Link bietet «In archive.org suchen» in der Wayback Machine.
- **Lokale Tools**: QR-Code-Generator, Base64-Encoding/Dekodierung und mehr — Daten verlassen das Gerät nie.
- **Explore**: kuratierte Link-Sammlungen nach Beruf und Interesse — Entwickler, Design, KI, Spiele, Forschung & Studium, Produkt & Ops, Schreiben & Creator, Daten & Finanzen, Recht, Content-Creator, Life & Entertainment; Links jeder Sammlung per Klick in die Bibliothek.
- **Blog**: eingebautes, mehrsprachiges Blog — Produktnotizen und Link-Sammlungen (Podcast-Empfehlungen, Bioinformatik-Tools, Segmentierungs-Paper-Zusammenfassungen).
- **Native Apps**: Desktop- & Mobile-Clients (macOS, Windows, Linux, Android) auf nsh-Runtime; teilen Speicher, Themes und Cloud-Sync mit der Web-App.
- **KI-Organisieren & Umbenennen**: Gruppenvorschläge und Titel-Bereinigung mit dem eigenen API-Key (OpenAI, DeepSeek, Gemini oder beliebiger OpenAI-kompatibler Endpunkt); Anfragen gehen nur an den konfigurierten Anbieter.
- **Themes & Sprachen**: hell / dunkel / system, plus Mitgliedschafts-Theme-Packs; die UI unterstützt English, 简体中文, 繁體中文, Español, Français, Deutsch, Português, Русский, العربية, Tiếng Việt, Bahasa Indonesia, 日本語, 한국어.
- **Cloud-Sync & Sicherungen**: JSON-Export/-Restore und WebDAV; anmelden für Novdora Cloud und die letzten 10 Cloud-Versionen.
  - Gemessene Sync-Kapazität (50.000 gemischte Lesezeichen, ~61 B/Eintrag gzip): **10MB ≈ 171.800 Lesezeichen**; Gratis-Stufe 100KB ≈ 1.677. Richtwerte schwanken mit Titel-, URL-, Beschreibungs- und Tag-Längen.
- **Optionale Mitgliedschaft**: Kernfunktionen bleiben für immer gratis; Mitglieder schalten 10MB-Sync & Verlauf, Metadaten-Proxy, Toter-Link-Prüfung, unbegrenzte Online-Tools und Theme-Packs frei (Zahlung über Creem, sofortige Aktivierung; 14-Tage-Rückerstattung beim Erstkauf).

## Datenschutz & Berechtigungen

- **Local-first**: die Kern Daten (Lesezeichen, Gruppen, Tags, Einstellungen) bleiben im lokalen Speicher des Browsers / der Erweiterung (IndexedDB); keine Werbung, kein Third-Party-Analyse-SDK.
- **Optionales Konto**: Daten gehen nur an einen Dienst, wenn du dich anmeldest, die Sync aktivierst oder WebDAV konfigurierst; abmelden, Sync aus, JSON exportieren oder lokale Daten löschen — jederzeit möglich.
- **Minimale Erweiterungsberechtigungen**:
  - `activeTab`: liest den aktiven Tab nur beim Klick auf das Symbol, fürs Schnellspeichern;
  - `clipboardRead` / `clipboardWrite`: nur beim Klick auf Einfügen / Kopieren;
  - `search`: nur wenn die Suche keine lokalen Links findet — nutzt die Standard-Suchmaschine, nie eine hart kodierte;
  - `host_permissions` nur `https://auth.owenonline.uk/*` für Login, Cloud-Sync und Metadaten-Proxy;
  - Site-Details über `optional_host_permissions`, pro Origin beim Klick angefragt;
  - keine breiten `tabs`-, `history`- oder `bookmarks`-Berechtigungen; keine Content-Scripts.
- **Firefox-Datenerhebungserklärung** (`data_collection_permissions.required`):
  - `authenticationInfo`: Kontokennung und Token für OIDC-Login und Token-Prüfung über auth.owenonline.uk beim Anmelden;
  - `bookmarksInfo`: komprimierte Lesezeichen, Gruppen, Tags und Einstellungsstate, nur bei angemeldetem Novdora Cloud oder WebDAV hochgeladen; sonst nur lokal.
  - Kein Browserverlauf, keine anderen Tabs, kein Standort, keine Werbe-IDs.

## Feedback & Support

- Meldungen: [Issues](https://github.com/OwenGitHub1/novdora/issues)
- E-Mail: support@owenonline.uk
- Lizenz & Distribution: die Entwicklerwerkzeuge in diesem Repository stehen unter der MIT-Lizenz (siehe LICENSE); der Quellcode der Novdora-Web-App und des Synchronisierungsservers wird privat gepflegt — lade die Erweiterungs-Pakete über Releases oder die offiziellen Stores.