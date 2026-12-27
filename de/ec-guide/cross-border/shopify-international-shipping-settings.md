---
layout: ec-guide-post.njk
title: "Shopify: Internationalen Versand einrichten – Versandzonen, Versandkosten und Stolperfallen"
description: "So richten Sie den internationalen Versand in Shopify ein: Versandzonen und Versandkosten Schritt für Schritt nach dem Shopify Help Center. Dazu eine Beispielrechnung, wie sich gewichtsbasierte Versandkosten aus der EMS-Preisliste der Japan Post ableiten lassen, sowie Hinweise zu Zöllen, Verbotsgütern und Testbestellungen."
thumbnail: https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-11
topic: cross-border
locale: de
tags:
  - ec-guide
  - Shopify
  - Internationaler Versand
  - Versandkosten
  - Grenzüberschreitender E-Commerce
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Ein Expertenteam für E-Commerce
---

## Kurz erklärt: Internationaler Versand in Shopify startet mit Versandzonen und Versandkosten

Um in Shopify international zu versenden, nehmen Sie die gewünschten Zielländer in einen Markt auf, fügen sie einer Versandzone hinzu und legen die Versandkosten fest. Die Einstellungen finden Sie im Admin-Bereich unter „Einstellungen“ > „Versand und Lieferung“. Als Versandkosten stehen unter anderem Pauschalen, Staffelungen nach Bestellwert und Staffelungen nach Gewicht zur Auswahl.

Die Höhe der Versandkosten leiten Sie im Normalfall aus der Preisliste des Versanddienstleisters ab. Dieser Artikel zeigt anhand der EMS-Preisliste der Japan Post (Japanische Post), wie sich gewichtsbasierte Versandkosten in Shopify zusammenstellen lassen. Außerdem fasst er zusammen, worauf Sie im internationalen Versand achten sollten: Zölle, Waren, die per Auslandspost nicht verschickt werden dürfen, und Testbestellungen zur Kontrolle.

Wie Sie den Versanddienstleister selbst auswählen (Vergleich von DHL, FedEx und EMS), erklärt der Beitrag [Versanddienstleister für den grenzüberschreitenden E-Commerce im Vergleich](https://www.leap.site/de/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/). Der vorliegende Artikel beschränkt sich auf die Einstellungen in Shopify und die Festlegung der Versandkosten.

Hinweis: Die Menünamen im Admin-Bereich richten sich nach der englischen Shopify-Oberfläche. In Klammern steht jeweils die deutsche Erläuterung.

## Welche Einstellungen für den internationalen Versand in Shopify nötig sind

Für den internationalen Versand in Shopify brauchen Sie drei Dinge: Das Verkaufsland muss in einem Markt enthalten sein, Versandzone und Versandkosten müssen eingerichtet sein, und die Produkte benötigen ein hinterlegtes Gewicht. Fehlt eines der ersten beiden, können Kundinnen und Kunden im Ausland an der Kasse (Checkout) keine Versandart wählen und nicht bestellen.

1. **Land in einen Markt aufnehmen**: Laut Shopify Help Center muss ein Land in einem aktiven Markt (einer Gruppe von Ländern und Regionen, in die Sie verkaufen) enthalten sein, damit Sie dorthin verkaufen können
2. **Versandzone und Versandkosten festlegen**: Eine Versandzone ist eine Gruppe von Ländern und Regionen mit denselben Versandkosten. Die Kosten legen Sie je Zone fest
3. **Produktgewicht hinterlegen**: Bei gewichtsbasierten Versandkosten wird ein Produkt ohne Gewichtsangabe mit 0 gewertet, sodass günstigere Versandkosten als gedacht greifen

### Zwei Arten der Versandeinrichtung (Stand: November 2026)

Shopify stellt den Versand gerade schrittweise von den bisherigen „Versandprofilen“ auf „Versandoptionen je Markt“ um. Laut Help Center nutzen die meisten Shops noch Versandprofile; beim Upgrade werden bestehende Versandkosten automatisch übernommen.

Welche Variante Ihr Shop nutzt, sehen Sie unter „Einstellungen“ > „Versand und Lieferung“. Gibt es dort einen Bereich „Versandprofile“, gilt die bisherige Variante; gibt es einen Bereich „Versandoptionen“, gilt die neue. Die Schritte in diesem Artikel beziehen sich auf die Variante mit Versandprofilen, die die meisten Shops verwenden.

## So richten Sie Versandzonen und Versandkosten für das Ausland in Shopify ein

Um in Shopify eine Auslands-Versandzone anzulegen, fügen Sie im Versandprofil eine Zone hinzu, wählen die Länder aus und ergänzen anschließend die Versandkosten (Versandoption). Gelten für alle Produkte dieselben Versandkosten, genügt das standardmäßig vorhandene „Allgemeine Profil“ (General profile).

1. Im Admin-Bereich „Einstellungen“ > „Versand und Lieferung“ öffnen
2. Im Bereich „Versandprofile“ auf „Allgemeines Profil“ klicken
3. Im Bereich der Versandzonen auf „Zone hinzufügen“ klicken und einen Namen eingeben (z. B. Asien, Nordamerika)
4. Länder und Regionen auswählen und auf „Fertig“ klicken
5. Auf „Versandoption hinzufügen“ klicken, Name der Versandart, Preisart und Preis eingeben und auf „Fertig“ klicken
6. Zum Schluss auf „Speichern“ klicken

Grundsätzlich teilen Sie die Zonen nach Ländern mit gleichen Versandkosten ein. Wenn Sie EMS nutzen, ordnen Sie die Zonen am besten den Preiszonen der Japan Post zu (Zone 1 bis 5), dann lässt sich die Preisliste direkt übertragen.

### Unterschiedliche Versandkosten je Produkt: das benutzerdefinierte Profil

Sollen nur einzelne Produkte wie zerbrechliche oder sperrige Artikel andere Versandkosten haben, legen Sie über „Benutzerdefiniertes Profil hinzufügen“ ein eigenes Profil an. Laut Help Center sind bis zu 99 benutzerdefinierte Profile möglich, und jedes Produkt (jede Variante) kann nur in einem Profil sein.

Zu beachten ist: Befinden sich Produkte aus verschiedenen Profilen in derselben Bestellung, werden die jeweiligen Versandkosten addiert und als ein Betrag angezeigt. Zu viele Profile machen Sammelbestellungen daher schnell teuer.

## Versandkostenarten in Shopify und wann welche passt

In Shopify lassen sich manuell drei Preisarten festlegen: Pauschale, Staffelung nach Bestellwert und Staffelung nach Gewicht. Hinzu kommt die „carrierberechnete Versandkostenanzeige“, bei der die Preise des Versanddienstleisters automatisch an der Kasse erscheinen.

| Preisart | Inhalt | Geeignet, wenn … |
|---|---|---|
| Pauschale | Feste Versandkosten pro Bestellung | Größe und Gewicht der Produkte ähneln sich |
| Nach Bestellwert | Versandkosten je Bestellwert-Bereich | eine Grenze für kostenlosen Versand gelten soll |
| Nach Gewicht | Versandkosten je Bereich des Gesamtgewichts im Warenkorb | Auslandspost genutzt wird, deren Preis stark vom Gewicht abhängt |
| Carrierberechnet | Preise von UPS, FedEx usw. werden an der Kasse angezeigt | die Versandkosten nahe an den tatsächlichen Kosten liegen sollen |

Die carrierberechnete Variante (mit dem Konto eines Drittanbieter-Versanddienstleisters) ist laut Help Center in den Tarifen Advanced und Plus verfügbar. Im Tarif Grow steht sie gegen einen monatlichen Aufpreis oder bei Umstellung auf jährliche Zahlung zur Verfügung (Stand: November 2026).

### Kostenlosen Versand einrichten

Damit Bestellungen ab einem bestimmten Wert kostenlos versendet werden, wählen Sie im Bearbeitungsfenster der Versandoption „Kostenlosen Versand anbieten“ und tragen den „Mindestbestellwert“ ein. Da die tatsächlichen Versandkosten ins Ausland hoch sind, führt dieselbe Grenze wie im Inland schnell zu Verlusten.

## Versandkosten ins Ausland festlegen: Beispielrechnung mit der EMS-Preisliste

Versandkosten ins Ausland leiten Sie grundsätzlich aus der Preisliste des genutzten Versanddienstes ab und legen sie für jede Gewichtsstufe so fest, dass sie die tatsächlichen Kosten nicht unterschreiten. Das folgende Beispiel baut gewichtsbasierte Versandkosten in Shopify aus der Preisliste des EMS (Express Mail Service) der Japan Post auf.

### EMS-Preise nach Zone (Stand: November 2026)

Der EMS-Preis hängt von der Zielzone und vom Gewicht ab. Die wichtigsten Gewichtsstufen (Angaben in Yen):

| Gewicht | Zone 1 (China, Südkorea, Taiwan) | Zone 2 (übriges Asien) | Zone 3 (Ozeanien, Kanada, Mexiko, Naher und Mittlerer Osten, Europa) | Zone 4 (USA) |
|---|---|---|---|---|
| bis 500 g | 1.450 | 1.900 | 3.150 | 3.900 |
| bis 1 kg | 2.200 | 3.150 | 4.400 | 5.300 |
| bis 2 kg | 3.400 | 4.550 | 6.700 | 7.900 |
| bis 5 kg | 6.400 | 8.150 | 13.000 | 15.100 |

In der Preisliste der Japan Post sind in den Zonen 3 und 4 besondere Zuschläge enthalten. Dasselbe Paket von 1 kg kostet nach Taiwan 2.200 Yen, in die USA 5.300 Yen – mehr als das Doppelte.

### Beispiel: gewichtsbasierte Versandkosten für die USA

Überträgt man die EMS-Preise direkt auf eine Versandzone für die USA, ergibt sich Folgendes:

| Gewichtsbereich in Shopify | Versandkosten |
|---|---|
| 0–0,5 kg | 3.900 Yen |
| 0,5–1 kg | 5.300 Yen |
| 1–2 kg | 7.900 Yen |
| ab 2 kg (ohne Obergrenze) | 15.100 Yen |

Bei der Einrichtung gibt es drei Punkte zu beachten:

1. **Verpackungsgewicht einrechnen**: Laut Help Center wird bei gewichtsbasierten Versandkosten das im Shop hinterlegte Standard-Paketgewicht hinzugerechnet. Tragen Sie dort das Gewicht von Karton und Polstermaterial ein, dann liegt die Berechnung näher am tatsächlichen Versandgewicht
2. **Beim obersten Bereich die Obergrenze leer lassen**: Wird eine Obergrenze eingetragen, kommt es bei schwereren Bestellungen an der Kasse zu einem Fehler. Im Beispiel gilt ab 2 kg der Preis für 5 kg; wenn in Ihrem Shop Bestellungen über 5 kg vorkommen, ergänzen Sie weitere Bereiche (EMS bis 30 kg)
3. **Keine Lücken zwischen den Bereichen lassen**: Laut Help Center wird bei Lücken der Preis des nächsthöheren Bereichs angewendet, sodass unerwartet hohe Versandkosten erscheinen können

### Drei Möglichkeiten, wer die Versandkosten trägt

Wird ein Produkt für 6.000 Yen mit 1 kg einmal in die USA geschickt, entsprechen die EMS-Versandkosten von 5.300 Yen rund 88 % des Warenpreises. Für die Festlegung gibt es im Wesentlichen drei Wege:

| Vorgehen | Versandkosten für Kunden | Belastung für den Shop | Geeignet für Shops, die … |
|---|---|---|---|
| An den tatsächlichen Kosten ausrichten (nach Gewicht) | 5.300 Yen | kaum | viele Produkte mit unterschiedlichem Gewicht führen |
| Teilweise im Produktpreis berücksichtigen (z. B. pauschal 2.500 Yen) | 2.500 Yen | 2.800 Yen pro Stück | verhindern wollen, dass hohe Versandkosten vom Kauf abhalten |
| Ab einem Betrag kostenlos (z. B. ab 30.000 Yen) | ab 30.000 Yen: 0 Yen | bei einer Bestellung von 2 kg: 7.900 Yen (rund 26 % des Bestellwerts) | viele Sammelbestellungen haben und eine ausreichende Marge besitzen |

Wenn Sie einen Teil der Versandkosten in den Produktpreis einrechnen, entscheiden Sie zusammen mit der Marge, ob der vom Shop getragene Anteil (im Beispiel 2.800 Yen) auf die Auslandspreise aufgeschlagen wird. Die Grenze für kostenlosen Versand setzen Sie am besten so, dass die Versandkosten selbst bei einer Bestellung genau an der Grenze die Marge nicht übersteigen.

## Worauf Sie beim internationalen Versand mit Shopify achten sollten

Neben den Versandkosten sollten Sie beim internationalen Versand vorab klären, wer Zölle trägt, welche Waren nicht verschickt werden dürfen, wie der Versandschein erstellt wird und wie Sie Kundinnen und Kunden informieren.

### Wer zahlt Zölle und Einfuhrabgaben (DDP und DAP)?

Bei der Verteilung von Zöllen und Einfuhrabgaben gibt es DDP (Delivered Duty Paid, verzollt; der Verkäufer trägt die Kosten) und DAP (Delivered at Place; die Käuferin bzw. der Käufer zahlt bei der Zustellung). Laut Shopify Help Center zahlen Kunden bei DAP die Einfuhrkosten an den Versanddienstleister; sind sie nicht vorab bezahlt, kann der Versanddienstleister zusätzlich eine Inkassogebühr erheben.

Shopify bietet außerdem eine Funktion, die voraussichtliche Zölle und Einfuhrabgaben an der Kasse zu erheben. Laut Help Center setzt sie unter anderem voraus, dass für die Produkte HS-Codes (Klassifikationsnummern für ein- und ausgeführte Waren) hinterlegt sind und dass bei Versandetiketten ein Versanddienstleister mit DDP-Etiketten genutzt wird. Bedingungen und unterstützte Länder können sich ändern; prüfen Sie sie vor der Nutzung im Help Center.

### Prüfen, was per Auslandspost nicht verschickt werden darf

Die Japan Post befördert gefährliche Güter für den Luftverkehr wie Spraydosen, Parfüm, Nagellack, Powerbanks und E-Zigaretten nicht im internationalen Postversand; auch per Seefracht werden sie nach Angaben der Post nicht angenommen. Außerdem verbieten manche Zielländer die Einfuhr bestimmter Waren; bei Lebensmitteln und Alkohol ist besondere Vorsicht geboten.

### Den Versandschein über „Kokusai Yūbin My Page Service“ erstellen

Für die Auslandspost der Japan Post ist zur Erstellung des Etiketts der Dienst „Kokusai Yūbin My Page Service“ (Kundenkonto für Auslandspost) erforderlich; handgeschriebene Etiketten werden nicht akzeptiert. Für Sendungen unter anderem in EU-Mitgliedstaaten wird empfohlen, die HS-Codes des Inhalts anzugeben.

### Eine Informationsseite zu Versandkosten, Lieferzeiten und Zöllen anlegen

Fassen Sie für Kundinnen und Kunden im Ausland Versandkosten, ungefähre Lieferzeiten und die Zollregelung auf einer Seite zusammen, dann kennen sie die Bedingungen vor dem Kauf. Auch der Shopify-Blog empfiehlt, auf der Versandseite die Preise für internationale Pakete aufzuführen, wenn Sie ins Ausland liefern.

### Mit einer Testbestellung die Anzeige der Versandkosten prüfen

Nach der Einrichtung gehen Sie mit einer Auslandsadresse durch den Checkout und prüfen, ob die Versandkosten korrekt erscheinen. Laut Help Center behält ein abgebrochener Checkout die Versandkosten vom Zeitpunkt seiner Erstellung; verwenden Sie zur Kontrolle daher einen neuen Checkout. Erscheint die Fehlermeldung, dass an die gewählte Adresse nicht geliefert werden kann, prüfen Sie, ob das Land im Markt und in der Versandzone enthalten ist und ob die Gewichtsbereiche Lücken haben.

## Shopify und Tools für grenzüberschreitenden E-Commerce im Vergleich: Funktionen und Kosten für den Auslandsverkauf

Shopifys Stärke liegt darin, Versand, Mehrsprachigkeit, mehrere Währungen und B2B in einem Shop detailliert ausbauen zu können. Wer dagegen die Kundengewinnung im Ausland mit wenig Personal vorantreiben möchte, hat noch andere Optionen. Die wichtigsten Punkte im Überblick (Stand: November 2026, Angaben laut den offiziellen Websites der Anbieter):

| Punkt | Shopify | Leap |
|---|---|---|
| Preis (monatlich) | ab Basic 4.850 Yen (monatliche Zahlung) bzw. 3.650 Yen (jährliche Zahlung) | ab Free 0 Yen, Starter 9.800 Yen (ohne Steuer) |
| Gebühren | Bei Kartenzahlung online über Shopify Payments im Tarif Basic 3,55 % (ausländische Karten 3,9 %), in höheren Tarifen weniger. Bei externen Zahlungsdiensten 2 % Transaktionsgebühr im Tarif Basic | 6 % des Umsatzes (inklusive Gebühren für Kreditkartenzahlung) |
| Unterstützung für grenzüberschreitenden E-Commerce (Mehrsprachigkeit, Währungen, Zahlung) | Shop-Übersetzung, Preisanzeige in lokaler Währung und Shopify Markets in allen Tarifen | 22 Hauptländer, US-Dollar, Euro und Yen. Zahlung per Visa und Mastercard (B2B: Banküberweisung und Rechnung) |
| Kundengewinnung | E-Mail-Kampagnen, Kundensegmente, Marketing-Automatisierung | Lokalisierungsvorschläge, automatische Erstellung mehrsprachiger Blogartikel (ab Basic), CRM, mehrsprachiger Newsletter |
| B2B | Shopify B2B (Basic bis Advanced bis zu 3 Kataloge, Plus unbegrenzt) | B2B-Warenkorb (Preise je Unternehmen, Angebotsanfragen, Zahlung auf Rechnung) |
| Anpassbarkeit | Starke Erweiterung über Apps und Themes möglich | Vor allem Vorlagen und Bearbeitung per KI-Chat. Für feine Anpassungen ist Shopify besser geeignet |

Wer die Versandeinstellungen bis ins Detail selbst gestalten und den Funktionsumfang mit Apps erweitern möchte, ist mit Shopify gut beraten. Wer von der Mehrsprachigkeit der Website bis zur Kundengewinnung im Ausland alles der KI überlassen möchte, kann Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, in Betracht ziehen.

## FAQ

**Q. Wo stelle ich die Versandkosten für das Ausland in Shopify ein?**

A. Im Admin-Bereich unter „Einstellungen“ > „Versand und Lieferung“. Fügen Sie im Versandprofil eine Versandzone mit den Zielländern hinzu und ergänzen Sie für diese Zone eine Versandoption (die Versandkosten). Außerdem muss das Land in einem Markt enthalten sein.

**Q. Wie beende ich den Auslandsversand in Shopify und liefere nur noch im Inland?**

A. Löschen Sie die Versandzonen und Versandkosten für das Ausland. Der Shopify-Blog empfiehlt, bei fehlendem Auslandsversand zu prüfen, ob noch Versandzonen oder Versandkosten für das Ausland eingerichtet sind, und diese gegebenenfalls über das Menü „…“ der Versandzone zu löschen.

**Q. Was passiert mit den Versandkosten, wenn Produkte mit unterschiedlichen Versandkosten im selben Warenkorb liegen?**

A. Bei der Variante mit Versandprofilen werden die Versandkosten der einzelnen Profile addiert und als ein Betrag angezeigt. Bei der Variante mit Versandoptionen je Markt wird innerhalb derselben Versandoption nur der höchste der zutreffenden Preise angewendet.

**Q. Kann Shopify die Versandkosten automatisch aus den Preisen des Versanddienstleisters berechnen?**

A. Mit der carrierberechneten Versandkostenanzeige können die Preise von UPS, FedEx und anderen an der Kasse angezeigt werden. Laut Help Center ist das in den Tarifen Advanced und Plus möglich; im Tarif Grow gegen einen monatlichen Aufpreis oder bei Umstellung auf jährliche Zahlung (Stand: November 2026).

## Fazit und Erkenntnisse

Der internationale Versand in Shopify beginnt mit drei Dingen: Markt, Versandzone und Versandkosten. Die Einrichtung selbst ist nicht schwer. Schwierig ist die Höhe der Versandkosten. Laut EMS-Preisliste kostet der Versand in die USA mehr als das Doppelte des Versands nach Taiwan, und eine Grenze für kostenlosen Versand nach Inlandsmaßstab kann schnell zu Verlusten führen.

Die Beispielrechnung in diesem Artikel zeigt: Auslandsversandkosten sind keine „Einstellungsarbeit“, sondern „Preisgestaltung“. Wer zuerst eingrenzt, welche Produkte in welche Länder verkauft werden, hält Versandzonen und Gewichtsbereiche einfach und verhindert Bestellungen, bei denen der Versand zum Verlust führt.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles)
- [Setting up and managing your shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/setting-up-shipping-profiles)
- [Shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates)
- [Setting up shipping zones and rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Third-party carrier-calculated shipping - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping)
- [Troubleshooting and testing shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting)
- [Upgrading to shipping options by market - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/whats-changing-with-shipping)
- [Carriers and shipping terms for international orders - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Collecting international duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Leitfaden zu Shopify-Versandkosten (Japanisch) - Shopify Japan](https://www.shopify.com/jp/blog/setup-shipping-rates)
- [Preise (Japan) - Shopify](https://www.shopify.com/jp/pricing)
- [Preise - Leap](https://www.leap.site/de/pricing/)
- [EMS-Preisliste, alle Zielländer (Japanisch) - Japan Post](https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html)
- [Nicht per Auslandspost versendbare Gegenstände (Japanisch) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/attention/restriction/)
