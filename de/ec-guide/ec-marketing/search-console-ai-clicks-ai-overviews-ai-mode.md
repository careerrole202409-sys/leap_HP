---
layout: ec-guide-post.njk
title: "Klicks aus KI-Modus und AI Overviews jetzt in der Search Console: So lesen Sie den KI-Impressionsanteil und was er für grenzüberschreitende Onlineshops bedeutet (Dezember 2026)"
description: "Am 1. Dezember 2026 hat Google dem Bericht zu generativer KI in der Search Console Klicks und CTR für KI-Modus und AI Overviews hinzugefügt. Wo Sie die Daten finden, was sie nicht zeigen, wie der Impressionsanteil zu lesen ist und was Sie bei fehlenden Zahlen prüfen – mit Länder- und Seitenansicht für grenzüberschreitende Onlineshops."
thumbnail: https://images.unsplash.com/photo-1562577309-4932fdd64cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: de
tags:
  - ec-guide
  - Search Console
  - AI Overviews
  - KI-Modus
  - AIO
  - grenzüberschreitender E-Commerce
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für E-Commerce
---

## Kurz erklärt: Klicks aus KI-Modus und AI Overviews in der Search Console ansehen

Im Bericht „Leistung der generativen KI“ der Search Console sehen Sie jetzt die Klicks und die CTR (Klickrate), die AI Overviews und der KI-Modus auf Ihre Website lenken. Google hat am 1. Dezember 2026 angekündigt, dass der Bericht, der zuvor nur Impressionen zeigte, um Klicks und die durchschnittliche CTR erweitert wurde.

Vier Punkte sollten Sie kennen:

1. **Wo Sie suchen**: In der Search Console unter „Suchergebnisse“ den Bereich „Generative KI“. Die Daten lassen sich nach Seite, Land, Gerät und Datum aufschlüsseln
2. **Was nicht angezeigt wird**: Einzelne Suchanfragen und die durchschnittliche Position fehlen. Eine Trennung von AI Overviews und KI-Modus beschreibt die offizielle Hilfe ebenfalls nicht
3. **Wie gezählt wird**: Klicks aus der KI sind zugleich Teil der regulären Daten des Suchtyps „Web“. Addieren Sie sie zu den normalen Klicks, zählen Sie doppelt
4. **Ansicht nach Themen**: Statt einzelner Suchanfragen werden „Abfragegruppen“ (Cluster ähnlicher Suchanfragen) und der „Impressionsanteil“ (KI-Impressionsanteil) schrittweise eingeführt, zunächst für einen Teil der Properties

Dieser Beitrag fasst auf Grundlage der offiziellen Google-Informationen zusammen, wie Sie die Daten lesen, worauf Sie achten müssen und wie Sie sie für grenzüberschreitende Onlineshops nutzen (Stand: Dezember 2026).

## Was hat sich am 1. Dezember 2026 in der Search Console geändert?

Google hat am 1. Dezember 2026 vier Neuerungen vorgestellt; die größte ist, dass die Berichte zu generativer KI jetzt Klicks und die durchschnittliche CTR enthalten. Laut Google haben 50 % der Websites mit täglichen Impressionen in KI-Funktionen dort eine höhere CTR als in der Suche insgesamt.

| Neuerung | Inhalt | Verfügbarkeit |
|---|---|---|
| Klicks und CTR aus der KI | Ergänzt in den Berichten zu generativer KI für die Suche (AI Overviews, KI-Modus) und Discover | Ab 1. Dezember |
| KI-Abfragegruppen und Impressionsanteil | Fasst die Suchanfragen, bei denen Ihre Website erschien, nach Ähnlichkeit zu Gruppen zusammen | Schrittweise, zunächst für einen Teil der Properties weltweit |
| Bericht zu generativer KI für Plattform-Properties | Auch für bestätigte Konten bei YouTube, Instagram, TikTok und X einsehbar | Ab 1. Dezember |
| Property-Gruppen | Bündelt die Zahlen von Websites und Plattform-Properties in einer Übersicht | Schrittweise, zunächst für einen Teil der Nutzer |

Der Bericht zur Leistung der generativen KI selbst wurde am 31. August 2026 für alle Properties weltweit freigegeben.

## Wo sehe ich die Klicks aus KI-Modus und AI Overviews?

Die Klicks aus KI-Modus und AI Overviews finden Sie in der Search Console unter „Suchergebnisse“ im Bereich „Generative KI“. Der offizielle Name in der Hilfe lautet „Bericht zur Leistung der generativen KI (Suche)“.

### So öffnen Sie den Bericht und welche Messwerte es gibt

1. Wählen Sie in der Search Console die Property der Website aus, die Sie prüfen möchten
2. Öffnen Sie im linken Menü unter „Suchergebnisse“ den Eintrag „Generative KI“
3. Wechseln Sie über dem Diagramm zwischen „Klicks insgesamt“, „Impressionen insgesamt“ und „Durchschnittliche CTR“
4. Sehen Sie sich die Aufschlüsselung auf den Tabs unter dem Diagramm an (Seiten, Länder, Geräte, Datum)

| Messwert | Bedeutung |
|---|---|
| Klicks | Wie oft Nutzer aus einer generativen KI-Funktion der Google Suche auf die Website geklickt haben |
| Impressionen | Wie oft Nutzern in einer generativen KI-Funktion ein Link zur Website angezeigt wurde |
| CTR | Klicks geteilt durch Impressionen |
| Land | Das Land, in dem gesucht wurde |
| Suchtyp | Web (textbasiert) sowie Web mit Bildern, etwa über Google Lens (multimodal) |

Erfasst werden AI Overviews (KI-Übersichten) und der KI-Modus. Experimente in Search Labs sowie Daten aus Google-Diensten außerhalb der Suche, etwa der Gemini-App, sind nicht enthalten.

### Zählregeln

- **Das Diagramm zählt pro Property**: Erscheinen in derselben KI-Antwort zwei Links zur selben Website, zählt das Diagramm eine Impression. Die „Seiten“ in der Tabelle zählen pro Seite, daher können sich die Summen unterscheiden
- **Die neuesten Daten sind vorläufig**: Sie können sich innerhalb weniger Stunden ändern
- **Datumsangaben folgen der pazifischen Zeit**: Sie können gegenüber mitteleuropäischer Zeit um einen Tag abweichen. Wochen- oder Monatswerte sind weniger anfällig für Fehlinterpretationen
- **Im Export wird aus „~“ und „-“ eine „0“**: Die Zeichen „~“ und „-“ in der Oberfläche erscheinen in exportierten Daten als „0“

## Was die Search Console nicht zeigt

Der Bericht zur generativen KI zeigt weder einzelne Suchanfragen noch Positionen noch den Inhalt der KI-Antworten. Google erklärt, KI-gestützte Suchanfragen seien oft lang, dialogartig und jeweils einzigartig; um strenge Datenschutzstandards einzuhalten, würden einzelne Anfragen nicht ausgewiesen.

- Einzelne Suchanfragen: Stattdessen gibt es Abfragegruppen
- Position: Laut Googles Ankündigung ist die durchschnittliche Position nicht enthalten
- Aufschlüsselung nach AI Overviews und KI-Modus: Die Hilfe beschreibt keine Ansicht, die beide trennt
- Zugriffe aus KI-Angeboten anderer Anbieter wie ChatGPT oder Perplexity: Sie sind nicht erfasst. Prüfen Sie sie in den Verweisquellen Ihrer eigenen Webanalyse
- Erwähnungen ohne Link: Impressionen sind als „Anzahl der Anzeigen eines Links zur eigenen Website“ definiert. Ob Ihr Name in einer KI-Antwort vorkommt, lässt sich daher nicht erkennen

## Unterschied zur regulären Suchleistung: Addieren führt zu Doppelzählung

Die Zahlen im Bericht zur generativen KI sind Teil der Daten des Suchtyps „Web“ in der regulären „Suchleistung“. Die Hilfe stellt klar, dass der Bericht zur Leistung der generativen KI Daten des Suchtyps „Web“ aus dem Bericht zur Suchleistung enthält. Addieren Sie die KI-Klicks daher nicht zu den normalen Klicks.

### Rechenbeispiel: den eigenen „KI-Anteil“ ermitteln

Die folgenden Zahlen sind ein erfundenes Beispiel, das nur den Rechenweg zeigt. Öffnen Sie beide Berichte für denselben Zeitraum und denselben Suchtyp (Web, Text), notieren Sie die Summen und teilen Sie.

| Messwert | Reguläre Suche (Web) | Generative KI | Anteil der generativen KI |
|---|---|---|---|
| Impressionen | 20.000 | 4.000 | 4.000 ÷ 20.000 = 20 % |
| Klicks | 500 | 60 | 60 ÷ 500 = 12 % |
| CTR | 500 ÷ 20.000 = 2,5 % | 60 ÷ 4.000 = 1,5 % | 1,5 ÷ 2,5 = 0,6-fach |

In diesem Beispiel sind es insgesamt 500 Klicks (nicht 560). Davon stammen 60 Klicks, also 12 %, aus KI-Funktionen.

## Ist die Klickrate aus der KI niedriger? Googles Aussage und Berichte anderer Anbieter

Ob die Klickrate aus der KI höher oder niedriger als in der regulären Suche liegt, hängt von der Website ab. Googles „höher bei 50 % der Websites“ zählt die Anzahl der Websites. In den Auswertungen anderer Anbieter fällt dagegen auf, dass die KI-CTR bei Websites mit vielen Impressionen häufig niedriger ausfällt.

| Quelle | Grundlage und Zeitraum | Gemeldetes Ergebnis |
|---|---|---|
| Pivote | 15 Websites, 2. bis 29. November 2026 | KI-Funktionen: durchschnittlich 1,59 % CTR, Suche insgesamt 2,80 % (etwa 0,6-fach). Nur bei 1 Website lag die KI höher |
| Gladcube | 4 eigene Websites, 12. November bis 1. Dezember 2026 | CTR der KI-Suche das 0,7- bis 1,5-Fache der Gesamt-CTR. Etwa 8 bis 22 % der Klicks kamen aus der KI-Suche |
| StudioHawk | Median von 30 Websites, 30. August bis 29. November 2026 | KI-CTR 1,7 %. Anteil der KI an den Google-Klicks bei Onlineshops: 8,1 % |

StudioHawk meldet außerdem, dass die KI-CTR bei Produkt-, Kategorie- und Shopseiten bei etwa 2 % lag, bei Blogartikeln bei etwa 1 %. Die Deutung: Artikel, deren Thema die KI-Antwort bereits abdeckt, werden seltener angeklickt; Seiten wie Produkte, auf die die Antwort verweist, werden eher angeklickt. Da es sich jeweils um Auswertungen weniger Websites handelt, ist der eigene Bericht der Ausgangspunkt, nicht der Durchschnitt anderer.

## So lesen Sie KI-Klicks in einem grenzüberschreitenden Onlineshop

Bei grenzüberschreitenden Onlineshops zeigen die beiden Ansichten „Land“ und „Seite“, wo Besuche aus der KI entstehen.

### Nach Land auswerten

Der Tab „Länder“ fasst die Daten nach dem Land zusammen, in dem gesucht wurde. Stellen Sie Impressionen, Klicks und CTR für die Länder nebeneinander, in denen Sie verkaufen möchten, dann sehen Sie die Unterschiede zwischen den Märkten. Auch die folgenden Zahlen sind ein erfundenes Beispiel, das nur das Lesen zeigt.

| Land | Impressionen | Klicks | CTR |
|---|---|---|---|
| USA | 3.000 | 45 | 1,5 % |
| Vereinigtes Königreich | 800 | 8 | 1,0 % |
| Deutschland | 200 | 5 | 2,5 % |

Deutschland scheint die höchste CTR zu haben, aber es sind nur 5 Klicks, und ein einziger Klick verschiebt den Anteil stark. Bei Ländern mit wenigen Impressionen lohnt sich ein längerer Zeitraum mit Monatswerten, um Fehlinterpretationen zu vermeiden.

### Nach Seite auswerten

Auf dem Tab „Seiten“ sehen Sie die Zahlen pro URL, auf die die KI verlinkt hat. Bei mehrsprachigen Websites zeigt der Vergleich der URLs je Sprache, welche Sprachversion in KI-Funktionen angezeigt und angeklickt wird.

1. Prüfen Sie die Seiten mit den meisten Klicks und sehen Sie, ob Produktseiten, Kategorieseiten oder Blogartikel überwiegen
2. Ergänzen Sie bei Seiten mit vielen Impressionen, aber wenigen Klicks, Informationen, die eine KI-Antwort allein nicht liefert: Preisbedingungen, Versandkosten, Größentabellen oder eigene Erhebungen
3. Gleichen Sie dieselbe Seite mit der regulären Suchleistung ab und berechnen Sie, welcher Anteil der Klicks aus der KI stammt

### Einmal im Monat unter gleichen Bedingungen festhalten

Den Bericht können Sie über die Export-Schaltfläche herunterladen. Wenn Sie einmal im Monat für denselben Zeitraum und denselben Suchtyp die Tabelle nach Seiten speichern, lassen sich beispielsweise Zustände vor und nach einer Überarbeitung vergleichen. Seit dem 9. Dezember liefert auch die Search Analytics API Klicks, Impressionen und CTR, wenn Sie bei `scope` den Wert `generativeAi` angeben. Historische Daten reichen bis zum 18. Mai 2026 zurück.

## So lesen Sie den KI-Impressionsanteil

Der Impressionsanteil gibt an, bei welchem Anteil der KI-Antworten zu einer Abfragegruppe mindestens ein Link zu Ihrer Website enthalten war.

- Sie finden ihn im Bericht Search Console Insights im Abschnitt „Queries leading to your site“, in der neu hinzukommenden Karte „Generative AI features“
- Ähnliche Suchanfragen werden zu den Gruppen „Top“, „Aufsteigend“ und „Absteigend“ zusammengefasst; je Gruppe werden Impressionen und Anteil angezeigt
- Der Anteil erscheint in fünf Bereichen von 0–20 % bis 80–100 %. Berücksichtigt werden Abfragegruppen mit mehr als 100 Impressionen
- Die Funktion wird schrittweise eingeführt, zunächst für einen Teil der Properties weltweit. Möglicherweise sehen Sie sie noch nicht

Googles Leitfaden empfiehlt, aufsteigende Gruppen als Anregung für neue Inhalte zu nutzen und die Inhalte zu überprüfen, wenn der Anteil bei zentralen Themen Ihres Geschäfts niedrig ist.

## Was Sie prüfen, wenn keine Zahlen erscheinen

1. **Der Bericht wird nicht angezeigt**: Laut Hilfe liegt das in der Regel daran, dass die Website in generativen KI-Funktionen noch nicht genügend Impressionen erzielt hat
2. **Einstellung zur Einbindung**: Prüfen Sie unter „Einstellungen“, ob „Generative KI in der Suche“ auf „Links und Inhalte der Website in generativen KI-Funktionen der Suche einbeziehen“ steht. Bei „Ausschließen“ entstehen in KI-Funktionen keine Impressionen und kein Traffic
3. **Indexierung und Anzeigebedingungen**: Laut Google muss eine Seite indexiert sein, in den Suchergebnissen mit einem Snippet erscheinen können und die technischen Anforderungen erfüllen, um in generativen KI-Funktionen angezeigt zu werden
4. **Keine Abfragegruppen sichtbar**: Wegen der schrittweisen Einführung kann der Klickbericht sichtbar sein, die Karte aber noch fehlen
5. **9. bis 11. November 2026**: Laut Googles Seite zu Datenanomalien wurden in diesem Zeitraum wegen eines Protokollierungsfehlers zu wenige Impressionen erfasst. Wer diesen Zeitraum in Vergleiche einbezieht, sieht möglicherweise eine höhere CTR als tatsächlich

## Was Google für die KI-Suche empfiehlt

Google erklärt im offiziellen Leitfaden, dass grundlegende SEO auch für generative KI-Funktionen weiterhin gilt. Im Mittelpunkt stehen einzigartige, wertvolle Inhalte und korrekte, aktuelle Angaben. Spezielle Dateien oder Markups wie llms.txt, das Zerstückeln von Inhalten oder Umschreiben für die KI sind laut Google nicht nötig, um in der Google Suche zu erscheinen.

## Zugriffe auf Auslandsseiten mit Leap auswerten

Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, bietet eine Zugriffsanalyse mit Besuchszahlen pro Land. Sie lässt sich für länderbezogenes Testmarketing (Marktforschung) nutzen.

![Zugriffsanalyse von Leap](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. Kann ich Klicks aus AI Overviews und KI-Modus auch in der Search Console in Deutschland sehen?**

A. Ja. Google hat angekündigt, dass Websites weltweit seit dem 1. Dezember 2026 die Klicks und die CTR der KI-Funktionen, einschließlich AI Overviews und KI-Modus, neben den Impressionen einsehen können.

**Q. Kann ich die Klicks aus AI Overviews und KI-Modus getrennt sehen?**

A. Nein. Die offizielle Hilfe beschreibt keine Ansicht, die beide trennt; Sie sehen die Werte nur zusammengefasst.

**Q. Darf ich die Klicks aus dem Bericht zur generativen KI zu den Klicks der regulären Suche addieren?**

A. Nein. Der Bericht zur generativen KI enthält Daten des Suchtyps „Web“ aus dem Bericht zur Suchleistung; addieren Sie sie, zählen Sie doppelt.

**Q. Sehe ich, mit welchen Suchbegriffen jemand im KI-Modus auf mich gestoßen ist?**

A. Nein, einzelne Suchbegriffe werden nicht angezeigt. Google nennt Datenschutzstandards als Grund und stellt stattdessen Abfragegruppen und den Impressionsanteil bereit, zunächst für einen Teil der Properties.

**Q. Ist die Klickrate aus der KI niedriger als in der regulären Suche?**

A. Das hängt von der Website ab. Google sagt, dass bei 50 % der Websites mit täglichen Impressionen in KI-Funktionen die CTR dort höher ist. In einer Auswertung von 15 Websites lag der Durchschnitt dagegen beim etwa 0,6-Fachen der Gesamt-CTR. Prüfen Sie es im eigenen Bericht, für denselben Zeitraum und denselben Suchtyp.

## Fazit und Erkenntnisse

Der Bericht zur generativen KI in der Search Console zeigt jetzt Klicks und CTR für KI-Modus und AI Overviews. Aus dem Gefühl, „offenbar in der KI zu erscheinen“, wird die Möglichkeit, in Zahlen zu prüfen, wie oft Ihre Website angezeigt und angeklickt wurde.

Die Erkenntnis daraus: Es kommt darauf an, die Zahlen richtig zu lesen. KI-Klicks sind Teil der regulären Websuche und dürfen nicht addiert werden. Sichtbar ist nur die KI-Funktion der Google Suche; einzelne Suchbegriffe und KI-Angebote anderer Anbieter sind nicht erfasst. Bei grenzüberschreitenden Onlineshops zeigt die Aufschlüsselung nach Land und nach Seite je Sprache, in welchen Märkten Besuche aus der KI entstehen.

Beginnen Sie diesen Monat damit, beide Berichte für denselben Zeitraum zu öffnen, den KI-Anteil zu berechnen und die Klicks nach Seiten einmal zu exportieren und festzuhalten.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Deeper insights into your Search generative AI and property group performance in Search Console - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Generative AI performance data and platform properties in the Search Console API - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Build your audience and measure performance with new Search updates - Google The Keyword](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Bericht zur Leistung der generativen KI (Suche) - Search Console-Hilfe](https://support.google.com/webmasters/answer/16984139?hl=de)
- [Einstellung zu generativer KI in der Suche - Search Console-Hilfe](https://support.google.com/webmasters/answer/16908024?hl=de)
- [Datenanomalien in der Search Console - Search Console-Hilfe](https://support.google.com/webmasters/answer/6211453?hl=de)
- [Website für generative KI-Funktionen der Google Suche optimieren - Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=de)
- [Search Console generative AI report clicks: 15 sites of real data - Pivote](https://pivo-te.co.jp/article/1062)
- [Search Console AI click-through rate: a test on four of our own sites - INSIGHT CUBE (Gladcube)](https://www.glad-cube.com/insightcube/archives/4325)
- [AI Overview and AI Mode clicks are now in Search Console - StudioHawk](https://studiohawk.com.au/blog/google-search-console-ai-click-data)
