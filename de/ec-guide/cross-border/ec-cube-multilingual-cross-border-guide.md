---
layout: ec-guide-post.njk
title: "EC-CUBE mehrsprachig und grenzüberschreitend: Plugins, Umsetzung und Kosten"
description: "Kann EC-CUBE einen mehrsprachigen Shop mit mehreren Währungen tragen? Was der Sprach- und Währungswechsel leistet, was fehlt, wie Plugins, Dienstleister und externe Tools zu bewerten sind, Kosten und Unterschiede zu Leap – nach offizieller Dokumentation."
thumbnail: https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: de
tags:
  - ec-guide
  - EC-CUBE
  - Grenzüberschreitender E-Commerce
  - Mehrsprachigkeit
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für E-Commerce
---

## Kurz erklärt: EC-CUBE bietet standardmäßig nur den Wechsel von Sprache und Währung – der Rest ist Entwicklungsarbeit

Wer mit EC-CUBE grenzüberschreitend verkaufen möchte, findet im Standard nur den Wechsel von Anzeigesprache und Anzeigewährung. Laut offizieller Dokumentation stehen als Anzeigesprache Japanisch und Englisch zur Wahl, und Währungssymbol und -format lassen sich über eine Umgebungsvariable umstellen. Der Währungswechsel berechnet jedoch keine Wechselkurse, und Daten in der Datenbank, etwa Produktnamen, werden nicht übersetzt.

Für einen Shop, der sich an Kundschaft im Ausland richtet, braucht es daher eines von drei Dingen: ein Mehrsprachigkeits-Plugin, einen Entwicklungsdienstleister oder die Kombination mit externen Diensten. Die EC-CUBE-Software selbst ist unter der GPL-Lizenz kostenlos, Server, Entwicklung und Wartung kosten aber zusätzlich.

Dieser Beitrag prüft den Stand der Mehrsprachigkeit und Mehrwährungsfähigkeit von EC-CUBE anhand der offiziellen Dokumentation mit Stand Dezember 2026 und stellt dann vier Vorgehensweisen, Richtwerte für die Kosten und die Unterschiede zu Leap vor.

## Kann EC-CUBE mehrsprachig und grenzüberschreitend eingesetzt werden?

EC-CUBE lässt sich für mehrsprachige und grenzüberschreitende Shops einsetzen, doch die Standardfunktionen allein reichen dafür nicht aus. EC-CUBE 4 enthält einen Mechanismus zum Umschalten der Sprach- und Währungsanzeige; darauf bauen Sie mit Entwicklung oder Plugins einen grenzüberschreitenden Shop auf.

EC-CUBE ist ein in Japan entwickeltes Open-Source-System zum Aufbau von Onlineshops, das von der Lockon Inc. entwickelt und bereitgestellt wird. Der Quellcode ist öffentlich, auf GitHub wird die Lizenz GPL-2.0 angezeigt. Die offizielle Entwicklerdokumentation nennt 4.3 als aktuelle Version (Dokumentation zuletzt aktualisiert: 16. Dezember 2026).

### Standardfunktionen laut offizieller Dokumentation

Die offizielle Entwicklerdokumentation von EC-CUBE 4 bestätigt folgende Standardfunktionen rund um Mehrsprachigkeit und Mehrwährungsfähigkeit.

| Punkt | Inhalt der offiziellen Dokumentation |
|---|---|
| Anzeigesprache | Standard ist Japanisch. Umstellung über die Umgebungsvariable ECCUBE_LOCALE; derzeit verfügbar sind Japanisch oder Englisch |
| Übersetzungsdateien | Geladen werden messages.xxx.yaml und validators.xxx.yaml unter src/Eccube/Resource/locale |
| Inhalte der Datenbank | Daten in der Datenbank werden derzeit nicht übersetzt |
| Umfang des Wechsels | Die Anzeigesprache wechselt sowohl im Shop als auch im Verwaltungsbereich |
| Anzeigewährung | Standard ist der japanische Yen. Währungssymbol und -format werden über die Umgebungsvariable ECCUBE_CURRENCY umgestellt |
| Wechselkurs | Es werden nur Währungssymbol und -format umgestellt; Wechselkurse werden nicht berechnet |
| Zeitzone | Standard ist Asia/Tokyo. Änderbar über die Umgebungsvariable ECCUBE_TIMEZONE; Datum und Uhrzeit werden in der Datenbank in UTC gespeichert |

Die Einstellungen nehmen Sie nicht im Verwaltungsbereich vor, sondern in der .env-Datei auf dem Server. Für die Anzeige auf Englisch und in US-Dollar geben Sie beispielsweise ECCUBE_LOCALE=en und ECCUBE_CURRENCY=USD an.

### Was die Standardfunktionen nicht abdecken

Der eingebaute Wechsel reicht für den Betrieb eines Shops für Kundschaft im Ausland nicht aus. Auf Grundlage der offiziellen Dokumentation und eines Prüfberichts eines Entwicklungsunternehmens, das EC-CUBE 4 praktisch getestet hat (2019, geprüft mit 4.0.2), lassen sich die wichtigsten Lücken so zusammenfassen.

1. **Beim Sprachwechsel wechselt auch der Verwaltungsbereich mit**: Im Standard ist es nicht möglich, dass das Team in Japan einen japanischen Verwaltungsbereich nutzt, während der Shop für das Ausland auf Englisch angezeigt wird
2. **Produktnamen, Kategorienamen und Preise lassen sich nicht pro Sprache führen**: Produkte für Japanisch und Englisch müssen getrennt angelegt werden
3. **Es gibt keine automatische Wechselkursberechnung**: Preise in Yen und Dollar müssen Sie selbst pflegen
4. **Versand und Zahlung müssen separat aufgebaut werden**: Die Versandkostenberechnung nach Land und Gewicht sowie Zahlungen mit ausländischen Karten werden über Plugins oder einen vertraglich gebundenen Zahlungsdienst ergänzt

Zum Versand wies ein anderer Entwickler 2018 (Stand EC-CUBE 4.0.1) darauf hin, dass eine Versandkostenberechnung nach Land und Gewicht nicht zu den Standardfunktionen gehört und dass die Felder des Adressformulars (zweiter Vorname sowie das japanische Lesefeld „Furigana“) überarbeitet werden müssen. Die Spezifikation der aktuellen Version kann sich geändert haben; prüfen Sie daher vor der Einführung die offizielle Funktionsspezifikation.

## Vier Wege zum grenzüberschreitenden Verkauf mit EC-CUBE

Für den Einstieg in den grenzüberschreitenden Verkauf mit EC-CUBE gibt es im Wesentlichen vier Wege.

| Vorgehen | Inhalt | Geeignet für |
|---|---|---|
| 1. Eingebauten Sprach- und Währungswechsel nutzen | Umstellung per .env auf Englisch und Fremdwährung | Kleine Auslandsshops, deren Betreiber den Verwaltungsbereich auch auf Englisch bedienen können |
| 2. Mehrsprachigkeits-Plugin nutzen | Nur das Frontend wird in mehreren Sprachen angezeigt | Verwaltungsbereich bleibt Japanisch, Seiten auf Englisch u. a. sollen hinzukommen |
| 3. Mit externen Diensten kombinieren | Übersetzungsdienste, Einkaufsagenten usw. ergänzen von außerhalb von EC-CUBE | Auslandsbestellungen annehmen, ohne das bestehende EC-CUBE stark zu verändern |
| 4. Entwicklungsdienstleister beauftragen | Mehrsprachigkeit, Mehrwährungsfähigkeit, Versand und Zahlung werden gebündelt entwickelt | Ernsthafter Verkauf in mehrere Länder |

### Vorgehen 1: Eingebauten Sprach- und Währungswechsel nutzen

Der eingebaute Wechsel verursacht die geringsten Zusatzkosten, ermöglicht aber nicht, einen japanischen und einen englischen Shop gleichzeitig zu betreiben.

Der Prüfbericht von Bit Hive (EC-CUBE 4.0.2) kommt zu dem Schluss, dass diese Lösung für einen von Japan aus betriebenen grenzüberschreitenden Shop für Japan und die USA ungeeignet ist. Der Grund: Eine Aufteilung in japanischen Verwaltungsbereich, japanisches Frontend für Japan und englisches Frontend für das Ausland ist nicht möglich. Derselbe Bericht beschreibt als Behelf die Installation von zwei EC-CUBE-Systemen, eines auf Japanisch und eines auf Englisch; dann sind allerdings Verwaltungsbereich und Bestandsführung doppelt vorhanden.

### Vorgehen 2: Mehrsprachigkeits-Plugin nutzen

Ein Mehrsprachigkeits-Plugin ist eine Erweiterung, mit der das Frontend von EC-CUBE zusätzlich zum Japanischen in weiteren Sprachen angezeigt werden kann.

Zu den öffentlich verfügbaren Lösungen gehört ein experimentelles Open-Source-Plugin auf GitHub (Lizenz LGPL-2.1). Verwaltungsbereich und japanisches Frontend bleiben unverändert, und über URLs wie /en/ oder /cn/ lassen sich Frontends auf Englisch und Chinesisch ergänzen. Produktnamen, Produktbeschreibungen, Kategorienamen und mehr können pro Sprache im Verwaltungsbereich eingegeben werden.

Der Autor dieses Plugins erklärt jedoch selbst, es reiche nur dazu, die Anzeige für in Japan lebende Ausländer umzuschalten, und sei kein grenzüberschreitender Shop. Nach den öffentlichen Angaben ist es für die 4.0er-Reihe gedacht und erfordert, dass einige Dateien des EC-CUBE-Kerns umgeschrieben werden. Währungsumschaltung, Versandeinstellungen und Zahlung müssen gesondert gelöst werden.

Daneben werden im offiziellen EC-CUBE-Store kostenpflichtige Mehrsprachigkeits-Plugins verkauft. Unterstützte Versionen, Sprachen und Preise unterscheiden sich je Plugin; prüfen Sie sie auf der Produktseite im offiziellen Store. In älteren Artikeln genannte Mehrsprachigkeits-Plugins sind meist für die 3er-Reihe von EC-CUBE gedacht und mit der aktuellen 4er-Reihe nicht nutzbar.

### Vorgehen 3: Mit externen Diensten kombinieren

Bei der Kombination mit externen Diensten bleibt EC-CUBE selbst weitgehend unverändert, und Übersetzung, Einkaufsagenten oder internationaler Versand werden über externe Dienste abgedeckt.

Dazu gehören etwa SaaS-Lösungen, die die Seiten eines bestehenden Onlineshops übersetzen, sowie Einkaufsagenten, die Produkte in Japan im Auftrag von Käufern aus dem Ausland erwerben und ins Ausland senden. In unseren Erklärartikeln stellen wir [die Mehrsprachigkeit von Onlineshops mit WOVN.io](/de/ec-guide/cross-border/wovn-multilingual-ec/) und [die Funktionsweise von ZenLink](/de/ec-guide/cross-border/what-is-zenlink/) vor. Unterstützte Shopsysteme und Versionen unterscheiden sich je Dienst; prüfen Sie auf der offiziellen Seite des jeweiligen Anbieters, ob EC-CUBE 4.3 unterstützt wird.

Bei Einkaufsagenten geht die Ware zunächst an ein Lager in Japan, sodass Sie internationalen Versand und Auslandszahlungen nicht selbst aufbauen müssen. Dafür müssen Sie sich getrennt um Gestaltung und Kundengewinnung für Käufer im Ausland kümmern.

### Vorgehen 4: Entwicklungsdienstleister beauftragen

Die Beauftragung eines Entwicklungsdienstleisters ermöglicht Mehrsprachigkeit, Mehrwährungsfähigkeit, Versand und Zahlung genau nach Ihren Anforderungen, ist aber die Variante mit dem höchsten Aufwand an Kosten und Zeit.

Da der Quellcode von EC-CUBE frei verändert werden kann, lassen sich Produkttabellen pro Sprache, Versandkostenberechnung nach Land und die Anbindung lokaler Zahlungsdienste umsetzen. Klären Sie bei der Beauftragung schon in der Angebotsphase die folgenden Punkte.

- Zielländer und Sprachen (zuerst festlegen, dann Angebote einholen)
- Ob der Verwaltungsbereich auf Japanisch bleiben kann
- Wie Preise pro Sprache und Währung für Produkte geführt werden
- Berechnung der internationalen Versandkosten und unterstützte Länder des eingesetzten Zahlungsdienstes
- Wer nach dem Livegang die Wartung (Versionsupdates und Behebung von Sicherheitslücken) übernimmt

## Was kostet der grenzüberschreitende Verkauf mit EC-CUBE?

Die Kosten für den grenzüberschreitenden Verkauf mit EC-CUBE hängen auch bei kostenloser Software stark von Entwicklung, Server und Wartung ab.

Die Software steht unter der Lizenz GPL-2.0, die heruntergeladene Version ist kostenlos nutzbar. Server, Domain und Sicherheitsmaßnahmen müssen Sie jedoch selbst bereitstellen. Die offizielle Entwicklerdokumentation von EC-CUBE enthält außerdem den Hinweis, dass EC-CUBE 4.0.6 und früher Sicherheitslücken mit dem Schweregrad „hoch“ enthalten und ein Update auf 4.0.6-p1 oder neuer nötig ist.

Als Richtwerte für die Kosten haben Entwicklungsunternehmen Folgendes veröffentlicht (Artikel der GXO Inc., Ausgabe 2026; keine offiziellen Preise, sondern Richtwerte einzelner Unternehmen).

| Inhalt | Richtwert für die Kosten |
|---|---|
| Individuelle Entwicklung auf Basis von Magento oder EC-CUBE mit fünf Sprachen und Zahlungsanbindung für wichtige Länder | 8 bis 12 Mio. Yen |
| Zusätzlich Lagersystem-Anbindung, automatische Zollberechnung usw. | 12 bis 20 Mio. Yen |
| Mehrsprachige Funktionen für ein bestehendes EC-CUBE ergänzen | etwa 2 bis 6 Mio. Yen |

Derselbe Artikel weist darauf hin, dass je nach Aufbau der bestehenden Website ein Neuaufbau insgesamt günstiger sein kann.

### Beispielrechnung: Entwicklungskosten und prozentuale Gebühr im Vergleich

Zusätzliche Entwicklungskosten und eine umsatzabhängige Gebühr schlagen unterschiedlich zu Buche. Hier eine einfache Beispielrechnung auf Grundlage veröffentlichter Zahlen.

- EC-CUBE: Nimmt man für die Entwicklungskosten zur Ergänzung einer bestehenden Website um mehrsprachige Funktionen den unteren Wert der Tabelle von 2 Mio. Yen an und verteilt ihn gleichmäßig auf 3 Jahre (36 Monate), ergeben sich rund 56.000 Yen pro Monat (ohne Server, Wartung und Zahlungsgebühren)
- Leap: Die Gebühr für den grenzüberschreitenden Verkauf beträgt 6 % des Umsatzes (einschließlich der Gebühren für Kreditkartenzahlungen). Bei 500.000 Yen Auslandsumsatz pro Monat sind das 30.000 Yen Gebühr pro Monat (die Kosten des Monatstarifs kommen hinzu)

Beides sind nur Beispiele. Steigt der Auslandsumsatz, wächst die Leap-Gebühr proportional zum Umsatz, während die Entwicklungskosten bei EC-CUBE gleich bleiben. Welche Variante günstiger ist, hängt von der Umsatzgröße ab; rechnen Sie daher mit Ihren eigenen Umsatzerwartungen nach.

## EC-CUBE und Leap im Vergleich

EC-CUBE und Leap verfolgen gegensätzliche Ansätze: „frei entwickeln“ auf der einen, „per Chat der KI überlassen“ auf der anderen Seite. Der Vergleich auf Basis der offiziellen Angaben mit Stand Dezember 2026 sieht so aus.

| Punkt | EC-CUBE | Leap |
|---|---|---|
| Kosten | Software kostenlos (GPL-2.0). Server, Entwicklung und Wartung extra | Monatstarif plus 6 % des Umsatzes für den grenzüberschreitenden Verkauf (inkl. Kreditkartengebühren) |
| Zahlungsgebühren | Abhängig vom vertraglich gebundenen Zahlungsdienst | In den 6 % enthalten (Kreditkarte: Visa, Mastercard. Bei reinen B2B-Shops auch Banküberweisung und Zahlung auf Rechnung) |
| Mehrsprachigkeit | Standardmäßig Wechsel der Anzeige zwischen Japanisch und Englisch, der Verwaltungsbereich wechselt mit. Sprachspezifische Produktdaten per Entwicklung oder Plugin | Je nach Tarif 1 bis 10 Sprachen (Enterprise unbegrenzt). Lokalisierungsvorschläge und automatische Korrektur |
| Mehrwährungsfähigkeit | Nur Umschaltung von Währungssymbol und -format; keine Wechselkursberechnung | US-Dollar, Euro, Yen. Automatische Umrechnung zum Vortageskurs und Anzeige |
| Unterstützte Länder | Abhängig von Entwicklung und Zahlungsverträgen | 22 wichtige Länder. Verkaufsländer pro Produkt einstellbar |
| Kundengewinnung | In der offiziellen Dokumentation nicht als Standardfunktion belegt | Automatische mehrsprachige Blogartikel (SEO/AIO), mehrsprachige Newsletter, CRM, Zugriffsanalyse |
| B2B | In der offiziellen Dokumentation nicht als Standardfunktion belegt | Spezieller B2B-Warenkorb (Preise pro Unternehmen, Angebotsanfragen) |
| Anpassbarkeit | Quellcode änderbar, hohe Freiheit | Schwerpunkt auf Vorlagen und Bearbeitung per KI-Chat; feine Anpassungen sind enger begrenzt als bei EC-CUBE |
| Betriebsaufwand | Server, Versionsupdates und Sicherheit liegen beim eigenen Team oder beim Dienstleister | Als Cloud-Lösung ist keine Servereinrichtung und -aktualisierung nötig |

### Welche Lösung passt zu wem?

Entscheiden Sie anhand der folgenden Bedingungen.

- Wenn Sie bereits einen japanischen Shop mit EC-CUBE betreiben, einen Entwicklungsdienstleister und eine Wartungsstruktur haben und das System an Kernsysteme oder eigene Geschäftsabläufe anpassen möchten, passt die Entwicklung auf Basis von EC-CUBE
- Wenn Sie Design und Funktionen fein anpassen möchten, eignet sich EC-CUBE mit seinem änderbaren Quellcode. Wer ebenfalls Wert auf Freiheit legt, kann auch Shopify in Betracht ziehen
- Wenn Ihnen Personal für Entwicklung und Betrieb fehlt und Sie vom Aufbau einer mehrsprachigen Website mit mehreren Währungen bis zur internationalen Kundengewinnung per SEO und Newsletter alles der KI überlassen möchten, passt Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Es lässt sich per Chat bedienen und unterstützt die Anzeige von Produkten pro Land sowie mehrere Währungen

## FAQ

**Q. Unterstützt EC-CUBE mehrere Sprachen?**

A. Ja, aber im Standard nur den Wechsel der Anzeige zwischen Japanisch und Englisch. Laut offizieller Dokumentation lässt sich die Anzeigesprache über die Umgebungsvariable ECCUBE_LOCALE umstellen, derzeit sind Japanisch oder Englisch verfügbar. In der Datenbank erfasste Produktnamen u. Ä. werden nicht übersetzt.

**Q. Kann ich mit EC-CUBE einen chinesischsprachigen Shop aufbauen?**

A. Mit den Standardeinstellungen allein nicht. Die offizielle Dokumentation nennt nur Japanisch und Englisch. Zwar lassen sich die Texte der Oberfläche durch zusätzliche Übersetzungsdateien (messages.xxx.yaml) in andere Sprachen übertragen, doch die Übersetzung der Produktdaten und die sprachspezifische Anzeige müssen per Plugin oder Entwicklung gelöst werden.

**Q. Kann der Verwaltungsbereich Japanisch bleiben, während nur der Shop auf Englisch läuft?**

A. Mit dem eingebauten Wechsel nicht, da Shop und Verwaltungsbereich gleichzeitig umgeschaltet werden. Um nur das Frontend in mehreren Sprachen anzuzeigen, brauchen Sie ein Mehrsprachigkeits-Plugin oder eine Anpassung durch einen Entwicklungsdienstleister.

**Q. Rechnet EC-CUBE Preise automatisch mit dem Wechselkurs um?**

A. Nein. Laut offizieller Dokumentation ändert der Währungswechsel nur Währungssymbol und -format und berechnet keine Wechselkurse. Preise in Fremdwährung legen Sie selbst fest oder lösen sie per Plugin oder Entwicklung.

## Fazit und Erkenntnisse

Bevor Sie mit EC-CUBE grenzüberschreitend starten, sollten Sie sich bewusst machen, dass „Mehrsprachigkeit“ und „grenzüberschreitender Verkauf“ zwei verschiedene Dinge sind. Der eingebaute Sprach- und Währungswechsel ändert Texte auf dem Bildschirm und das Währungssymbol. Was einen grenzüberschreitenden Shop ausmacht – sprachspezifische Produktdaten, Wechselkursberechnung, Versandkosten nach Land und Auslandszahlungen –, müssen Sie per Plugin oder Entwicklung ergänzen.

Legen Sie bei der Wahl des Vorgehens zuerst fest, „welche Produkte in welches Land verkauft werden sollen“. Stehen Zielländer und Sprachen fest, grenzt sich der Funktionsumfang ein, und Angebote von Entwicklungsdienstleistern lassen sich leichter vergleichen. Außerdem kommen nach dem Aufbau der Website nicht automatisch Besucher aus dem Ausland. Veranschlagen Sie Kosten und Aufwand daher gesamthaft, einschließlich der Frage, wie Sie mehrsprachige Seiten und Artikel künftig ausbauen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Mehrsprachigkeit – EC-CUBE 4 Entwicklerdokumentation](https://doc4.ec-cube.net/i18n_multilingualization)
- [Währung – EC-CUBE 4 Entwicklerdokumentation](https://doc4.ec-cube.net/i18n_currency)
- [Zeitzone – EC-CUBE 4 Entwicklerdokumentation](https://doc4.ec-cube.net/i18n_timezone)
- [Aktuelle Version – EC-CUBE 4 Entwicklerdokumentation](https://doc4.ec-cube.net/quickstart/latest_version)
- [EC-CUBE 4 Entwicklerdokumentation (Startseite)](https://doc4.ec-cube.net/)
- [EC-CUBE/ec-cube - GitHub](https://github.com/EC-CUBE/ec-cube)
- [kztomita/eccube4-multilingual-plugin - GitHub](https://github.com/kztomita/eccube4-multilingual-plugin)
- [Mehrsprachige Funktionen von EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20190412)
- [Mehrsprachigkeits-Plugin für EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20220730)
- [Zum Stand der Mehrsprachigkeit von EC-CUBE 4 Ver. 4.0.1 - EC-CUBE-Customize-Blog](https://eccube.hatenablog.com/entry/ec-cube4_for_multilanguage)
- [Kostenrahmen für die Entwicklung mehrsprachiger Onlineshops: Funktionsanforderungen und Auswahl des Entwicklungsdienstleisters, Ausgabe 2026 - GXO](https://gxo.co.jp/column/multilingual-ec-site-development-cost-2026)
- [Preise - Leap](https://www.leap.site/de/pricing/)
