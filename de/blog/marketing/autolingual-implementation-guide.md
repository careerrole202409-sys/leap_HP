---
layout: blog-post.njk
title: "Autolingual: Anleitung und Einführung – alle Schritte von der Skript-Installation bis zur mehrsprachigen Veröffentlichung"
description: "Die Einführung des SaaS für die Mehrsprachigkeit von Websites „Autolingual“ Schritt für Schritt erklärt. Von der Skript-Installation über die Wörterbuch-Registrierung bis zu den SEO-Einstellungen: alle 6 Schritte bis zur mehrsprachigen Veröffentlichung."
thumbnail: https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-12
topic: marketing
locale: de
tags:
  - blog
  - Mehrsprachigkeit
  - Webmarketing
  - Auslandsexpansion
  - SaaS-Einführung
  - SEO
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für Auslandsgeschäft
---

## Kurz erklärt: Was ist Autolingual? Was sich von der Einführung bis zur Veröffentlichung ändert

Autolingual ist ein SaaS für die Mehrsprachigkeit von Websites, das von der Enju Inc. angeboten wird. Es genügt, eine Zeile Skript in den Head-Tag einer bestehenden Website einzufügen, und die KI übersetzt die gesamte Website automatisch und macht sie mehrsprachig. Laut Anbieter ist eine Veröffentlichung in nur drei Minuten möglich. Der größte Vorteil: Weder Aufträge an Entwickler noch der Hin-und-her-Austausch mit einer Übersetzungsagentur sind nötig.

Dieser Artikel richtet sich an Webverantwortliche und Unternehmensleitungen, die die Einführung von Autolingual konkret prüfen, und erklärt der Reihe nach die folgenden sechs Implementierungsschritte.

- Einfügen des Skripts in den Head-Tag und Registrierung der Seiten in der Verwaltungsoberfläche
- Vorschau, Layout-Korrekturen und Bildaustausch mit dem Live-Editor
- Vermeidung von Fehlübersetzungen bei Eigennamen und Fachbegriffen durch die Wörterbuch-Registrierung
- SEO-Optionen für sprachspezifische URLs (Pfad-Variante, Subdomain-Variante)
- Verhalten bei Überschreiten der Obergrenzen für Seiten und Seitenaufrufe (PV) sowie Hinweise für den Betrieb
- Nutzung des Prüfservice durch muttersprachliche Übersetzer

Warum entscheiden sich Unternehmen, die eine Expansion in die Märkte Südostasiens, Ostasiens und Nordamerikas im Blick haben, für Autolingual? Dieser Artikel zeigt die Gründe und den gesamten Ablauf der Implementierung.

## Warum Autolingual gewählt wird: der entscheidende Unterschied zur herkömmlichen Mehrsprachigkeit

### Drei strukturelle Probleme der herkömmlichen Methoden

Wenn japanische Unternehmen ihre Website mehrsprachig machen wollten, standen sie bisher vor drei großen Hürden. Erstens die „Übersetzungskosten“: Beauftragt man einen Fachanbieter, fallen pro Seite mehrere zehntausend Yen an, und bei vielen Seiten übersteigen die Gesamtkosten leicht mehrere Millionen Yen. Zweitens der „Aufwand bei Aktualisierungen“: Bei jeder Aktualisierung einer japanischen Seite muss die Übersetzungsagentur erneut beauftragt und die Umsetzung durch Entwickler vorgenommen werden, sodass die mehrsprachigen Versionen immer hinterherhinken. Drittens die „Hürde des Fachwissens“: Für den Aufbau einer mehrsprachigen Seitenstruktur (Unterverzeichnis- oder Subdomain-Variante) und die korrekte Einrichtung von hreflang-Tags ist technisches Wissen nötig, weshalb eine Umsetzung im eigenen Haus schwierig war.

Autolingual löst diese drei Probleme gemeinsam durch das Einfügen einer Skriptzeile und Bedienschritte in der Verwaltungsoberfläche. Dass so unterschiedlich große und unterschiedlich ausgerichtete Organisationen wie Zojirushi, die Nishitetsu-Gruppe und das japanische Ministerium für Gesundheit, Arbeit und Soziales das Tool einsetzen, zeigt, wie vielseitig es ist.

### Tempo und Flexibilität, die nur die Skript-Variante bietet

Autolingual funktioniert nach dem Prinzip der sogenannten „Proxy-Lösung“ für die Mehrsprachigkeit. Das HTML der Originalseite wird in Echtzeit abgerufen und durch den übersetzten Inhalt ersetzt angezeigt. Deshalb lässt sich das Tool unabhängig vom Seitentyp einsetzen, ob WordPress, eigenes CMS oder Onlineshop. Wird der Inhalt der japanischen Seite aktualisiert, erkennt das System die Änderung automatisch und übernimmt sie sofort in den übersetzten Seiten jeder Sprache. Die Verantwortlichen müssen die mehrsprachigen Versionen nicht mehr einzeln pflegen, und die Aktualität der Informationen bleibt in allen Sprachen einheitlich.

Das Preismodell beginnt beim Starter-Tarif (ab 4.000 Yen pro Monat) und sieht je nach Zahl der unterstützten Seiten und Seitenaufrufe den Wechsel in höhere Tarife wie Lite oder Standard vor. Dass man klein anfangen und nach den ersten Ergebnissen erweitern kann, ist ein Grund mehr, warum die Einführung für kleine und mittlere Unternehmen leicht ist.

## STEP 1: Von der Skript-Installation bis zur Seitenregistrierung – Ersteinrichtung in nur 3 Minuten

### So fügen Sie das Skript in den Head-Tag ein

Die Einführung von Autolingual beginnt damit, das in der Verwaltungsoberfläche ausgegebene Skript-Tag in den Head-Tag der Seiten einzufügen, die mehrsprachig werden sollen. Die konkreten Schritte sind folgende.

Zuerst legen Sie auf der offiziellen Website von Autolingual (autolingual.io) ein Konto an und melden sich in der Verwaltungsoberfläche an. Im Menü „Skript-Einstellungen“ des Dashboards wird das Skript-Tag für Ihre Website angezeigt, das Sie kopieren. Bei WordPress öffnen Sie anschließend unter „Design > Theme-Datei-Editor“ die Datei header.php und fügen das Tag direkt vor dem </head>-Tag ein. Auch bei einem eigenen CMS oder einer statischen HTML-Website erfolgt der gleiche Schritt in der Header-Vorlagendatei, die allen Seiten gemeinsam ist.

Nach der Installation des Skripts registrieren Sie über die „Seitenverwaltung“ die URLs, die mehrsprachig werden sollen. Soll die gesamte Website erfasst werden, ist auch eine Sammelregistrierung auf Domain-Ebene möglich. Sobald die Seiten registriert sind, sammelt die KI-Engine von Autolingual die Texte auf den Seiten automatisch und beginnt mit der Übersetzung.

### Wie lange die erste Übersetzung dauert

Je nach Seitenzahl und Umfang der Inhalte ist bei einem einfachen Aufbau die erste Übersetzung nach etwa 5 bis 10 Minuten abgeschlossen, und die Vorschau kann geprüft werden. Für die Übersetzungsqualität sorgt ein eigenes KI-Modell auf Basis von DeepL und Google Übersetzer, das auf die Besonderheiten von Websites (kurze Überschriften, Produktnamen, Texte von CTA-Schaltflächen usw.) optimiert ist.

## STEP 2: Vorschau, Layout-Korrekturen und Bildaustausch mit dem Live-Editor

### Was ist der Live-Editor?

Der „Live-Editor“ von Autolingual ist eine Funktion, mit der sich die übersetzte Seite in Echtzeit im Browser prüfen und bearbeiten lässt. Da die Übersetzungsergebnisse außerhalb der Verwaltungsoberfläche geprüft werden können, lassen sich Anpassungen vornehmen, während man die Seite genau so sieht, wie sie die Nutzer tatsächlich zu sehen bekommen.

Besonders wichtig ist der „Umgang mit Layout-Verschiebungen“. Wird Japanisch ins Englische oder Deutsche übersetzt, wird der Text länger als das Original, und Schaltflächen oder Überschriften laufen häufig über das Design hinaus. Im Live-Editor lassen sich Texte kürzen oder umformulieren, sodass die Übersetzung passend formuliert wird, ohne das Design zu beeinträchtigen.

### Funktion zum Austausch von Text in Bildern

Autolingual verfügt außerdem über eine Funktion zum Austausch von Bildern. Ist beispielsweise in einem Banner oder einer Grafik japanischer Text eingebettet, wird dieser Teil von der maschinellen Übersetzung selbstverständlich nicht übersetzt. Lädt man im Live-Editor für jede Sprache das passende Bild hoch und richtet den Austausch ein, kann man dem englischsprachigen Raum ein Bild mit englischem Text und dem chinesischsprachigen Raum ein Bild mit chinesischem Text anzeigen.

Diese Funktion wird besonders von Industrieunternehmen und E-Commerce-Betreibern genutzt, die Kampagnenbanner oder Bilder von Produktspezifikationen sprachspezifisch bereitstellen möchten.

## STEP 3: Fehlübersetzungen bei Eigennamen und Fachbegriffen durch die Wörterbuch-Registrierung vermeiden

### Warum die Wörterbuch-Registrierung nötig ist

Die automatische KI-Übersetzung sichert eine allgemeine Qualität, bei unternehmensspezifischen Produkt- und Dienstleistungsnamen sowie branchenspezifischen Fachbegriffen kann es jedoch zu Fehlübersetzungen oder unnatürlichen Formulierungen kommen. So werden etwa Prozessbezeichnungen aus der Fertigung wie „Glühbehandlung“ (Anlassen/Weichglühen) oder „Pressformen“ sowie Inhalts- und Rohstoffbezeichnungen aus der Lebensmittelbranche von allgemeinen Übersetzungsmaschinen mitunter mit Begriffen übersetzt, die nicht zum Kontext passen.

In der Wörterbuch-Funktion von Autolingual lassen sich Begriffe registrieren, die nicht übersetzt werden sollen, Begriffe mit festgelegter Übersetzung sowie Ausdrücke, die gefiltert werden sollen, bevor sie an die Übersetzungsmaschine gehen. Im Starter-Tarif sind bis zu 50 Einträge (Word) möglich, in höheren Tarifen erweitert sich die Anzahl.

### So bedienen Sie die Wörterbuch-Registrierung

Im Menü „Wörterbuch-Verwaltung“ der Verwaltungsoberfläche geben Sie „Ausgangsbegriff“ und „übersetzten Begriff“ als Paar ein. Soll zum Beispiel der eigene Markenname „Hanabishi“ auch im Englischen unverändert als „Hanabishi“ erscheinen, tragen Sie im Feld für den Originalbegriff „花菱“ und im Feld für den übersetzten Begriff „Hanabishi“ ein, und die Einstellung gilt sofort für die gesamte Website.

In Branchen mit vielen Fachbegriffen, etwa bei Herstellern von Medizinprodukten, chemischen Werkstoffen oder Präzisionsteilen, hängt die Übersetzungsqualität unmittelbar davon ab, wie umfassend das Wörterbuch gepflegt ist. Wir empfehlen dringend, in der Anfangsphase der Einführung die Zeit aufzuwenden, die wichtigsten Fachbegriffe vollständig zu registrieren.

## STEP 4: Sprachspezifische URLs (Pfad- und Subdomain-Variante) und ihre Auswirkungen auf die SEO

### Merkmale der beiden URL-Strukturen und wie Sie wählen

In Autolingual lässt sich festlegen, in welcher Form die URLs der mehrsprachigen Seiten veröffentlicht werden. Es gibt im Wesentlichen zwei Varianten: die „Pfad-Variante“ und die „Subdomain-Variante“.

Bei der **Pfad-Variante (Unterverzeichnis-Variante)** werden unter der Hauptdomain Verzeichnisse mit Sprachcode angelegt, etwa example.com/en/ oder example.com/zh/. Da sich die Autorität der Domain auf eine einzige Domain bündeln lässt, gilt sie in puncto SEO im Allgemeinen als vorteilhaft. Ihre Stärke liegt darin, dass sich die Domain-Stärke der bestehenden Website unmittelbar für die mehrsprachige Expansion nutzen lässt.

Die Subdomain-Variante legt für jede Sprache eine eigene Subdomain an, etwa en.example.com. Die Sprachversionen lassen sich leicht als völlig eigenständige Websites behandeln, und es gibt mehr Freiheit bei Serverstandort und Inhalten passend zum Zielland. In puncto SEO hat sie jedoch den Nachteil, dass jede Subdomain von den Suchmaschinen als eigene Domain betrachtet wird und sich die Bewertung dadurch leicht verteilt.

### Automatische Einrichtung der hreflang-Tags

Für die mehrsprachige SEO unverzichtbar ist das „hreflang-Tag“. Es ist ein Meta-Tag, das Google mitteilt, für welche Sprache und Region eine Seite gedacht ist. In Autolingual werden hreflang-Tags unabhängig davon, ob die Pfad- oder die Subdomain-Variante gewählt wird, automatisch erzeugt und eingefügt. Dass das Risiko von SEO-Abstrafungen durch Fehler bei der manuellen Einrichtung der Tags entfällt, ist für kleine und mittlere Unternehmen ohne technische Fachkräfte ein großer Vorteil.

## STEP 5: Verhalten bei Überschreiten der Obergrenzen für Seiten und Seitenaufrufe sowie Hinweise für den Betrieb

### Die Obergrenzen der einzelnen Tarife kennen

Für jeden Tarif von Autolingual gelten Obergrenzen für die „Zahl der übersetzten Seiten“ und die „monatlichen Seitenaufrufe (PV)“. Laut den bei BOXIL veröffentlichten Angaben liegt die Obergrenze im Starter-Tarif bei 30 übersetzten Seiten und 300.000 PV pro Monat. Der nächsthöhere Tarif Lite kostet ab 18.000 Yen pro Monat, bietet dafür aber höhere Obergrenzen.

Zu beachten ist, was bei einer Überschreitung geschieht. Wird die Obergrenze für die Seitenzahl überschritten, wird das Übersetzungsskript auf nicht registrierte Seiten nicht angewendet, und sie erscheinen weiterhin auf Japanisch. Wird die Obergrenze für die monatlichen PV überschritten, wird die Anzeige der Übersetzung gestoppt, und es erscheint wieder die ursprüngliche japanische Seite. Da ausländische Nutzer dann plötzlich eine japanische Seite sehen, ist es wichtig, einen Tarif mit Reserven zu wählen und dabei einen Anstieg der Zugriffe rund um Werbeaktionen oder Messen einzuplanen.

### Kontrollpunkte für den Betrieb

Wir empfehlen, sich anzugewöhnen, den PV-Verbrauch im Dashboard monatlich zu prüfen. Besonders bei grenzüberschreitendem E-Commerce oder der Gewinnung von Touristen aus dem Ausland kann es durch Verbreitung in sozialen Netzwerken oder Medienberichte zu einem plötzlichen Zugriffsanstieg kommen. In der Verwaltungsoberfläche lässt sich der PV-Verbrauch in Echtzeit einsehen; wird die Restmenge knapp, sollte man zügig ein Upgrade des Tarifs erwägen.

Außerdem sollten Sie bei einem Relaunch der Website oder einem CMS-Umzug unbedingt prüfen, ob die Skript-Installation im Head-Tag übernommen wurde. Verschwindet das Skript, endet die Anzeige der Übersetzungen auf allen Sprachseiten. Am sichersten ist es, die Prüfung der mehrsprachigen Anzeige in die Checkliste nach dem Produktiv-Deployment aufzunehmen.

## STEP 6: So nutzen Sie den Prüfservice durch muttersprachliche Übersetzer

### Die Qualitätsgrenze, die KI-Übersetzung allein nicht überwindet

Bei wichtigen Inhalten, die die Glaubwürdigkeit und das Markenbild eines Unternehmens vermitteln – etwa die Einleitung eines Produktkatalogs, die Grußworte der Geschäftsführung auf der Unternehmensseite oder die Vorstellung der Unternehmenskultur auf der Karriereseite –, reicht die Qualität der KI-Übersetzung allein mitunter nicht aus. Auch wenn ein Text grammatikalisch korrekt ist, mindert es das Vertrauen, wenn Muttersprachler ihn als „Text mit fremdsprachigem Akzent“ empfinden. Besonders im B2B-Geschäft mit dem englisch- und chinesischsprachigen Raum beurteilen Einkäufer und Beschaffungsverantwortliche das Qualitätsniveau eines Geschäftspartners oft nach dem ersten Eindruck, sodass die Natürlichkeit des Textes über Verhandlungschancen entscheiden kann.

### So beauftragen Sie die Option der muttersprachlichen Prüfung

Autolingual bietet als Option einen Prüfservice durch muttersprachliche Übersetzer an, um die Genauigkeit der KI-Übersetzung weiter zu erhöhen. In der Verwaltungsoberfläche wählen Sie die zu prüfenden Seiten oder Textbereiche aus und senden die Anfrage zusammen mit der Zielsprache ab. Muttersprachliche Übersetzer prüfen und korrigieren das Ergebnis der KI-Übersetzung und überschreiben es mit einer qualitätsgesicherten Übersetzung.

Ein Beispiel für Unternehmen, die diese Option nutzen, ist die Fertigungsindustrie. Unternehmen der Schwerindustrie wie Torishima (Pumpenhersteller) und Meidensha (Hersteller elektrischer Anlagen) setzen Autolingual ein, und man kann annehmen, dass sie durch die Kombination aus muttersprachlicher Prüfung und der Übersetzung technischer Kataloge und Produktspezifikationen die Genauigkeit bei der Vermittlung technischer Informationen an ausländische Käufer erhöhen. Realistisch ist es, die muttersprachliche Prüfung auf Inhalte mit hoher Priorität zu beschränken und so die Qualität bei begrenzten Kosten zu sichern.

## FAQ

**Q. Lässt sich Autolingual auch mit WordPress oder Shopify verwenden?**

A. Ja, das ist möglich. Autolingual lässt sich unabhängig vom Seitentyp einführen, ob WordPress, Shopify oder ein eigenes CMS. Da es im Grunde genügt, das Skript in den Head-Tag einzufügen, kommt man bei WordPress mit einem Plugin oder einer zusätzlichen Zeile in der Theme-Datei aus. Bei Shopify kann die Einführung durch eine Ergänzung in der Liquid-Datei des Themes erfolgen. Bei SPA-Websites, die stark auf dynamisches JavaScript-Rendering angewiesen sind, empfiehlt sich jedoch eine gesonderte Prüfung.

**Q. Wann werden die Übersetzungen aktualisiert?**

A. Änderungen an der japanischen Website werden automatisch erkannt und in Echtzeit auf die Seiten der einzelnen Sprachen übertragen. Ob alle Änderungen sofort sichtbar sind, kann je nach Cache jedoch zu Verzögerungen von einigen Minuten bis zu einigen Dutzend Minuten führen. Bei dringenden Aktualisierungen lässt sich die Aktualisierung der Übersetzung auch manuell über die Verwaltungsoberfläche auslösen. Bei wichtigen Ankündigungen oder zum Start einer Kampagne empfiehlt es sich, die Übernahme regelmäßig manuell zu prüfen.

**Q. Wird mehrsprachige SEO von Google korrekt bewertet?**

A. Autolingual unterstützt die automatische Einrichtung von hreflang-Tags und ist so konzipiert, dass Google die Sprach- und Regionszielgruppe korrekt mitgeteilt wird. Wählt man die Pfad-Variante (Unterverzeichnis), werden die mehrsprachigen Seiten so bewertet, dass sie die SEO-Bewertung der Hauptdomain übernehmen. Ist die Eigenständigkeit der Inhalte bei reiner KI-Übersetzung jedoch gering, kann die Bewertung durch Google begrenzt ausfallen. Bei den wichtigsten Seiten lohnt es sich daher, eine muttersprachliche Prüfung oder zusätzliche eigene Inhalte für den lokalen Markt in Betracht zu ziehen.

## Fazit und Erkenntnisse

Fasst man die Einführungsschritte von Autolingual zusammen, lassen sie sich in sechs Phasen gliedern: Skript-Installation, Seitenregistrierung, Live-Bearbeitung, Wörterbuch-Registrierung, SEO-Einstellungen und Qualitätssicherung. Jede dieser Phasen lässt sich mit intuitiven Bedienschritten in der Verwaltungsoberfläche abschließen, und das System ist so ausgelegt, dass man ohne Abhängigkeit von Entwicklern oder Fachübersetzern selbstständig arbeiten kann.

Für kleine und mittlere Unternehmen, die ihre Absatzkanäle in Südostasien, Ostasien und Nordamerika ausbauen wollen, ist die Veröffentlichung einer mehrsprachigen Website längst kein Ziel mehr, sondern ein Ausgangspunkt. Entscheidend ist der Prozess, Informationen in natürlicher Sprache an die Nutzer vor Ort zu bringen und daraus Anfragen und Käufe entstehen zu lassen. Autolingual ist ein wirksames Mittel, diesen „ersten Schritt“ mit deutlich geringeren Kosten und weniger Aufwand zu gehen.

Wer andererseits Übersetzungsqualität, Lokalisierung für den Zielmarkt und eine ernsthafte internationale SEO anstrebt, stößt auf Bereiche, die ein Skript-Übersetzungstool allein nicht abdeckt. Denn eine Inhaltsgestaltung, die im Verhalten der Nutzer vor Ort verwurzelt ist, sowie sprachspezifisch optimierte UI und Conversion-Pfade entscheiden darüber, wie viele Anfragen aus dem Ausland eingehen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Autolingual – offizielle Website](https://autolingual.io/)
- [Unverzichtbar für die Auslandsexpansion! So machen Sie Ihre Homepage mehrsprachig! (Autolingual-Blog)](https://autolingual.io/tips/wieBrNii)
- [Was ist Autolingual? Preise, Funktionen und Anwendung erklärt (IT Trend)](https://it-trend.jp/website_translation_tool/15831)
- [Autolingual: Preise, Funktionen und Einführungsbeispiele (BOXIL)](https://boxil.jp/service/13113/)
- [Autolingual: Merkmale, Preise und Bewertungen (kyozon)](https://kyozon.net/service/667399ae0898c452409748/)
- [Autolingual: Servicedetails (ASPIC Japan)](https://www.aspicjapan.org/asu/service/49043)
