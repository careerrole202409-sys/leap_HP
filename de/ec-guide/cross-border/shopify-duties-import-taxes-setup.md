---
layout: ec-guide-post.njk
title: "Shopify: Zölle und Steuern einrichten – so zeigen und erheben Sie Zölle im grenzüberschreitenden E-Commerce"
description: "So erheben Sie bei Shopify Zölle und Einfuhrabgaben von Kunden im Ausland direkt im Checkout – ausschließlich auf Basis dessen, was die offizielle Shopify-Hilfe bestätigt. Mit Voraussetzungen, HS-Codes, DDP-Versandetiketten, Kostenbeispiel zur Transaktionsgebühr und Hinweisen für Shops in Japan."
thumbnail: https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: de
tags:
  - ec-guide
  - Shopify
  - Zoll
  - Grenzüberschreitender E-Commerce
  - Verkauf ins Ausland
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für E-Commerce
---

## Kurz erklärt: Die Zolleinrichtung in Shopify besteht aus drei Schritten – HS-Codes hinterlegen, die Funktion aktivieren und mit DDP-Etiketten versenden

In Shopify können Sie die voraussichtlichen Zölle und Einfuhrabgaben, die Kunden im Ausland sonst gezahlt hätten, schon im Checkout einziehen. Aktiviert wird die Funktion im Admin-Bereich unter [Einstellungen] > [Steuern und Zölle]. Wenn Sie nichts tun, werden dem Kunden die Abgaben unter Umständen erst bei der Ankunft des Pakets in Rechnung gestellt.

Drei Punkte sind entscheidend:

1. Voraussetzungen sind: Den Produkten ist ein HS-Code (Nummer zur Klassifizierung von Ein- und Ausfuhrwaren) zugewiesen, Sie nutzen das Shopify Fulfillment Network nicht, und wenn Sie Versandetiketten verwenden, arbeiten Sie mit einem Versanddienstleister, der DDP-Etiketten unterstützt.
2. Nach der Aktivierung versenden Sie mit DDP-Etiketten statt mit normalen Versandetiketten. Wird ein normales Etikett verwendet, zahlt der Kunde bei der Zustellung den Zoll ein zweites Mal.
3. Zölle und Steuern werden gemeinsam erhoben; ausschließlich Steuern einzuziehen ist nicht möglich. Die Gebühr fällt für jede Bestellung an, für die Zölle berechnet wurden.

Dieser Artikel fasst auf Grundlage der offiziellen Shopify-Hilfe (Stand Dezember 2026) die Einrichtungsschritte und Hinweise für den laufenden Betrieb zusammen. Wie sich die Frage, wer den Zoll trägt, grundsätzlich einordnen lässt, erklärt der Beitrag [Wer zahlt den Zoll im grenzüberschreitenden E-Commerce? DDP und DAP im Vergleich](/de/ec-guide/cross-border/cross-border-ec-duties-ddp-dap/).

## Was bedeutet es, in Shopify Zölle und Einfuhrabgaben zu erheben?

Zölle und Einfuhrabgaben in Shopify zu erheben bedeutet, für Bestellungen aus dem Ausland die voraussichtlichen Zölle und Einfuhrabgaben zu berechnen und sie im Checkout vorab vom Kunden einzuziehen. Die offizielle Shopify-Hilfe beschreibt die Funktion als Möglichkeit, Kunden vor unerwarteten Forderungen bei der Zustellung zu schützen.

Der Zoll ist eine Abgabe auf eingeführte Waren; die Einfuhrabgabe entspricht in vielen Fällen der Umsatzsteuer des Ziellandes, etwa VAT oder GST. Die Beträge legt die Zollbehörde des jeweiligen Landes fest. Der im Checkout angezeigte Betrag ist eine Schätzung auf Basis der Angaben zum Zeitpunkt der Bestellung. Sind die Produktdaten ungenau, kann dem Kunden bei der Zustellung trotzdem ein zusätzlicher Zoll berechnet werden.

## Voraussetzungen, die Sie vor der Aktivierung prüfen sollten

Um im Checkout Zölle und Einfuhrabgaben zu erheben, müssen drei Voraussetzungen erfüllt sein (Stand Dezember 2026).

| Voraussetzung | Inhalt |
|---|---|
| Versanddienstleister | Shops, die Versandetiketten nutzen, verwenden einen Versanddienstleister mit Unterstützung für DDP-Etiketten |
| Fulfillment | Das Shopify Fulfillment Network wird nicht genutzt |
| Produktdaten | Den Produkten ist ein HS-Code zugewiesen |

In den Voraussetzungen der offiziellen Hilfe wird kein bestimmter Tarif genannt. Erwähnt wird jedoch, dass bei einem Plus-Tarif mit B2B in Markets die Einstellungen eines B2B-Hauptmarkts auf Untermärkte übernommen werden können. Ob Ihr eigener Tarif die Funktion unterstützt, sehen Sie im Admin-Bereich unter [Zölle und Einfuhrabgaben].

Können Sie die Voraussetzungen nicht erfüllen, verweist die offizielle Hilfe darauf, dass Zölle und Einfuhrabgaben auch mit einer App eines externen Dienstes berechnet werden können.

### Weitere Hinweise

Auf der Seite „Hinweise" der offiziellen Hilfe finden sich folgende Punkte:

- **Steuern allein können nicht erhoben werden**: Wenn Sie nur Einfuhrabgaben erheben möchten, wie bei Bestellungen ins Vereinigte Königreich oder in die EU, aktivieren Sie diese Funktion nicht. Ist sie bereits aktiv, müssen Sie sie deaktivieren.
- **Länder und Regionen ohne Erhebung**: Dazu zählen unter anderem Russland, Nordirland, Puerto Rico und der Irak. Die vollständige Liste finden Sie in der offiziellen Hilfe.
- **Erfasste Sendungen**: Es werden nur Sendungen ins Ausland berücksichtigt. Inlandssendungen und Sendungen zwischen EU-Mitgliedstaaten werden nicht berechnet.

## Einrichtung Schritt für Schritt

Die Einrichtung beginnt mit der Vorbereitung der Produktdaten.

### 1. HS-Code und Ursprungsland bei den Produkten hinterlegen

Ein HS-Code ist eine international einheitliche, in der Regel sechsstellige Nummer zur Klassifizierung von Waren. Zölle und Einfuhrabgaben werden aus dem HS-Code und dem Ursprungsland (dem Land oder der Region, in dem die Ware hergestellt oder montiert wurde) jedes Produkts berechnet.

Es gibt drei Wege, sie zu hinterlegen:

1. **Produktseite**: Öffnen Sie unter [Produkte] ein Produkt und tragen Sie im Bereich [Versand] das [Ursprungsland] und den [HS-Code (Harmonized System)] ein. Kennen Sie den Code nicht, werden beim Eintippen der Produktbeschreibung Vorschläge gesucht.
2. **Massenbearbeitung**: Wählen Sie unter [Produkte] Produkte aus und lassen Sie über [Massenbearbeitung] > [Spalten] die Spalten für HS-Code und Ursprungsland anzeigen und bearbeiten. Länderspezifische HS-Codes lassen sich auf diesem Weg nicht ergänzen.
3. **CSV-Import**: Exportieren Sie die Produktdaten über [Einstellungen] > [Zölle und Steuern], bearbeiten Sie die CSV-Datei und importieren Sie sie. Stammen die meisten Produkte aus demselben Land, können Sie auch ein Standard-Ursprungsland festlegen.

Fehlt der HS-Code, wird anhand der Produktbeschreibung und der Produktkategorie berechnet. Liegt auch das nicht vor, kann das Ergebnis ungenau sein.

### 2. Die Einrichtung für Zölle und Einfuhrabgaben starten

1. Öffnen Sie im Admin-Bereich [Einstellungen] > [Steuern und Zölle].
2. Wählen Sie im Abschnitt [Zölle und Einfuhrabgaben] die Option [Einrichten].
3. Prüfen Sie, ob Ihr Versanddienstleister und die Anbindung externer Dienste DDP unterstützen.
4. Wählen Sie die Zielländer und -regionen aus, in denen Zölle und Einfuhrabgaben erhoben werden sollen.
5. Sehen Sie sich die Produkte an, bei denen HS-Code und Ursprungsland fehlen, und ergänzen Sie die Angaben.
6. Bestätigen Sie, dass Sie die Shop-Richtlinien und Benachrichtigungen für den Verkauf ins Ausland aktualisiert haben.
7. Lesen Sie die Nutzungsbedingungen für die Berechnung von Zöllen und internationalen Steuern im Checkout und wählen Sie [Zustimmen und aktivieren].

Nach der Aktivierung werden bei Bestellungen aus dem Ausland Zölle und Einfuhrabgaben berechnet. Bestellungen aus dem Land oder der Region, in dem Sie einen Fulfillment-Standort haben, sind nicht betroffen.

### 3. Die Anzeige je Markt festlegen

Unter [Markets] im Admin-Bereich legen Sie für jeden Markt fest, ob Zölle und Einfuhrabgaben berechnet werden und wie sie den Kunden angezeigt werden.

| Einstellung | Auswahl |
|---|---|
| Zölle und Einfuhrabgaben erheben | Je Markt ein- oder ausschaltbar. Bei Aktivierung wird eine Vorschau angezeigt |
| Steueranzeige | Dynamische Steueranzeige (wechselt automatisch je nach Land) / als enthalten anzeigen / als eigene Position anzeigen |
| Umgang mit Zöllen | Als eigene Position anzeigen (wird zur Gesamtsumme addiert) / Zölle im Preis einrechnen (nicht zur Gesamtsumme des Kunden addiert; Sie zahlen die Zölle selbst) |

Die Standardeinstellungen sind [Dynamische Steueranzeige] und [Als eigene Position anzeigen].

### 4. Weitere Einstellungen prüfen, die die Berechnung beeinflussen

Unter [Verwalten] in [Einstellungen] > [Steuern und Zölle] > [Zölle und Einfuhrabgaben] lassen sich folgende Einstellungen ändern:

- **Präferenzabkommen**: Das betrifft Abkommen wie das Handels- und Kooperationsabkommen zwischen der EU und dem Vereinigten Königreich oder das USMCA, durch die sich Zölle verringern können. Standardmäßig fließen sie in die Berechnung ein. Können Sie Unterlagen wie Ursprungszeugnisse nicht vorlegen, schalten Sie die Option aus.
- **Zollsätze für Postsendungen**: Das ist die Berechnungsmethode für Sendungen in die USA, wenn Sie einen Postdienst wie Canada Post nutzen. Ob sie sich bei Japan Post nutzen lässt, steht nicht in der Hilfe; prüfen Sie das vor der Nutzung.
- **Section-232-Zölle**: Zölle auf Sendungen in die USA, die Stahl oder Aluminium enthalten. Sie können den Anteil des enthaltenen Metalls angeben; der Standardwert ist 100 %.

## Der Betrieb nach der Aktivierung

### Mit DDP-Etiketten versenden

Bestellungen, für die Zölle erhoben wurden, versenden Sie mit einem DDP-Etikett statt mit einem normalen Versandetikett. Bei einem normalen Etikett werden dem Kunden bei der Zustellung Zölle und Einfuhrabgaben erneut berechnet, sodass er doppelt zahlt.

Als Versanddienstleister, bei denen sich über das Shopify-Versandkonto DDP-Etiketten kaufen lassen, nennt die offizielle Hilfe diese vier:

- Canada Post (nur Ziel USA)
- DHL Express
- DHL Express Canada
- DHL eCommerce

Nutzen Sie über Ihr Shopify-Versandkonto einen anderen Dienstleister, können Sie für Bestellungen mit erhobenen Zöllen kein Etikett kaufen. Sie müssen das Etikett dann extern kaufen oder die Bestellung erstatten. Kaufen Sie extern, fragen Sie den Versanddienstleister, ob DDP für das Zielland möglich ist.

Außerdem wählen Sie pro Land oder Region entweder DDP oder DAP. Kunden im selben Land beide Varianten anzubieten, ist nicht möglich.

### Handelsrechnungen korrekt erstellen

Für jede Auslandsbestellung ist eine Handelsrechnung (das Versanddokument, das dem Zoll vorgelegt wird) erforderlich. Sind die Zölle bezahlt, tragen Sie als Lieferbedingung „DDP" ein, sind sie nicht bezahlt, „DAP". HS-Code, Ursprungsland, Preis nach Rabatten, Menge sowie erhobene Zölle und Einfuhrabgaben müssen auf der Rechnung und in der Shopify-Bestellung übereinstimmen.

### Versandrichtlinie und Benachrichtigungen aktualisieren

Aktualisieren Sie die Versandrichtlinie unter [Einstellungen] > [Richtlinien]. Wenn Sie die Standardvorlagen für „Bestellbestätigung" und „Bestellerstattung" verwenden, wird die Zeile „Zölle" automatisch ergänzt. Haben Sie die Vorlagen angepasst, müssen Sie Code hinzufügen, um die Zeile „Zölle" einzufügen.

### Erstattungen und Sonderaktionen

- Ob Zölle und Einfuhrabgaben erstattet werden, entscheiden Sie als Händler. Auch bei bereits versendeten Bestellungen ist eine Erstattung möglich; das für den Kauf des DDP-Etiketts verwendete Geld erhält man vom Versanddienstleister jedoch nicht zurück.
- Bei Flash-Sales sollten Sie erwägen, die Erhebung bis zum Ende der Aktion zu deaktivieren.

### Berechneten Betrag mit den tatsächlichen Zöllen vergleichen

Sobald die erste Rechnung des Versanddienstleisters eintrifft, vergleichen Sie den im Checkout erhobenen Betrag mit den am Zielort tatsächlich berechneten Zöllen. Ist die Abweichung groß, überprüfen Sie Ihre Einstellungen.

## Transaktionsgebühr und Kostenbeispiel

Für Bestellungen, bei denen Zölle und Einfuhrabgaben berechnet wurden, fällt eine Transaktionsgebühr an. Die offizielle Hilfe nennt folgende Werte (Stand Dezember 2026).

| Bedingung | Transaktionsgebühr |
|---|---|
| Zeitlich befristete Senkung (ab dem 2. Februar 2025, unabhängig vom Zahlungsanbieter) | 0,5 % |
| Wenn die Senkung nicht gilt: Shopify Payments ist das primäre Gateway | 0,85 % |
| Wenn die Senkung nicht gilt: Ein anderer Zahlungsanbieter ist das primäre Gateway | 1,5 % |

Die Gebühr fällt für jede Bestellung an, bei der im Checkout Zölle und Einfuhrabgaben berechnet wurden – auch wenn der berechnete Betrag null beträgt – und gilt auch für Testbestellungen. Nicht erhoben wird sie bei Bestellungen in dasselbe Land bzw. dieselbe Region wie der Shop, bei Bestellungen zwischen EU-Mitgliedstaaten und bei abgebrochenen Checkouts.

### Kostenbeispiel: Bestellung über 20.000 Yen ins Ausland

Die offizielle Hilfe nennt nur die Gebührensätze, nicht aber, auf welchen Betrag sie angewendet werden. Das folgende Beispiel ist deshalb ein Richtwert: der Satz multipliziert mit einem Bestellwert von 20.000 Yen.

| Satz der Transaktionsgebühr | Richtwert |
|---|---|
| 0,5 % (befristete Senkung) | 100 Yen |
| 0,85 % (Shopify Payments ist primär) | 170 Yen |
| 1,5 % (anderer Zahlungsanbieter ist primär) | 300 Yen |

Zusätzlich zu dieser Gebühr fallen Zahlungsgebühren an. Laut Preisseite von Shopify (Stand Dezember 2026) betragen sie im Tarif Basic bei Online-Zahlungen 3,55 % für Standardkarten und 3,9 % für ausländische Karten.

Abfertigungs- und Auslagengebühren, die der Versanddienstleister berechnet, sind im über diese Funktion erhobenen Betrag nicht enthalten. Sollen Kunden sie tragen, empfiehlt die Hilfe, sie in die Versandkosten einzurechnen.

## Regelungen nach Zielland

Zölle und Steuern richten sich nach dem Zielland. Die wichtigsten Punkte, die sich in der offiziellen Hilfe bestätigen ließen, sind (Stand Dezember 2026):

| Zielland | Angabe der offiziellen Hilfe |
|---|---|
| USA | Seit dem 29. August 2025 gelten für alle Einfuhren unabhängig vom Warenwert Zölle und Einfuhrabgaben. Der Zollsatz richtet sich nach HS-Code und Ursprungsland |
| EU | Bei DDP unterliegen Bestellungen bis 150 Euro der VAT, Bestellungen über 150 Euro der Einfuhr-VAT und dem Zoll |
| Vereinigtes Königreich | Bei DDP und eingetragener britischer Steuerregistrierung in den Steuereinstellungen unterliegen Bestellungen bis 135 Pfund der VAT, Bestellungen über 135 Pfund der Einfuhr-VAT und dem Zoll |

Die Freigrenze (der Wert, bis zu dem Sendungen von Zöllen und Steuern befreit sind) unterscheidet sich je nach Land und Region. Fragen Sie dazu die Steuerbehörde des Ziellandes oder Fachleute.

## Was Sie prüfen sollten, wenn die Zölle anders ausfallen als erwartet

Auf der Seite „Fehlerbehebung" der offiziellen Hilfe werden folgende Fälle genannt:

| Situation | Hauptursache |
|---|---|
| Es werden keine Zölle und Steuern erhoben, stattdessen heißt es „Kann bei Zustellung erhoben werden" | Fehlender oder falscher HS-Code |
| Zölle und Steuern betragen 0 | Die Bestellung liegt unter der Freigrenze (de minimis), oder die Steuerregistrierung wurde nicht eingetragen |
| Steuern werden erhoben, Zölle nicht | Die Bestellung liegt unter der Zollfreigrenze, oder Sie haben eine Steuerregistrierung in einem Land, in dem keine Zölle erhoben werden |
| Die Rechnung des Versanddienstleisters ist höher | Fehlender oder falscher HS-Code, der Zoll hat einen anderen HS-Code angewendet, der Preis auf der Rechnung weicht von der Bestellung ab, Wechselkursschwankungen |

## Hinweise für Shops mit Sitz in Japan

Für Shops mit Sitz in Japan sind folgende Punkte wichtig:

- **Managed Markets ist nicht nutzbar**: Bei dieser Funktion tritt Global-e als Verkäufer auf und übernimmt die Verwaltung von Zöllen und Einfuhrabgaben. Laut offizieller Hilfe ist sie für Händler mit Sitz in den kontinentalen USA sowie für bestimmte Shops in Kanada und im Vereinigten Königreich vorgesehen. Ein Shop in Japan klärt Zahlung und Zollabfertigung mit dem vertraglich gebundenen Versanddienstleister oder Zollagenten.
- **Den Versanddienstleister für DDP-Etiketten prüfen**: Über das Shopify-Versandkonto lassen sich DDP-Etiketten nur bei den vier in der offiziellen Hilfe genannten Dienstleistern kaufen. Wenn Sie aus Japan etwa mit EMS von Japan Post versenden, prüfen Sie, ob das extern erstellte Etikett DDP unterstützt. Zu EMS finden Sie Näheres im [Vergleich der Versanddienstleister für den grenzüberschreitenden E-Commerce](/de/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/).
- **Japans Verbrauchsteuer ist ein eigenes System**: Zur Verbrauchsteuer bei Exportgeschäften siehe [Japans Verbrauchsteuer im grenzüberschreitenden E-Commerce](/de/ec-guide/cross-border/cross-border-ec-consumption-tax/).
- **Gesamteinrichtung für den Verkauf ins Ausland**: Märkte und Versandkosten behandelt der Beitrag [So verkaufen Sie mit Shopify ins Ausland: Einrichtung, Gebühren und Steuerhinweise](/de/ec-guide/cross-border/shopify-international-selling-guide/).

## Shopify und Leap im Vergleich (Perspektive Zölle und Steuern)

Als Option für alle, die auch die Kundengewinnung im Ausland gebündelt der KI überlassen möchten, stellen wir Shopify dem Tool Leap gegenüber – Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Shopify wird anhand der offiziellen Hilfe und der Preisseite verglichen, Leap anhand der Preisseite und des Funktionsumfangs (Stand Dezember 2026).

| Merkmal | Shopify | Leap |
|---|---|---|
| Preis (monatlich) | Basic 3.650 Yen (Jahreszahlung) / 4.850 Yen (monatliche Zahlung), Grow 10.100 / 13.500, Advanced 44.000 / 58.500 | Free 0 Yen, Starter 9.800, Basic 39.000, Standard 98.000 (zzgl. Steuern) |
| Gebühren | Kartenzahlung: Standard 3,55 %, ausländische Karten 3,9 % (Basic). Bei Bestellungen mit berechneten Zöllen zusätzlich Transaktionsgebühr (0,5 bis 1,5 %) | Grenzüberschreitender E-Commerce: 6 % des Umsatzes (inklusive Kreditkartengebühren) |
| Unterstützung für grenzüberschreitenden Handel | Mehrsprachigkeit, mehrere Währungen und Marktverwaltung. Geschätzte Zölle und Einfuhrabgaben lassen sich im Checkout erheben | 22 Hauptländer, US-Dollar, Euro und Yen. Im für diesen Artikel geprüften Umfang gibt es keine Angabe zu einer Funktion, die Zölle und Einfuhrabgaben im Checkout erhebt |
| Funktionen zur Kundengewinnung | E-Mail-Kampagnen und mehr sind integriert. Inhalte wie Artikel für das Ausland erstellen Sie selbst | Mehrsprachiger Blog (SEO/AIO), mehrsprachige Newsletter, CRM und Zugriffsanalyse integriert |
| B2B | Mit dem Plus-Tarif ist B2B in Markets nutzbar (Angabe der offiziellen Hilfe) | Spezieller B2B-Warenkorb (unternehmensspezifische Preise, Angebotsanfragen) |
| Anpassbarkeit | Sehr flexibel einstellbar, Funktionen lassen sich über Apps erweitern | Schwerpunkt auf Vorlagen und Bearbeitung per KI-Chat; detaillierte Anpassungen sind begrenzt |

Wer einen Ablauf mit Zollschätzung im Checkout und Versand per DDP im Detail ausgestalten möchte, ist bei Shopify gut aufgehoben. Wer weniger an den Zolleinstellungen interessiert ist und stattdessen die Gewinnung von Kunden im Ausland gebündelt der KI überlassen will, für den ist Leap eine Option.

## FAQ

**Q. Wie richte ich in Shopify die Zollerhebung im Checkout ein?**

A. Hinterlegen Sie bei den Produkten HS-Code und Ursprungsland, wählen Sie dann unter [Einstellungen] > [Steuern und Zölle] im Bereich [Zölle und Einfuhrabgaben] die Option [Einrichten], wählen Sie die Länder für die Erhebung und aktivieren Sie die Funktion. Wenn Sie Versandetiketten nutzen, benötigen Sie einen Versanddienstleister, der DDP-Etiketten unterstützt.

**Q. Ab welchem Tarif lässt sich die Zollerhebung nutzen?**

A. In den Voraussetzungen der offiziellen Hilfe ist kein Tarif angegeben. Ob Ihr eigener Tarif die Funktion unterstützt, sehen Sie im Admin-Bereich unter [Zölle und Einfuhrabgaben].

**Q. Welche Gebühr fällt für die Zollerhebung an?**

A. Durch die befristete Senkung fällt für Bestellungen, bei denen Zölle und Einfuhrabgaben berechnet wurden, eine Transaktionsgebühr von 0,5 % an. Gilt die Senkung nicht, beträgt sie 0,85 %, wenn Shopify Payments das primäre Gateway ist, und 1,5 % bei anderen Zahlungsanbietern. Auch wenn der berechnete Betrag null beträgt, fällt für berechnete Bestellungen die Gebühr an.

**Q. Was passiert mit Produkten ohne HS-Code?**

A. Der Zoll wird anhand der Produktbeschreibung und der Kategorie berechnet. Das Ergebnis wird aber leichter ungenau, und dem Kunden kann bei der Zustellung ein zusätzlicher Zoll berechnet werden – hinterlegen Sie die Codes deshalb vorab.

**Q. Was passiert, wenn ich eine Bestellung mit erhobenen Zöllen mit einem normalen Etikett versende?**

A. Dem Kunden werden bei der Zustellung Zölle und Einfuhrabgaben erneut berechnet, er zahlt also doppelt. Versenden Sie Bestellungen mit erhobenen Zöllen mit einem DDP-Etikett.

## Fazit und Erkenntnisse

Bei der Zolleinrichtung in Shopify kommt es weniger darauf an, die Funktion einzuschalten, als auf die Vorbereitung davor und danach. Bringen Sie vorab HS-Codes und Ursprungsländer in Ordnung und versenden Sie nach der Aktivierung mit DDP-Etiketten und Handelsrechnungen. Der Betrag im Checkout ist eine Schätzung – vergleichen Sie ihn daher laufend mit den Rechnungen und passen Sie Ihre Einstellungen an.

Eine weitere Erkenntnis: Die Shopify-Funktion reicht nur bis zur Berechnung und zum Einzug des Zolls. Die Zahlung an den Zoll und die Abfertigung klären Sie mit dem Versanddienstleister oder Zollagenten. Für Shops in Japan lässt sich die Einrichtung leichter vorantreiben, wenn zuerst eine DDP-fähige Versandmethode feststeht.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Zölle und Einfuhrabgaben - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes)
- [Internationale Zölle und Einfuhrabgaben im Checkout erheben - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Hinweise zur Erhebung von Zöllen und Einfuhrabgaben im Checkout - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Zusätzliche Aufgaben für die Erhebung von Zöllen und Einfuhrabgaben im Checkout - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks)
- [Versanddienstleister und Lieferbedingungen für internationale Bestellungen - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [So funktionieren Zollgebühren - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/understanding-customs-fees)
- [Fehlerbehebung bei Zöllen und Einfuhrabgaben im Checkout - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/troubleshooting)
- [HS-Codes zu Produkten hinzufügen - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/shipping/hs-codes)
- [Managed Markets - Shopify-Hilfe (Englisch)](https://help.shopify.com/en/manual/international/managed-markets)
- [Preise - Shopify (Japan)](https://www.shopify.com/jp/pricing)
- [Preise - Leap (Japanisch)](https://www.leap.site/ja/pricing/)
