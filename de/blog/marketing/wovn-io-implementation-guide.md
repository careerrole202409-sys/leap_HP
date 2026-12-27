---
layout: blog-post.njk
title: "WOVN.io einführen: Skript-, Bibliotheks- und Proxy-Methode im Vergleich"
description: Die drei Einführungsmethoden von WOVN.io (Skript, Bibliothek, Proxy) im Vergleich, mit Entscheidungshilfe für Ihre Umgebung und den Feinarbeiten nach der Einführung für gute Übersetzungsqualität.
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80
date: 2026-05-15
topic: marketing
locale: de
tags:
  - blog
  - Marketing
  - Mehrsprachige Websites
  - SaaS
  - Auslandsexpansion
  - Webentwicklung
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für Auslandsgeschäft
---

## Kurz erklärt: WOVN.io lässt sich auf drei Arten einführen – die richtige Wahl hängt von Ziel und Serverumgebung ab

Wer eine Website mit WOVN.io mehrsprachig machen möchte, steht zuerst vor der Frage, mit welcher Methode WOVN.io eingeführt werden soll. WOVN.io bietet drei Methoden an: die „Skript-Methode“, die „Bibliotheks-Methode“ (bei WordPress als Plugin-Methode) und die „Proxy-Methode“. Jede passt zu anderen Umgebungen und Zielen und hat deutlich unterschiedliche Vor- und Nachteile. Eine falsche Wahl kann später zu erheblichem Mehraufwand führen. Dieser Artikel stellt die drei Methoden übersichtlich gegenüber und erklärt auch die Feinarbeiten nach der Einführung: Übersetzungsausschlüsse, Glossar und Prüfung in einer Testumgebung. Er richtet sich nicht nur an Entwickler, sondern auch an Web-Verantwortliche im Unternehmen und an alle, die die Auslandsexpansion vorantreiben.

## Vor der Einführung prüfen: Voraussetzungen für die Wahl zwischen den drei Methoden

Bevor Sie WOVN.io einführen, sollten Sie drei Punkte zu Ihrer Website klären.

Erstens: Serverumgebung und Programmiersprache. Die Bibliotheks-Methode funktioniert, indem die WOVN-Bibliothek auf dem Server installiert wird. Ihre Website muss daher eine unterstützte Sprache verwenden (PHP, Java, Ruby, C# usw.). Fehlt die Berechtigung zur Installation auf dem Server oder wird eine nicht unterstützte Sprache eingesetzt, kommt die Bibliotheks-Methode nicht infrage.

Zweitens: Wird SEO für das Ausland benötigt? Sollen die übersetzten Seiten von Suchmaschinen indexiert werden, damit Nutzer, die auf Englisch oder Chinesisch suchen, Ihre mehrsprachigen Seiten finden, ist die Skript-Methode nicht geeignet. Dann brauchen Sie die Bibliotheks- oder die Proxy-Methode.

Drittens: das CMS. Läuft Ihre Website auf WordPress, gibt es eine eigene Plugin-Methode. Es genügt, das WOVN-Plugin im Admin-Bereich zu installieren, um dieselbe SEO-Unterstützung wie bei der Bibliotheks-Methode zu erhalten – bei deutlich geringerem Aufwand.

Mit diesen drei Punkten im Blick können Sie die Details der einzelnen Methoden unten nachlesen.

## Skript-Methode: Die schnellste Einführung mit nur einer Zeile HTML

### Funktionsweise und Ablauf

Bei der Skript-Methode genügt es, eine von WOVN.io bereitgestellte Zeile JavaScript in den \<head\>-Bereich der Website einzufügen, um sie mehrsprachig zu machen. Der Code sieht so aus:

`<script src="//j.wovn.io/1" data-wovnio="key=YOUR_TOKEN" async></script>`

Der Ablauf: Ruft ein Nutzer die Seite auf, lädt der Browser das Skript und fordert beim WOVN.io-Server Übersetzungsdaten an. Der Server liest den Text der Seite aus, übersetzt ihn und zeigt dem Nutzer je nach Spracheinstellung das Ergebnis im Browser an. Da die Übersetzung erst nach dem Laden der Seite per JavaScript erfolgt, kann die Originalsprache kurz aufblitzen („Flackern“).

### Vorteile

Der größte Vorteil ist die einfache Einführung. Es muss nur eine Zeile Tag in das HTML eingefügt werden, sodass kaum Entwicklungsaufwand entsteht. Wo sich ein Tag einfügen lässt, funktioniert die Methode meist unabhängig vom CMS. Im offiziellen WOVN.io-Blog wird sie mit „in etwa fünf Minuten eingeführt“ beschrieben – die erste Wahl, wenn es auf Geschwindigkeit ankommt.

### Nachteile

Der große Nachteil: keine Unterstützung für SEO im Ausland. Bei der Skript-Methode bleibt die URL vor und nach der Übersetzung gleich, sodass Suchmaschinen die Existenz übersetzter Seiten nicht erkennen. Weil die Übersetzung dynamisch per JavaScript erfolgt, besteht außerdem das Risiko, dass manche Crawler die übersetzten Inhalte nicht korrekt indexieren. Für das Ziel, bei englischen Suchanfragen gefunden zu werden, ist sie nicht geeignet.

**Die Skript-Methode eignet sich für:**
schnelle erste Tests der Mehrsprachigkeit, Websites ohne Bedarf an Suchverkehr wie Intranets oder Mitgliederbereiche und Fälle, in denen nur die Anzeigesprache für Besucher umgeschaltet werden soll, etwa bei Inbound-Tourismus.

## Bibliotheks-Methode: SEO im Ausland und hochwertige Übersetzungsanzeige

### Funktionsweise und Ablauf

Bei der Bibliotheks-Methode wird eine von WOVN.io pro Programmiersprache bereitgestellte Bibliothek auf dem Webserver installiert. Unterstützt werden fünf Varianten: PHP, Java, Ruby, C# und das WordPress-Plugin.

So funktioniert es: Ruft ein Nutzer eine übersetzte URL auf, arbeitet zuerst die WOVN-Bibliothek auf dem Server und holt das HTML der entsprechenden Seite. Dieses HTML wird an den WOVN.io-Server gesendet, der die Übersetzungsdaten liefert; das übersetzte HTML wird dann als Antwort an den Browser zurückgegeben. Anders als bei der Skript-Methode wird die übersetzte Seite serverseitig verarbeitet, sodass kein Flackern auftritt.

Für die URLs der übersetzten Seiten stehen drei Formate zur Wahl. Das „Pfad-Format“ enthält den Sprachcode im Pfad, etwa https://example.com/en/page. Das „Subdomain-Format“ nutzt sprachspezifische Subdomains, etwa https://en.example.com/page. Das „Query-Format“ gibt die Sprache per Parameter an, etwa https://example.com/page?wovn=en.

### So funktioniert die SEO-Unterstützung

Bei der Bibliotheks-Methode werden hreflang- und lang-Attribute automatisch ins HTML eingefügt. Das hreflang-Attribut teilt Suchmaschinen mit, dass es sich bei einer Seite um die englische Version handelt, damit Suchmaschinen wie Google die Seite in der passenden Sprache anzeigen. Dadurch gelangen Nutzer, die auf Englisch, Chinesisch, Koreanisch oder in anderen Sprachen suchen, direkt auf die Seite in ihrer Sprache. Als das Unternehmen TAM die Bibliotheks-Methode von WOVN.io einsetzte (PHP, Pfad-Format), nannte es als ausschlaggebenden Grund, dass übersetzte Seiten in Suchmaschinen erscheinen und somit SEO möglich ist.

### Nachteile

Die Einschränkung der Bibliotheks-Methode ist die Abhängigkeit von der Serverumgebung. Wird eine Programmiersprache oder ein Framework verwendet, das die WOVN.io-Bibliothek nicht unterstützt, lässt sie sich gar nicht einführen. Da zudem eine Installation auf dem Server nötig ist, sind die Einführungskosten höher als bei der Skript-Methode.

**Die Bibliotheks-Methode eignet sich für:**
Unternehmenswebsites, Onlineshops und Produktseiten mit Bedarf an SEO im Ausland, Websites in unterstützten Sprachen wie PHP, Java oder Ruby und Fälle, in denen die Anzeigequalität der Übersetzung wichtig ist.

## Plugin-Methode (für WordPress): Die naheliegende Wahl für CMS-Nutzer

Wer seine Website mit WordPress betreibt, kann ein eigenes WordPress-Plugin von WOVN nutzen. Die Plugin-Methode arbeitet wie die Bibliotheks-Methode, wird aber über den WordPress-Admin-Bereich installiert, sodass keine direkte Installation auf dem Server nötig ist.

Die Einführung ist einfach: Im WordPress-Admin-Bereich unter „Plugins“ > „Installieren“ nach „WOVN.io“ suchen, installieren und aktivieren. Anschließend tragen Sie in den Plugin-Einstellungen den im WOVN-Verwaltungsbereich ausgestellten Token ein und legen die Zielsprachen fest. Auch bei der Plugin-Methode werden hreflang-Attribute automatisch gesetzt, sodass SEO im Ausland möglich ist.

Zu beachten: Mit der WordPress-Plugin-Methode lassen sich nur „in WordPress verwaltete Beiträge und statische Seiten“ übersetzen. Soll eine Seite außerhalb von WordPress übersetzt werden, etwa eine Sonderseite oder Inhalte aus einem anderen CMS, muss zusätzlich die Bibliotheks-Methode mit WOVN.php eingesetzt werden.

## Proxy-Methode: Die dritte Option mit SEO-Unterstützung in jeder Umgebung

### Funktionsweise und Hintergrund

Die Proxy-Methode ist eine relativ neue Methode, die Wovn Technologies im April 2022 veröffentlicht hat. Der „WOVN Proxy“ wird in den Kommunikationsweg der HTTP-Anfragen geschaltet, mit denen Nutzer auf die Website zugreifen. So gelingt die Mehrsprachigkeit, ohne dass eine Bibliothek auf dem Webserver installiert werden muss.

Hintergrund sind Unternehmen, die die Bibliotheks-Methode nutzen möchten, deren Serverumgebung sie aber nicht unterstützt. Die Skript-Methode bietet kein SEO, die Bibliotheks-Methode hängt von der Umgebung ab – die Proxy-Methode wurde als dritte Option entwickelt, um beide Schwächen auszugleichen.

### Vor- und Nachteile

Der größte Vorteil der Proxy-Methode: Mehrsprachigkeit mit SEO-Unterstützung unabhängig von der Serverumgebung. Weil auf dem Webserver nichts installiert werden muss, ist sie auch für Websites möglich, die die Voraussetzungen der Bibliotheks-Methode nicht erfüllen. Zudem lässt sich der ursprüngliche Zustand durch Aufheben der Proxy-Einstellung wiederherstellen, die Methode ist also gut umkehrbar.

Als Nachteil kann eine Störung der WOVN-Plattform die Anzeige der Website beeinträchtigen. Da der Datenverkehr über den Proxy läuft, muss auch der Einfluss auf die Antwortgeschwindigkeit bedacht werden.

**Die Proxy-Methode eignet sich für:**
Serverumgebungen, die die Voraussetzungen der Bibliotheks-Methode nicht erfüllen, Fälle, in denen SEO nötig ist, eine direkte Installation auf dem Server aber schwierig ist, und Fälle, in denen eine einfache Wiederherstellung nach der Einführung wichtig ist.

## Wichtige Einstellungen nach der Einführung: Übersetzungsausschlüsse, Glossar und Testumgebung

Auch nachdem Sie eine Methode gewählt und in die Website eingebunden haben, bleiben Feinarbeiten zur Qualitätssicherung.

### Einstellungen für Übersetzungsausschlüsse (Ignorieren bei der Übersetzungserfassung)

Texte, die nicht übersetzt werden dürfen, etwa Markennamen, Personennamen, Produktnamen und Firmennamen, werden als „Übersetzungsausschluss“ festgelegt. Auch TAM berichtete bei der Einführung von WOVN.io, als Erstes die Namen von Personen und Marken sowie Produktnamen von der Übersetzung ausgenommen zu haben (mit der Einstellung zum Ignorieren bei der Übersetzungserfassung). Wird das versäumt, kann ein Firmenname in eine unverständliche Zeichenfolge verwandelt werden. Im Verwaltungsbereich können Sie den Ausschluss über den Zieltext oder die HTML-Klasse festlegen.

### Glossar anlegen

Wenn Sie die Übersetzungen häufig verwendeter Fachbegriffe, Branchenbegriffe und Produktnamen im „Glossar“ hinterlegen, steigt die Genauigkeit der maschinellen Übersetzung. Im Glossar hinterlegte Ausdrücke werden vor der Verarbeitung durch die Übersetzungs-Engine vorrangig angewendet, sodass die Übersetzungsqualität einheitlich bleibt.

### Prüfung in der Testumgebung

Bevor Sie die Änderungen in der Produktionsumgebung anwenden, sollten Sie das Aussehen der Seiten in einer Staging-Umgebung mit dem Live-Editor prüfen. Prüfen und korrigieren Sie vorab Stellen, an denen das Layout durch längere Texte nach der Übersetzung bricht, Text in Bildern, der unübersetzt bleibt (hier müssen die Bilder ersetzt werden), und dynamische Inhalte, die nicht übersetzt werden. So vermeiden Sie Probleme nach dem Livegang.

## FAQ

**Q. Ich habe die Skript-Methode eingeführt, möchte nun aber doch SEO nutzen. Ist der Wechsel aufwendig?**

A. Ein Wechsel von der Skript-Methode zur Bibliotheks- oder Proxy-Methode ist möglich, erfordert aber einigen Aufwand. Für die Bibliotheks-Methode muss die zu Ihrer Programmiersprache passende WOVN-Bibliothek auf dem Server installiert und das URL-Routing ergänzt werden. Bei der Proxy-Methode ist keine direkte Installation auf dem Server nötig, die Kommunikation über den Proxy muss aber eingerichtet werden. Wenn Sie schon bei der ersten Wahl damit rechnen, dass später SEO nötig werden könnte, empfiehlt sich von Anfang an die Bibliotheks- oder die Proxy-Methode.

**Q. Kann ich WOVN.io auch mit anderen CMS als WordPress nutzen?**

A. Ja. Für WordPress gibt es mit der Plugin-Methode einen eigenen Weg, bei allen anderen CMS funktioniert die Skript-Methode auf den meisten Websites. Jedes CMS, in das sich ein Tag einfügen lässt, kann unabhängig vom Typ genutzt werden. Für die SEO-fähige Bibliotheks-Methode muss das CMS jedoch auf PHP, Java, Ruby oder C# laufen. Am sichersten ist es, die Serverumgebung Ihres CMS mit dem WOVN-Ansprechpartner zu teilen und die passende Methode gemeinsam zu klären.

**Q. Wie lange dauert die Einführung von WOVN.io und wie hoch ist der Aufwand?**

A. Bei der Skript-Methode ist die technische Arbeit in wenigen Minuten erledigt, da nur eine Zeile Tag in das HTML eingefügt wird. Inklusive der Feinarbeiten wie Übersetzungsausschlüsse, Glossar und Anzeigeprüfung rechnet man bei einer üblichen Unternehmenswebsite mit mehreren Tagen bis etwa einer Woche. Die Bibliotheks-Methode kommt mit Installation und Konfiguration auf dem Server hinzu und kann je nach Größe und Umgebung der Website zwei Wochen bis etwa einen Monat dauern. WOVN.io stellt einen festen Ansprechpartner von der Einführungsplanung bis zum Livegang bereit; nach Angaben des Unternehmens gehen viele Projekte in etwa drei Monaten live. Wichtig ist, einen realistischen Zeitplan passend zu den internen Entwicklungsressourcen und Prioritäten zu entwerfen.

## Fazit und Erkenntnisse

Die drei Methoden von WOVN.io lassen sich so zusammenfassen: „Skript-Methode = am schnellsten, keine SEO-Unterstützung“, „Bibliotheks-Methode = SEO-fähig, abhängig von der Umgebung“, „Proxy-Methode = SEO-fähig, unabhängig von der Umgebung“. Für WordPress-Nutzer gibt es zusätzlich die effiziente Plugin-Methode.

Welche Methode Sie auch wählen: Übersetzungsausschlüsse, Glossar und Anzeigeprüfung nach der Einführung entscheiden über die Qualität. WOVN.io unterstützt diese Feinarbeiten mit Live-Editor, Verwaltungsbereich und festem Support und ist so ausgelegt, dass Einführung und Betrieb auch ohne eigene Entwickler gelingen.

Beachten Sie: WOVN.io ist ein Tool, das einer bestehenden Website nachträglich Übersetzungen hinzufügt. Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, verfolgt dagegen einen Lokalisierungsansatz, bei dem Seiten für den Zielmarkt neu erstellt statt übersetzt werden. Die Ansätze unterscheiden sich also in ihrer Richtung. Wer die Webpräsenz ausgehend von den Zielen des Auslandsmarketings und der Ansprache je Markt planen möchte, kann sich Leap ansehen.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Der mehrsprachige Übersetzungsdienst WOVN im Check - PLAY DEVELOPERS BLOG](https://developers.play.jp/entry/2024/04/12/172605)
- [Merkmale und Funktionsweise von WOVN.io, dem Tool für automatisch mehrsprachige Websites - TAM UX/UI note](https://note.com/tamuxui/n/neae45b168310)
- [Was ist WOVN.io? Preise, Funktionen und Anwendung erklärt - IT Trend](https://it-trend.jp/website_translation_tool/13761)
- [Die grundlegende Funktionsweise des Website-Übersetzungsdienstes „WOVN.io“ - Offizieller WOVN.io-Blog](https://wovn.io/ja/blog/web%E3%82%B5%E3%82%A4%E3%83%88%E5%A4%9A%E8%A8%80%E8%AA%9E%E5%8C%96%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%80%8Cwovn-io%E3%80%8D%E3%81%AE%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E4%BB%95%E7%B5%84%E3%81%BF/)
- [Funktionsüberblick der Skript-Methode - WOVN.io Help Center](https://support.wovn.io/hc/ja/articles/360038783252)
- [WordPress-Plugin-Methode - WOVN.io Help Center](https://support.wovn.io/hc/ja/articles/360007899191)
- [WOVN veröffentlicht neue Funktion „Proxy-Methode“ - PR TIMES](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Erfahrungsbericht: WordPress-Site mit dem SaaS WOVN mehrsprachig gemacht - Qiita](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Offizielle WOVN.io-Website (Help Center)](https://support.wovn.io/hc/ja)
