---
layout: ec-guide-post.njk
title: "Shopify: KI schreibt die Antwort auf Chargebacks – Was die neue Funktion leistet und wie Sie im grenzüberschreitenden E-Commerce vorsorgen (November 2026)"
description: "Shopify hat am 25. November 2026 die KI-gestützte Chargeback-Antwort auf alle Streitgründe ausgeweitet. Der Artikel erklärt anhand offizieller Quellen, welche Zahlungsnachweise automatisch ergänzt werden, wie Sie Einspruch einlegen und bis wann, was die Gebühr von 1.300 Yen in Japan bedeutet, worauf bei der automatischen Annahme zu achten ist und wie Sie Chargebacks bei Auslandsbestellungen vorbeugen."
thumbnail: https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: de
tags:
  - ec-guide
  - Grenzüberschreitender E-Commerce
  - Shopify
  - Chargeback
  - KI
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Team von E-Commerce-Experten
---

## Kurz erklärt: Was hat sich bei Shopify-Chargebacks geändert?

Shopify hat am 25. November 2026 die KI-gestützte Antwort auf Chargebacks (Rückbuchungen, bei denen der Karteninhaber seine Bank oder den Kartenaussteller bittet, eine Zahlung rückgängig zu machen) auf alle Streitgründe ausgeweitet. Zuvor galt sie nur für den Grund „Ware nicht erhalten“.

- **KI-Antwort**: Sie entsteht aus den Nachweisen, die Händler einreichen, und den automatisch ergänzten Nachweisen. Sie ist standardmäßig aktiv und lässt sich abwählen
- **Automatisch ergänzte Nachweise**: Bei Betrugsfällen kommen die Prüfergebnisse zu Sicherheitscode und Adresse sowie Protokolle zu 3-D Secure (Identitätsprüfung des Karteninhabers) hinzu. Bei Bestellungen über KI-Einkaufsassistenten wird ein Nachweis der Zahlungsfreigabe ergänzt
- **Nichtstun kann zur Niederlage führen**: Chargebacks, bei denen die Erfolgsaussicht als sehr gering eingeschätzt wird, werden automatisch angenommen, wenn Sie nicht bis zur Frist reagieren
- **Kosten**: Die Chargeback-Gebühr bei Shopify Payments in Japan beträgt 1.300 Yen pro Fall und wird bei einem Sieg erstattet
- **Was Händler selbst liefern**: Korrespondenz mit dem Käufer, Lieferunterschriften, die Produktseite zum Kaufzeitpunkt und Ähnliches

Dieser Artikel erklärt anhand der offiziellen Angaben von Shopify, was die neue Funktion leistet, wie Sie Einspruch einlegen, wie hoch ein möglicher Verlust ausfällt und wie Sie bei Auslandsbestellungen vorsorgen. Die Angaben gelten mit Stand 30. November 2026.

## Was ist ein Chargeback?

Ein Chargeback ist ein Verfahren, bei dem der Karteninhaber eine Abbuchung beanstandet und die Bank die Zahlung rückgängig macht. Bei Shopify Payments (dem Zahlungsdienst von Shopify) werden der beanstandete Betrag und die Chargeback-Gebühr sofort abgebucht. Über das Ergebnis entscheiden nicht Shopify, sondern die Bank des Käufers und der Kartenaussteller.

### Unterschied zwischen Chargeback, Anfrage und Rückerstattung

Der Unterschied zwischen einem Chargeback und einer Anfrage liegt darin, ob während der Prüfung Geld abgebucht wird. Bei einer Anfrage (Inquiry) fragt die Bank beim Händler nach, nachdem der Käufer eine Frage oder ein Bedenken geäußert hat.

| | Chargeback | Anfrage | Normale Rückerstattung |
|---|---|---|---|
| Wer startet es | Käufer (über die Bank) | Käufer (über die Bank) | Händler |
| Geldfluss | Sofort abgebucht | Während der Prüfung keine Abbuchung | Händler erstattet |
| Chargeback-Gebühr | In Japan 1.300 Yen | Keine (fällt an, wenn daraus ein Chargeback wird) | Keine |
| Rückerstattung nach dem Start | Nicht möglich | Bei vollständiger Rückerstattung kann kein Chargeback mehr ausgelöst werden | – |

Zur Rückerstattung im Stadium der Anfrage sind die offiziellen Hilfeseiten uneinheitlich. Eine Seite sagt, bei berechtigtem Anspruch könne der volle Betrag erstattet werden; eine andere schreibt, eine Rückerstattung sei „möglich, aber nicht empfohlen“. Bei einer nur teilweisen Rückerstattung kann sich die Anfrage zu einem Chargeback über den vollen Betrag entwickeln.

### Warum es zu Chargebacks kommt

Der häufigste Grund für Chargebacks ist missbräuchliche Kartennutzung. Hinzu kommen unbekannte Abbuchungen, doppelte Abbuchungen, nicht erhaltene Ware, Abweichungen von der Beschreibung, nicht bearbeitete Rückerstattungen und gekündigte Abonnements. Nicht nur gestohlene Karten, sondern auch Käufe von Familienmitgliedern ohne Wissen des Karteninhabers können als nicht autorisierte Transaktion beanstandet werden.

## Vier Änderungen bei Shopify-Chargebacks am 25. November 2026

Geändert haben sich bei Shopify die Antwort selbst, die Zahlungsnachweise, die Nachweise für KI-vermittelte Bestellungen und die Benachrichtigungen.

### KI-Antwort: Jetzt für alle Streitgründe

Die KI-Antwort wird bei Kartenzahlungen über Shopify Payments standardmäßig zu Chargebacks und Anfragen hinzugefügt. Sie beantwortet je Grundcode das, was Kartenaussteller und Bank verlangen, und ordnet die Nachweise mit Überschriften in der Reihenfolge, in der sie das Argument stützen.

Wenn Sie sie nicht nutzen möchten, entfernen Sie im Formular zum Einreichen der Nachweise das Häkchen bei „Von Shopify generierte Erkenntnisse einbeziehen, um den Fall zu stärken (empfohlen)“.

### Betrugsfälle: Zahlungsnachweise werden automatisch ergänzt

Wenn der Käufer geltend macht, er habe den Kauf nicht autorisiert, werden folgende Nachweise automatisch hinzugefügt, ohne dass Sie sie suchen müssen.

- Ergebnisse der Prüfung von Kartensicherheitscode (CVV) und Adresse (AVS) sowie der Autorisierungscode
- Details zur 3-D-Secure-Authentifizierung (wenn der Käufer sie abgeschlossen hat und das Ergebnis Ihre Darstellung stützt)
- Bei Zahlungen vor Ort die Chipdaten und der Beleg
- Bei Visa frühere unbeanstandete Bestellungen desselben Käufers, die die Bedingungen von „Compelling Evidence 3.0“ erfüllen

### Bestellungen über KI-Agenten: Nachweis der Zahlungsfreigabe

Bei Bestellungen, die ein KI-Einkaufsassistent im Auftrag des Käufers aufgibt, werden das vom Käufer festgelegte Ausgabenlimit, die Zahlungsfreigabe im Checkout und, sofern bekannt, der Name des Assistenten automatisch als Nachweis ergänzt. Auch solche Bestellungen sehen im Admin-Bereich wie normale Bestellungen aus, sodass die eigenen Unterlagen des Händlers nicht zeigen konnten, was der Käufer eingestellt hatte.

Im Zusammenhang damit wurde mit der Ankündigung vom 23. November 2026 der „agentische Checkout“ (Agentic Checkout), mit dem KI im Namen des Käufers einkaufen kann, auch in ChatGPT nutzbar. Bei Shops, die die Bedingungen erfüllen, ist er mit Ausnahme einzelner Einstellungen standardmäßig aktiv. Eine der Bedingungen ist, dass Sie an Käufer in den USA verkaufen; der Sitz des Shops darf außerhalb der USA liegen. Wenn Sie das nicht möchten, können Sie ihn in den ChatGPT-Einstellungen ausschalten. Käufe über den Shop-Skill oder die Shop-App werden dadurch jedoch nicht gestoppt, und andere Wege lassen sich unter Umständen nicht verhindern.

### Benachrichtigungen: Auch zuständige Mitarbeitende erreichen

Benachrichtigungen über Entstehen, Phasenwechsel und Ausgang eines Streitfalls können jetzt auch zuständige Mitarbeitende außer dem Shop-Inhaber per E-Mail, Push-Nachricht und im Admin-Bereich erhalten. Aktivieren Sie unter „Einstellungen“ > „Benachrichtigungen“ > „Mitarbeiterbenachrichtigungen“ die Option „Aktualisierungen zu Bestellstreitfällen“. Sie erreicht nur Mitarbeitende mit der Berechtigung zur Verwaltung von Streitfällen, nicht aber Empfänger, die nur als E-Mail-Adresse hinterlegt sind. Bei bestehenden Shops ist sie nur für den Inhaber aktiv. Wenn eine andere Person für den grenzüberschreitenden E-Commerce zuständig ist, prüfen Sie die Einstellung.

## So legen Sie bei Shopify Einspruch gegen einen Chargeback ein

Bei einem Shopify-Chargeback haben Sie drei Möglichkeiten: mit Nachweisen dagegen vorgehen, zustimmen oder den Käufer um Rücknahme bitten. Wenn Sie zustimmen, wird die Gebühr nicht erstattet. Eine Rücknahme kann nur der Käufer vornehmen, und Sie senden das offizielle Rücknahmeschreiben der Bank als Nachweis ein. Auch wenn der Käufer sagt, er habe zurückgezogen, ist der Fall damit nicht zwangsläufig gelöst; reichen Sie daher in jedem Fall Nachweise ein.

### Schritte für den Einspruch

Den Einspruch legen Sie über die Bestellung im Shopify-Admin-Bereich ein.

1. Öffnen Sie unter „Bestellungen“ die betroffene Bestellung und prüfen Sie Grund und Frist
2. Klicken Sie im Chargeback-Banner auf „Nachweis hinzufügen“
3. Fügen Sie für jede Nachweisart Dateien hinzu und speichern Sie
4. Klicken Sie auf „Jetzt einreichen“ oder warten Sie die automatische Einreichung am Fristtag ab

Wird jedoch „Für einen Einspruch gegen diesen Chargeback liegen nicht genügend Nachweise vor“ angezeigt, wird nichts eingereicht, wenn Sie abwarten. Bis zur Frist müssen Sie einen Nachweis hinzufügen, die Antwort bearbeiten oder einreichen.

### Fristen und Dateianforderungen

Die Frist für die Nachweise beträgt in der Regel 7 bis 21 Tage nach Eingang des Streitfalls.

| Punkt | Inhalt (Shopify Payments, Stand November 2026) |
|---|---|
| Einreichungsfrist | In der Regel 7 bis 21 Tage. Ohne Uhrzeitangabe gilt 23:59 Uhr am jeweiligen Tag in der Zeitzone des Shops |
| Bearbeiten nach dem Einreichen | Wer früh einreicht, kann danach nicht mehr bearbeiten |
| Prüfung | Nach dem Einreichen bis zu 75 Tage |
| Dateien | PDF, JPEG, PNG. Pro Datei und je Nachweisart insgesamt bis 2,5 MB, insgesamt bis 3,5 MB. PDFs unter 50 Seiten |
| Nicht zulässig | Audio und Video, externe Links, Bitten um Bestätigung per Telefon oder E-Mail |
| Endgültigkeit | Kein Widerspruch möglich. Nach einem Sieg kann die Bank dieselbe Transaktion erneut beanstanden |

Bei Streitfällen über externe Zahlungsdienste wie PayPal können Verfahren und Fristen abweichen.

## Shopify-Chargeback-Gebühr und Verlustrechnung

Die Chargeback-Gebühr bei Shopify Payments in Japan beträgt 1.300 Yen pro Fall (Stand November 2026). Bei einem Sieg werden der beanstandete Betrag und die Gebühr bei der nächsten Auszahlung (der Überweisung von Shopify) erstattet. Je nach Ergebnis wird auch nur ein Teil zurückgezahlt. Liegt das Land der Zahlungsmethode des Käufers nicht im Land des Shops, wirken sich Wechselkurse auf den Betrag aus.

Die folgende Tabelle ist die Rechnung dieses Artikels dazu, was bei einer Auslandsbestellung (angenommen: Umsatz 12.000 Yen, Wareneinsatz 4.000 Yen, internationaler Versand 3.000 Yen) übrig bleibt, wenn die Ware nicht zurückkommt, je nach Ergebnis. Zahlungsgebühren, Zölle und Wechselkursunterschiede sind nicht enthalten.

| Ergebnis | Rechnung | Was übrig bleibt |
|---|---|---|
| Sieg | 12.000 Yen − 4.000 Yen − 3.000 Yen | 5.000 Yen |
| Volle Rückerstattung im Stadium der Anfrage | 0 Yen − 4.000 Yen − 3.000 Yen | −7.000 Yen |
| Chargeback verloren | 0 Yen − 4.000 Yen − 3.000 Yen − 1.300 Yen | −8.300 Yen |

Um in diesem Beispiel die 8.300 Yen der Niederlage auszugleichen, braucht es zwei Bestellungen, bei denen jeweils 5.000 Yen übrig bleiben. Der Unterschied zwischen Sieg und Niederlage beträgt 13.300 Yen, die Vorbereitung einer Gegendarstellung lohnt sich also.

## Chargeback-Prävention im grenzüberschreitenden E-Commerce

Die Chargeback-Prävention im grenzüberschreitenden E-Commerce stützt sich auf zwei Säulen: verdächtige Bestellungen vor dem Versand stoppen und Liefer- und Kommunikationsnachweise aufbewahren. Auch wenn eine KI die Antwort schreibt, ist ein Sieg selbst bei vollständigen Nachweisen nicht garantiert, denn Banken können auch zugunsten des Käufers entscheiden.

### Verdächtige Bestellungen vor dem Versand stoppen

In Shopify können Sie betrügerische Bestellungen mit den folgenden Funktionen vor dem Versand prüfen.

- **Betrugsanalyse**: Zeigt das Chargeback-Risiko der infrage kommenden Kartenbestellungen als niedrig, mittel oder hoch an. Bei hohem Risiko verifizieren, stornieren oder erstatten Sie
- **Manuelle Zahlungserfassung**: Ermöglicht es, Bestellungen mit hohem Risiko zu prüfen, bevor der Betrag eingezogen wird
- **Shopify Flow**: Kann Bestellungen mit hohem Risiko automatisch markieren, zurückhalten oder stornieren
- **3-D Secure**: Bei Shopify Payments wird es automatisch eingesetzt, etwa wenn der Kartenaussteller oder eine Vorschrift es verlangt. Bei authentifizierten Zahlungen geht die Haftung bei Streitfällen nach dem Muster „Ich habe das nicht autorisiert“ in der Regel auf den Kartenaussteller über. In Japan wurde von allen E-Commerce-Händlern grundsätzlich verlangt, bis Ende März 2025 „EMV 3-D Secure“ einzuführen
- **Adressabgleich (AVS)**: Für Waren, die in die USA, nach Großbritannien oder Kanada versendet werden, empfiehlt Shopify zu erwägen, nur Bestellungen zu versenden, die den Abgleich bestehen

### Nachweise je Grund aufbewahren

Bei Auslandsbestellungen bewahren Sie je Streitgrund die folgenden Unterlagen auf.

| Streitgrund | Aufzubewahrende Nachweise | Maßnahmen zur Vorbeugung |
|---|---|---|
| Ware nicht erhalten | Sendungsnummer, Zustellnachweis (am besten mit Unterschrift oder Foto), Nachweis des Versands an die bei der Bestellung angegebene Adresse | Käufer über Lieferverzögerungen informieren. Bei hochwertigen Bestellungen eine Unterschrift verlangen |
| Abweichung von der Beschreibung, Beschädigung | Produktseite zum Kaufzeitpunkt, Fotos vor dem Versand, Korrespondenz | Bilder und Beschreibung korrekt halten und so verpacken, dass nichts auf dem Transport beschädigt wird |
| Unbekannte Abbuchung | Nachrichten des Käufers, bisherige Bestellhistorie | Den Namen auf dem Kontoauszug auf Shop- oder Domainnamen setzen und Belege versenden |
| Rückerstattung nicht bearbeitet | Rückerstattungsnachweis, Rücksendeverfolgung, Rückerstattungsbedingungen | Rückgabebedingungen gut auffindbar anzeigen und schnell erstatten |
| Betrag weicht von der Erwartung ab | Einzelbeleg, Betrag vor der Zahlung, Wechselkurs bei der Verarbeitung | Bedingungen zu Steuern, Versand und Währungsumrechnung vorab nennen |

Bestellinformationen und Sendungsnummern aus dem Admin-Bereich werden automatisch ergänzt, bei einigen Versanddienstleistern auch Zustellfotos. Machen Sie aus Verfolgungsseiten und Nachrichtenverläufen Bilder, versehen Sie sie mit einer Beschreibung, aus der Datum und Inhalt hervorgehen, und stellen Sie den stärksten Nachweis an den Anfang. Nützlich ist es auch, Nachrichten zu Verzögerungen bei der Zollabfertigung und in der Sprache des Käufers verfasste Rückgabebedingungen aufzubewahren.

### Auf Kundenanfragen schnell antworten

Schnelle Antworten auf Anfragen sind eine Maßnahme, um Chargebacks zu verringern. Die Kartennetzwerke gehen davon aus, dass Käufer zuerst versuchen, die Sache mit dem Händler zu klären, bevor sie bei der Bank einen Streitfall einreichen. Machen Sie Ihre Kontaktdaten gut auffindbar und sorgen Sie dafür, dass Sprache und Zeitverschiebung die Antwort nicht verzögern. Mit Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, verwalten Sie Anfragen aus dem Formular in einer Liste und überlassen das Verfassen der Antworten dem KI-Chat.

## Was passiert bei einer hohen Chargeback-Quote?

Bei einer hohen Chargeback-Quote kann ein Teil der Shopify-Payments-Auszahlungen zurückgehalten werden, oder Sie können Streitfälle nicht mehr anfechten. Die Quote ist die Zahl der Chargebacks eines Monats geteilt durch die Zahl der relevanten Transaktionen im selben Monat; gewonnene Fälle zählen mit.

Erreicht die Quote der letzten 90 Tage 1,5 % oder mehr, kann Ihr Shop automatisch in das „Network Dispute Resolution Program (NDRP)“ aufgenommen werden. Danach werden neue Streitfälle automatisch mit voller Rückerstattung erledigt und können nicht angefochten werden; in Japan fallen zudem 1.300 Yen Gebühr pro Fall und eine Rücklage von 10 % der Auszahlungen an. Händler unter einer Mindestbestellzahl sind ausgenommen. Bei 200 relevanten Transaktionen in 90 Tagen sind beispielsweise drei Chargebacks genug, um 1,5 % zu erreichen.

Wirksamer für die Quote ist es, Streitfälle gar nicht erst entstehen zu lassen, statt darauf zu hoffen, dass die KI-Antwort mehr Fälle gewinnt. Zur Auswahl von Zahlungsdiensten insgesamt siehe den Beitrag „[Vergleich von Zahlungsdienstleistern für den grenzüberschreitenden E-Commerce](/de/ec-guide/cross-border/cross-border-ec-payment-service-comparison/)“.

## FAQ

**Q. Gibt es bei Shopify-Chargebacks eine Absicherung?**

A. Shops in Japan fallen nicht unter Shopifys Schutzprogramm „Shopify Protect“. Shopify Protect schützt infrage kommende Bestellungen von US-Shops, die Shop Pay nutzen, vor betrügerischen Bestellungen und unbekannten Chargebacks. Auch von der Bank rückgängig gemachte Abbuchungen ersetzt Shopify nicht.

**Q. Bis wann kann ich gegen einen Shopify-Chargeback Einspruch einlegen?**

A. In der Regel 7 bis 21 Tage nach Eingang des Streitfalls. Nach der im Admin-Bereich angezeigten Frist können Sie ausnahmslos keine Nachweise mehr hinzufügen.

**Q. Was passiert mit meinem Umsatz, wenn ich einen Chargeback erhalte?**

A. Der beanstandete Betrag und die Gebühr (in Japan 1.300 Yen pro Fall) werden sofort abgebucht. Bei einem Sieg erhalten Sie beides zurück, bei einer Niederlage verlieren Sie beides.

**Q. Verhindert das Stornieren einer betrügerischen Bestellung einen Chargeback mit Sicherheit?**

A. Nicht mit Sicherheit. Das Stornieren verringert das Risiko, kann die Bank aber nicht daran hindern, einen Chargeback zu beantragen.

**Q. Kann ich einen Chargeback ablehnen?**

A. Die Abbuchung erfolgt sofort, aber Sie können mit Nachweisen dagegen vorgehen. Ergänzen Sie zur KI-Antwort und den automatisch eingefügten Nachweisen das, was nur Sie haben, etwa die Korrespondenz mit dem Käufer.

## Fazit und Erkenntnisse

Mit dem Update vom 25. November 2026 wird die Antwort bei Shopify-Chargebacks für alle Streitgründe automatisch verfasst, und Zahlungsnachweise werden automatisch ergänzt. Auch bei Bestellungen über KI-Einkaufsassistenten bleibt ein Nachweis der Freigabe durch den Käufer erhalten.

Automatisiert wurden das Schreiben und das Sammeln der Daten, die Shopify besitzt. Nachrichten, mit denen Sie über Verzögerungen informiert haben, die Produktseite zum Kaufzeitpunkt und Lieferunterschriften, die nicht automatisch hinzukommen, ergänzen Händler selbst. Je mehr die KI übernehmen kann, desto mehr hängt der Unterschied davon ab, ob Sie Versand- und Kommunikationsnachweise im Alltag aufbewahren.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Get AI-written responses for every chargeback reason (25. November 2026) - Shopify Changelog](https://changelog.shopify.com/posts/get-ai-written-responses-for-every-chargeback-reason)
- [Fraud and unauthorized chargebacks now include payment verification proof (25. November 2026) - Shopify Changelog](https://changelog.shopify.com/posts/fraud-and-unauthorized-chargebacks-now-include-payment-verification-proof)
- [Get more evidence for chargebacks on Agentic orders (25. November 2026) - Shopify Changelog](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders)
- [Choose which staff get chargeback notifications (25. November 2026) - Shopify Changelog](https://changelog.shopify.com/posts/choose-which-staff-get-chargeback-notifications)
- [Manage agentic checkout for ChatGPT (23. November 2026) - Shopify Changelog](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt)
- [Chargeback and inquiry process - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process)
- [Resolve a chargeback or inquiry - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback)
- [Managing chargebacks in the admin - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin)
- [Chargeback and inquiry reasons - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-reasons)
- [Preventing chargebacks and inquiries - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/preventing-chargebacks)
- [Chargeback monitoring with Shopify Payments - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-monitoring)
- [Network dispute resolution programs - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/network-dispute-resolution-programs)
- [Staff notifications - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications)
- [Fraud analysis - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis)
- [Preventing fraud - Shopify Help Center](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud)
- [PSD2 and 3D Secure checkout - Shopify Help Center](https://help.shopify.com/en/manual/payments/shopify-payments/transactions/psd2-and-3d-secure-checkout)
- [Selling on ChatGPT - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt)
- [Einführung von EMV 3-D Secure, dem Authentifizierungsdienst bei Kartenzahlungen (auf Japanisch) - JCB](https://www.jcb.co.jp/merchant/release/emv3-dsecure.html)
