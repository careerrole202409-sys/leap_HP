---
layout: blog-post.njk
title: "Shutto Translation einrichten: Alle Schritte vom JavaScript-Tag bis zur Veröffentlichung im Überblick"
description: Schritt-für-Schritt-Anleitung zur Einrichtung von Shutto Translation, mit dem sich eine Website in nur 3 Minuten mehrsprachig machen lässt. Von der Kontoregistrierung über das Einfügen des JavaScript-Tags und die Schritte für WordPress, Shopify und weitere Umgebungen bis zu Übersetzungsausschlüssen und der Prüfung vor dem Livegang – alles, was Entwickler und Web-Verantwortliche brauchen.
thumbnail: https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-11
topic: marketing
locale: de
tags:
  - blog
  - Mehrsprachigkeit
  - Shutto Translation
  - Website-Erstellung
  - Lokalisierung
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für internationales Geschäft
---

## Kurz erklärt: Die Einrichtung von Shutto Translation im Überblick und so nutzen Sie diesen Artikel
Sie möchten Ihre Website mehrsprachig machen, aber übersetzte Seiten von Grund auf zu erstellen kostet zu viel Geld und Zeit? Genau für diese Situation setzen viele Verantwortliche auf „Shutto Translation“. Das SaaS-Tool der e-365 Inc. (früher e-Agency) macht die gesamte Website mit nur einer Zeile JavaScript im head-Tag in etwa 3 Minuten mehrsprachig.
Dieser Artikel ist als Umsetzungsleitfaden aufgebaut, der alle Informationen für Entwickler und Web-Verantwortliche an einer Stelle bündelt. Er behandelt der Reihe nach fünf Punkte: 1. die drei Grundschritte von der Kontoregistrierung über die URL-Registrierung im Dashboard bis zum Einfügen des Implementierungs-Tags, 2. die Schritte für statische Websites, WordPress, Shopify, ColorMe Shop und futureshop, 3. die Einrichtung über den Google Tag Manager samt Hinweisen, 4. Übersetzungsausschlüsse zum Schutz personenbezogener und vertraulicher Daten, 5. die Funktionsprüfung vor dem Livegang.
Ob Sie die Einführung von Shutto Translation noch prüfen oder bereits einen Vertrag haben und beim Einfügen des Tags nicht weiterkommen: Wenn Sie die Schritte einfach nachvollziehen, gelangen Sie bis zur Veröffentlichung. Lesen Sie ruhig bis zum Ende.

## Was ist Shutto Translation? Grundlagenwissen vor der Einführung
Shutto Translation ist ein Tool, das die gesamte Website per KI-gestützter automatischer Übersetzung mehrsprachig macht, indem eine Zeile JavaScript (das Implementierungs-Tag) in den head-Tag des HTML eingefügt wird. Es unterstützt über 100 Sprachen, darunter Englisch, Chinesisch (vereinfacht und traditionell), Koreanisch, Thailändisch, Vietnamesisch und Indonesisch, und deckt damit die für Südostasien, Ostasien und die USA nötigen Sprachen weitgehend ab.
Der Kern des Prinzips ist die „Tag-Methode“. Da lediglich minimale Änderungen am Quellcode der bestehenden Website nötig sind, funktioniert sie unabhängig vom CMS und unabhängig davon, ob die Website statisch oder dynamisch ist. Blogs, Online-Shops, Unternehmenswebsites, Mitgliederbereiche und Formulare – jede Seite, die HTML ausgibt, kann übersetzt werden.
Neben der automatischen Übersetzung bietet das Tool die Möglichkeit, Übersetzungen im Dashboard selbst zu bearbeiten, ein Wörterbuch zur Vermeidung von Fehlübersetzungen bei Eigennamen sowie die Gestaltung der Sprachumschaltleiste. Mit der Funktion für ausländische Suchmaschinen lassen sich außerdem statische Seiten automatisch erzeugen, damit die übersetzten Seiten bei Google im Ausland indexiert werden.
Die Preise folgen der seit März 2026 geltenden Tarifstruktur: Der Einstiegstarif kostet ab 8.800 Yen pro Monat (inkl. Steuern; 100 Seiten, 500.000 Zeichen pro Monat). Einrichtungsgebühren fallen nicht an, und es gibt eine kostenlose Testphase von 30 Tagen.

### Ein Anwendungsbeispiel: NTT DATA Intramart
Der Anbieter von IT-Plattformen für Unternehmen NTT DATA Intramart hat mit Shutto Translation Seiten mit mehr als einer Million Zeichen mehrsprachig gemacht und seine bisherigen Übersetzungskosten auf rund ein Zehntel gesenkt. Als Gründe für die Entscheidung nannte das Unternehmen „hohe Übersetzungsqualität“, „intuitives Dashboard“, „eine Bedienung, mit der auch Mitarbeitende mit geringer IT-Erfahrung selbst übersetzen können“ und „ein gutes Preis-Leistungs-Verhältnis“. Das Tool gilt damit als praxistaugliche Lösung für die Mehrsprachigkeit großer Websites.

## Die drei Grundschritte: von der Kontoregistrierung über das Tag bis zur Veröffentlichung
Der Einrichtungsablauf von Shutto Translation gliedert sich in drei Schritte. Wenn Sie in dieser Reihenfolge vorgehen, vermeiden Sie unnötige Wiederholungen.

### STEP 1: Konto registrieren und URLs im Dashboard hinterlegen
Starten Sie auf der offiziellen Website von Shutto Translation (https://www.submit.ne.jp/shutto-translation) mit der Anmeldung zur kostenlosen Testphase. Nach Eingabe von E-Mail-Adresse und Basisdaten und der Kontoerstellung haben Sie Zugriff auf das Dashboard.
Nach dem Login im Dashboard hinterlegen Sie die URLs der Seiten, die übersetzt werden sollen. URLs lassen sich auch per CSV gesammelt registrieren, sodass sich auch Online-Shops mit vielen Produktseiten effizient einrichten lassen. Nach der Registrierung werden die Seiten automatisch eingelesen und die zu übersetzenden Texte extrahiert. In diesem Schritt wählen Sie auch die Übersetzungssprachen und legen fest, ob die automatische Veröffentlichung der Übersetzungen aktiviert oder deaktiviert ist.

### STEP 2: Implementierungs-Tag (JavaScript-Tag) abrufen und im head-Tag einfügen
Kopieren Sie im Dashboard unter „Website-Einstellungen“ das „Implementierungs-Tag“. Dieses Tag ist ein für jedes Konto eindeutiger Code und hat folgendes Format.
`<script src="https://xxxxxxxx.shutto-translation.com/st.js"></script>`
Fügen Sie dieses Tag auf allen Seiten Ihrer Website in den head-Tag ein. Beachten Sie dabei Folgendes.

- Das Tag wird hinter dem title-Tag und dem canonical-Tag (weiter unten) eingefügt
- Auch wenn Sie mehrere Konten haben, verwenden Sie für eine Website immer nur ein einziges Implementierungs-Tag (mehrfach eingefügte Tags können unerwartete Fehler verursachen)
- Lässt sich das Tag nicht im head-Tag einfügen, setzen Sie es direkt hinter den öffnenden body-Tag (oben)
- Bei Websites, deren URL oder Quellcode je nach Gerät abweicht (etwa getrenntes HTML für PC und Smartphone), fügen Sie das Tag in den Quellcode aller Geräte ein

Wenn Sie die Website nicht selbst verwalten, geben Sie den obigen Code samt Hinweisen an die Agentur oder den Entwicklungsdienstleister weiter und beauftragen Sie ihn mit der Umsetzung.

### STEP 3: Übersetzungen veröffentlichen und Sprachumschaltleiste prüfen
Ist die „Automatische Veröffentlichung“ auf „Deaktiviert“ gestellt, müssen Sie die Veröffentlichung im Dashboard selbst auslösen. Wählen Sie in der Seitenliste des Dashboards die gewünschten Seiten aus und klicken Sie auf „Übersetzung veröffentlichen“, um sie gesammelt freizugeben.
Prüfen Sie nach der Veröffentlichung die Einstellungen der Sprachumschaltleiste. Steht sie auf „Nicht anzeigen“, setzen Sie das Häkchen bei „Sprachumschaltleiste anzeigen“ und legen Anzeigeposition und Anzeigesprachen fest. Wichtig ist auch die Einstellung der „Sprache beim ersten Aufruf“. Damit steuern Sie, in welcher Sprache Besucher die Website bei ihrem ersten Besuch sehen.
Rufen Sie zum Schluss die tatsächliche Website auf und prüfen Sie, ob die Sprachumschaltleiste korrekt angezeigt wird und die übersetzte Darstellung in Ordnung ist. Damit ist die Veröffentlichung abgeschlossen.

## Schritte je nach Umgebung: WordPress, Shopify, ColorMe Shop und futureshop
Je nach CMS oder E-Commerce-Plattform unterscheidet sich, wie das Implementierungs-Tag eingefügt wird. Hier die Schritte für die wichtigsten Umgebungen.

### Statische Websites und HTML-Websites
Wo sich das HTML direkt bearbeiten lässt, fügen Sie das Implementierungs-Tag auf allen Seiten in den `<head>`-Tag ein. Gibt es eine gemeinsame Header-Datei, genügt es, diese eine Datei zu bearbeiten, damit die Änderung auf alle Seiten wirkt.

### WordPress
In WordPress ist es üblich, die Datei header.php des Themes zu bearbeiten und das Implementierungs-Tag direkt vor dem `</head>`-Tag einzufügen. Bei direkter Bearbeitung des Themes besteht das Risiko, dass die Einstellung bei einem Theme-Update verloren geht, weshalb ein Child-Theme empfohlen wird. Mit Plugins wie „Insert Headers and Footers“ lässt sich ein Skript ohne Codebearbeitung in den head-Tag einfügen.

### ColorMe Shop
Bei ColorMe Shop lässt sich Shutto Translation seit Februar 2026 einführen, indem man die Shutto-Translation-App einfach aus dem App-Store hinzufügt. Suchen Sie im App-Store nach „shutto翻訳“ und fügen Sie die App hinzu; danach gelangen Sie zur Kontoregistrierung bei Shutto Translation. Das Einfügen in das HTML entfällt, sodass die Mehrsprachigkeit noch einfacher startet. Möchten Sie nach der 30-tägigen Testphase einen Vertrag abschließen, erledigen Sie dies im Verwaltungsbereich von Shutto Translation.
Auch die bisherige Methode, das HTML direkt im Verwaltungsbereich von ColorMe Shop zu bearbeiten, ist weiterhin möglich. Öffnen Sie dazu im Verwaltungsbereich unter „Design“ → „Template bearbeiten“ das gemeinsame HTML und fügen Sie das Implementierungs-Tag im `<head>`-Tag ein.

### futureshop
futureshop hat eine offizielle Partnerschaft mit Shutto Translation. Wer sich über das spezielle Antragsformular anmeldet, erhält innerhalb von 3 Werktagen ein kostenloses Testkonto. Bearbeiten Sie im Verwaltungsbereich von futureshop das HTML-Template und fügen Sie das Implementierungs-Tag im head-Tag ein. Bei Nutzung von „Commerce Creator“ unterscheidet sich die Einfügestelle von der des normalen futureshop; es empfiehlt sich daher, die offizielle Handbuchseite (https://www.submit.ne.jp/shutto-translation/hc/manual/futureshop) zu prüfen.

### Shopify
In Shopify öffnen Sie im Theme-Editor die Datei theme.liquid und fügen das Implementierungs-Tag direkt vor dem `</head>`-Tag ein. Da theme.liquid im Theme-Aufbau von Shopify das gemeinsame Template aller Seiten ist, gilt die Änderung nach der Bearbeitung an einer Stelle für die gesamte Website.

## Einrichtung über den Google Tag Manager (GTM) und wichtige Hinweise
Das Implementierungs-Tag von Shutto Translation lässt sich auch über den Google Tag Manager verwalten. Wenn Sie GTM bereits nutzen, können Sie Tags verwalten, ohne das HTML direkt zu bearbeiten. Der Vorteil: Zuständige können Einstellungen eigenständig vornehmen und ändern, ohne Entwicklungsressourcen zu binden.
So gehen Sie bei der Einrichtung über GTM vor.

1. Im GTM-Container „Tags“ → „Neu“ auswählen
2. Als Tag-Typ „Benutzerdefiniertes HTML“ wählen und den Code des Shutto-Translation-Implementierungs-Tags einfügen
3. Als Trigger „All Pages (Alle Seiten)“ festlegen
4. Tag speichern, im Vorschaumodus die Funktion prüfen und dann veröffentlichen

Bei der Einrichtung über GTM gibt es jedoch einen wichtigen Hinweis. Der von einigen Nutzern verwendete Adblock (Werbeblocker) blockiert mitunter GTM selbst. Wird das Tag ausschließlich über GTM eingefügt, funktioniert Shutto Translation in Umgebungen mit aktiviertem Adblock nicht. Wenn Sie den Einfluss von Adblock minimieren möchten, kombinieren Sie GTM mit dem direkten Einfügen in den head-Tag oder geben Sie der direkten Einrichtung den Vorzug.
Außerdem kann ein falsch konfigurierter GTM-Trigger dazu führen, dass das Tag nur auf bestimmten Seiten ausgelöst wird. Soll das Tag auf allen Seiten gelten, prüfen Sie unbedingt, ob der Trigger auf „All Pages“ steht. Auch das offizielle Handbuch (https://www.submit.ne.jp/shutto-translation/hc/manual/googletagmanager) erklärt die Einstellungen im Detail.

## Übersetzungsausschluss: Was Sie zum Schutz personenbezogener und vertraulicher Daten unbedingt einstellen sollten
Bei der Einführung von Shutto Translation wird die Einstellung zum „Übersetzungsausschluss“ leicht übersehen, obwohl sie sehr wichtig ist. Unter den Informationen auf einer Website befinden sich mitunter solche, die nicht durch ein Übersetzungstool laufen sollten.
Typische Stellen, an denen ein Übersetzungsausschluss nötig ist:

- Seiten oder Bereiche, die personenbezogene Daten wie Name, Adresse, Telefonnummer oder E-Mail-Adresse anzeigen
- Formulare, in die Nutzer personenbezogene Daten eingeben, etwa Registrierungs- oder Bestellformulare
- Vertrauliche Geschäftsdokumente wie Verträge, Angebote und Rechnungen
- Zahlenangaben wie Produktnummern, Preise und Lagerbestände, bei denen eine Sprachumwandlung das Risiko von Fehlübersetzungen birgt

Für den Ausschluss gibt es zwei Wege. Beim ersten versehen Sie das HTML der auszuschließenden Stelle mit einem speziellen Attribut. Fügen Sie dem HTML-Element, das nicht übersetzt werden soll, das Attribut translate="no" oder eine spezielle Klasse von Shutto Translation hinzu, wird der Text darin nicht übersetzt. Beim zweiten ändern Sie im Dashboard die Einstellungen der zu übersetzenden Seiten und nehmen eine bestimmte Seite insgesamt aus der Übersetzung heraus.
Auch im offiziellen Handbuch von Shutto Translation heißt es ausdrücklich, dass bei Stellen mit personenbezogenen Daten „ein Übersetzungsausschluss oder die Herausnahme aus den zu übersetzenden Seiten empfohlen wird“. Auch im Hinblick auf die DSGVO und die Datenschutzgesetze einzelner Länder sollten Entwickler und Web-Verantwortliche diese Prüfung nicht versäumen.
Details zur Einstellung finden Sie auf der offiziellen Handbuchseite (https://www.submit.ne.jp/shutto-translation/hc/manual/exclusion_setting).

## Checkliste zur Funktionsprüfung vor dem Livegang
Sind Tag und Übersetzungseinstellungen abgeschlossen, prüfen Sie vor dem Livegang unbedingt die folgenden Punkte. Wer diese Prüfung auslässt, riskiert, dass Nutzer auf den übersetzten Seiten falsche Informationen sehen.

### Darstellung prüfen
- Wird die Sprachumschaltleiste auf allen Seiten korrekt angezeigt?
- Funktioniert der Wechsel in alle Zielsprachen (Englisch, Chinesisch, Koreanisch usw.) einwandfrei?
- Ist die übersetzte Darstellung auf PC, Tablet und Smartphone nicht verzerrt? (Nutzen Sie die Geräte-Vorschau)

### Übersetzungsqualität prüfen
- Gibt es Texte, deren automatische Übersetzung stark fehlerhaft ist? (insbesondere Produktbeschreibungen, CTA-Buttons und Navigation)
- Werden Eigennamen wie Firmen-, Produkt- und Ortsnamen korrekt angezeigt? (Wirkung der Wörterbucheinträge prüfen)
- Gibt es Seiten, deren Layout durch die Übersetzung gestört ist? (CSS lässt sich mit der Inhaltsbearbeitung anpassen)

### Ausschlüsse prüfen
- Sind Formulare mit personenbezogenen Daten von der Übersetzung ausgeschlossen?
- Werden die Stellen mit Übersetzungsausschluss tatsächlich nicht übersetzt?

### Funktionen prüfen
- Entspricht die Einstellung der automatischen Veröffentlichung (aktiviert oder deaktiviert) Ihrer Absicht?
- Ist als Sprache beim ersten Aufruf die gewünschte Sprache eingestellt?
- Wird bei Einrichtung über den Google Tag Manager das Tag auf allen Seiten ausgelöst? (im GTM-Vorschaumodus prüfen)

Finden Sie mit der Checkliste Probleme, korrigieren Sie die Texte mit der Selbstübersetzungsfunktion im Dashboard und veröffentlichen Sie erneut. Details zu den Funktionen finden Sie nach Kategorien geordnet auf der Startseite des offiziellen Handbuchs (https://www.submit.ne.jp/shutto-translation/hc/manual).

## FAQ

**Q. Ich weiß nicht, ob ich das Tag im head-Tag einfügen kann. Funktioniert auch das Einfügen im body-Tag?**

A. Empfohlen wird das Einfügen im head-Tag. Lässt es sich aus irgendeinem Grund dort nicht einfügen, funktioniert es auch direkt hinter dem öffnenden body-Tag (ganz oben). Voraussetzung ist, dass das Tag beim Laden der Seite geladen wird; vermeiden Sie daher das Einfügen am Ende des body-Tags. Beim Einfügen im head-Tag muss das Tag außerdem hinter dem title-Tag und dem canonical-Tag stehen.

**Q. Nach dem Einfügen in WordPress ist das Tag nach einem Theme-Update verschwunden. Was kann ich tun?**

A. Wenn Sie das WordPress-Theme direkt bearbeitet haben, kann ein Theme-Update die Änderung überschreiben und die Einstellung gehen verloren. Um das zu verhindern, erstellen Sie ein Child-Theme und fügen das Tag dort ein oder verwenden ein Plugin wie „Insert Headers and Footers“. Bei einer Einrichtung über ein Plugin sind Theme-Updates ohne Einfluss. Auch die zentrale Verwaltung über den Google Tag Manager ist möglich; wählen Sie sie jedoch erst, nachdem Sie den Einfluss von Adblock bedacht haben.

**Q. In meinem Online-Shop gibt es mehrere tausend Produktseiten. Muss ich alle Seiten im Dashboard registrieren?**

A. Shutto Translation bietet eine „automatische Seitenregistrierung“. Wenn Sie bei eingefügtem Implementierungs-Tag die automatische Seitenregistrierung aktivieren, werden Seiten, die Besucher aufrufen, automatisch im Dashboard registriert. Außerdem gibt es eine CSV-Sammelregistrierung: Mit einer Liste der Produktseiten-URLs im CSV-Format registrieren Sie alle auf einmal. Auch bei einem Shop mit mehreren tausend Seiten ist eine manuelle Einzelregistrierung nicht nötig.

## Fazit und Erkenntnisse: Mit Shutto Translation die Tür zum Ausland sicher öffnen
Die Einführung von Shutto Translation beginnt mit dem Einfügen einer einzigen JavaScript-Zeile. Wer den Grundablauf aus Kontoregistrierung, URL-Registrierung, Tag-Einrichtung und Veröffentlichung kennt, die zur Umgebung passende Einrichtungsmethode wählt und Übersetzungsausschlüsse sowie die Prüfung vor dem Livegang erledigt, macht eine bestehende Website auf kürzestem Weg mehrsprachig.
Während NTT DATA Intramart eine Mehrsprachigkeit im Umfang von 1 Million Zeichen zu einem Zehntel der Kosten erreicht hat, gibt es auch Beispiele wie die Stadtverwaltung von Midori in der Präfektur Gunma, wo die Tourismus-Website einer Kommune die Übersetzungsarbeit automatisiert und den Arbeitsaufwand deutlich verringert hat. Der Nutzen der Mehrsprachigkeit hängt weder von der Branche noch von der Größe ab.
Es genügt jedoch nicht, die Website nur bei internationalen Kunden auszuliefern. Als nächste Aufgabe zeigt sich, ob die Inhalte dort auch Vertrauen schaffen. Selbst wenn Seiten übersetzt sind, führen sie nicht zu Anfragen oder Käufen, wenn sie nicht zu den Interessen und Wertvorstellungen der Nutzer vor Ort passen.
Bei Leap, dem Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, gibt es neben dem Einsatz von Übersetzungstools wie Shutto Translation Folgendes: Wählen Sie Sprache und Zielland, macht die KI Lokalisierungsvorschläge, die Sie direkt übernehmen können. Wenn Sie der Ansatz „nicht übersetzen, sondern für den lokalen Markt neu gestalten“ interessiert, ziehen Sie ihn gern ebenfalls in Betracht.

## Quellen
- [shutto Translation – Handbuch zur Veröffentlichung (STEP 3)](https://www.submit.ne.jp/shutto-translation/hc/manual/publishing)
- [shutto Translation – Übersicht der Benutzerhandbücher](https://www.submit.ne.jp/shutto-translation/hc/manual)
- [Der Website-Mehrsprachigkeitsdienst „shutto Translation“ im Detail erklärt (bizly)](https://bizly.jp/shuttohonyaku-explanation/)
- [Einfach! Das Website-Übersetzungstool „shutto Translation“ (CMS Technodoor)](https://techno-door.net/function/shutto-translation/)
- [shutto Translation – Informationen zum Partnerdienst (futureshop)](https://www.future-shop.jp/tieup/problem/sales/shuttotranslation/)
- [Den Shop in nur 3 Minuten mehrsprachig machen! „shutto Translation“ jetzt im App-Store (ColorMe Shop)](https://shop-pro.jp/news/20260216-shutto-translation/)
- [IT trend: shutto Translation – Produktinformationen](https://it-trend.jp/ai_translation_tool/13717)

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.
