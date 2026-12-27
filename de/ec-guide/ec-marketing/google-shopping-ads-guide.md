---
layout: ec-guide-post.njk
title: "Google Shopping Ads einrichten und optimieren | Gebotsstrategie und Produktfeed für maximalen ROAS"
description: "Wie Google Shopping Ads funktionieren, wie Sie das Merchant Center einrichten, einen Produktfeed erstellen und P-MAX und Standard-Shopping unterscheiden – mit Gebotsstrategie und Custom Labels für einen höheren ROAS."
thumbnail: https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-23
topic: marketing
locale: de
tags:
  - ec-guide
  - Google Ads
  - Kundengewinnung und Werbung
  - ROAS
  - P-MAX
  - Marketing
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Ein Expertenteam für internationales Geschäft
---

## Kurz erklärt: Was Sie wissen sollten, um mit Google Shopping Ads den ROAS zu maximieren

Wer einen Onlineshop betreibt, stößt irgendwann auf Probleme wie „Es kommen zu wenige Besucher“ oder „Trotz Werbebudget bleibt der ROAS unstabil“. Eine bewährte Möglichkeit sind dann Google Shopping Ads.

Google Shopping Ads sind ein Anzeigenformat, das Produktbild, Preis und Shopname gemeinsam ganz oben in den Google-Suchergebnissen zeigt. Anders als bei Textanzeigen sehen Nutzerinnen und Nutzer das Aussehen und den Preis des Produkts schon vor dem Klick. So lassen sich gezielt Interessenten mit hoher Kaufabsicht auf die eigene Website lenken.

Für die Ausspielung müssen Sie einen Produktfeed im Google Merchant Center (GMC) hinterlegen und das Konto mit einem Google-Ads-Konto verknüpfen. Es gibt drei Wege, den Feed zu erstellen: manuelle Pflege in einer Tabelle, XML-Datei oder automatische Anbindung an E-Commerce-Plattformen wie Shopify. Jeder Weg hat Vorteile und Stolpersteine.

Bei den Kampagnen haben Sie die Wahl zwischen „Standard-Shopping“ und „P-MAX“. Für Einsteiger eignet sich P-MAX, bei dem die KI alle Ausspielungsflächen automatisch optimiert. Standard-Shopping passt zu fortgeschrittenen Anwendern, die den ROAS je Produktgruppe steuern möchten.

Dieser Beitrag führt Schritt für Schritt von Einsteiger- bis Fortgeschrittenenniveau durch alle Etappen: vom Einrichten des GMC über die Feed-Erstellung und den Kampagnenstart bis zur ROAS-Steuerung je Produktgruppe mit Custom Labels. Außerdem stellen wir Fälle vor, in denen ein verbesserter Produktfeed den ROAS deutlich gesteigert hat. Lesen Sie ruhig bis zum Ende.

## Was sind Google Shopping Ads? Funktionsweise und drei Stärken

### Hohe Sichtbarkeit oberhalb der Suchanzeigen

Google Shopping Ads erscheinen passend zum eingegebenen Suchbegriff als Karussell ganz oben in den Google-Suchergebnissen. Häufig stehen sie über den klassischen Textanzeigen und nehmen vor allem auf Smartphones viel Platz ein. Wird ein Suchbegriff mit Produktnamen wie „Sneaker Herren“ eingegeben, erscheinen Bild, Preis und Shopname als Liste, sodass Nutzer mehrere Produkte nebeneinander vergleichen können.

Die Ausspielung beschränkt sich nicht auf die Google-Suche, sondern reicht auch in den Shopping-Tab, die Google-Bildersuche, YouTube und Google Maps. Mit P-MAX-Kampagnen werden Anzeigen außerdem in Gmail, im Google Displaynetzwerk und auf Demand-Gen-Flächen ausgespielt, sodass eine einzige Kampagne viele Kontaktpunkte abdeckt.

### Informationen vor dem Klick zeigen und die Kaufwahrscheinlichkeit erhöhen

Eine große Stärke von Google Shopping Ads ist, dass Nutzer Produktname, Preis und Shopname bereits vor dem Klick sehen. Auf die Website gelangen nur Personen, die das Produkt schon kennen. Dadurch sinkt das Risiko, dass jemand nach dem Klick enttäuscht abspringt, weil es nicht dem Erwarteten entspricht.

Außerdem wird (bei Standard-Shopping-Kampagnen) pro Klick abgerechnet: Wird eine Anzeige nur eingeblendet, aber nicht angeklickt, entstehen keine Kosten. Weil sich Kunden mit hoher Kaufabsicht gezielt ansprechen lassen, ist das Format für Onlinehändler ein Werbeformat, bei dem sich die Wirtschaftlichkeit gut steuern lässt.

### Der Klickpreis liegt tendenziell unter dem von Suchanzeigen

Der Klickpreis (CPC) von Google Shopping Ads ist unter gleichen Bedingungen tendenziell niedriger als bei Suchanzeigen. Dafür gibt es vor allem zwei Gründe: Viele Wettbewerber sind wegen der komplexen Einrichtung noch nicht eingestiegen, und es gibt mehrere Anzeigenplätze. In einem Praxisfall sank der CPA durch den Wechsel zu Shopping Ads sogar auf etwa ein Fünftel im Vergleich zur Suchanzeige. Bleibt der Klickpreis niedrig, lassen sich mit demselben Budget mehr Sitzungen gewinnen, und Folgemaßnahmen wie Remarketing werden leichter.

## Google Merchant Center einrichten: Schritt für Schritt

### Konto anlegen und Unternehmensdaten hinterlegen

Um mit Google Shopping Ads zu starten, legen Sie zuerst ein Google-Merchant-Center-Konto (GMC) an. Rufen Sie die Registrierungsseite auf, melden Sie sich mit dem gewünschten Google-Konto an und geben Sie Shopname, Land und Zeitzone ein.

In der Verwaltungsoberfläche hinterlegen Sie der Reihe nach folgende Angaben:

- Offizieller Name des Unternehmens (der Shopname, der Nutzern angezeigt wird)
- Adresse und Telefonnummer (nötig als Nachweis, dass das Unternehmen real existiert)
- Versandkosten (werden zur Berechnung des in der Anzeige gezeigten „Gesamtpreises“ verwendet)
- Steuereinstellungen (in Japan werden Preise üblicherweise inklusive Verbrauchsteuer hinterlegt)

### Inhaberschaft der Website bestätigen (Bestätigen und Beanspruchen)

Bei der Registrierung im GMC scheitern viele zuerst an der „Bestätigung der Website-Inhaberschaft“. Google bietet mehrere Wege, um zu prüfen, dass der Werbetreibende die Website wirklich verwaltet.

Nutzen Sie eine E-Commerce-Plattform wie Shopify, BASE oder STORES, ist der einfachste Weg, ein HTML-Tag in den Head-Bereich der Website einzufügen. In der Verwaltungsoberfläche der Plattform gibt es oft ein eigenes Feld für den „Google-Bestätigungscode“; nach dem Einfügen ist die Bestätigung erledigt. Ist bereits Google Analytics oder Google Tag Manager eingerichtet, können Sie die Bestätigung auch darüber vornehmen.

### Mit dem Google-Ads-Konto verknüpfen

Sind die GMC-Einstellungen abgeschlossen, verknüpfen Sie das Konto mit Ihrem Google-Ads-Konto. Öffnen Sie in den GMC-Einstellungen „Verknüpfte Konten“, geben Sie die ID des gewünschten Google-Ads-Kontos ein und senden Sie die Verknüpfungsanfrage. Sobald Sie die Anfrage in Google Ads bestätigen, ist die Verknüpfung fertig. Danach werden die im GMC hinterlegten Produktdaten in Google Ads übernommen, und Sie können Shopping-Kampagnen anlegen.

## Produktfeed erstellen: drei Wege (Tabelle, XML, Shopify-Anbindung)

### Variante 1: manuell in Google Tabellen

Für den manuellen Feed laden Sie in der GMC-Oberfläche unter „Produkte > Feeds“ die Vorlage für Google Tabellen herunter. Nachdem Sie die nötigen Attribute ausgefüllt haben, stellen Sie den „Abrufzeitplan“ auf „täglich“. Dann genügt es, die Tabelle zu aktualisieren, und die Änderung erscheint am nächsten Tag im GMC.

Die wichtigsten Pflichtattribute sind die eindeutige Produkt-ID (id), der Produktname (title), die Beschreibung (description), die URL der Produktseite (link), die Bild-URL (image_link), die Verfügbarkeit (availability), der Preis (price) und die Marke (brand). Farbe (color), Größe (size) und Produktgruppen-ID (item_group_id) sind optional. Wenn Sie sie dennoch ausfüllen, erreichen Sie leichter Nutzer, die mit detaillierten Kriterien suchen.

Diese Methode eignet sich bei wenigen Produkten, seltenen Aktualisierungen oder für einen ersten Test.

### Variante 2: XML-Feed mit Systemanbindung

Bei mehreren hundert bis tausend Produkten stößt die manuelle Tabellenpflege an ihre Grenzen. Dann kommt ein Feed im XML-Format ins Spiel: Ihr Shop-Verwaltungssystem oder Ihre Datenbank erzeugt automatisch ein XML nach den Vorgaben von Google und sendet es regelmäßig an eine festgelegte URL.

Der Entwicklungsaufwand zu Beginn ist höher, doch Änderungen an den Produktdaten werden automatisch ins GMC übernommen, sodass sich Preisänderungen und Ausverkäufe nahezu in Echtzeit abbilden. Wer viele SKUs führt, sollte für eine stabile Ausspielung langfristig die XML-Anbindung anstreben.

### Variante 3: App-Anbindung einer E-Commerce-Plattform wie Shopify (empfohlen)

Mit Shopify installieren Sie im App Store den Kanal „Google & YouTube“ und verbinden ihn mit dem GMC-Konto – schon ist die automatische Feed-Anbindung eingerichtet. Die in Shopify hinterlegten Produktdaten werden automatisch in das Google-Format umgewandelt und an das GMC gesendet. Änderungen an Lagerbestand und Preis werden ebenfalls automatisch übernommen, was den Aufwand für die Feed-Pflege erheblich senkt.

Auch für BASE, STORES und andere Plattformen gibt es Apps mit ähnlicher Anbindung; für Einsteiger ist das der einfachste Weg. Praktisch ist es, zum Start zunächst die Plattformanbindung zu prüfen und erst dann auf XML umzustellen, wenn eine feinere Feed-Steuerung nötig wird.

## P-MAX oder Standard-Shopping: Welche Kampagne wann?

### Eigenschaften der Standard-Shopping-Kampagne und Einsatzfälle

Die Standard-Shopping-Kampagne ist das klassische Kampagnenformat. Die Ausspielung ist auf das Google-Suchnetzwerk und ähnliche Flächen begrenzt, und die Gebote lassen sich je Produktgruppe manuell fein einstellen. So können Sie zum Beispiel entscheiden, bei einer Produktkategorie mit hoher Marge stärker zu bieten oder bei einer umkämpften Marke weniger.

Beim Anlegen wählen Sie als Ziel „Umsatz“, als Kampagnentyp „Shopping“ und als Untertyp „Standard-Shopping-Kampagne“. Als Gebotsstrategie stehen „Ziel-ROAS“, „Klicks maximieren“ und „Manuelle CPC-Gebote“ zur Verfügung.

Dieser Kampagnentyp eignet sich für fortgeschrittene Werbetreibende, die schon über Conversion-Daten verfügen und den ROAS je Produktgruppe steuern möchten.

### Eigenschaften der P-MAX-Kampagne und Einsatzfälle

P-MAX (Performance Max) ist ein Kampagnenformat, bei dem die KI auf Basis des hinterlegten Produktfeeds sowie der Bild- und Textelemente die Ausspielung auf allen Flächen automatisch optimiert. Mit einer einzigen Kampagne lässt sich in der Suche, im Shopping-Tab, auf YouTube, in Gmail, im Display-Netzwerk, in Demand Gen und in Google Maps ausspielen; die KI entscheidet selbst, welche Fläche und welches Gebot am meisten bringen.

Als Gebotsstrategie wählen Sie „Conversion-Wert maximieren“ (mit optionalem Ziel-ROAS) oder „Conversions maximieren“ (mit optionalem Ziel-CPA). Da das maschinelle Lernen von Google die Optimierung übernimmt, sind keine feinen Einstellungen je Fläche nötig. Dafür ist weniger transparent, wo die Anzeigen ausgespielt werden, als bei Standard-Shopping.

Das Format passt zu Werbeeinsteigern, zu Händlern, die Shopping Ads zunächst ausprobieren möchten, und zu allen, die über mehrere Flächen breite Reichweite aufbauen wollen.

## Gebotsstrategie und Feed-Optimierung für einen maximalen ROAS

### Mit einem Ziel-ROAS die Wirtschaftlichkeit steuern

Eine der wichtigsten Kennzahlen zur Beurteilung von Shopping Ads ist der ROAS (Return on Advertising Spend, Werbekostenrendite). Er wird berechnet als „Umsatz über die Anzeige ÷ Werbekosten × 100 %“. Entstehen etwa aus 10.000 Yen Werbekosten 100.000 Yen Umsatz, beträgt der ROAS 1.000 %.

Beim Festlegen des Ziel-ROAS geht man grundsätzlich von der Rohertragsmarge des Produkts aus. Bei einem Produkt mit 40 % Rohertragsmarge liegt der Mindest-ROAS zur Deckung der Werbekosten bei 250 %; darauf schlägt man den gewünschten Gewinn auf. Wählen Sie in einer Standard-Shopping-Kampagne die Gebotsstrategie „Ziel-ROAS“, passt das maschinelle Lernen von Google die Gebote automatisch an, damit das Ziel erreicht wird.

Voraussetzung ist, dass der Conversion-Wert (Kaufbetrag) über das Tracking korrekt an Google Ads übermittelt wird. Prüfen Sie daher zuerst, ob die Conversion-Messung einwandfrei läuft.

### Mit Custom Labels den ROAS je Produktgruppe optimieren

Setzt man Standard-Shopping zunehmend ein, möchte man das ROAS-Ziel je nach Produktsituation anpassen, etwa bei Produkten mit hoher Marge, Saisonware oder Überbeständen. Dabei hilft die Funktion „Custom Labels“ im GMC.

Im Feed lassen sich bis zu fünf Custom Labels als optionale Attribute ergänzen, etwa „high_margin“, „sale_item“ oder „low_stock“, die Sie frei benennen. Teilen Sie in Google Ads die Produktgruppen anhand der Custom Labels auf und legen Sie je Gruppe eine andere Gebotsstrategie oder einen anderen Ziel-ROAS fest, lässt sich das Budget nach der Rentabilität der Produkte verteilen.

Dazu tragen Sie die Labels in die Custom-Label-Spalte des Feeds ein und unterteilen in den Kampagneneinstellungen von Google Ads die „Produktgruppen“ nach den Custom Labels. Die Ersteinrichtung ist aufwendig, trägt aber stark zu einem stabilen ROAS und optimierten Werbeausgaben bei.

### Feed-Qualität: der kürzeste Weg zu einem besseren ROAS

Mindestens so stark wie die Gebotsstrategie wirkt sich die Qualität des Produktfeeds auf den ROAS aus. Sind die Angaben im Feed unzureichend oder die Produkttitel vage wie „Produkt A“, kann Google die Anzeige nicht zu passenden Suchbegriffen ausspielen, und es häufen sich Einblendungen bei Nutzern mit geringer Kaufabsicht.

Besonders wirksam ist die Optimierung der Produkttitel. Mit einem Aufbau wie „Marke + Produktname + Farbe + Größe + Material“, bei dem die Suchbegriffe, die Nutzer wahrscheinlich eingeben, vorn stehen, verbessern sich Klickrate und Conversion-Rate leichter. Auch die Bildqualität ist wichtig: Verwenden Sie hochauflösende Bilder auf weißem Hintergrund und vermeiden Sie eingeblendete Texte oder Rahmen.

## Aus der Praxis lernen: Fälle, in denen ein besserer Produktfeed den ROAS deutlich steigerte

### Fall der Keyword Marketing Inc. (Keymarke): Mit Shopping Ads sinkt der CPA auf ein Fünftel gegenüber der Suchanzeige

Laut einem Fall der Werbeagentur Keyword Marketing Inc. (Keymarke) wurde einem Konto mit Such- und Display-Anzeigen Google Shopping hinzugefügt. Das Ergebnis: Der Klickpreis lag bei etwa einem Viertel der Suchanzeige, der CPA bei etwa einem Fünftel und der ROAS etwa doppelt so hoch.

Weil Shopping Ads Bild und Produktdetails in den Vordergrund stellen, filtern sich Nutzer schon vor dem Klick selbst vor. Unnötige Klicks nahmen ab, und sowohl CPA als auch ROAS verbesserten sich stark. Der Fall zeigt, dass Werbetreibende, die bisher nur Suchanzeigen schalten, allein durch das Hinzufügen von Shopping Ads große Erfolge erzielen können.

### Fall: Durch Feed-Optimierung doppelt so viele Conversions und halbierter CPA

In einem Seminarbericht der Datafeed-Management-Plattform dfplus.io wird ein Fall vorgestellt, in dem die Optimierung des Datenfeeds bei Google Shopping Ads die Conversions verdoppelte und den CPA halbierte. Als konkrete Verbesserungspunkte werden genannt: Keywords mit Suchintention in den Produkttiteln, der Austausch gegen hochwertige Produktbilder, die korrekte Eingabe von GTIN-Codes (JAN-Codes) und die Echtzeit-Aktualisierung des Lagerstatus.

Die Verbesserung des Feeds ist eine „Grundlagenarbeit“, deren Wirkung nach einmaliger Umsetzung anhält. Wer zuerst die Feed-Qualität erhöht, statt die Gebotsstrategie zu ändern, erzielt mitunter mit minimalem Aufwand den größten Effekt.

## Mit Google Shopping Ads auch ins Ausland verkaufen

Um mit Google Shopping Ads auch ins Ausland zu verkaufen, fügen Sie im Google Merchant Center die Verkaufsländer zu den Produktdaten hinzu, stimmen Sprache, Währung und Versandkosten auf diese Länder ab und nehmen die Länder in Google Ads ebenfalls ins Targeting auf. Wer im Merchant Center nur ein Land hinzufügt, nimmt es nicht automatisch in die Werbekampagne auf; deshalb sind beide Verwaltungsoberflächen einzurichten (laut Google-Merchant-Center-Hilfe, Stand November 2026).

### Sprache und Währung des Verkaufslands abstimmen

Laut Merchant-Center-Hilfe lassen sich über eine bestehende Datenquelle Länder mit derselben Sprache als Zielländer hinzufügen. Für Länder mit anderer Sprache benötigen Sie in diese Sprache übersetzte Produktdaten. Die Zielseite des Produkts muss dieselbe Sprache wie die Produktdaten verwenden; Sprache oder Währung der Seite automatisch nach dem Standort der Nutzer umzuschalten, gilt als Verstoß gegen die Anforderungen.

Bei der Währung hinterlegen Sie Preise grundsätzlich in einer Währung, die im Zielland unterstützt wird. Können Sie keine Preise in Fremdwährung bereitstellen, lässt sich die automatische Währungsumrechnung nutzen. Die Hilfe weist jedoch darauf hin, dass Verbraucher bei Umrechnung den Eindruck bekommen können, der Werbetreibende sei nicht in ihrem Land ansässig.

### Versand, Steuern und Kampagne je Land einrichten

Die Versandkosten müssen für alle in der Datenquelle gewählten Länder in derselben Währung wie die Produkte festgelegt sein. Verwenden Sie die Währung des Ziellands, gelten dessen Anforderungen an Preise und Besteuerung. Für Shopping Ads und kostenlose Einträge sind nur Mehrwertsteuern wie VAT oder GST relevant. Legen Sie schließlich in Google Ads eine Kampagne für diese Produkte an und nehmen Sie alle hinzugefügten Länder ins Standort-Targeting auf.

Für mehrsprachige Produktseiten als Zielseiten gibt es Tools wie Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, mit dem sich per Chat bis zur Lokalisierung für die Zielländer arbeiten lässt.

## FAQ

**Q. Mit welchem Budget sollte ich bei Google Shopping Ads starten?**

A. Eine eindeutige Antwort gibt es nicht, doch um zunächst genügend Daten zu sammeln, orientiert man sich oft an etwa 3.000 bis 5.000 Yen pro Tag. Bei hochpreisigen Produkten bleibt die Zahl der Conversions allerdings meist niedrig, und das Lernen der KI dauert länger. Sehen Sie die ersten ein bis zwei Monate als Phase der Datensammlung und beobachten Sie statt des ROAS die Entwicklung von Klicks und Conversions. Wechseln Sie erst nach ausreichender Datenbasis zu einer Gebotsstrategie mit Ziel-ROAS, läuft die Kampagne meist stabiler.

**Q. Was sollte ich prüfen, wenn der Produktfeed bei der Prüfung abgelehnt wird?**

A. Die häufigste Ursache für eine Ablehnung ist eine „Preisabweichung“. Weicht der im Feed hinterlegte Preis vom Preis auf der verlinkten Produktseite ab, wird das Produkt abgelehnt. Prüfen Sie, ob die Preise inklusive Verbrauchsteuer übereinstimmen. Am zweithäufigsten sind „Verstöße gegen die Bildanforderungen“: Bilder mit eingeblendetem Text oder Rahmen oder zu niedriger Auflösung werden abgewiesen. Außerdem sollten Sie kontrollieren, ob der Produktlink im Feed korrekt zur Produktseite führt. Links auf Seiten mit 404-Fehler führen sofort zur Ablehnung.

**Q. Kann ich P-MAX- und Standard-Shopping-Kampagnen gleichzeitig nutzen?**

A. Technisch ja. Bei demselben GMC-Konto und denselben Produkten gilt laut Googles Vorgaben jedoch häufig, dass die P-MAX-Kampagne bevorzugt ausgespielt wird. Für den Parallelbetrieb braucht es Anpassungen: etwa P-MAX alle Produkte zuzuweisen und Standard-Shopping nur bestimmte Produktgruppen oder die Prioritätseinstellung der P-MAX-Kampagne geschickt zu nutzen. Einfacher zu überprüfen sind die Ergebnisse, wenn Sie zuerst einen Typ testen, Daten sammeln und den anderen erst probieren, wenn Sie sich in der Steuerung sicher fühlen.

**Q. Muss die Produktseite bei Google Shopping Ads für das Ausland dieselbe Sprache wie die Produktdaten haben?**

A. Ja. Laut Google-Merchant-Center-Hilfe muss die Zielseite des Produkts dieselbe Sprache wie die Produktdaten verwenden (Stand November 2026). Wenn Sie mit englischen Produktdaten werben, stellen Sie eine englischsprachige Produktseite bereit und richten sie so ein, dass die Sprache nicht automatisch nach dem Standort der Nutzer wechselt.

## Fazit und Erkenntnisse: Bei Google Shopping Ads entscheiden Feed-Qualität und die Kombination der Gebotsstrategien

Google Shopping Ads sind ein Werbeformat mit sehr direktem Bezug zur Kundengewinnung für Onlineshops. Vom Einrichten des Google Merchant Center über die Feed-Erstellung bis zum Kampagnenstart ist es nicht schwer, wenn man die Schritte einzeln abarbeitet.

Am wichtigsten für bessere Ergebnisse ist die „Qualität des Produktfeeds“. Ein genauer und detaillierter Feed ist der Treibstoff, damit die KI die Anzeige zum richtigen Zeitpunkt den richtigen Nutzern zeigt. Kombinieren Sie das mit der ROAS-Steuerung je Produktgruppe über Custom Labels und dem gezielten Einsatz von P-MAX und Standard-Shopping, lässt sich der ROAS noch weiter steigern.

Wer Werbung mehrsprachig ausspielen oder Shopping Ads für das Ausland schalten möchte, kommt an Zielseiten, die auf den jeweiligen Markt zugeschnitten sind, nicht vorbei.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Google Ads Hilfe | Über Shopping-Anzeigen](https://support.google.com/google-ads/answer/6309035?hl=ja)
- [Google Ads Hilfe | Über Performance Max-Kampagnen](https://support.google.com/google-ads/answer/6309029?hl=ja)
- [Nifty Lifestyle | Was sind Google Shopping Ads?](https://dm.niftylifestyle.co.jp/library/5250/)
- [dfplus.io | Seminarbericht zur Datenfeed-Optimierung (2024)](https://dfplus.io/blog/google-20240306)
- [Prime Numbers | Funktionsweise von Google Shopping Ads](https://primenumbers.co.jp/blog/listingads/google-shopping-ads/)
- [Itsumo. | Vorteile von Google Shopping Ads](https://itsumo365.co.jp/blog/post-20174/)
- [MakeShop | So starten Sie mit Google Shopping Ads](https://www.makeshop.jp/main/knowhow/service/google-shopping-advertising.html)
- [Keyword Marketing | Praxisbeispiele zu Shopping Ads](https://www.kwm.co.jp/blog/shopping-ads/)
- [Shopping-Anzeigen und kostenlose Einträge für mehrere Länder einrichten - Google Merchant Center Hilfe](https://support.google.com/merchants/answer/15404838?hl=ja)
- [Unterstützte Sprachen und Währungen - Google Merchant Center Hilfe](https://support.google.com/merchants/answer/160637?hl=ja)
