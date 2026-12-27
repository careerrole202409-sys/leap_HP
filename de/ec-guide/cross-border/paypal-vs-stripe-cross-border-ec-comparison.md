---
layout: ec-guide-post.njk
title: "PayPal und Stripe im Vergleich: Gebühren, Währungen und Einrichtung im grenzüberschreitenden E-Commerce"
description: PayPal und Stripe im Vergleich für den grenzüberschreitenden E-Commerce. Gebühren bei Zahlungen aus dem Ausland, Währungsumrechnung, unterstützte Währungen, Auszahlung und Einrichtung nach offiziellen Angaben, dazu eine Gebührenrechnung für denselben Umsatz.
thumbnail: https://images.unsplash.com/photo-1601597111158-2fceff292cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: de
tags:
  - ec-guide
  - grenzüberschreitender E-Commerce
  - PayPal
  - Stripe
  - Zahlungsabwicklung
  - Gebühren
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Team von E-Commerce-Experten
---

## Kurz erklärt: Der Gebührenunterschied zwischen PayPal und Stripe hängt davon ab, ob Sie in Yen kassieren oder Fremdwährung umrechnen

Ein Vergleich von PayPal und Stripe stellt zwei Zahlungsdienste, mit denen Sie Geld von Käufern im Ausland erhalten, nach Gebühren, Währungen, Auszahlung und Einrichtungsaufwand gegenüber.

- Beim Empfang in japanischen Yen verlangt Stripe 3,6 %, PayPal 4,10 % plus eine Fixgebühr (40 Yen pro Transaktion in Yen). Bei 10.000 Yen Umsatz zieht Stripe 360 Yen ab, PayPal 450 Yen (Stand: Dezember 2026).
- Wenn Sie Fremdwährung erhalten und in Yen umrechnen, schlägt Stripe 2 % Umrechnungsgebühr auf. PayPal schlägt 3 % auf den Basiswechselkurs auf (je nach Art der Umrechnung 4 %). In der Rechnung für 100 US-Dollar Umsatz, die in Yen getauscht werden, beträgt der Unterschied beim Nettobetrag etwa 250 Yen (angenommen 1 Dollar = 150 Yen).
- Bei den Währungen kann Stripe Kunden in mehr als 135 Währungen belasten. Bei PayPal ist für jede Währung, in der Sie Zahlungen erhalten, eine eigene Fixgebühr festgelegt.
- Bei der Auszahlung bietet Stripe in Japan keine tägliche Auszahlung an. PayPal zahlt zunächst auf ein Guthaben ein, das Sie auf ein Bankkonto abheben; Abhebungen unter 50.000 Yen kosten 250 Yen.
- Als Faustregel gilt: PayPal ergänzen, wenn Sie in Länder verkaufen, in denen Käufer PayPal gut kennen; Stripe wählen, wenn die reinen Zahlungskosten und die Entwicklungsfreundlichkeit zählen. Beide sind Zahlungsdienste, Website und Marketing müssen Sie also separat aufbauen.

## Was ist der Unterschied zwischen PayPal und Stripe?

Der größte Unterschied zwischen PayPal und Stripe liegt darin, wie der Käufer bezahlt. PayPal ist ein Zahlungsdienst, bei dem der Käufer mit einem im PayPal-Konto hinterlegten Zahlungsmittel bezahlt. Stripe ist ein Zahlungsdienst, bei dem der Käufer direkt auf der Website des Händlers per Karte (Visa, Mastercard usw.) oder mit Apple Pay und Google Pay bezahlen kann.

| Punkt | PayPal | Stripe |
|---|---|---|
| Einrichtungskosten, Monatsgebühr | Keine (Gebühren nur beim Zahlungseingang; offizielle Angabe) | Keine Einrichtungsgebühr, keine Kündigungsgebühr (offizielle Angabe) |
| Zahlungsarten der Käufer | Zahlung per PayPal-Konto, Karten usw. | Karten, Apple Pay, Google Pay, Alipay, WeChat Pay usw. |
| Geeignet für | Verkauf in Länder, in denen Käufer PayPal gut kennen; Rechnungsstellung | Einbindung in die eigene Website, individuell gestaltbare Zahlungsseite, wiederkehrende Zahlungen |

## Gebühren von PayPal und Stripe im Vergleich

Bei Zahlungen von Käufern im Ausland beträgt die Gebühr bei Stripe 3,6 %, bei PayPal 4,10 % plus Fixgebühr. Beides sind die Grundsätze für Zahlungen in Yen; Kosten für die Währungsumrechnung kommen separat hinzu.

### Gebühren bei Zahlungen von Käufern im Ausland

| Punkt | PayPal | Stripe |
|---|---|---|
| Satz für Kartenzahlungen | Inlandstransaktion 3,60 % plus Fixgebühr. Bei Auslandstransaktionen kommen 0,50 % hinzu, also 4,10 % plus Fixgebühr | 3,6 % (auf der offiziellen Preisseite von Stripe ist kein Aufschlag für im Ausland ausgestellte Karten angegeben) |
| Fixgebühr | Pro Transaktion. 40 Yen in japanischen Yen, 0,30 US-Dollar, 0,35 Euro | Keine (Zeile für Kartenzahlungen) |
| Wenn eine Währungsumrechnung nötig ist | 3,00 % Aufschlag auf den Basiswechselkurs (je nach Art der Umrechnung 4,00 %) | 2 % |
| Bei Rückerstattung | Für die Rückerstattung selbst fällt keine Gebühr an. Die Gebühr aus dem Zahlungseingang wird nicht erstattet | Für die Rückerstattung selbst fällt keine Gebühr an (außer bei Banküberweisung). Zahlungsgebühr und Umrechnungsgebühr werden nicht erstattet |
| Chargeback (Antrag auf Rückbuchung beim Kartenunternehmen) | Es können 1.300 Yen pro Fall berechnet werden | Der strittige Betrag und die zugehörigen Gebühren werden vom Guthaben abgebucht |

Hinweis: Stand: Dezember 2026. Bei PayPal gelten die Sätze für standardmäßige gewerbliche Transaktionen laut offizieller Gebührentabelle (aktualisiert am 22. Januar 2026). Bei Stripe gelten die Sätze der offiziellen Preisseite für Japan.

Als „Auslandstransaktion“ bezeichnet PayPal eine Transaktion, bei der sich die Registrierungsmärkte von Sender und Empfänger unterscheiden, nicht das Ausstellungsland der Karte. Auf der offiziellen Preisseite von Stripe steht in der Zeile für Kartenzahlungen als zusätzliche Kosten nur „2 % bei notwendiger Währungsumrechnung“. In manchen Vergleichsartikeln steht, bei Stripe kämen für ausländische Karten 1 % oder 1,5 % hinzu; in der offiziellen Preistabelle für Kartenzahlungen ist das nicht aufgeführt. Für einige Zahlungsarten wie Lastschriften sind 1,5 % „für internationale Transaktionen“ angegeben. Verwechseln Sie das bitte nicht.

### Weitere Zahlungsarten bei Stripe

Laut der offiziellen Preisseite von Stripe gelten für Alipay, WeChat Pay, Apple Pay und Google Pay dieselben 3,6 % wie für Karten (bei notwendiger Währungsumrechnung zusätzlich 2 %). Wenn Sie für chinesische Käufer Alipay oder WeChat Pay ergänzen möchten, ist der Satz also derselbe wie bei Karten.

### Weitere Kosten bei PayPal

Wenn Sie Ihr PayPal-Guthaben auf ein japanisches Bankkonto abheben und der Betrag pro Abhebung unter 50.000 Yen liegt, fallen 250 Yen an. Ab 50.000 Yen fällt keine Gebühr an (ohne Währungsumrechnung).

## Gebühren bei gleichem Umsatz berechnen

Auch bei gleichem Umsatz bleibt unterschiedlich viel übrig, je nachdem, ob Sie in Yen kassieren oder Fremdwährung in Yen umrechnen. Auf Basis der offiziellen Sätze finden Sie hier zwei Fälle durchgerechnet.

### Fall 1: Zahlung eines Käufers im Ausland in Yen

| Verkaufsbetrag | Stripe (3,6 %) | PayPal (4,10 % + 40 Yen) | Leap (6 %) |
|---|---|---|---|
| 2.000 Yen | Gebühr 72 Yen, netto 1.928 Yen | Gebühr 122 Yen (6,1 %), netto 1.878 Yen | Gebühr 120 Yen, netto 1.880 Yen |
| 10.000 Yen | Gebühr 360 Yen, netto 9.640 Yen | Gebühr 450 Yen (4,5 %), netto 9.550 Yen | Gebühr 600 Yen, netto 9.400 Yen |
| 50.000 Yen | Gebühr 1.800 Yen, netto 48.200 Yen | Gebühr 2.090 Yen (ca. 4,2 %), netto 47.910 Yen | Gebühr 3.000 Yen, netto 47.000 Yen |

Bei PayPal fällt die Fixgebühr pro Transaktion an, daher ist der Kostenanteil bei Produkten mit niedrigem Preis höher. Bei einem Produkt für 2.000 Yen steigen die PayPal-Kosten auf 6,1 %.

### Fall 2: 100 US-Dollar in Fremdwährung erhalten und in Yen umrechnen

Die Rechnung nimmt 1 Dollar = 150 Yen an (entspricht 15.000 Yen Umsatz).

| Dienst | Rechnung | Nettobetrag (in Yen umgerechnet) |
|---|---|---|
| Stripe | 3,6 % + 2 % Umrechnung = 5,6 % (840 Yen) | ca. 14.160 Yen (Kosten 5,6 %) |
| PayPal | Gebühr 4,10 US-Dollar + 0,30 US-Dollar = 4,40 US-Dollar. Beim Umrechnen der verbleibenden 95,60 US-Dollar (entspricht 14.340 Yen) gehen 3 % (ca. 430 Yen) verloren | ca. 13.910 Yen (Kosten ca. 7,3 %) |

Hinweis: Der Wechselkurs ist eine Annahme für die Rechnung. Beträgt der PayPal-Aufschlag bei der Umrechnung 4 %, bleibt noch weniger übrig. Gebühren bei der Abhebung sind nicht enthalten.

In dieser Rechnung bleiben bei demselben Umsatz von 100 US-Dollar bei Stripe etwa 250 Yen mehr übrig. Je mehr Sie in Fremdwährung kassieren und in Yen umrechnen, desto größer wird der Anteil der Umrechnungskosten an den Gesamtkosten.

### Richtwert bei 100 Verkäufen im Monat

Bei Bestellungen mit durchschnittlich 10.000 Yen, 100 Stück pro Monat aus dem Ausland (Umsatz 1 Million Yen) und Zahlung in Yen, fallen folgende Gebühren an:

- Stripe: 36.000 Yen (3,6 %)
- PayPal: 45.000 Yen (4,10 % ergeben 41.000 Yen, die Fixgebühr von 40 Yen × 100 Bestellungen 4.000 Yen)

Die Differenz beträgt 9.000 Yen pro Monat. PayPal hat jedoch die Aufgabe, Käufer nicht zu verlieren, die „mit PayPal bezahlen möchten“. Vergleichen Sie den Gebührenunterschied und die Wirkung auf den Umsatz anhand Ihrer eigenen Zahlen.

## Unterstützte Währungen und Auszahlung

Stripe kann in mehr als 135 Währungen abrechnen. Auf ein japanisches Bankkonto werden jedoch nur Yen ausgezahlt; Fremdwährung wird von Stripe zuerst in Yen umgerechnet und dann ausgezahlt.

### Währungen und Auszahlung bei Stripe

- Währungen: Kunden können in mehr als 135 Währungen belastet werden (laut Stripe).
- Auszahlungskonto: ein japanisches Giro- oder Kontokorrentkonto. Dienste für virtuelle Konten wie Wise oder Payoneer, bei denen kein Konto auf den eigenen Namen eröffnet wird, lassen sich in Japan nicht als Auszahlungskonto verwenden.
- Auszahlungsplan: In Japan ist keine tägliche Auszahlung möglich. Die Voreinstellung ist manuell; wöchentlich und monatlich lassen sich ebenfalls wählen.
- Erste Auszahlung: Sie wird in der Regel innerhalb von 7 bis 14 Tagen nach der ersten abgeschlossenen Zahlung in der Live-Umgebung eingeplant (abhängig von Branche, Land und Risikostufe).

### Währungen und Auszahlung bei PayPal

- Währungen: Für jede Währung, in der Sie Zahlungen erhalten, ist eine Fixgebühr festgelegt (japanischer Yen, US-Dollar, Euro, britisches Pfund, Hongkong-Dollar usw.). Die Beträge für weitere Währungen finden Sie in der offiziellen Gebührentabelle.
- Auszahlung: Eingehende Zahlungen landen zunächst im PayPal-Guthaben. Auf das Bankkonto übertragen Sie sie per Abhebung. Abhebungen unter 50.000 Yen kosten 250 Yen.

## Einrichtung und Unterschiede im laufenden Betrieb

Wie leicht die Einrichtung fällt, hängt vom verwendeten Warenkorbsystem ab und davon, wie stark Sie die Zahlungsseite selbst gestalten.

### Ablauf der Einrichtung

Bei PayPal eröffnen Sie ein Geschäftskonto, schließen die Identitätsprüfung ab und stellen im verwendeten Warenkorbsystem PayPal als Zahlungsart ein. In Shopify wird beim Anlegen des Shops automatisch ein Konto für PayPal Express Checkout eingerichtet.

Bei Stripe legen Sie ein Konto an und hinterlegen Ausweisdokumente und ein Bankkonto. Wenn Sie ohne Einbindung in die Website starten möchten, können Sie auch einen Zahlungslink (Payment Link) erstellen und die URL versenden. Für die Einbindung in die eigene Website oder wiederkehrende Zahlungen nutzen Sie die API oder offizielle Integrationen.

### Der Unterschied aus Sicht der Käufer

- PayPal: Käufer mit einem PayPal-Konto können bezahlen, ohne eine Kartennummer einzugeben. Für Käufer, die PayPal gut kennen, ist es eine vertrauenswürdige Zahlungsart.
- Stripe: Käufer müssen kein Stripe-Konto anlegen und können per Karte oder mit Apple Pay usw. bezahlen. Die Zahlungsseite lässt sich an die eigene Website anpassen.

### Schutzmechanismen für Verkäufer

PayPal hat einen Verkäuferschutz. Er gilt für Transaktionen, bei denen die Bedingungen erfüllt sind, etwa der Verkauf physischer Waren über ein Konto mit japanischer Adresse, der Versand an die Lieferadresse und ein gültiger Zustellnachweis. Stripe bietet mit Radar eine Betrugserkennung. Beide können Schäden durch Missbrauch und Chargebacks nicht vollständig verhindern; deshalb gehört Vorsorge dazu, etwa die Wahl einer Versandart mit Sendungsnummer.

## Die Wahl im grenzüberschreitenden E-Commerce, Unterschiede zwischen PayPal und Stripe und der Vergleich mit Leap

Die Grundregel für die Wahl hängt davon ab, ob Sie nur die Zahlungsabwicklung einrichten oder auch Website-Erstellung und Kundengewinnung voranbringen möchten. PayPal und Stripe sind beide Zahlungsdienste; Website-Erstellung und internationales Marketing gehören nicht dazu.

| Punkt | PayPal | Stripe | Leap |
|---|---|---|---|
| Einordnung | Zahlungsdienst | Zahlungsdienst | Tool, mit dem Sie von der Erstellung der grenzüberschreitenden Shop-Website bis zu Kundengewinnung und Betrieb alles vorantreiben können |
| Preis | Keine Einrichtungskosten, keine Monatsgebühr | Keine Einrichtungsgebühr | Der Free-Plan kostet 0 Yen pro Monat. Ab dem Starter-Plan ab 9.800 Yen pro Monat (ohne Steuern, Stand: November 2026) |
| Gebühren | Auslandstransaktion 4,10 % plus Fixgebühr. Währungsumrechnung separat | 3,6 %. Bei notwendiger Währungsumrechnung zusätzlich 2 % | 6 % des Umsatzes (inklusive Gebühr für Kreditkartenzahlung) |
| Unterstützung für grenzüberschreitenden E-Commerce | Empfang in mehreren Währungen möglich. Mehrsprachigkeit der Website nicht enthalten | Abrechnung in mehr als 135 Währungen möglich. Mehrsprachigkeit der Website nicht enthalten | Mehrsprachig und mit mehreren Währungen. Produkteinstellung pro Land, automatische Umrechnung mit dem Wechselkurs des Vortags |
| Zahlungsarten | Zahlung per PayPal-Konto, Karten usw. | Karten, Apple Pay, Google Pay, Alipay, WeChat Pay usw. | Kreditkarte (Visa, Mastercard). Im reinen B2B-Shop auch Banküberweisung und Zahlung auf Rechnung |
| Funktionen zur Kundengewinnung | Nicht enthalten | Nicht enthalten | Automatische Erstellung von Blogartikeln für SEO, Newsletter, CRM, Zugriffsanalyse (je nach Plan unterschiedlich) |
| B2B | Rechnungsstellung über Rechnungstool möglich | Rechnungsfunktion (Invoicing) vorhanden. 0,4 % pro bezahlter Rechnung | Spezieller B2B-Warenkorb (Angebotsanfragen, Preise je Unternehmen) |

Die Wahl nach Bedingungen sieht so aus:

- Wenn Sie in Länder verkaufen, in denen Käufer PayPal gewohnt sind, und Ihrem bisherigen Warenkorbsystem eine Zahlungsart hinzufügen möchten, wählen Sie PayPal.
- Wenn Sie die reinen Zahlungskosten niedrig halten und eine individuell gestaltete Zahlungsseite, wiederkehrende Zahlungen oder für China Alipay und WeChat Pay nutzen möchten, wählen Sie Stripe.
- Sie können auch beides parallel anbieten. Wenn Käufer die Zahlungsart selbst wählen können, lassen sich Abbrüche auf der Zahlungsseite möglicherweise verringern.
- Wenn Sie von der Website-Erstellung bis zur internationalen Kundengewinnung alles der KI überlassen möchten, wählen Sie Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Die Zahlungsart ist die Kreditkarte (Visa, Mastercard); PayPal und Stripe sind nicht enthalten.
- Wenn Sie Design und Funktionen im Detail anpassen möchten, ist Shopify oder Ähnliches besser geeignet.

Bei demselben Umsatz von 10.000 Yen beträgt die Gebühr bei Leap 600 Yen. Das wirkt höher als die 450 Yen bei PayPal oder die 360 Yen bei Stripe, doch die 6 % von Leap enthalten die Gebühr für Kartenzahlungen und sind ein Preis zusammen mit den Funktionen für Erstellung und Betrieb der Website.

## FAQ

**Q. Was ist günstiger, PayPal oder Stripe?**

A. Beim Empfang in Yen liegen die 3,6 % von Stripe unter den 4,10 % plus Fixgebühr (40 Yen in Yen) von PayPal. Auch bei der Umrechnung von Fremdwährung in Yen ist Stripe mit 2 % Aufschlag günstiger als PayPal mit 3 % (je nach Art der Umrechnung 4 %) (Stand: Dezember 2026).

**Q. Erhöht sich die Stripe-Gebühr bei Karten von Käufern im Ausland?**

A. In der offiziellen Preistabelle für Kartenzahlungen ist kein Aufschlag für im Ausland ausgestellte Karten angegeben. Zusätzlich fallen nur 2 % an, wenn eine Währungsumrechnung nötig ist. In manchen Vergleichsartikeln steht ein Aufschlag von 1 % oder 1,5 %; prüfen Sie die Angaben auf der offiziellen Preisseite.

**Q. Kann ich PayPal und Stripe beide einführen?**

A. Ja. Käufer können die Zahlungsart wählen, sodass Sie sowohl Käufer erreichen, die PayPal nutzen möchten, als auch solche, die per Karte zahlen wollen. Gebühren und Auszahlungen werden dann an zwei Stellen verwaltet, die Abrechnungen müssen Sie also getrennt prüfen.

**Q. Wo kommt das Geld schneller an?**

A. Das lässt sich nicht pauschal sagen. Stripe bietet in Japan keine tägliche Auszahlung; die Voreinstellung ist manuell, wöchentlich und monatlich sind wählbar. Bei PayPal können Sie das Guthaben jederzeit abheben, Abhebungen unter 50.000 Yen kosten aber 250 Yen.

**Q. Wird bei einer Rückerstattung die Gebühr aus dem Zahlungseingang erstattet?**

A. In beiden Fällen nicht. Stripe schreibt offiziell ausdrücklich, dass die Zahlungsgebühr und die Umrechnungsgebühr der ursprünglichen Transaktion nicht erstattet werden. Auch bei PayPal fällt für die Rückerstattung an den Käufer keine Gebühr an, die beim Zahlungseingang gezahlte Gebühr wird aber nicht erstattet.

## Fazit und Erkenntnisse

Beim Vergleich von PayPal und Stripe reicht es nicht, nur den Unterschied zwischen „3,6 %“ und „4,10 %“ zu betrachten. Ob Sie in Yen kassieren oder Fremdwährung erhalten und umrechnen, verändert den Betrag, der bei Ihnen ankommt. Selbst bei demselben Umsatz von 100 US-Dollar sind es bei PayPal etwa 13.910 Yen und bei Stripe etwa 14.160 Yen; die Umrechnungskosten machen einen großen Teil der Differenz aus.

Andererseits ist die niedrigere Gebühr nicht automatisch besser für den Umsatz. Passt der Dienst nicht zu den Zahlungsarten, die im Land des Käufers üblich sind, brechen Käufer auf der Zahlungsseite ab. Wenn Sie zuerst Zielländer, durchschnittlichen Preis und Empfangswährung festlegen und mit Ihren eigenen Zahlen rechnen, bevor Sie sich entscheiden, sparen Sie sich später Korrekturen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Preise - Stripe](https://stripe.com/jp/pricing)
- [Preise für lokale Zahlungsmethoden in Japan - Stripe](https://stripe.com/jp/pricing/local-payment-methods)
- [Unterstützte Währungen - Stripe-Dokumentation](https://docs.stripe.com/currencies)
- [Auszahlungen von Stripe erhalten - Stripe-Dokumentation](https://docs.stripe.com/payouts)
- [So funktionieren Zahlungsstreitigkeiten - Stripe-Dokumentation](https://docs.stripe.com/disputes/how-disputes-work)
- [Gebühren für das PayPal-Geschäftskonto (Premier), aktualisiert am 22. Januar 2026 - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/jp-merchant-fees-22-jan-2026.pdf)
- [Gebühren für das PayPal-Geschäftskonto (Premier) - PayPal](https://www.paypal.com/jp/business/paypal-business-fees)
- [PayPal-Verkäuferschutz (zuletzt aktualisiert am 13. Juni 2024) - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/seller-protection-061324.pdf)
- [PayPal Express Checkout - Shopify-Hilfebereich](https://help.shopify.com/ja/manual/payments/paypal)
- [Preise - Leap](https://www.leap.site/ja/pricing/)
