---
layout: ec-guide-post.njk
title: "Shopify führt bezahlte Platzierungen in der KI-Agenten-Suche ein: So funktionieren Promoted Placements und so bereiten sich Händler vor (Dezember 2026)"
description: Shopify hat im Produktkatalog, den KI-Agenten durchsuchen, bezahlte Platzierungen namens „Promoted Placements“ eingeführt. Der Beitrag ordnet anhand der offiziellen Shopify-Dokumente die Provision von 0,3 % für Entwickler, den Zusatzbetrag der Händler, die Beschränkung auf die USA und den Stand der Developer Preview nur auf Einladung ein und zeigt, wie sich Händler aus Japan vorbereiten.
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: de
tags:
  - ec-guide
  - Grenzüberschreitender E-Commerce
  - Shopify
  - KI-Agenten
  - Promoted Placements
  - KI
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für E-Commerce
---

## Kurz erklärt: Was sind die Promoted Placements von Shopify?

Promoted Placements sind ein Mechanismus, bei dem in die Suchergebnisse von Shopifys Produktkatalog „Global Catalog“ bezahlte Platzierungen eingemischt werden. Diesen Katalog durchsuchen KI-Agenten (KI, die im Auftrag von Nutzern Produkte sucht und beim Einkauf hilft). Der Mechanismus steht in der Entwicklerdokumentation von Shopify; Anfang Dezember 2026 berichteten mehrere ausländische Marketing-Medien darüber.

- **Geldfluss**: Der Entwickler, der den KI-Agenten gebaut hat, erhält für Käufe über diesen Agenten eine Basisprovision von 0,3 %. Übernimmt der Händler einen Zusatzbetrag, steigt der Provisionssatz
- **Belastung des Händlers**: Den Zusatzbetrag zahlt der Händler über Shopifys Werbedienst „Shop Campaigns“. Wer in Shop Campaigns die Ausspielung auf weiteren Plattformen aktiviert, schließt damit auch die Catalog API ein (Ausspielung an KI-Agenten und andere Anwendungen, die Shopifys Katalog nutzen)
- **Geltungsbereich**: Der Zusatzbetrag gilt nur für Produkte in einer aktiven US-Kampagne, die in US-Dollar bepreist sind. Die Catalog-API-Ausspielung in Shop Campaigns gibt es nur in den USA
- **Stand**: Es handelt sich um eine Developer Preview nur auf Einladung. Shopify schreibt, dass sich Sätze und Spezifikationen vor der allgemeinen Verfügbarkeit ändern können

Dieser Beitrag fasst nur zusammen, was sich aus den offiziellen Shopify-Dokumenten bestätigen lässt, und zeigt, was Unternehmen, die von Japan aus ins Ausland verkaufen, jetzt vorbereiten können. Die Angaben gelten für den Stand vom 8. Dezember 2026.

## So funktionieren Promoted Placements

Der Mechanismus der Promoted Placements funktioniert so: Ruft ein Entwickler die Suche seines KI-Agenten mit einer Katalog-ID auf, mischt Shopify bezahlte Produkte in die normalen Suchergebnisse. Kommt es zu einem Kauf, erhält der Entwickler eine Provision.

### Was ist der Global Catalog?

Der Global Catalog ist ein von Shopify für Entwickler bereitgestellter Produktkatalog, in dem sich die Produkte der Händler auf Shopify übergreifend durchsuchen lassen. KI-Agenten finden Produkte über drei Funktionen: Suche (search_catalog), Abruf über die Produkt-ID (lookup_catalog) und Abruf von Produktdetails (get_product).

### Ablauf bis zur Einmischung bezahlter Platzierungen

1. Der Entwickler aktiviert in einem gespeicherten Katalog die Einstellung „Earn commission“ (Provision verdienen)
2. Der Agent fügt bei der Suche die ID dieses Katalogs hinzu
3. Shopify liefert ein nach Rang geordnetes Ergebnis, in dem bezahlte Produkte (Promoted) und normale Produkte (Organic) gemischt sind. Bezahlte Produkte tragen eine Angabe zum Provisionssatz
4. Der Käufer wird über die von Shopify gelieferte URL unverändert zur Produktseite geleitet. Kommt der Kauf zustande, erhält der Entwickler die Provision

In den Angaben zu bezahlten Produkten steht der Typ immer als „affiliate“ (Empfehlungsprovision); bei normalen Produkten fehlt diese Angabe.

### Wer bekommt wie viel?

| Punkt | Inhalt der offiziellen Dokumente |
|---|---|
| Basisprovision | 0,3 % (30 bps) des Kaufbetrags der berücksichtigten Produkte |
| Zusatz, den Händler beisteuern können | Zahlt ein Händler in Shop Campaigns einen Zusatzbetrag, kommt dieser auf die Basisprovision. Der Gesamtsatz wird als eine Zahl angegeben; als Beispiel ist 1,5 % genannt |
| Bedingung für die Zahlung des Zusatzes | Nur wenn der Käufer den Kauf in Shop (Shop-App oder shop.com) abschließt |
| Geltungsbereich des Zusatzes | Nur Produkte einer aktiven US-Kampagne, die in US-Dollar bepreist sind |
| Cart- und Checkout-API | Käufe, die über Shopifys Warenkorb- und Checkout-Funktionen für Agenten gestartet werden, erhalten nur die Basisprovision |
| Produkte, die provisionsberechtigt sind | Alle berücksichtigten Produkte der gekauften Bestellung, die im Global Catalog kaufbar sind – nicht nur das angeklickte Produkt |
| Zuordnung | Last indirect click (letzter indirekter Klick), Zeitraum 7 Tage |
| Auszahlung | Einmal im Monat über Shopifys Auszahlungssystem für Partner. Ein Kauf wird nach einer von Shopify geprüften Haltefrist bestätigt |
| Nicht berücksichtigte Produkte | Produkte, die außerhalb von Shopify verkauft werden, werden nicht zu bezahlten Platzierungen und lösen keine Provision aus |
| Keine Provision | Stornierte, retournierte oder erstattete Bestellungen, betrügerische Zugriffe, Käufe des Entwicklers selbst oder nahestehender Personen sowie Käufe, bei denen URL-Parameter fehlen oder verändert wurden |

Bei Produkten mit Zusatzbetrag verweist die von Shopify gelieferte Produkt-URL nicht auf den Onlineshop des Händlers, sondern auf eine Seite von Shop (shop.com). Entwickler müssen diese URL unverändert verwenden.

### Offenlegungspflichten für Entwickler

Shopify verlangt von Entwicklern drei Dinge:

- Nutzer darüber informieren, dass eine Provision anfallen kann
- Bezahlte Platzierungen so darstellen, dass sie sich von normalen Ergebnissen unterscheiden lassen
- Die Offenlegung nicht in Fußzeile oder Datenschutzerklärung verstecken

Shopify verweist dabei auf Regeln der US-Handelsbehörde FTC sowie auf Werberegeln der EU und des Vereinigten Königreichs, überlässt Wortlaut und Platzierung aber den Entwicklern.

## Kosten für Händler: So funktionieren Shop Campaigns

Die Kosten für Händler sind die Kundenakquisitionskosten (CAC), die in Shop Campaigns (Shopifys erfolgsbasiertem Werbedienst) gezahlt werden, wenn eine Bestellung zustande kommt. Eine Gebühr mit dem Namen Promoted Placements wird dem Händler nicht gesondert in Rechnung gestellt.

Die wichtigsten Bedingungen, die sich im Shopify-Hilfecenter bestätigen lassen:

| Punkt | Inhalt |
|---|---|
| Abrechnung | Erfolgsbasiert. Abgerechnet wird, wenn ein Kunde nach dem Sehen der Anzeige ein Angebot einlöst oder bestellt. Der Betrag im Einzelfall kann über oder unter dem festgelegten Durchschnitt liegen, der Durchschnitt nähert sich aber dem festgelegten Betrag an |
| Budget | Es wird ein Tagesbudget festgelegt. Nicht ausgegebene Beträge werden innerhalb der Woche von Sonntag bis Samstag übertragen; die wöchentliche Zahlungsobergrenze beträgt das Siebenfache des Tagesbudgets |
| Erstattung, Stornierung | Auch bei stornierten oder erstatteten Bestellungen werden die Kundenakquisitionskosten nicht zurückgezahlt |
| Zuordnungszeitraum | Bestellungen innerhalb von 7 Tagen nach dem Klick zählen. Auch nach dem Stoppen der Kampagne können noch bis zu 7 Tage lang Abrechnungen eintreffen |
| Ausspielung auf weiteren Plattformen | Optional, aber wer sie wählt, erscheint auf allen aufgeführten Plattformen. Einzelne Plattformen lassen sich nicht ausschließen |
| Unterstützte Länder | Catalog API, ChatGPT, Microsoft Monetize, Pinterest, Snapchat und X: nur USA. Bing, Google und Meta: Australien, Kanada, Vereinigtes Königreich und USA |

Wichtig ist: Shops, die in Shop Campaigns die Ausspielung auf weiteren Plattformen aktiviert haben, werden möglicherweise schon jetzt über die Catalog API ausgespielt. Zur Prüfung öffnen Sie im Shopify-Admin unter „Einstellungen“ den Bereich „Abrechnung“ und sehen in der Rechnung unter „Gebühren anzeigen“ die Kosten für Shop Campaigns ein.

## Was bedeutet das für Unternehmen in Japan?

Das Ergebnis: Für Unternehmen in Japan ist dies keine Werbefunktion, die sich sofort nutzen lässt. Dafür gibt es drei Gründe.

1. **Es ist eine Developer Preview nur auf Einladung**: Teilnehmen können Entwickler von KI-Agenten, die von der Warteliste benachrichtigt wurden. Eine Seite, auf der sich Händler selbst anmelden könnten, findet sich in den geprüften offiziellen Dokumenten nicht
2. **Der Zusatzbetrag gilt nur für die USA**: Der vom Händler gezahlte Zusatz gilt nur für Produkte einer aktiven US-Kampagne in US-Dollar. Auch die Catalog API gibt es bei der Ausspielung auf weiteren Plattformen in Shop Campaigns nur in den USA
3. **Ob Unternehmen aus Japan teilnehmen können, steht in den geprüften Dokumenten nicht**: Das Hilfecenter nennt weder die Währungen noch die Tarife, mit denen sich Shop Campaigns nutzen lässt. Ob es möglich ist, müssen Sie im Shopify-Admin und im Hilfecenter prüfen

Unabhängig von bezahlten Platzierungen wächst jedoch bereits die Zahl der Wege, über die KI-Agenten Produkte finden. Shopify gab in der Mitteilung vom 1. Dezember 2026 bekannt, dass die Bestellungen über KI das 6,6-Fache des Vorjahres erreichten ([Beitrag zu BFCM 2026](/de/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)). Shopifys Agentic storefronts (Mechanismus zum Verkauf in KI-Vertriebskanälen) sind bei berechtigten Shops standardmäßig aktiv; einbezogen sind unter anderem ChatGPT, der KI-Modus von Google und Gemini, Microsoft Copilot und Oberflächen von Meta. Die Länderverfügbarkeit richtet sich nach den Bedingungen des jeweiligen Kanals. Einen Überblick über die KI-Kanäle gibt der [Beitrag zu Shopify Editions Fall '26](/de/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/).

### Lässt sich mit bezahlten Platzierungen ein Rang kaufen?

In den Shopify-Dokumenten steht nicht, ob ein höherer Provisionssatz die Position in den Suchergebnissen verbessert. Shopify erklärt lediglich, dass bezahlte Produkte in die nach Rang geordneten Ergebnisse gemischt werden. Ob sich ein Rang kaufen lässt, ist offiziell nicht bekannt.

## Beispielrechnung: 0,3 % Provision und Kundenakquisitionskosten richtig lesen

Hier wird mit den in den offiziellen Dokumenten genannten Bedingungen und fiktiven Zahlen gerechnet. Es sind keine realen Beträge, sondern ein Beispiel, um den Mechanismus zu verstehen.

### Provision für den Entwickler

Angenommen, über einen KI-Agenten kommt ein Kauf mit einem Bestellwert von 200 US-Dollar zustande.

| Fall | Provisionssatz | Provision des Entwicklers |
|---|---|---|
| Nur Basisprovision | 0,3 % | 0,60 US-Dollar |
| Händler zahlt Zusatz, Kauf in Shop (Gesamtsatz aus dem Beispiel der offiziellen Dokumente) | 1,5 % | 3,00 US-Dollar |

Der Unterschied beim Satz beträgt 1,2 Prozentpunkte, in Geld ein Unterschied von 2,40 US-Dollar. Händler, die einen Zusatz zahlen, tragen die Kosten für diesen Unterschied über die Einstellungen in Shop Campaigns.

### Kundenakquisitionskosten und Erstattung beim Händler

Angenommen, ein Händler legt die durchschnittlichen Kundenakquisitionskosten auf 20 US-Dollar fest. Innerhalb von 7 Tagen nach dem Klick gehen 10 Bestellungen ein, eine davon wird erstattet.

- Die Kosten für die 10 Bestellungen betragen im Durchschnitt rund 200 US-Dollar (der Betrag im Einzelfall schwankt)
- Die Kosten der erstatteten Bestellung werden nicht zurückgezahlt
- Da 9 Bestellungen tatsächlich Umsatz bringen, betragen die Kosten pro Bestellung rund 22,2 US-Dollar (200 US-Dollar ÷ 9 Bestellungen)

Je mehr Retouren und Erstattungen ein Produkt hat, desto stärker liegt die tatsächliche Belastung über den festgelegten Kundenakquisitionskosten. In dieser Rechnung ist die Provision von 0,3 % für den Entwickler nicht enthalten, da die Shopify-Dokumente nicht angeben, dass der Händler die Basisprovision von 0,3 % zahlt.

## Vorbereitung für Händler

Auch Shops, die bezahlte Platzierungen nicht nutzen können, bereiten sich für KI-Agenten auf dieselbe Weise vor. Folgende fünf Punkte sollten Sie in Ordnung bringen.

1. **Produktinformationen konkret in der Sprache der Käufer schreiben**: Produktname, Material, Größe, Verwendungszweck, Lieferländer und Rückgabebedingungen in der Sprache des Zielmarkts. KI-Agenten lesen und vergleichen den Text der Produktinformationen, nicht Banner
2. **Shop-Richtlinien einrichten**: Im Hilfecenter zu Agentic storefronts werden „Nutzungsbedingungen“, „Datenschutzerklärung“ und „Rückgabe- und Erstattungsrichtlinie“ als Voraussetzungen genannt
3. **Retouren und Erstattungen im Blick behalten**: Laut Hilfecenter hängt die Reichweite der Shop-Campaigns-Anzeigen von der Bewertung des Shops ab (auf Grundlage von Lieferdauer, Sendungsverfolgung, Zustelltagen, Erstattungen, Stornierungen, Bewertungen usw.) und wird bei „Critical“ enger. Berechtigte Shops prüfen diesen Wert regelmäßig
4. **Besucherquellen erfassen**: Laut Shopify-Dokumenten erhalten URLs über den Global Catalog die Parameter `utm_source=shopify` und `utm_medium=catalog`. Prüfen Sie in der Zugriffsanalyse, ob es diesen Traffic gibt, und erfassen Sie bezahlte und organische Wege getrennt. Käufe auf shop.com erscheinen jedoch nicht in der Analyse des eigenen Shops
5. **Bezahlte Maßnahmen für KI-Agenten klein testen**: Sobald sie nutzbar sind, Produkte eingrenzen und anhand der tatsächlichen Kosten einschließlich Retouren und Erstattungen messen

## Was Leap leisten kann

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Nach Auswahl von Sprache und Zielland schlägt die KI Lokalisierungen vor, die sich direkt übernehmen lassen. Auch mehrsprachige Blogartikel (SEO/AIO) lassen sich per Chat erstellen. In der Zugriffsanalyse sehen Sie die Zugriffe nach Ländern und können so prüfen, aus welchen Ländern Besuche kommen.

![Zugriffsanalyse von Leap](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. Was sind Shopify Promoted Placements?**

A. Es ist ein Mechanismus, bei dem in den Produktkatalog von Shopify (Global Catalog), den KI-Agenten durchsuchen, bezahlte Platzierungen eingemischt werden. Der Entwickler, der den KI-Agenten gebaut hat, erhält für Käufe eine Basisprovision von 0,3 %; übernimmt der Händler einen Zusatzbetrag, steigt der Satz. Stand 8. Dezember 2026 ist es eine Developer Preview nur auf Einladung.

**Q. Können auch Unternehmen aus Japan ihre Produkte in bezahlten Platzierungen ausspielen?**

A. Nach den geprüften offiziellen Dokumenten lässt sich das nicht sagen. Der Weg, auf dem Händler einen Zusatz zahlen, ist Shop Campaigns; die Catalog-API-Ausspielung gibt es nur in den USA, und der Zusatz gilt nur für Produkte einer aktiven US-Kampagne in US-Dollar. Ob Unternehmen aus Japan sie nutzen können, steht in den offiziellen Dokumenten nicht.

**Q. Fällt für Händler eine Nutzungsgebühr für Promoted Placements an?**

A. Eine Nutzungsgebühr mit dem Namen Promoted Placements gibt es in den geprüften offiziellen Dokumenten nicht. Die Kosten des Händlers sind die Kundenakquisitionskosten, die in Shop Campaigns bei zustande gekommenen Bestellungen anfallen. Dass der Händler die Basisprovision von 0,3 % zahlt, steht auch in den Shopify-Dokumenten nicht.

**Q. Verbessert ein höherer Provisionssatz die Position in den Suchergebnissen?**

A. In den Shopify-Dokumenten steht nicht, dass die Position steigt. Es wird nur erklärt, dass bezahlte Produkte in die nach Rang geordneten Ergebnisse gemischt werden. Die Auswirkung auf den Rang ist offiziell nicht bekannt.

**Q. Finden KI-Agenten meine Produkte auch ohne bezahlte Platzierungen?**

A. Das ist möglich. Bei berechtigten Shopify-Shops sind Agentic storefronts standardmäßig aktiv, sodass Produkte in ChatGPT oder im KI-Modus von Google erscheinen können. Shopify garantiert jedoch weder Auflistung noch Rang.

## Fazit und Erkenntnisse

Die Ankündigung der Promoted Placements zeigt, dass sich die Produktsuche von KI-Agenten von einem kostenlosen Zugang zu einem Ort mit bezahlten Platzierungen zu wandeln beginnt. Derzeit ist es jedoch eine Developer Preview nur auf Einladung, und auch der Weg für Händler, einen Zusatz zu zahlen, beschränkt sich auf Shop Campaigns in den USA. Für Unternehmen in Japan ist es nicht die Zeit, Budget einzuplanen, sondern die Phase, die Entwicklung im Blick zu behalten.

Bemerkenswert ist, dass der Zusatz nur bei Kaufabschluss in Shop gezahlt wird. Auf dem Weg über bezahlte Platzierungen wird der Kauf auf shop.com statt im eigenen Shop abgeschlossen, daher muss man überlegen, wie die Kundenbeziehung gepflegt werden kann. Zum Umgang mit Kundendaten äußern sich die Shopify-Dokumente dazu nicht. Das sollte man prüfen, sobald die Funktion nutzbar ist.

Was sich jetzt tun lässt, ist mit und ohne bezahlte Platzierungen dasselbe: Produktinformationen konkret in der Sprache des Zielmarkts aufbereiten, Richtlinien einrichten, Retouren und Erstattungen im Blick behalten und Besucherquellen erfassen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns (27. Oktober 2026) - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search (5. Dezember 2026) - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
