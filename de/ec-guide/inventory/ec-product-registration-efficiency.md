---
layout: ec-guide-post.njk
title: "Produkterfassung im E-Commerce effizienter gestalten: Massenimport, CSV-Import und Vorlagen für Produktbeschreibungen"
description: "Vom CSV-Massenimport über die Serienerstellung von Beschreibungen mit ChatGPT bis zum gebündelten Bilder-Upload: CSV-Import-Schritte für Shopify, BASE und EC-CUBE, Tipps gegen Zeichensalat und Lösungen für typische Fehler – praxisnah erklärt."
thumbnail: https://images.unsplash.com/photo-1586880244406-556ebe35f282?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80
date: 2026-06-10
topic: inventory
locale: de
tags:
  - ec-guide
  - CSV-Massenimport
  - Shopify
  - BASE
  - EC-CUBE
  - Produkterfassung
  - Effizienzsteigerung
  - ChatGPT
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für internationales Geschäft
---

## Kurz erklärt: So beseitigen Sie den Zeitengpass bei der Produkterfassung im E-Commerce

Beim Betrieb eines Onlineshops ist die Produkterfassung eine Aufgabe, an der niemand vorbeikommt. Aussagen wie „Die Erfassung allein füllt den ganzen Tag“ oder „Jede Welle neuer Produkte erschöpft das Team“ sind jedoch selbst in Unternehmen mit mehreren Dutzend Milliarden Yen Jahresumsatz keine Seltenheit. Dieser Beitrag vergleicht den Aufwand von Einzelerfassung und CSV-Massenimport und erklärt anschließend die CSV-Import-Schritte für Shopify, BASE und EC-CUBE, den Google-Tabellen-Trick gegen Zeichensalat, den Ablauf zur Serienerstellung von Produktbeschreibungen mit ChatGPT sowie den gebündelten Bilder-Upload. Im Mittelpunkt steht nicht die Frage, „wie man erfasst“, sondern „wie man Zeit spart“: Effizienzmethoden, die sich direkt in der Praxis anwenden lassen.

## Einzelerfassung oder CSV-Massenimport: Aufwandsvergleich und Entscheidungskriterien

Produkte lassen sich im Wesentlichen auf zwei Wegen erfassen: per Einzelerfassung im Admin-Bereich oder per Massenimport mit einer CSV-Datei. Je nach Wahl entsteht ein großer Unterschied beim Zeitaufwand.

Die Einzelerfassung dauert umso länger, je mehr Felder ein Produkt hat. Rechnet man Produktname, Preis, Lagerbestand, Beschreibung, Bilder, Kategorie, Varianten (Größe, Farbe usw.) und Versandeinstellungen zusammen, braucht selbst eine geübte Person in der Praxis etwa 10 bis 15 Minuten pro SKU (Artikelnummer im Lager). Bei 50 Produkten sind das über 750 Minuten, also fast zwei volle Arbeitstage.

Beim CSV-Massenimport lassen sich dagegen 100 oder 200 Produkte in wenigen Minuten einlesen, sobald die Daten aufbereitet sind. Da Daten aus vorhandenen Excel-Dateien oder Warenwirtschaftssystemen exportiert und weiterverwendet werden können, zeigt sich der Effekt besonders bei der Migration von einem anderen System. Als Faustregel gilt: Bei einem kleinen Sortiment von höchstens 10 Produkten ist die Einzelerfassung bequemer, ab 20 Produkten ist es sinnvoll, den anfänglichen Einrichtungsaufwand für die CSV in Kauf zu nehmen und auf den Massenimport umzusteigen.

Ein weiterer, oft übersehener Punkt ist die Effizienz bei Aktualisierungen. Für regelmäßige Änderungen wie Preisanpassungen, Nachbestückung oder die Überarbeitung von Beschreibungen senkt ein Verfahren, bei dem sich die Daten per CSV in einem Zug überschreiben lassen, die laufenden Betriebskosten erheblich.

## CSV-Import-Schritte je Plattform und Tipps gegen Zeichensalat

### Shopify

Der Massenimport bei Shopify erfolgt, indem Sie im Admin-Bereich über das Menü „Produkte“ die CSV-Datei importieren. Das CSV-Format von Shopify ist von der Plattform streng definiert, und die Spaltennamen (Handle, Title, Body (HTML), Vendor, Type, Tags usw.) müssen exakt übereinstimmen. Besonders bei Produkten mit Varianten (z. B. Kombinationen aus Größe und Farbe) gilt eine Shopify-eigene Regel: Dasselbe „Handle“ wird über mehrere Zeilen hinweg eingetragen. Wer zum ersten Mal damit arbeitet, kommt hier leicht ins Stocken.

Am sichersten ist es, einmal eine CSV aus einem bestehenden Shopify-Shop zu exportieren und deren Format als Vorlage weiterzuverwenden. Auch bei einer Migration von einem anderen E-Commerce-System wird empfohlen, zuerst die Beispiel-CSV von Shopify herunterzuladen und die Daten entsprechend aufzubereiten.

Zum Zeichensalat: Shopify verwendet standardmäßig UTF-8 (ohne BOM). Speichert man eine CSV in Excel, wird sie in Shift-JIS abgelegt, und japanischer Text wird fehlerhaft dargestellt – ein häufiges Problem. Wirksam ist hier die Nutzung von Google Tabellen. Wenn Sie die Daten in Google Tabellen bearbeiten und über „Datei → Herunterladen → Kommagetrennte Werte (.csv)“ exportieren, wird die Datei im UTF-8-Format gespeichert. Müssen Sie Excel verwenden, wählen Sie unter „Speichern unter“ die Kodierung UTF-8 (mit BOM) oder wandeln den Zeichensatz in einem Texteditor (z. B. VSCode) um, bevor Sie die Datei hochladen.

### BASE

Auch bei BASE lassen sich Produkte per CSV in Massen erfassen und aktualisieren. Laden Sie im Admin-Bereich von BASE über „Produktliste“ → „CSV herunterladen“ die Vorlage herunter, füllen Sie die erforderlichen Felder aus und laden Sie die Datei über „CSV hochladen“ hoch. Das Format von BASE ist vergleichsweise einfach, doch weil die Bild-URLs direkt in die CSV eingetragen werden, müssen die Bilder vorher an einem Speicherort mit öffentlicher URL bereitliegen. Bei vielen Bildern kostet diese Vorbereitung Zeit.

BASE bietet außerdem eine SKU-Verwaltung über Produktvarianten (Optionsfunktion), doch der CSV-Import kann Optionen nur eingeschränkt einrichten. Bei einer komplexen Variantenstruktur ist es daher realistisch, den Import mit Einzelerfassung zu kombinieren.

### EC-CUBE

EC-CUBE ist eine Open-Source-Plattform, die häufig bei eigenen Onlineshops mittlerer und größerer Unternehmen zum Einsatz kommt. In EC-CUBE 4 ist im Admin-Bereich die Funktion „Produkt-CSV-Registrierung“ standardmäßig enthalten; durch das Hochladen einer CSV-Datei lassen sich Produktinformationen in Massen erfassen. Das CSV-Format von EC-CUBE verwendet eigene Spaltennamen wie „Produkt-ID“, „Produktname“, „Spezifikationsklassifizierung 1“ und „Spezifikationsklassifizierung 2“, wobei jede Variante (Spezifikation) in einer eigenen Zeile steht.

Auch bei EC-CUBE ist UTF-8 der Standardzeichensatz, und das offizielle Handbuch empfiehlt ebenfalls die Bearbeitung mit Google Tabellen. Da EC-CUBE auf einem eigenen Server läuft, kann ein großer Import durch das PHP-Speicherlimit oder Timeout-Einstellungen auch mittendrin abbrechen. Sicherer ist es, jeden Import in Blöcke von jeweils einigen Hundert Datensätzen aufzuteilen.

## Vorlagen für Produktbeschreibungen und Serienerstellung mit KI

### So erstellen Sie eine Beschreibungsvorlage

Je mehr Produkte es gibt, desto unrealistischer wird es, jede Beschreibung jedes Mal von Grund auf zu schreiben. Als Erstes sollten Sie für jede Kategorie oder jeden Produkttyp eine Beschreibungsvorlage vorbereiten.

Bei Bekleidung etwa sieht die Grundstruktur so aus:

- [Merkmale und Nutzen des Produkts] (2 bis 3 Sätze)
- [Material und Spezifikationen]
- [Größen- und Farbvarianten]
- [Anlässe und Verwendungszwecke]
- [Hinweise und Pflege]

Wenn diese Struktur für alle Produkte einheitlich ist, entstehen auch bei wechselnder Zuständigkeit gleichbleibende Beschreibungen, und aus SEO-Sicht ist ein bestimmter Textumfang samt Struktur gesichert.

### Beschreibungen in Serie mit ChatGPT erstellen

Steht die Vorlage, beschleunigt der Einsatz von ChatGPT (GPT-4o usw.) die Erstellung von Beschreibungen enorm. Der grundlegende Ablauf sieht so aus:

1. Produktname, Material, Spezifikationen, Zielgruppe usw. als Eingabeinformationen zusammenstellen
2. Im Prompt angeben: „Erstellen Sie eine Produktbeschreibung nach der folgenden Vorlage“
3. Vorlagenstruktur und Eingabeinformationen gemeinsam an ChatGPT übergeben
4. Den ausgegebenen Text prüfen und nur fehlerhafte oder unpassende Stellen korrigieren

Aus der Praxis von E-Commerce-Verantwortlichen hört man häufig, dass sich die Erstellung einer Beschreibung, die früher 30 Minuten pro Produkt dauerte, auf etwa 5 Minuten verkürzen lässt. Kombiniert man zudem Google Tabellen mit GAS (Google Apps Script), um eine API aufzurufen, ist sogar eine Teilautomatisierung möglich: Es genügt, die Produktinformationen in die Tabelle einzufügen, und die Beschreibungen werden automatisch erzeugt.

Von generativer KI erstellte Beschreibungen bergen allerdings das Risiko sachlicher Fehler. Wichtig ist eine Betriebsregel, nach der Zahlenwerte und Eigennamen wie Spezifikationen und Materialbezeichnungen immer von einem Menschen geprüft werden.

### Die KI-Funktion von Shopify (Magic) nutzen

Shopify enthält mit „Shopify Magic“ eine KI-Funktion zur Erstellung von Produktbeschreibungen; Beschreibungsentwürfe lassen sich direkt auf der Produkterfassungsseite im Admin-Bereich erzeugen. Da schon die Eingabe von Produktname und Schlüsselwörtern einen Entwurf liefert, eignet sie sich als Einstieg, wenn Sie KI ohne zusätzliches externes Tool nutzen möchten. Allerdings ist die Genauigkeit für den englischsprachigen Raum hoch, und für die Qualität auf Japanisch braucht es teils einen sorgfältig formulierten Prompt.

## Gebündelter Bilder-Upload und Verwaltung: die wichtigsten Punkte

Neben den Beschreibungen macht der Upload der Produktbilder die Erfassung besonders aufwendig. Vor allem wenn ein Produkt mehrere Bilder hat (Haupt-, Neben- und Variantenbilder), reicht die Zeit nie, wenn man sie einzeln einfügt.

Bei Shopify genügt es, beim CSV-Import in der Spalte „Image Src“ die öffentliche URL des Bildes anzugeben, um Upload und Zuordnung zugleich zu erledigen. Das Vorgehen: Die Bilddateien vorab im Shopify-Menü „Dateien“ oder in einem Cloud-Speicher (Google Drive, S3 usw.) hochladen, die URLs abrufen und gesammelt in die CSV eintragen.

Auch bei BASE wird die öffentliche URL in die Bild-URL-Spalte der CSV eingetragen. Um viele Bilder auf einmal in öffentliche URLs umzuwandeln, ist es effizient, in Google Drive Freigabelinks zu erstellen oder einen Bild-Hosting-Dienst wie Imgur oder Cloudinary zu nutzen.

Bei EC-CUBE können Sie die Bilddateien per FTP gebündelt in einen bestimmten Ordner auf dem Server hochladen und anschließend die Dateinamen in die CSV eintragen. Mit einem Tool, das den lokalen Bilderordner mit dem Server abgleicht (z. B. FileZilla), lassen sich auch einige Hundert Bilder auf einmal übertragen.

Auf jeder Plattform gilt: Wenn Sie die Bilddateinamen nach einer einheitlichen Regel wie „Produktcode_01.jpg“, „Produktcode_02.jpg“ vergeben, lassen sich die Dateinamen beim Erstellen der CSV per Tabellenfunktion automatisch erzeugen, und Übertragungsfehler werden deutlich seltener.

## Häufige Fehler beim CSV-Import und ihre Lösungen

Beim tatsächlichen CSV-Import stößt man auf verschiedenste Fehler. Hier die wichtigsten samt Lösungen.

<strong>Fehler durch Zeichensalat</strong>: Wenn japanischer Text als Kästchen („Tofu-Zeichen“) erscheint, liegt es fast immer am Zeichensatz. Wie oben beschrieben, erstellen und speichern Sie die CSV in Google Tabellen oder konvertieren sie in einem Texteditor nach UTF-8 und laden sie erneut hoch.

<strong>Fehler durch abweichende Spaltennamen</strong>: Weicht auch nur ein Buchstabe vom geforderten Spaltennamen der Plattform ab, kommt es zu einem Fehler. Am sichersten ist es, zuerst die offizielle Beispiel-CSV herunterzuladen und daraus nicht benötigte Spalten zu löschen. Achten Sie auch auf Unterschiede zwischen Groß- und Kleinschreibung bei den Spaltennamen.

<strong>Fehler bei der Variantenerfassung (Shopify)</strong>: Wenn Sie mehrere Varianten desselben Produkts erfassen, führt eine Zeile mit leerem Handle zu einem Fehler. Tragen Sie in allen Variantenzeilen außer der ersten dasselbe Handle ein. Das richtige Format: Der Title steht nur in der ersten Zeile, in den folgenden Variantenzeilen bleibt er leer.

<strong>Lagerbestand wird nicht übernommen</strong>: Sowohl bei Shopify als auch bei EC-CUBE kann es vorkommen, dass die Bestandsspalte bei Produkten ohne aktivierte Bestandsverwaltung nicht übernommen wird, auch wenn Sie sie ausfüllen. Prüfen Sie vor dem CSV-Import zunächst die Einstellung zur Bestandsverfolgung.

<strong>Bilder werden nicht angezeigt</strong>: Bilder erscheinen nicht, wenn die URL falsch ist oder das Bild auf privat gestellt ist. Machen Sie es sich zur Gewohnheit, die URL direkt in den Browser einzufügen und zu prüfen, ob das Bild angezeigt wird.

## Varianten und SKU-Verwaltung: Hinweise je Plattform

### Variantenverwaltung bei Shopify

Shopify verwaltet Varianten über das Konzept der Optionen. Pro Produkt sind bis zu 3 Optionen möglich (z. B. Farbe, Größe, Material), und jede Option kann bis zu 100 Werte enthalten. In der CSV werden Varianten über die Spalten „Option1 Name“, „Option1 Value“, „Option2 Name“ und „Option2 Value“ abgebildet, und es werden so viele Zeilen ergänzt, wie es SKU-Kombinationen gibt. Bei 3 Farben und 4 Größen sind also 12 Zeilen nötig.

SKU-Codes werden in der CSV in der Spalte „Variant SKU“ gepflegt. Wenn Sie eine Anbindung an das eigene Warenwirtschaftssystem oder ein Lagerverwaltungssystem (WMS) planen, bestimmt die Übereinstimmung dieser SKU-Codes direkt die Genauigkeit des späteren Datenabgleichs und der Bestandssynchronisation.

### Optionsverwaltung bei BASE

BASE richtet Varianten über die „Optionsfunktion“ ein, doch im Vergleich zu Shopify ist die Optionsverwaltung per CSV eingeschränkt. Um zugleich mehrere Optionen wie Farbe und Größe zu hinterlegen, muss man grundsätzlich im Admin-Bereich einstellen; für Shops mit komplexer SKU-Struktur ist das eher ungeeignet. Wenn Sie eine Plattform im Hinblick auf ein großes Sortiment auswählen, sollten Sie auch die Freiheit bei der SKU-Verwaltung zu Ihren Auswahlkriterien zählen.

### Spezifikationsverwaltung bei EC-CUBE

EC-CUBE verwaltet Varianten über das Konzept der „Spezifikation“. Es lassen sich zwei Achsen festlegen, Spezifikation 1 (z. B. Farbe) und Spezifikation 2 (z. B. Größe), und für jede Kombination können Bestand, Preis und SKU-Code einzeln eingestellt werden. In der CSV wird pro Variante eine Zeile verwendet, in der die Kombination aus Produktcode und Spezifikation eindeutig angegeben ist. Weil Spezifikationen vorab im Admin-Bereich im Stammdatensatz angelegt sein müssen, bevor man sie hinzufügen kann, sollten Sie diese Vorbereitung vor dem CSV-Import nicht vergessen.

## Produkterfassung beim Verkauf ins Ausland

Wenn Sie Ihre Produkte auch ins Ausland verkaufen, ist die Effizienz bei der Produkterfassung noch wichtiger als im reinen Inlandsgeschäft. Die mit ChatGPT erstellte Vorlage für Produktbeschreibungen kann auch als Grundlage für die Übersetzungsarbeit dienen. Bei Shopify werden Produktnamen und Beschreibungen jedoch nicht automatisch übersetzt, nur weil eine Sprache hinzugefügt wurde; der Import von Übersetzungen oder die Einrichtung in einer Übersetzungs-App ist zusätzlich nötig. Ebenfalls zu beachten: Bleiben der SEO-Meta-Titel und die Meta-Beschreibung eines Produkts auf den Standardeinstellungen, wird die Übersetzung dieser Felder gar nicht übernommen. Wenn Sie Ihre Produktstammdaten per CSV zentral verwalten, hilft es gegen vergessene Aktualisierungen, für jede Sprache ein eigenes Übersetzungsblatt anzulegen und die Daten mit dem Produktcode (SKU) als Schlüssel zu übertragen. Wenn Sie die mehrsprachige Produkterfassung und die Lokalisierung der Beschreibungen ebenfalls der KI überlassen möchten, kommt eine Lösung wie Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, in Betracht.

## FAQ

**Q. Ab wie vielen Produkten lohnt sich die Massenerfassung per CSV?**

A. Als Richtwert empfiehlt es sich, ab 20 Produkten die Massenerfassung in Betracht zu ziehen. Bei höchstens 10 Produkten kann die Einzelerfassung angesichts des Vorbereitungsaufwands für die CSV effizienter sein. Bei Migrationen aus einem bestehenden System und bei Shops, deren Sortiment voraussichtlich weiter wächst, senkt es die langfristigen Betriebskosten erheblich, wenn man die Stammdaten von Anfang an auf das CSV-Format ausrichtet.

**Q. Sind mit ChatGPT erstellte Produktbeschreibungen gut für die SEO?**

A. Bei richtiger Anwendung ja. Werden jedoch mit demselben Prompt in großer Menge Beschreibungen erzeugt, die inhaltlich fast identisch ausfallen, besteht das Risiko, dass Google sie als doppelten Inhalt einstuft. Nötig sind Maßnahmen wie unterschiedliche Merkmalsangaben für jedes Produkt oder das Ergänzen eigener Informationen (Herkunft des Materials, Hintergründe der Herstellung usw.) nach der Generierung. Außerdem wird beim Helpful Content Update (HCU) von Google Information bewertet, die für Nutzer wirklich hilfreich ist. Wichtig für die Qualität ist, nicht alles der KI zu überlassen, sondern Beschreibungen mit „menschlicher Handschrift“ zu schaffen, die Fachwissen und Bewertungen aus Käufersicht ergänzen.

**Q. Wie verwaltet man Produktdaten, wenn dieselben Produkte auf mehreren E-Commerce-Plattformen verkauft werden?**

A. Da sich das CSV-Format je Plattform unterscheidet, ist es sinnvoll, zentrale Stammdaten in Excel oder Google Tabellen zu pflegen und sie jeweils in das Format der einzelnen Plattform umzuwandeln. Wenn der Produktcode (SKU) als gemeinsamer Schlüssel dient und ein Mechanismus per Funktionen oder GAS die Daten aus dem Stammdatenblatt in die Blätter der jeweiligen Plattform überträgt, lassen sich vergessene Aktualisierungen und Eingabefehler leichter vermeiden. Bei mehr als 500 Produkten kann die Einführung eines PIM (Produktinformationsmanagement-Systems) den Verwaltungsaufwand für den Multichannel-Vertrieb grundlegend senken.

**Q. Lassen sich per CSV erfasste Produktinformationen unverändert mehrsprachig nutzen?**

A. Nein, sie werden nicht ohne Weiteres mehrsprachig. Bei Shopify werden Produktnamen und Beschreibungen auch nach dem Hinzufügen einer Sprache nicht automatisch übersetzt; der Import von Übersetzungen oder die Einrichtung in einer Übersetzungs-App ist nötig. Auch bei der Verwaltung per CSV ist es realistisch, für jede Sprache ein eigenes Übersetzungsblatt anzulegen.

## Fazit und Erkenntnisse: Eine effiziente Produkterfassung ist das Fundament für das Wachstum im E-Commerce

Produkterfassung ist keine Aufgabe, die man „einfach erledigt“, sondern eine Arbeit, die strategisch gestaltet werden sollte. Wer den CSV-Import einrichtet, Beschreibungen zu Vorlagen macht und KI als Hilfsmittel einbindet, kann die Arbeitszeit der Zuständigen erheblich verkürzen. Die frei werdende Zeit lässt sich für wertschöpfendere Aufgaben wie Produktplanung, Maßnahmen zur Kundengewinnung und Kundenbetreuung einsetzen.

Die Beschäftigung mit einer effizienteren Produkterfassung führt letztlich auch zu besseren Produktseiten, stärkerer SEO und genauerer Bestandsverwaltung. Beginnen Sie am besten damit, das zu Ihrer Plattform passende CSV-Format zu prüfen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Leitfaden zur Massenerfassung von E-Commerce-Produkten und zur CSV-Nutzung (auf Japanisch)](https://bindec.jp/media/555953137422/)
- [Vollständige Anleitung zum CSV-Import bei Shopify (auf Japanisch)](https://ul-logi.jp/blog/ec-site/shopify-csv/)
- [EC-CUBE 4: Handbuch zur Produkt-CSV-Registrierung (offiziell, auf Japanisch)](https://www.ec-cube.net/manual/ec-cube4/product/product_csv_upload.php)
- [Automatische Erstellung von Produktbeschreibungen mit KI (ecbeing, auf Japanisch)](https://www.ecbeing.net/ai/contents/detail/61)
- [Ablauf zur Serienerstellung von Produktbeschreibungen mit ChatGPT (note, auf Japanisch)](https://note.com/ai__worker/n/n7f90d4784f24)
- [Überblick über die Funktionen zur E-Commerce-Betriebsverwaltung (mercart, auf Japanisch)](https://mercart.jp/functions/operation)
- [Praxisbeispiel zu Produkterfassung und Betriebseffizienz im Onlineshop (note, auf Japanisch)](https://note.com/brightiers/n/n9378d82c66ec)
- [Übersetzen Ihres Shops - Shopify Hilfe-Center](https://help.shopify.com/en/manual/markets/languages/translate)
- [Sprachen - Shopify Hilfe-Center](https://help.shopify.com/en/manual/international/languages)
