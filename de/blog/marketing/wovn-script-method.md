---
layout: blog-post.njk
title: "WOVN-Skriptmethode erklärt: HTML-Einbindung, Funktionsweise und Unterschiede zu den anderen Methoden"
description: "WOVN ist ein SaaS-Dienst, der eine bestehende Website allein durch zusätzlichen Code mehrsprachig macht. Dieser Beitrag erklärt die einfachste Variante, die Skriptmethode: Funktionsweise, Einrichtung, Einbindung über den GTM und Unterschiede zu den anderen Methoden."
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-22
topic: marketing
locale: de
tags:
  - blog
  - Mehrsprachigkeit
  - Webentwicklung
  - Auslandsexpansion
  - SEO
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Ein Expertenteam für Auslandsgeschäfte
---

## Kurz erklärt: Die WOVN-Skriptmethode im Überblick

WOVN ist ein SaaS-Dienst, der eine bestehende Website allein durch zusätzlichen Code mehrsprachig macht. Es gibt drei Einbindungsmethoden, und die einfachste davon ist die „Skriptmethode“.

Das Prinzip der Skriptmethode ist schlicht: Sie fügen ein einzeiliges Code-Snippet, das WOVN ausstellt, in das `<head>`-Tag Ihres HTML ein, und die gesamte Website wird mehrsprachig. Weder ein eigener Server noch Änderungen am Backend-Code sind nötig. Auch ohne Entwickler lässt sich die Methode in wenigen Minuten einrichten, und das ist ihr größtes Merkmal.

Doch obwohl sie die „schnellste und einfachste“ Methode ist, hat sie eine wichtige Einschränkung. Da die Übersetzung im Browser (clientseitig) ausgeführt wird, indexieren Suchmaschinen wie Google die übersetzten Inhalte nicht korrekt. Als SEO-Maßnahme für das Ausland funktioniert sie also nicht, und das sollten Sie vor der Einführung wissen.

Dieser Beitrag fasst zusammen, wie die WOVN-Skriptmethode funktioniert, wie Sie den Code in der Verwaltungsoberfläche abrufen, wie Sie ihn über den Google Tag Manager (GTM) einbinden und nach welchen Kriterien Sie zwischen Skript-, Bibliotheks- und Proxy-Methode wählen. Er richtet sich an Webverantwortliche und Entwickler, die WOVN prüfen, aber nicht wissen, welche Methode die richtige ist, und liefert ihnen konkrete Entscheidungskriterien.

## Was ist WOVN? Grundlagen des Mehrsprachigkeitsdienstes

WOVN ist ein SaaS für die Mehrsprachigkeit von Websites, den die Wovn Technologies Inc. (Sitz: Minato-ku, Tokio) anbietet. Seine Stärke: Mit minimalen Konfigurationsänderungen an einer bestehenden Website lässt sich eine Übersetzungsfunktion für 79 Sprachen ergänzen, darunter Englisch, Chinesisch (vereinfacht und traditionell), Koreanisch und Thai.

Als Übersetzungsmaschinen werden mehrere Engines unterstützt, darunter Google Translate, Microsoft Translator, DeepL und Mirai Translator. Sie lassen sich je nach Zweck und Sprachpaar gezielt einsetzen. Außerdem gibt es Funktionen zur Qualitätssicherung: In der Verwaltungsoberfläche können Sie Übersetzungen manuell korrigieren und ein Glossar anlegen, das die Schreibweise von Eigennamen vereinheitlicht.

Bei den Browsern deckt WOVN alle wichtigen ab: Google Chrome, Firefox, Safari und Edge (sowohl Chromium-basiert als auch im IE-Modus) sowie mobile Browser. Die Nutzung wird über Obergrenzen für die Zahl der übersetzten Zeichen, der übersetzten Seiten und der Seitenaufrufe (PV) gesteuert, die je nach Tarif unterschiedlich ausfallen.

WOVN unterscheidet sich von anderen Übersetzungstools dadurch, dass es nicht bei eingefügter Maschinenübersetzung stehen bleibt. Es bietet auch die Gestaltung des Sprachwechsel-Widgets, den Umgang mit Layoutproblemen nach der Übersetzung und Einbindungsmethoden, die auf SEO ausgelegt sind (die unten beschriebene Bibliotheks- und Proxy-Methode). In Japan hat es eine breite Anwenderbasis von Großkonzernen bis zu kleinen und mittleren Unternehmen und gewinnt als Option für Unternehmen mit Auslandsplänen an Bedeutung.

## Die Funktionsweise der Skriptmethode verstehen

### Wo findet die Übersetzung statt?

Um die Einbindungsmethoden von WOVN zu verstehen, sollten Sie zuerst wissen, wo die Übersetzung ausgeführt wird. Skript-, Bibliotheks- und Proxy-Methode unterscheiden sich genau durch diesen Ort.

Bei der Skriptmethode läuft die Übersetzung im Browser des Nutzers. Besucht jemand die Website, wird zuerst die japanische Originalseite geladen. Danach startet das WOVN-Skript und fordert den Übersetzungstext von den WOVN-Servern (CDN) an. Der Text im HTML wird durch die erhaltene Übersetzung ersetzt, und schließlich zeigt der Browser die übersetzte Seite an.

Dieser gesamte Ablauf wird automatisch vom WOVN-Skript erledigt. Betreiber müssen also weder selbst eine Übersetzungs-API aufrufen noch Übersetzungen in einer Datenbank speichern.

### Erfassung und Speicherung der Übersetzungstexte

Auch der Ablauf bei der ersten Übersetzung der Texte Ihrer Website hilft beim Verständnis der Einrichtung. Das eingebettete Skript extrahiert die zu übersetzenden Texte automatisch aus dem HTML. Wenn Sie in der Verwaltungsoberfläche die Übersetzung in eine beliebige Sprache ausführen, wird das Ergebnis auf den WOVN-Servern und im CDN gespeichert. Bei späteren Aufrufen werden die im CDN gespeicherten Übersetzungsdaten abgerufen.

Durch diese Architektur werden der zweite und jeder weitere Aufruf desselben Inhalts schnell verarbeitet. Für den Betrieb ist jedoch wichtig: Bei jeder Aktualisierung der Website müssen neue Texte übersetzt und registriert werden.

## Den Skriptcode abrufen (Schritte in der Verwaltungsoberfläche)

### Das Code-Snippet aus der WOVN-Verwaltungsoberfläche abrufen

Die Einrichtung der Skriptmethode besteht aus zwei Schritten. Zuerst melden Sie sich in der WOVN-Verwaltungsoberfläche an und rufen das Projekt-Token (das Code-Snippet) ab. Danach betten Sie diesen Code in das HTML der Website ein.

So rufen Sie das Projekt-Token in der Verwaltungsoberfläche ab: Öffnen Sie nach der Anmeldung die Seite „Projekteinstellungen“ oder „Installation“ und kopieren Sie das dort angezeigte Code-Snippet. Es hat folgendes Format:

```html
<script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
```

Der Teil XXXXXXXX ist Ihr persönliches Projekt-Token. Anhand dieses Tokens wird erkannt, die Übersetzungsdaten welches WOVN-Projekts verwendet werden.

### So fügen Sie den Code in das Head-Tag ein

Das abgerufene Snippet fügen Sie in das `<head>`-Tag der HTML-Vorlage ein, die alle Seiten der Website gemeinsam nutzen. Das sieht etwa so aus:

```html
<head>
  <meta charset="UTF-8">
  <title>Titel der Website</title>
  <!-- WOVN-Skript -->
  <script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
</head>
```

WOVN empfiehlt, das Skript möglichst weit vorne in `<head>` zu platzieren (vor anderen Skripten). So startet das WOVN-Skript in einer möglichst frühen Phase des Seitenaufbaus, und Verzögerungen bei der Übersetzung bleiben minimal. In einer WordPress-Umgebung ist es üblich, das Skript in der functions.php per enqueue in wp_head einzureihen. In einer Next.js-Umgebung (App Router) fügen Sie es als Script-Komponente an der Stelle in layout.tsx ein, die `<head>` entspricht.

Als Umsetzungsbeispiel mit microCMS und Next.js gibt es einen Praxisbericht, den microCMS auf dem eigenen Blog veröffentlicht hat. Er bestätigt, dass allein das Hinzufügen des WOVN-Skript-Tags in app/layout.tsx die gesamte Seite einschließlich der im CMS verwalteten Inhalte mehrsprachig macht. Da sich der Umfang der Codeänderungen auf ein Minimum beschränkt, lässt sich WOVN einführen, ohne den bestehenden Entwicklungsablauf stark zu verändern, und das wird positiv bewertet.

## Einbindung über den Google Tag Manager (GTM): Schritte und Hinweise

### Schritte zum Einfügen des Skripts mit dem GTM

Die Auslieferung des WOVN-Skripts über den Google Tag Manager (GTM) wird offiziell unterstützt. Wenn GTM bereits im Einsatz ist, lässt sich WOVN ergänzen, ohne das HTML direkt zu bearbeiten. Das ist auch für Webverantwortliche ohne Entwicklerkenntnisse eine gut machbare Option.

So richten Sie es im GTM ein: Melden Sie sich im GTM an und öffnen Sie den gewünschten Container. Wählen Sie im Menü „Tags“ die Option „Neu“ und als Tag-Typ „Benutzerdefiniertes HTML“. Fügen Sie das abgerufene WOVN-Snippet unverändert in das Feld für benutzerdefiniertes HTML ein und stellen Sie den Trigger auf „All Pages“ (alle Seiten). Prüfen Sie die Funktion anschließend im Vorschaumodus und veröffentlichen Sie, wenn alles in Ordnung ist.

### Worauf bei der Einbindung über den GTM zu achten ist

Bei der Einbindung über den GTM gibt es einige Punkte zu beachten. Erstens lädt der GTM Skripte asynchron, sodass das WOVN-Skript später ausgeführt werden kann, als wenn es direkt im Head-Tag steht. Dadurch tritt eher das sogenannte „Flash of Original Content“ (FOOC) auf: Direkt nach dem Laden der Seite erscheint kurz die Originalsprache (Japanisch).

Außerdem läuft WOVN erst, wenn der GTM-Container selbst vollständig geladen ist. Bei langsamen Verbindungen kann sich die Verzögerung der Übersetzung daher stärker bemerkbar machen. Wenn die Nutzererfahrung Priorität hat, empfiehlt sich möglichst die direkte Einbindung in das Head-Tag des HTML. Die Einbindung über den GTM eignet sich, wenn Sie aufgrund Ihrer Berechtigungen das HTML nicht direkt bearbeiten können oder das Skript gemeinsam mit anderen Marketing-Tags verwalten möchten.

## Vor- und Nachteile der Skriptmethode

### Vorteil: Die schnellste und einfachste Einführung

Der größte Vorteil der Skriptmethode ist die einfache Einführung. Es genügt, eine Zeile ins HTML einzufügen, sodass sich Mehrsprachigkeit mit nahezu keinem Entwicklungsaufwand umsetzen lässt.

Die konkreten Vorteile im Überblick: Erstens ist keine serverseitige Konfigurationsänderung nötig, sodass Sie sich nicht mit der Infrastruktur oder den Systemadministratoren abstimmen müssen. Zweitens lässt sich die Methode unabhängig von CMS oder Framework grundsätzlich auf jeder Seite einsetzen, die HTML ausgibt. Sie funktioniert nicht nur mit WordPress, sondern auch auf Websites, die mit Wix oder verschiedenen No-Code-Tools erstellt wurden. Drittens sind Prüfung und Korrektur der Übersetzungen nach der Einführung in der Verwaltungsoberfläche vergleichsweise einfach, sodass der Betrieb auch ohne eigenen Entwickler gut machbar ist.

In einem Fall, in dem die D2C-Gruppe WOVN mit der Skriptmethode auf einer WordPress-Website eingeführt hat, war die Umsetzung selbst nach Angaben des Berichts in wenigen Stunden erledigt, und der Großteil der Zeit floss in die Prüfung der Übersetzungen und die Anpassung des Layouts in der Verwaltungsoberfläche. Das Beispiel zeigt erneut, wie niedrig die technische Einstiegshürde ist.

### Nachteil: Keine Unterstützung für SEO im Ausland

Andererseits hat die Skriptmethode eine Einschränkung, die sich aus ihrer Bauweise ergibt und nicht zu umgehen ist. Der größte Nachteil: Sie unterstützt kein SEO für das Ausland.

Weil die Skriptmethode im Browser übersetzt, ist zu dem Zeitpunkt, an dem ein Crawler wie der von Google die Seite abruft und das HTML erhält, noch nichts übersetzt. Der Crawler erkennt nur den japanischen Originalinhalt, und die übersetzten Inhalte auf Englisch oder Chinesisch werden von Suchmaschinen nicht indexiert.

Damit funktioniert die Skriptmethode nicht für den Zweck, ausländischen Nutzern, die auf Englisch suchen, übersetzte Seiten in den Suchergebnissen anzuzeigen. Wenn Sie Besucher aus dem Ausland über die Suche gewinnen möchten, müssen Sie die unten beschriebene Bibliotheks- oder Proxy-Methode wählen.

Da das Skript außerdem erst nach der Anzeige der Seite läuft und die Übersetzung nachträglich einsetzt, kann auch das visuelle Problem (FOOC) auftreten, dass kurz die Originalsprache (Japanisch) zu sehen ist. Damit Besucher nicht irritiert werden, sollten Sie das bei der Wahl der Methode berücksichtigen.

## Kriterien für die Wahl zwischen Skript-, Bibliotheks- und Proxy-Methode

### Die drei Methoden im Vergleich

WOVN bietet drei Einbindungsmethoden: Skript, Bibliothek und Proxy. Sie sollten die Eigenschaften jeder Methode kennen, bevor Sie wählen.

Die Skriptmethode funktioniert, wie oben beschrieben, mit nur einer zusätzlichen Zeile im HTML. SEO wird nicht unterstützt, dafür ist die Einführung am schnellsten.

Bei der Bibliotheksmethode binden Sie eine WOVN-Bibliothek (für PHP, Java, Ruby, C#, als WordPress-Plugin und anderes) in Ihren eigenen Webserver ein. Weil die Übersetzung serverseitig erfolgt, erkennen Crawler das übersetzte HTML. SEO-Maßnahmen sind durch sprachspezifische URLs (Pfad-, Subdomain- oder Query-Format) und die automatische Ergänzung von hreflang-Attributen möglich. Allerdings sind die unterstützten Programmiersprachen und Frameworks begrenzt, und der Einführungsaufwand ist größer.

Die Proxy-Methode erschien im April 2022 und ist vergleichsweise neu. Sie ermöglicht SEO-fähige Mehrsprachigkeit, ohne dass eine Bibliothek auf dem Server installiert werden muss. Durch eine Änderung von DNS- oder Reverse-Proxy-Einstellungen wird der Datenverkehr über den WOVN-Proxyserver geleitet, der das übersetzte HTML erzeugt und an den Nutzer zurückgibt. Ihre Stärke ist die geringe Abhängigkeit von der Serverumgebung, sodass sie auch in Sprachen und Umgebungen funktioniert, die die Bibliothek nicht unterstützt. Als Risiko sollten Sie dagegen im Blick behalten, dass Störungen auf der WOVN-Plattform Sie betreffen können.

### Welche Methode sollten Sie wählen?

Die Auswahlkriterien nach Einsatzzweck lassen sich so ordnen:

Für Zwecke ohne SEO-Bedarf, etwa interne Systeme, Intranets oder die Übersetzung der Oberfläche eines Tools, passt die Skriptmethode am besten. Sie bietet schnell Mehrsprachigkeit bei minimalen Entwicklungskosten.

Wenn Sie Besucher aus dem Ausland über die Suche gewinnen oder globale SEO-Maßnahmen umsetzen möchten, müssen Sie die Bibliotheks- oder die Proxy-Methode wählen. Realistisch ist folgendes Vorgehen: Wenn Sprachen und Frameworks Ihres Servers unterstützt werden, nehmen Sie die Bibliotheksmethode. Wenn das schwierig ist, prüfen Sie die Proxy-Methode.

Es gibt außerdem eine schrittweise Strategie: zunächst schnell intern ausrollen und später das SEO im Ausland ausbauen. In der Praxis führen manche zuerst die Skriptmethode ein und wechseln anschließend zur Proxy- oder Bibliotheksmethode.

## Praxisbeispiele aus der Einführung

### Skriptmethode mit microCMS und Next.js

Die microCMS Inc., Anbieterin des Headless-CMS microCMS, hat auf dem eigenen Blog ausführlich veröffentlicht, wie WOVN auf einer mit Next.js (App Router) erstellten Website eingeführt wird.

Das Beispiel des Unternehmens beschreibt die Schritte: Projekt in der WOVN-Verwaltungsoberfläche anlegen, Skript (Projekt-Token) abrufen und als Script-Komponente in app/layout.tsx einbetten. Es wurde bestätigt, dass die Übersetzung auf die gesamte Seite einschließlich der im CMS verwalteten Inhalte angewendet wird und dass sich WOVN einführen lässt, ohne den bestehenden Entwicklungsablauf stark zu ändern. Auch in einer auf Vercel bereitgestellten Umgebung wurde die Funktion bestätigt. Der Fall zeigt, dass die Skriptmethode auch in Cloud-Hosting-Umgebungen funktioniert.

### Das WordPress-Beispiel der D2C Inc.

Das Entwicklerteam der D2C Inc. teilt in einem technischen Blog seine Erfahrungen mit der Einführung von WOVN auf einer selbst betriebenen WordPress-Website. Als Grund für die Skriptmethode nennt es, dass sich Mehrsprachigkeit in kürzester Zeit umsetzen lässt und die Serverumgebung dabei möglichst wenig beeinflusst wird. Das Team schildert auch, wie es den Funktionsablauf von Skript-, Bibliotheks- und Proxy-Methode selbst untersucht und geordnet hat und angesichts des Einsatzzwecks (Übersetzungsfunktion für ein Verwaltungstool ohne SEO-Bedarf) zu dem Schluss kam, dass die Skriptmethode passt. Das ist eine hilfreiche Referenz für die Methodenwahl in der Praxis.

### Der WOVN-Untersuchungsbericht der PLAY Inc.

Das Entwicklerteam der PLAY Inc., die große Video-Streaming-Dienste wie Hulu und TVer unterstützt, hat im Rahmen der Auswahl eines mehrsprachigen Übersetzungsdienstes einen Bericht veröffentlicht, der WOVN im Detail analysiert. Der technische Vergleich, der Funktionsablauf, Vor- und Nachteile der drei Methoden ordnet, ist eine nützliche Ressource für Entwickler, die WOVN prüfen. Besonders positiv bewertet wird, dass er die Funktionsweise von WOVN systematisch danach gliedert, auf welcher Ebene (Browser, Server oder Proxy) übersetzt wird.

## FAQ

**Q. Ich habe die Skriptmethode eingerichtet, aber es wird keine Übersetzung angezeigt. Was sollte ich prüfen?**

A. Prüfen Sie zuerst in der Verwaltungsoberfläche das Projekt-Token und vergleichen Sie es mit dem Token im eingebetteten Code. Kontrollieren Sie dann im Quelltext, ob das Skript auf allen Seiten korrekt im `<head>`-Tag steht. Besonders bei WordPress kann ein Caching-Plugin das HTML zwischenspeichern, sodass das Skript nicht übernommen wird. Dann hilft es, den Cache zu leeren. Prüfen Sie außerdem in der WOVN-Verwaltungsoberfläche, ob die Zielseite als „Übersetzungsziel“ registriert und die Übersetzungssprache aktiviert ist.

**Q. Erscheint eine Seite mit der Skriptmethode in den Google- oder Bing-Suchergebnissen im Ausland?**

A. Nein. Die Skriptmethode ist Client-seitiges Rendering, bei dem im Browser JavaScript ausgeführt wird, um zu übersetzen. Das HTML, das Suchmaschinen-Crawler abrufen, enthält daher nur den Inhalt vor der Übersetzung. Damit übersetzte Seiten in den Suchergebnissen ausländischer Suchmaschinen erscheinen, müssen Sie zur Bibliotheks- oder Proxy-Methode wechseln. Wenn Ihnen Besucher aus der Auslandssuche wichtig sind, sollten Sie die Methode von Anfang an mit diesem Punkt im Blick wählen.

**Q. Ich nutze derzeit die Skriptmethode. Kann ich später zur Proxy-Methode wechseln?**

A. Ja, ein Wechsel ist möglich. Richten Sie dafür zuerst in der WOVN-Verwaltungsoberfläche die Proxy-Methode ein und leiten Sie die Anfragen dann per DNS-Einstellung oder Reverse-Proxy an den WOVN-Proxyserver weiter. Entfernen Sie anschließend das bisherige Skript-Tag aus dem HTML. Da die Konfigurationsänderungen für die Proxy-Methode recht komplex sind, empfiehlt es sich, den offiziellen WOVN-Support einzubeziehen. Die Übersetzungsdaten selbst liegen in der WOVN-Verwaltungsoberfläche, sodass Sie nicht neu übersetzen müssen.

## Fazit und Erkenntnisse: Die WOVN-Skriptmethode nutzen und den nächsten Schritt gehen

Die WOVN-Skriptmethode senkt mit ihrer überwältigenden Einfachheit („nur eine Zeile im HTML“) die technische Hürde für Mehrsprachigkeit erheblich. Für interne Tools, Intranets und Landingpages ohne SEO-Bedarf, also Einsatzzwecke, bei denen Suchverkehr keine Rolle spielt, ist sie nach heutigem Stand die schnellste und günstigste Lösung für Mehrsprachigkeit.

Bei einer ernsthaften Expansion ins Ausland kommt es dagegen darauf an, dass Nutzer im Ausland Ihre Website finden, wenn sie in ihrer Landessprache suchen. Dafür taugt die Skriptmethode nicht, sodass Sie je nach Wachstumsphase des Geschäfts einen Wechsel zur Bibliotheks- oder Proxy-Methode erwägen müssen.

Hier kommt ein weiterer wichtiger Gesichtspunkt hinzu. Tools zur Übersetzung und Mehrsprachigkeit bestehender Websites, WOVN eingeschlossen, verfolgen den Ansatz, eine bestehende japanische Website zu übersetzen. Um im Ausland tatsächlich Erfolg zu haben, braucht es jedoch lokalisierte Seiten, die auf Sprache, Kultur und Suchbedürfnisse vor Ort zugeschnitten sind.

Wenn Sie über die Übersetzung hinaus auch die Lokalisierung für Ihre Zielländer angehen möchten, ist auch Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, eine Option. Denkbar ist eine Abfolge, bei der Sie mit der WOVN-Skriptmethode zügig mit der Mehrsprachigkeit starten und in der nächsten Phase die Lokalisierungsstrategie ausbauen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [microCMS ✕ Next.js: Websites mit WOVN.io einfach mehrsprachig machen (microCMS-Blog, auf Japanisch)](https://blog.microcms.io/multiiingualization-wovn/)
- [Erfahrungen mit der Mehrsprachigkeit einer WordPress-Website per SaaS WOVN (Qiita, auf Japanisch)](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Der mehrsprachige Übersetzungsdienst WOVN im Check (PLAY DEVELOPERS BLOG, auf Japanisch)](https://developers.play.jp/entry/2024/04/12/172605)
- [WOVN veröffentlicht neue Funktion „Proxy-Methode“ (PR TIMES, auf Japanisch)](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [WOVN.io-Support-Website (auf Japanisch)](https://support.wovn.io/hc/ja)
