---
layout: ec-guide-post.njk
title: "Bestandsverwaltungssysteme für den Onlineshop im Vergleich｜So vermeiden Sie Fehler mit Shopify und WMS-Anbindung"
description: "Von den Grenzen der Shopify-Bestandsverwaltung über die Unterschiede zwischen OMS und WMS und einen Vergleich gängiger Systeme bis zum Gesamtbild der Automatisierung durch Anbindung: So vermeiden Sie Fehler in der Bestandsverwaltung Ihres Onlineshops."
thumbnail: https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop
date: 2026-06-19
topic: inventory
locale: de
tags:
  - ec-guide
  - Shopify
  - Bestandsverwaltung
  - WMS
  - OMS
  - Systemanbindung
  - Automatisierung
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für Auslandsgeschäft
---

## Kurz erklärt: Was ändert sich durch die Anbindung eines Bestandsverwaltungssystems? Das Gesamtbild

„Die Bestellung ist da, aber die Ware nicht auf Lager.“ „Die Bestände auf mehreren Marktplätzen stimmten nicht überein, und wir haben doppelt verkauft.“ Wer im E-Commerce arbeitet, kennt vermutlich mindestens eine dieser Situationen.

Für E-Commerce-Unternehmen mit Jahresumsätzen in Milliardenhöhe (japanische Yen) hängen Umsatz und Kundenvertrauen unmittelbar von der Genauigkeit der Bestandsverwaltung ab. Mit manuellen CSV-Aktualisierungen und Sichtkontrollen kommt man bei wachsender Zahl von SKUs (Artikelvarianten) und Vertriebskanälen früher oder später nicht mehr zurecht.

Dieser Beitrag behandelt fünf Punkte:

<strong>(1) Was die Bestandsverwaltung von Shopify leistet und wo ihre Grenzen liegen</strong>  
<strong>(2) Der Unterschied zwischen „bestandszentriertem Typ (OMS)“ und „lagerverwaltendem Typ (WMS)“ und Kriterien für die Auswahl</strong>  
<strong>(3) Merkmale und Preise gängiger Systeme (Next Engine, Logikura, Hapilogi, mylogi u. a.) im Vergleich</strong>  
<strong>(4) Das Gesamtbild der Automatisierung durch OMS- und WMS-Anbindung</strong>  
<strong>(5) Systemdesign gegen Fehlversand und Doppelverkäufe sowie eine Beispielrechnung zum Kosten-Nutzen-Verhältnis</strong>

Wenn Sie als E-Commerce-Verantwortliche oder Geschäftsführer an die Grenzen manueller Verwaltung stoßen, lesen Sie gern bis zum Ende.

---

## Was die Standardfunktionen von Shopify leisten und was nicht

### Die in Shopify enthaltene Bestandsverwaltung

Shopify bringt schon allein eine gewisse Bestandsverwaltung mit. Auf der Produktseite im Adminbereich lässt sich der Bestand je Variante (SKU) nach Farbe und Größe einsehen, und wenn die Einstellung „Bestand verfolgen“ aktiviert ist, wird der Bestand automatisch reduziert. Per CSV-Import und -Export lässt sich außerdem eine größere Zahl von Produktbeständen auf einmal aktualisieren.

Auf der Bestandsseite im Adminbereich kann man nach Versandstatus oder Bestandsmenge filtern. Ob bei ausverkauften Artikeln „weiterverkaufen“ oder „nicht kaufbar“ gelten soll, lässt sich ebenfalls je Produkt festlegen.

### Drei Situationen, in denen die Standardfunktionen an ihre Grenzen stoßen

Mit wachsender Unternehmensgröße kommt jedoch zwangsläufig der Punkt, an dem die Standardfunktionen von Shopify nicht mehr ausreichen.

<strong>Problem 1: Wachsende SKU-Zahl</strong>  
Bei Produkten mit vielen Varianten wie Bekleidung oder Lebensmitteln (Farbe, Größe, Geschmack usw.) kann die Zahl der SKUs in die Hunderte oder Tausende gehen. Wer in dieser Lage weiter per CSV manuell aktualisiert, produziert häufig vergessene Updates und Eingabefehler.

<strong>Problem 2: Verwaltung mehrerer Lager</strong>  
Wer ein eigenes Lager und externe Logistik (3PL, Third-Party-Logistik) parallel nutzt, kann die Bestände je Standort mit den Shopify-Standardfunktionen kaum genau erfassen. Auch die Entscheidung, welche Bestellung aus welchem Lager versendet wird, ist manuell irgendwann nicht mehr zu bewältigen.

<strong>Problem 3: Vertrieb über mehrere Kanäle</strong>  
Wer Shopify parallel zu Amazon, Rakuten, Yahoo! Shopping und anderen Marktplätzen betreibt und die Bestände je Marktplatz einzeln aktualisiert, sieht Bestände beliebter Artikel nicht in Echtzeit. Auf der einen Seite ist die Ware ausverkauft, auf der anderen wird zu viel verkauft. Das ist der sogenannte „Doppelverkauf“.

---

## „Bestandszentriertes System (OMS)“ oder „Lagerverwaltungssystem (WMS)“: Unterschiede und Auswahlkriterien

### Die Aufgaben der beiden Typen im Überblick

Bestandsverwaltungssysteme lassen sich grob in zwei Typen einteilen.

<strong>OMS (Order Management System, Auftragsverwaltungssystem)</strong> bündelt Bestelldaten aus mehreren Vertriebskanälen und automatisiert Bestandszuweisung und Versandanweisung. Das System entscheidet, über welchen Kanal verkauft wurde und aus welchem Lager die Ware kommt. Es eignet sich daher für Händler, die über mehrere Kanäle verkaufen.

<strong>WMS (Warehouse Management System, Lagerverwaltungssystem)</strong> ist auf die physischen Abläufe im Lager spezialisiert: Wareneingangsprüfung, Lagerplatzverwaltung, Kommissionierung und Versandkontrolle. Im Mittelpunkt steht, genau zu wissen, was in welcher Menge wo liegt, und die Versandgenauigkeit zu erhöhen.

### Welches System passt? Orientierungshilfe

Als Faustregel ist ein OMS eine realistische Option, <strong>wenn Sie 50 oder mehr SKUs haben und auf mindestens zwei Marktplätzen oder Kanälen verkaufen</strong>. Wer ein eigenes Lager betreibt und mehr als 1.000 Sendungen pro Monat verschickt, sollte zudem ein WMS in Betracht ziehen.

Kombiniert man OMS und WMS, lässt sich der gesamte Ablauf „Bestellimport → Bestandszuweisung → Versandanweisung → Lagerarbeit → Bestandsabgleich“ vollständig automatisieren. Das ist die ideale Konstruktion mit den wenigsten Fehlern und den geringsten Personalkosten.

---

## Vergleich gängiger Systeme: Merkmale, Preise und Art der Shopify-Anbindung

### Next Engine (Hamee Corporation)

Ein im japanischen E-Commerce weithin bekanntes System vom Typ OMS. Es unterstützt mehr als 50 Marktplätze und Shop-Systeme, darunter Amazon, Rakuten, Yahoo! Shopping und Shopify, und automatisiert Auftragsverwaltung, Bestandsverwaltung, Produktanlage und Lageranbindung aus einer Hand. Die Anbindung an Shopify erfolgt per API in Echtzeit; vom Bestellimport bis zum Bestandsabgleich läuft alles automatisch.

Der Preis setzt sich aus einer monatlichen Grundgebühr von 2.200 Yen (inkl. Steuern) und einer nutzungsabhängigen Gebühr je nach Bestellanzahl zusammen. Als Richtwert gelten einige Yen bis gut zehn Yen pro Bestellung. Das Preismodell wird mit wachsender Größe günstiger und wird häufig von E-Commerce-Unternehmen mit einem Monatsumsatz ab 10 Millionen Yen genutzt.

### Logikura

Ein SaaS-System mit Stärken im WMS-Bereich, das Kommissionierung und Versandkontrolle per Barcode-Scan unterstützt. Die Anbindung an Shopify erfolgt automatisch per API, die Bestände werden nahezu in Echtzeit synchronisiert. Die Monatskosten hängen von der Größe ab; es gibt auch Tarife, mit denen man klein anfangen kann. Das System passt zu E-Commerce-Unternehmen mit eigenem Lager.

### Hapilogi (Hapilogi Co., Ltd.)

Besonderes Merkmal ist, dass Versandabwicklung (3PL) und System aus einer Hand angeboten werden. Für Händler, die kein eigenes Lager haben und die Logistik auslagern möchten, ist es praktisch, Lagerarbeit und WMS als Paket zu nutzen. Die Anbindung an Shopify erfolgt über eine App, und Bestelldaten werden automatisch an das Lager übergeben.

### mylogi (Mylogi Inc.)

Ein vergleichsweise neues Cloud-WMS mit niedrigen Einstiegshürden: keine Einrichtungsgebühr und Monatspreise ab einigen zehntausend Yen. Neben Shopify lässt es sich auch mit BASE und ColorMe Shop verbinden und wird von kleinen und mittleren E-Commerce-Unternehmen zunehmend als erstes WMS gewählt.

---

## Das Gesamtbild der Automatisierung durch OMS- und WMS-Anbindung

### „Bestellimport → Versandanweisung → Bestandsabgleich“ automatisch verbinden

Ist die Systemanbindung richtig aufgebaut, läuft der folgende Ablauf ohne menschliches Zutun.

<strong>SCHRITT 1: Bestellimport</strong>  
Bestelldaten aus mehreren Marktplätzen werden automatisch im OMS gesammelt. Bestellinhalt, Kundendaten und Zahlungsstatus werden zentral verwaltet, und Dublettenprüfung und Stornierungen übernimmt das System.

<strong>SCHRITT 2: Bestandszuweisung und Versandanweisung</strong>  
Das OMS prüft die Bestandslage, weist den Bestand automatisch zu und sendet die Versandanweisung an das Lager (WMS). In dieser Phase steht fest, aus welchem Lager, mit welchem Versanddienstleister und wann versendet wird.

<strong>SCHRITT 3: Lagerarbeit und Versand</strong>  
Das WMS erstellt die Pickliste, und per Barcode-Scan erfolgen Kontrolle, Verpackung und Druck des Versandetiketts. Auch die doppelte Kontrolle zur Vermeidung von Fehlversand übernimmt das System.

<strong>SCHRITT 4: Bestandsabgleich und Statusaktualisierung</strong>  
Nach dem Versand wird der Bestand in Echtzeit in Shopify und den Marktplätzen aktualisiert. Auch die Sendungsnummer wird automatisch per E-Mail an den Kunden gesendet.

Wird dieser Kreislauf automatisiert, lässt sich Arbeit, die Mitarbeitende bisher täglich mehrere Stunden gekostet hat, auf nahezu null reduzieren.

---

## Systemdesign gegen Fehlversand und Doppelverkäufe

### Wo entstehen Fehlversände?

Die meisten Ursachen für Fehlversand liegen dort, wo Menschen per Augenschein entscheiden. Handgeschriebene Versandaufträge, Bestandsaktualisierung per CSV-Einfügen, Kommissionierung ohne Barcode: Solange es solche analogen Schritte gibt, werden Fehler nie auf null sinken.

Der Grundgedanke beim Systemdesign lautet, Schritte mit menschlicher Entscheidung so weit wie möglich durch das System zu ersetzen. Konkret sind drei Maßnahmen wirksam.

<strong>(1) Bestandszuweisung in Echtzeit</strong>  
Sobald eine Bestellung bestätigt ist, reserviert das System den Bestand und gibt ihn sofort an die angezeigten Bestandsmengen in anderen Kanälen weiter. So lässt sich das Risiko ausschließen, dass dasselbe Produkt gleichzeitig über mehrere Kanäle verkauft wird.

<strong>(2) Verbindliche Barcode-Kontrolle</strong>  
Beim Versand prüft das System per Barcode-Scan, ob es sich um das richtige Produkt handelt und die Menge stimmt. Da man sich nicht allein auf das Auge verlässt, sinkt die Genauigkeit auch in der Hochsaison nicht.

<strong>(3) Stornierungen und Retouren in Echtzeit anbinden</strong>  
Bei Stornierung oder Retoure erhalten OMS und WMS sofort eine Meldung, und der Bestand wird wieder aufgestockt. Verzögert sich diese Anbindung, bleiben Bestellungen liegen, die nicht versendet werden können, und Bestandsabweichungen summieren sich.

### Kosten-Nutzen-Betrachtung

Die Einführungskosten eines Bestandsverwaltungssystems liegen je nach Größe üblicherweise bei etwa 30.000 bis 300.000 Yen pro Monat. Dem stehen Personalkosten und Fehlerbehebungskosten der manuellen Verwaltung gegenüber, die sich wie folgt überschlagen lassen:

- Zeitaufwand einer Mitarbeiterin oder eines Mitarbeiters für Bestandsaktualisierung: 2 Stunden pro Tag × 20 Tage = 40 Stunden pro Monat
- Umgerechnet auf einen Stundensatz von 3.000 Yen: entspricht 120.000 Yen pro Monat
- Bearbeitungskosten je Fehlversand (erneuter Versand, Reklamationsbearbeitung, Erstattung usw.): durchschnittlich 5.000 bis 10.000 Yen

Treten monatlich 10 Fehlversände auf, entstehen allein dadurch Kosten von 50.000 bis 100.000 Yen pro Monat. Im Vergleich zu den Systemkosten amortisiert sich die Einführung in vielen Fällen innerhalb von 1 bis 3 Monaten.

---

## Praxisbeispiele: Unternehmen, die ihren Betrieb durch Systemanbindung verändert haben

### Iris Ohyama: Optimierung der E-Commerce-Bestandsverwaltung

Iris Ohyama, mit einem breiten Sortiment an Haushaltswaren und Elektrogeräten, verwaltet über Amazon, Rakuten und den eigenen Onlineshop mehrere zehntausend SKUs und mehr. Das Unternehmen hat mit OMS- und WMS-Anbindung eine zentrale Bestandsverwaltung aufgebaut und damit Echtzeit-Bestandsabgleich über alle Kanäle sowie automatisierten Versand erreicht. Es gilt in der E-Commerce-Branche als Referenz für eine Organisation, die Überbestände und Fehlbestände gleichermaßen begrenzt und große Bestellmengen mit wenig Personal abwickelt.

### Visionary Holdings (Megane Super u. a.): Bestandsverwaltung als digitale Transformation

Visionary Holdings, zu dem unter anderem Megane Super gehört, hat die Bestände von stationären Filialen und Onlinehandel zusammengeführt. Im Rahmen des Omnichannel-Konzepts wurde ein System eingeführt, das Filial- und Online-Bestände in Echtzeit zentral verwaltet. So sind Erlebnisse möglich wie „in der Filiale ausverkauft, aber online bestellbar“ oder „online bestellte Ware in der Filiale abholen“. Das Beispiel gilt als Fall, in dem die Komplexität der SKU-Verwaltung durch Automatisierung gelöst wurde.

---

## Bestandsverwaltung beim Verkauf ins Ausland

Beim Verkauf ins Ausland kommt es in der Bestandsverwaltung auf zwei Dinge an: den Bestand je Standort danach zu erfassen, wo wie viel liegt, und im Produktstamm die für den Zoll nötigen Angaben zu hinterlegen.

In Shopify lassen sich Lager, Läden und Logistikdienstleister als „Standorte“ (Locations) anlegen, und der Bestand wird je Standort verwaltet. Wie viele Standorte hinzugefügt werden können, hängt vom Tarif ab. Auch wenn Ware in einem Auslandslager oder bei einem Logistikdienstleister liegt, kann sie als Standort angelegt und getrennt vom Inlandslager nachverfolgt werden. Welchem Standort Online-Bestellungen zugewiesen werden, lässt sich über Regeln festlegen, die automatisch anhand von Verfügbarkeit und Entfernung zum Kunden zuweisen.

Der zweite Punkt sind die für den Zoll nötigen Produktdaten. In Shopify können Sie je Produkt Ursprungsland und HS-Code (Code zur Klassifizierung von Waren im internationalen Handel) hinterlegen, auch per Massenbearbeitung oder CSV. Diese Angaben dienen der Schätzung von Zöllen und Einfuhrabgaben, die ausländischen Kunden an der Kasse angezeigt werden. Shopify weist darauf hin, dass fehlende oder falsche Codes zu Verzögerungen beim Zoll, Beschlagnahmung oder Einfuhrverweigerung führen können.

Wenn Sie ein OMS oder WMS angebunden haben, sollten Sie vorab festlegen, in welchem System Ursprungsland und HS-Code gepflegt und in welche Systeme sie synchronisiert werden. Dann lässt sich der Auslandsversand leichter im selben Ablauf wie der Inlandsversand abwickeln. Wenn Sie in einem eigenen Onlineshop für das Ausland auch die Festlegung der Verkaufsländer je Produkt und die Preisanzeige in mehreren Währungen gebündelt verwalten möchten, ist auch Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, eine Option.

---

## FAQ

**Q. Soll ich Next Engine oder Logikura wählen?**

A. Der Hauptunterschied liegt in der Rolle: OMS-Typ oder WMS-Typ. Wenn Sie über mehrere Marktplätze und Kanäle verkaufen und zuerst die Auftragsverwaltung automatisieren möchten, passt Next Engine (OMS). Wenn Sie ein eigenes Lager betreiben und die Genauigkeit bei Kommissionierung und Kontrolle im Lager erhöhen möchten, passt Logikura (WMS). Liegen beide Herausforderungen vor, ist auch die Kombination von Next Engine mit einem WMS gängig.

**Q. Bis zu welcher Größe genügt die Standard-Bestandsverwaltung von Shopify?**

A. Als Richtwert können die Standardfunktionen ausreichen, wenn Sie bis zu 50 SKUs haben, nur über Shopify verkaufen und monatlich einige hundert Bestellungen erhalten. Darüber hinaus steigen das Risiko von Verzögerungen bei der Bestandsaktualisierung und von Eingabefehlern. Wer auf zwei oder mehr Marktplätzen verkauft, sollte frühzeitig externe Systeme prüfen.

**Q. Wie lange dauert die Einführung eines Bestandsverwaltungssystems?**

A. Bei SaaS-basierten OMS und WMS sind viele Systeme einschließlich Einrichtung und Anbindung schon nach etwa 2 bis 4 Wochen einsatzbereit. Ist jedoch eine Anbindung an bestehende Systeme (ERP oder Kernsysteme) nötig oder gibt es viele Anpassungen, kann es auch 2 bis 3 Monate oder länger dauern. Klären Sie vor der Einführung Ihre Anforderungen und fragen Sie den Systemanbieter nach der voraussichtlichen Projektdauer.

**Q. Sollte ich beim Verkauf ins Ausland den Bestand getrennt vom Inlandsbestand verwalten?**

A. Liegt die Ware in einem Auslandslager oder bei einem Logistikdienstleister, wird der Bestand grundsätzlich je Standort getrennt verwaltet. In Shopify können Lager als Standorte angelegt und der Bestand je Standort geführt werden. Bei Direktversand aus dem Inlandslager ins Ausland lässt sich derselbe Bestand wie für das Inland verwenden. Wenn Sie je Produkt Ursprungsland und HS-Code hinterlegen, dienen diese Angaben der Schätzung von Zöllen und Einfuhrabgaben, die ausländischen Kunden angezeigt werden.

---

## Fazit und Erkenntnisse: Die Systematisierung der Bestandsverwaltung ist keine Verteidigung, sondern eine Investition in Wachstum

Die Automatisierung der Bestandsverwaltung ist nicht bloß eine defensive Maßnahme zur Fehlerreduzierung. Die Zeit und die Ressourcen, die frei werden, wenn Arbeit mit menschlichem Eingriff an das System übergeben wird, lassen sich in offensive Aktivitäten wie Produktentwicklung, Marketing und die Erschließung neuer Kanäle lenken.

Wie in diesem Beitrag gezeigt, ist der erste Schritt, den eigenen Stand anhand dreier Größen zu bewerten – SKU-Zahl, Zahl der Vertriebskanäle und monatliche Bestellmenge – und dann zwischen bestandszentriertem System (OMS), Lagerverwaltungssystem (WMS) oder einer Kombination zu wählen.

Gängige Systeme wie Next Engine, Logikura, Hapilogi und mylogi haben jeweils unterschiedliche Stärken. Wenn auch nur einmal im Monat ein Fehlversand passiert, vergleichen Sie am besten sofort die Bearbeitungskosten mit den Systemkosten. In den meisten Fällen gilt: Je früher die Umstellung auf ein System, desto besser das Kosten-Nutzen-Verhältnis.

Wer die Bestandsverwaltung seines Onlineshops optimiert hat, sieht die nächste Stufe vor sich: grenzüberschreitender E-Commerce und die Expansion in Auslandsmärkte. Auch beim Multichannel-Vertrieb über mehrere Marktplätze im Ausland (Amazon Global, Shopify Markets, Lazada usw.) lässt sich die im Inland aufgebaute Automatisierung der Bestandsverwaltung unmittelbar weiterverwenden.

---

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

---

## Quellen

- [Was ist ein Bestandsverwaltungssystem? Bedeutung der Bestandsverwaltung im Onlineshop und Vorteile der Einführung (Japanisch) - Shopify](https://www.shopify.com/jp/blog/inventory-management-system)
- [Bestandsverwaltungssysteme für Onlineshops im Vergleich (Japanisch) - StockCrew](https://stockcrew.co.jp/insights/24-0016)
- [Vergleichstabelle von Bestandsverwaltungssystemen (Japanisch) - ASPIC](https://www.aspicjapan.org/asu/article/31244)
- [Shopify und OMS/WMS-Anbindung (Japanisch) - bindec](https://bindec.jp/media/555953145751/)
- [Was ist ein WMS? (Japanisch) - Nippon Express](https://www.nittsu.co.jp/v-site/85.html)
- [Shopify-Bestandsverwaltung und Anbindung an Next Engine (Japanisch) - Next Engine](https://next-engine.net/ec-blog/shopify-stock-management/)
- [Auswahlkriterien für ein WMS (Lagerverwaltungssystem) (Japanisch) - Nippon Express](https://www.nipponexpress.com/dcx/jp/blog/questions-help-you-choose-wms/index.html)
- [Managing locations - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/locations-management)
- [Adding HS codes to products - Shopify Help Center](https://help.shopify.com/en/manual/international/shipping/hs-codes)
