---
layout: ec-guide-post.njk
title: "Von BASE zu Shopify wechseln: Der Einstieg in den grenzüberschreitenden E-Commerce und die Datenübernahme"
description: Wann sich der Wechsel von BASE zu Shopify lohnt, welche Shopify-Funktionen für den Auslandsverkauf wichtig sind, wie Sie Produkt- und Kundendaten per CSV übertragen, SEO-Rankings durch URL-Weiterleitungen erhalten und worauf Sie bei Mehrsprachigkeit und Versand achten sollten.
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: de
tags:
  - ec-guide
  - BASE
  - Shopify
  - Migration
  - Grenzüberschreitender E-Commerce
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Team von Experten für internationales Geschäft
---

## Kurz erklärt: Der Wechsel ist kein Systemumzug, sondern der Start in den grenzüberschreitenden E-Commerce

Wer nach „BASE Shopify Migration“ sucht, möchte meist nicht nur eine Anleitung für den Plattformwechsel, sondern einen konkreten Weg vom Inlandsgeschäft zur Expansion ins Ausland. Dieser Beitrag zeigt als Fahrplan für den grenzüberschreitenden E-Commerce, wann ein Wechsel von BASE zu Shopify sinnvoll ist, welche Shopify-Funktionen für den Auslandsverkauf unverzichtbar sind, wie Produkt- und Kundendaten per CSV übertragen werden, wie URL-Weiterleitungen die Suchmaschinenbewertung erhalten und worauf bei Mehrsprachigkeit und Versandeinstellungen zu achten ist.

## Wann der Wechsel von BASE zu Shopify sinnvoll ist

BASE bietet seit März 2026 die Funktion „Einfacher Auslandsverkauf“ (Kantan Kaigai Hanbai) für alle Shops als Standardfunktion an und nimmt Bestellungen von Kunden im Ausland ohne Grundgebühr entgegen. Für Bestellungen aus dem Ausland fallen 5 % des Bestellwerts (Warenwert plus Versandkosten innerhalb Japans) als Nutzungsgebühr an, dazu dieselbe Gebühr wie bei der Kreditkartenzahlung im jeweiligen Tarif (Stand: November 2026). Wer nur mit dem Auslandsverkauf beginnen möchte, kommt also auch mit BASE aus.

Einen Wechsel sollten Sie konkret erwägen, wenn Sie über das „Ausprobieren des Auslandsverkaufs“ hinausgehen und Preisanzeige, Sprache und Versanderlebnis für jeden Auslandsmarkt gezielt gestalten möchten. Bei BASE sind der Versand ins Ausland und die Betreuung ausländischer Käufer an einen Dienstleister ausgelagert. Das erleichtert den Einstieg, setzt aber Grenzen, wenn Preisanzeige und Produktseiten im Detail auf lokale Kunden zugeschnitten werden sollen. Shopify bringt Mehrsprachigkeit und Mehrwährungsfähigkeit als Standardfunktion der Plattform mit. Ein realistischer Richtwert für den Wechsel ist daher der Zeitpunkt, an dem der Auslandsumsatz eine gewisse Größe erreicht hat und sich Investitionen in die Optimierung einzelner Regionen lohnen.

## Die wichtigste Shopify-Funktion für den Auslandsverkauf: Shopify Markets

Die zentrale Funktion für den grenzüberschreitenden E-Commerce in Shopify heißt „Shopify Markets“. Laut der offiziellen Shopify-Website lässt sich ein Markt anlegen, indem Sie Zielregionen und Produkte auswählen; in einer Vorschau sehen Sie, wie Produkte und Preise für Kunden des jeweiligen Marktes angezeigt werden. Der Shop lässt sich an die Sprache der Region anpassen, und bei Nutzung von Shopify Payments können Kunden in ihrer Landeswährung bezahlen. Pro Markt können Sie eine eigene Domain oder Unterverzeichnisse verwenden, was laut Shopify den Einfluss auf die Suchmaschinenoptimierung gering halten soll. Für Zölle und Steuern gibt es marktspezifische Steuereinstellungen, und im Checkout lassen sich geschätzte Zölle und Einfuhrabgaben erheben (Stand: November 2026). Da es sich um geschätzte Beträge handelt, empfiehlt sich je nach Produkt und Zielland eine zusätzliche Prüfung durch Fachleute.

## Produkt- und Kundendaten per CSV übertragen

### Produktdaten übertragen

Im offiziellen Shopify-Blog (veröffentlicht im September 2020) wurde eine eigene App namens „BASE-Shopinformationen-Migrations-App“ vorgestellt. Diese App wird im Shopify App Store derzeit nicht mehr angeboten (Stand: November 2026). Wer jetzt wechselt, bringt die Produktdaten in das Format der Shopify-Beispiel-CSV und importiert sie manuell, nutzt eine Migrations-App oder beauftragt einen Shopify-Partner. Der grundlegende Ablauf mit der früheren App war zur Orientierung:

1. Die Shopdaten über die App-Funktion auf der BASE-Seite als CSV-Datei herunterladen
2. Die CSV-Datei unverändert in die „BASE-Shopinformationen-Migrations-App“ hochladen
3. Auf die Import-Schaltfläche klicken, um die Daten in Shopify zu registrieren

Mit der App ließen sich im selben Ablauf auch Bestellinformationen und Produktkategorien übernehmen. Auch Produktinformationen allein konnten übertragen werden, einzelne Felder wie Lagerbestand oder Versandstatus jedoch nicht. Frühere Bestellungen lassen sich außerdem nicht über die Standard-CSV von Shopify direkt im Admin-Bereich importieren. Dafür nutzen Sie eine Migrations-App oder die API oder beauftragen einen Shopify-Partner (Stand: November 2026).

### Kundendaten übertragen

Laut Shopify-Hilfecenter werden Kundendaten übertragen, indem Sie im Shopify-Admin unter „Customers (Kunden)“ die Option „Import“ wählen und eine CSV-Datei hochladen. Neben Name, E-Mail-Adresse, Telefonnummer und Adresse können auch die Einwilligung zu E-Mail- und SMS-Marketing sowie Tags als Spalten angegeben werden. Die Spalte mit der E-Mail-Adresse ist erforderlich, der Wert selbst darf aber leer sein. Zusammengefasste Kaufhistorie-Felder wie „Total Spent“ und „Total Orders“ werden dagegen nicht als Kundeninformationen aus der CSV importiert, und Bestellungen selbst lassen sich mit dieser Kunden-CSV nicht übertragen. Am wichtigsten: Kundenpasswörter können nicht per CSV übernommen werden. Bestehende Kunden müssen nach dem Wechsel gebeten werden, ein neues Passwort festzulegen.

## SEO-Bewertung durch URL-Weiterleitungen erhalten

Die URLs Ihres Shops bei BASE unterscheiden sich in der Regel von den URLs nach dem Wechsel zu Shopify. Ändern sich die URLs von Seiten, die bisher von Suchmaschinen gut bewertet wurden, wird diese Bewertung nicht übernommen, und der Traffic kann sinken.

Laut Shopify-Hilfecenter richten Sie 301-Weiterleitungen ein, indem Sie im Shopify-Admin unter „Inhalte“ den Bereich „URL redirects“ öffnen und „Redirect from (ursprüngliche URL)“ sowie „Redirect to (Ziel-URL)“ angeben. Gespeicherte Weiterleitungen gelten sofort. Zu beachten ist jedoch: Für gültige URLs, unter denen bereits eine echte Seite angezeigt wird, lässt sich keine Weiterleitung einrichten. Weitergeleitet werden können nur defekte URLs, die einen Fehler ausgeben. Feste Pfade wie `/products` und `/collections` können ebenfalls nicht weitergeleitet werden. Die Zahl der Weiterleitungen ist begrenzt (in der Regel 100.000). Bei sehr vielen Produktseiten kann sich der Einsatz einer Drittanbieter-App lohnen.

## Mehrsprachigkeit und Versandeinstellungen beim Wechsel

Mehrsprachigkeit und Versandeinstellungen werden beim Wechsel leicht übersehen. Der Mechanismus für den Auslandsversand aus dem „Einfachen Auslandsverkauf“ von BASE wird nicht einfach in Shopify übernommen. Märkte und die URLs des lokalisierten Shops müssen in Shopify Markets neu eingerichtet werden. Auch beim Versand müssen Versandarten und Versandkosten für Inland und Ausland im Shopify-Admin neu festgelegt werden. Bevor Sie den Shop nach dem Wechsel veröffentlichen, empfiehlt es sich, die Anzeige aus Sicht ausländischer Besucher zu prüfen und Testbestellungen durchzuführen.

Wenn ein zunächst auf das Inland ausgerichteter Shop in die neue Phase der Auslandsexpansion eintritt, entscheidet über den langfristigen Erfolg weniger die Migration selbst als die Frage, wie Mehrsprachigkeit und Mehrwährungsfähigkeit danach ausgebaut werden. Es gibt auch Tools wie Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, die Vorschläge und Korrekturen zur Lokalisierung passend zu Sprache und Zielland der KI überlassen.

## Nach dem Wechsel zu Shopify auch ins Ausland verkaufen

Um nach dem Wechsel von BASE zu Shopify auch ins Ausland zu verkaufen, legen Sie Verkaufsländer, Sprachen, Währungen, Zölle und Versand selbst fest und organisieren auch Auslandsversand und Kundenanfragen selbst (die folgenden Angaben: Stand November 2026). Denn beim „Einfachen Auslandsverkauf“ von BASE übernahm der Dienstleister want.jp Co., Ltd. den Auslandsversand, Anfragen zur Lieferung sowie Retouren und Erstattungen.

1. **Verkaufsländer**: In Bestellungen aus dem „Einfachen Auslandsverkauf“ sehen Sie „Land“ und „Bundesland/Region“ der ausländischen Käufer. Beginnen Sie mit den Ländern mit den meisten Bestellungen und fügen Sie sie den Märkten in Shopify hinzu. Da die Lieferadresse want.jp Co., Ltd. ist, lassen sich Kontaktdaten der Käufer nicht übertragen.
2. **Sprachen**: Auch wenn Sie eine Sprache hinzufügen, werden nur das unterstützte Theme und der Checkout übersetzt. Produkte und weitere Inhalte übersetzen Sie mit der App Translate & Adapt oder einer externen Übersetzungs-App.
3. **Währung und Zahlung**: Wenn Sie über Shopify Payments Zahlungen in lokaler Währung annehmen, fällt für Shops in Japan eine Währungsumrechnungsgebühr von 2 % an, die im Preis enthalten ist, den Käufer sehen. Prüfen Sie außerdem, welche lokalen Zahlungsmethoden im Zielland üblich sind.
4. **Zölle und Einfuhrabgaben**: Geschätzte Beträge lassen sich im Checkout erheben. Dafür hinterlegen Sie bei den Produkten den HS-Code (Warennummer im internationalen Handel) und das Ursprungsland und versenden mit DDP-Versandetiketten (Lieferung mit verzollter Ware). Für Bestellungen, bei denen Zölle berechnet wurden, fällt eine Transaktionsgebühr an (vorübergehend 0,5 %).
5. **Versand**: Legen Sie Versandzonen und Versandkosten für Gruppen von Ländern oder Regionen fest und prüfen Sie sie mit Testbestellungen.
6. **Steuern und Vorschriften**: Prüfen Sie die Einfuhrverbote der einzelnen Länder. Wenn Sie keinen Sitz im Vereinigten Königreich haben und direkt an britische Verbraucher verkaufen, müssen Sie bei einem Warenwert bis 135 Pfund die Mehrwertsteuer (VAT) anmelden und abführen.

Wenn Sie vom Aufbau der Website bis zur internationalen Kundengewinnung alles der KI überlassen möchten, können Sie auch Leap nutzen, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt.

## FAQ

**Q. Wie viel Zeit sollte man für den Wechsel von BASE zu Shopify einplanen?**

A. Das hängt stark von der Zahl der Produkte und Kunden ab und davon, wie weit Mehrsprachigkeit und Mehrwährungsfähigkeit nach dem Wechsel ausgebaut werden. Die „BASE-Shopinformationen-Migrations-App“ wird derzeit nicht mehr angeboten (Stand: November 2026), daher müssen Sie die Produktdaten an das CSV-Format von Shopify anpassen. Rechnen Sie zusätzlich mit der Einrichtung der URL-Weiterleitungen, der Neueinrichtung des Versands und der Lokalisierung in Shopify Markets, und planen Sie ausreichend Zeit für Tests ein.

**Q. Können sich Kunden aus der BASE-Zeit nach dem Wechsel direkt bei Shopify anmelden?**

A. Nein. Kundendaten lassen sich per CSV übertragen, Passwörter jedoch nicht. Nach dem Wechsel müssen Sie bestehende Kunden benachrichtigen und sie bitten, ein neues Passwort festzulegen.

**Q. Was passiert, wenn ich keine URL-Weiterleitungen einrichte?**

A. Die URLs von Seiten, die bisher von Suchmaschinen bewertet wurden, führen nach dem Wechsel auf nicht existierende Seiten (Fehler), und die Suchbewertung dieser Seiten wird womöglich nicht übernommen. Richten Sie Weiterleitungen vor allem für Produktseiten und Blogbeiträge mit viel Suchtraffic zuerst ein.

**Q. Welche Einstellungen sind nach dem Wechsel von BASE zu Shopify für den Auslandsversand nötig?**

A. Sie müssen die Verkaufsländer zu einem aktiven Markt hinzufügen und Versandzonen mit Versandkosten festlegen, die diese Länder enthalten. Das geht im Shopify-Admin unter „Einstellungen“ im Bereich „Versand und Lieferung“ (Stand: November 2026). Käufer aus Ländern, die nicht zu einem aktiven Markt gehören, können auch dann nicht bestellen, wenn Versandzone und Versandkosten vorhanden sind. Beim „Einfachen Auslandsverkauf“ von BASE war keine Versandart für das Ausland einzurichten, daher ist dies nach dem Wechsel neu einzurichten.

## Fazit und Erkenntnisse

„Von BASE zu Shopify wechseln“ bedeutet nicht nur, das System zu tauschen. Es ist die Entscheidung, die Unternehmensphase selbst zu wechseln: vom Betrieb mit Schwerpunkt auf dem Inlandsverkauf hin zu einem Betrieb, der jeden Auslandsmarkt gezielt ausgestaltet. Die Datenübernahme per CSV und die URL-Weiterleitungen sind der Teil der Migration mit vergleichsweise klaren Schritten. Entscheidend ist die Phase danach: wie weit Sie die Erfahrung für Kunden im Ausland mit Shopify Markets ausbauen. Wer den Wechsel nicht als Ziel, sondern als Startpunkt für den Aufbau des grenzüberschreitenden E-Commerce versteht, legt den Grundstein für einen erfolgreichen Umzug.

Wenn Sie mehr erfahren möchten, lesen Sie auch den Beitrag, der BASE, STORES, Color Me Shop und Shopify nach ihrer Eignung für den grenzüberschreitenden E-Commerce vergleicht.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Erläuterung zum Wechsel von BASE zu Shopify - Shopify-Blog (offiziell)](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify (offiziell)](https://www.shopify.com/jp/markets)
- [Kunden importieren - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [URL-Weiterleitungen verwalten - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [Anforderungen und Hinweise für den Verkauf in mehreren Sprachen - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Übersetzungen mit der App Translate & Adapt hinzufügen - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [Gebühren und Kosten beim Verkauf in lokaler Währung - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/international/pricing/fees)
- [Zölle und Einfuhrabgaben - Shopify-Hilfecenter](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [Informationen zum „Einfachen Auslandsverkauf“ - Hilfe | BASE](https://help.thebase.in/hc/ja/articles/52804478331929)
- [So wechseln Sie den Webhost: Auch die Schritte zum Wechsel zu Shopify - Shopify-Blog (offiziell)](https://www.shopify.com/jp/blog/migrate)
- [BASE-Shopinformationen-Migrations-App - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [Zölle und Einfuhrabgaben im Checkout erheben (Englisch) - Shopify-Hilfecenter](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Hinweise zur Erhebung von Zöllen und Einfuhrabgaben im Checkout (Englisch) - Shopify-Hilfecenter](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Versandzonen und Versandkosten einrichten (Englisch) - Shopify-Hilfecenter](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Testbestellungen (Englisch) - Shopify-Hilfecenter](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- [So prüfen und versenden Sie Bestellungen aus dem „Einfachen Auslandsverkauf“ - Hilfe | BASE](https://help.thebase.in/hc/ja/articles/52804505173657)
- [„BASE“ macht den „Einfachen Auslandsverkauf“ ab 18. März zur Standardfunktion - Netshop Tantosha Forum (PR TIMES)](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [Auslandsversand mit Shopify und empfohlene Apps - Shopify-Blog (offiziell)](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [So starten Sie grenzüberschreitenden E-Commerce und den Auslandsverkauf mit Shopify - Shopify-Blog (offiziell)](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [Mehrwertsteuer im grenzüberschreitenden Verkauf: Exporte in die EU und das Vereinigte Königreich - JETRO](https://www.jetro.go.jp/world/qa/F-220812.html)
