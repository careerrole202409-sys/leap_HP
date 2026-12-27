---
layout: ec-guide-post.njk
title: Eigene Domain registrieren und SSL einrichten｜Die Grundeinrichtung für einen sicheren Start Ihres Onlineshops
description: Von der Einsteigerfrage „Was sind Domain und SSL?“ über die Wahl zwischen Xserver Domain und Muumuu Domain und die Schritte von der Nameserver-Einstellung bis zur SSL-Aktivierung bis zu den Unterschieden der SSL-Validierungsstufen und der Behebung von Mixed-Content-Fehlern – die Grundeinrichtung für den Start Ihres Onlineshops, kurz und verständlich erklärt.
thumbnail: https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-08-12
topic: store-setup
locale: de
tags:
  - ec-guide
  - Onlineshop erstellen
  - Domain-Einrichtung
  - SSL-Einrichtung
  - Xserver
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für E-Commerce
---

## Kurz erklärt: Das erfahren Sie in diesem Beitrag

Beim Aufbau eines Onlineshops scheitern viele Verantwortliche zuerst an der Einrichtung von „Domain“ und „SSL“. Dieser Beitrag erklärt auch für Einsteiger verständlich, wozu eine eigene Domain dient, worin sich Registrierungsdienste wie Xserver Domain und Muumuu Domain unterscheiden, welche Schritte von der Nameserver-Einstellung bis zur SSL-Aktivierung nötig sind und wie Sie den nach der SSL-Umstellung häufigen „Mixed-Content“-Fehler beheben. Auch die Unterschiede in der Einrichtung bei den großen Shopsystemen Shopify, BASE und STORES werden behandelt, sodass Sie unabhängig vom genutzten Dienst den passenden Weg für Ihr Unternehmen erkennen. Technische Einstellungen, die kompliziert wirken, sind Schritt für Schritt verstanden keineswegs schwierig.

## Warum ein Onlineshop eine eigene Domain braucht

### Was sind „Domain“ und „SSL“?

Eine Domain ist so etwas wie die Adresse im Internet. Gemeint ist eine Zeichenfolge wie „example.co.jp“; ohne sie finden Nutzer Ihren Onlineshop nicht. SSL wiederum ist ein Verfahren, das die zwischen Website und Nutzer übertragenen Daten verschlüsselt. Für Onlineshops, die personenbezogene Daten wie Name, Adresse und Kreditkartendaten verarbeiten, ist SSL keine Option, sondern Voraussetzung. Google hat im August 2014 offiziell bekannt gegeben, dass SSL-gesicherte Websites (HTTPS) als Faktor in die Bewertung des Suchrankings einfließen. Auch aus SEO-Sicht führt an einer eigenen Domain und SSL daher kein Weg vorbei.

### Drei Vorteile einer eigenen Domain (Vertrauen, SEO, Markenauftritt)

Ein Shop lässt sich auch über die gemeinsame Domain eines kostenlosen Shop-Dienstes betreiben (zum Beispiel shopname.service.com), doch eine eigene Domain hat klare Vorteile. Der erste ist Vertrauen: Eine Domain mit „.co.jp“ oder dem Firmennamen vermittelt Erstbesuchern Sicherheit. Der zweite ist SEO: Wer langfristig Inhalte aufbaut, sammelt die Bewertung mit einer eigenen Domain eher bei sich selbst an und behält später mehr Freiheit beim Wechsel des Dienstes. Der dritte ist der Markenauftritt: Visitenkarten, Flyer und Anzeigen können dieselbe Domain nennen, sodass das Unternehmen einheitlich auftritt.

## Domain-Registrierungsdienste auswählen und vergleichen

### Unterschiede zwischen Xserver Domain, Muumuu Domain und der Registrierung in Shopify

Es gibt grundsätzlich zwei Wege, eine Domain zu registrieren. Der eine führt über den Dienst einer Hosting-Firma wie Xserver Domain, der andere über ein auf Domain-Verwaltung spezialisiertes Unternehmen wie Muumuu Domain. In der Praxis wird häufig empfohlen, Server und Domain bewusst bei verschiedenen Anbietern zu verwalten. Der Grund: Möchten Sie später zu einem anderen Warenkorbsystem wie Shopify oder BASE wechseln, gelingt der Domain-Umzug reibungsloser. Die jährlichen Kosten liegen bei einigen Hundert bis einigen Tausend Yen und fallen kaum ins Gewicht; mit einer unabhängigen Verwaltung behalten Sie später mehr Optionen. Bei Diensten wie Shopify und STORES können Sie Domains auch direkt innerhalb der Plattform registrieren. Wer zum ersten Mal ein E-Commerce-Geschäft aufbaut, sollte diese Bequemlichkeit durchaus in Betracht ziehen.

### Worauf Sie bei der Domain-Registrierung achten sollten

Bei der Wahl des Domain-Namens helfen diese drei Prüfpunkte. Erstens: eine möglichst kurze und einprägsame Zeichenfolge wählen. Zweitens: im Hinblick auf künftiges Wachstum den Firmen- oder Markennamen statt eines Produktnamens als Basis nehmen. Drittens: vorab prüfen, ob es bei mehreren Varianten wie „.com“, „.jp“ und „.co.jp“ Überschneidungen mit Marken oder bestehenden Diensten gibt. Wer grenzüberschreitenden E-Commerce plant, sollte zusätzlich die Markenlage im Ausland prüfen, um späteren Streit zu vermeiden.

## Von der Nameserver-Einstellung bis zur SSL-Aktivierung

### Die grundlegenden Schritte der Nameserver-Einstellung

Nach der Registrierung der Domain folgt die Einstellung der Nameserver. Am Beispiel einer bei Muumuu Domain registrierten Domain, deren Website bei Xserver läuft, gehen Sie so vor:

1. Im Verwaltungsbereich von Muumuu Domain die Nameserver-Einstellungen der Domain öffnen
2. Die von Xserver vorgegebenen Nameserver (ns1.xserver.jp bis ns5.xserver.jp) eintragen
3. Die Einstellung speichern und auf die Übernahme warten (das kann einige Stunden bis maximal etwa 24 Stunden dauern)
4. Im Serverpanel von Xserver die Domain hinzufügen

Wichtig dabei: Wenn Sie die SSL-Einrichtung beginnen, bevor die Nameserver-Änderung wirksam ist, wird das Zertifikat nicht ordnungsgemäß ausgestellt. Erscheint die Meldung „Die Einrichtung des kostenlosen eigenen SSL ist fehlgeschlagen“, liegt es meist am noch ausstehenden Wirksamwerden; ein erneuter Versuch nach einiger Zeit löst das Problem.

### So aktivieren Sie das SSL-Zertifikat

Bei Xserver kommt als SSL-Zertifikat das kostenlose Let's Encrypt zum Einsatz. Wählen Sie im Serverpanel unter „SSL-Einstellungen“ die Domain aus und stellen Sie die Einstellung auf „ON“; nach höchstens etwa einer Stunde wird das Zertifikat ausgestellt. Das Zertifikat ist 90 Tage gültig und wird 30, 25 und 20 Tage vor Ablauf automatisch erneuert, sodass Sie sich nach der einmaligen Einrichtung nicht um die Verlängerung kümmern müssen. Zu beachten ist jedoch: Allein die Aktivierung von SSL leitet nicht automatisch von „http://“ auf „https://“ weiter. Für durchgängiges SSL müssen Sie zusätzlich eine 301-Weiterleitung einrichten.

## Unterschiede der SSL-Validierungsstufen und die richtige Wahl

### Domainvalidierung, Organisationsvalidierung und EV-Validierung

SSL-Zertifikate gibt es je nach Validierungsstufe in drei Arten. Die Domainvalidierung (DV) prüft nur den Besitz der Domain, ist die einfachste Variante und schon kostenlos erhältlich; viele kleine und mittlere Onlineshops setzen sie ein. Die Organisationsvalidierung (OV) prüft, ob das Unternehmen als juristische Person tatsächlich existiert, und kostet als Richtwert etwa 50.000 bis 100.000 Yen pro Jahr. Die EV-Validierung ist die strengste Prüfung, bei der die Existenz des Unternehmens bis hin zu physischen Unterlagen geprüft wird; sie kostet mindestens 100.000 Yen pro Jahr. Sie findet sich häufig bei großen Onlineshops und Finanzdiensten. Seit Chrome 77 wird das EV-Zertifikat zudem nicht mehr in der Adressleiste, sondern in den Seiteninformationen angezeigt (Stand: November 2026).

### Orientierung für Einzelunternehmer und Unternehmen

Ist der Jahresumsatz noch nicht groß oder betreiben Sie den Shop als Einzelunternehmer, genügt in den meisten Fällen die Domainvalidierung. Die Stärke der Verschlüsselung ist unabhängig von der Validierungsstufe. Realistisch ist daher, zunächst mit Domainvalidierung zu starten und erst dann einen Wechsel zur Organisations- oder EV-Validierung zu erwägen, wenn Sie die Vertrauenswürdigkeit des Unternehmens stärker betonen möchten. Erreicht der Jahresumsatz mehrere Milliarden Yen und werden große Mengen an Zahlungsdaten verarbeitet, erwägen nicht wenige Unternehmen den Umstieg auf die Organisationsvalidierung oder höher.

## Typische Probleme nach der SSL-Umstellung und ihre Lösung

### Was ist der „Mixed-Content“-Fehler?

Nach der SSL-Einrichtung tritt häufig der Fehler „Mixed Content“ (gemischte Inhalte) auf. Gemeint ist ein Zustand, in dem die gesamte Website auf https umgestellt ist, einzelne Dateien wie Bilder oder Skripte aber weiterhin über http geladen werden. Der Browser zeigt dann nicht nur eine Warnung an, sondern verunsichert auch die Nutzer. Grundsätzlich gehen Sie so vor: Alle Links und Medien-URLs der Website auf https vereinheitlichen, die Einstellungen des CMS anpassen (bei WordPress die Website-Adresse in den allgemeinen Einstellungen) und von den Nicht-SSL-Seiten 301-Weiterleitungen auf die neuen URLs einrichten.

### Unterschiede bei Shopify, BASE und STORES

Anders als bei selbst betriebenen Servern wie Xserver wird bei Cloud-Plattformen wie Shopify, BASE und STORES standardmäßig automatisch ein SSL-Zertifikat ausgestellt, sobald Sie eine eigene Domain verbinden. Bei Shopify wird SSL nach dem Hinzufügen einer eigenen Domain unter „Domains“ im Verwaltungsbereich in der Regel innerhalb von höchstens etwa 48 Stunden automatisch aktiv. Bei BASE geht das über die kostenlose „Domain-App“ (Stand: November 2026; die Registrierung der Domain ist separat nötig), bei STORES über die Verbindung einer eigenen Domain in einem kostenpflichtigen Tarif; Zertifikate müssen Sie in beiden Fällen weder beschaffen noch erneuern. Auch beim von GMO Pepabo betriebenen Color Me Shop ist durchgängiges SSL für alle Shops Standard. Der Trend, dass E-Commerce-Verantwortliche von der technischen SSL-Verwaltung entlastet werden, setzt sich in der ganzen Branche fort. Bei jeder Plattform gilt: Sobald die eigene Domain verbunden ist, müssen Sie kaum noch Zeit in die SSL-Verwaltung selbst investieren.

## Die Domain- und SSL-Einrichtung ist nicht das „Ziel“, sondern der „Startpunkt“

Bisher haben wir den Ablauf von der Domain-Registrierung bis zur SSL-Einrichtung erläutert, doch das ist lediglich die Grundeinrichtung für einen sicheren Start des Onlineshops. Damit das E-Commerce-Geschäft Erfolg hat, folgen danach laufende Aufgaben wie Produkterfassung, SEO-Maßnahmen, Werbung, Kundenservice und der Ausbau der Vertriebskanäle. In letzter Zeit setzt sich auch durch, solche Aufgaben im Dialog mit KI voranzubringen. Neben technischen Einstellungen wie Domain und SSL unterstützt die KI dann auch bei Produktbeschreibungen und der Auswahl von SEO-Keywords – eine zunehmend realistische Option für die Praxis. Wie Sie den Shop nach der technischen Einrichtung betreiben, entscheidet über seinen Erfolg.

## Eigene Domain und SSL beim Verkauf ins Ausland

Wer auch ins Ausland verkauft, startet am einfachsten mit einer gTLD wie „.com“ (einer Domain ohne Bindung an eine bestimmte Region) und trennt Länder und Sprachen über Unterverzeichnisse. Von den von Google genannten URL-Strukturen sind die folgenden drei – ohne die nicht empfohlenen URL-Parameter – relevant (alle folgenden Angaben: Stand November 2026).

| URL-Struktur | Beispiel | Vorteil | Nachteil |
|---|---|---|---|
| Länderspezifische Domain (ccTLD) | example.de | Zielland eindeutig | Teuer und nur für ein Land |
| Subdomain | de.example.com | Einfach einzuführen | Zielland ist aus der URL nicht immer erkennbar |
| Unterverzeichnis | example.com/de/ | Einfach einzuführen und zu verwalten | Website lässt sich schwer trennen |

Ein Unterverzeichnis nutzt die Suchbewertung der bestehenden Domain, länderspezifische Domains bauen dagegen jeweils eigene Bewertungen auf. Die Vorbereitung erfolgt in dieser Reihenfolge:

1. **Domain wählen**: „.jp“ ist die länderspezifische Domain Japans. Die Bedingungen für länderspezifische Domains unterscheiden sich je nach Land: „.de“ kann auch von außerhalb Deutschlands registriert werden, für „.us“ benötigen ausländische Organisationen dagegen ein berechtigtes Interesse oder eine Niederlassung in den USA.
2. **Unterstützung durch das Shopsystem prüfen**: Shopifys internationale Domains stehen ab dem Tarif Basic zur Verfügung, auch Unterverzeichnisse sind möglich. Bei BASE sind nur Subdomains nutzbar; Root-Domains und Unterverzeichnisse werden nicht unterstützt.
3. **SSL aktivieren**: Shopify stellt für alle hinzugefügten Domains kostenlos ein SSL-Zertifikat aus (die Domain-Kosten kommen hinzu). Mit Let's Encrypt lassen sich in einem Zertifikat mehrere Domain-Namen zusammenfassen.
4. **hreflang einrichten**: Die Zuordnung der Seiten in den verschiedenen Sprachen wird jeweils auf den Seiten selbst angegeben. Shopify erzeugt sie automatisch. Vermeiden Sie automatische Weiterleitungen aufgrund einer vermuteten Sprache und setzen Sie stattdessen Links zu den anderen Sprachen.

Wenn Sie mehrsprachige Website und internationale Kundengewinnung gemeinsam abgeben möchten, können Sie dafür Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, nutzen.

## FAQ

**Q. Muss ich Domain und SSL selbst einrichten? Geht das auch ohne Fachwissen?**

A. Ja, das ist auch ohne Fachwissen möglich, denn bei vielen Diensten wie Xserver und Shopify ist die Einrichtung allein über den Verwaltungsbereich erledigt. Besonders bei Cloud-Plattformen wie Shopify und BASE wird SSL automatisch ausgestellt, sobald Sie eine eigene Domain verbinden. Sie können also starten, ohne die Zertifikatstypen oder die Funktionsweise von Nameservern genau zu verstehen.

**Q. Steigt das Suchranking nach der SSL-Umstellung sofort?**

A. Nein, ein deutlicher Sprung allein durch SSL ist nicht zu erwarten. SSL ist zwar einer der von Google genannten Faktoren für das Suchranking, aber nur eine Grundlage; das tatsächliche Ranking wird zusammen mit Inhaltsqualität, Seitenstruktur und Keyword-Strategie bewertet. Treffender ist es, SSL als notwendige Einstellung zu sehen, mit der Sie Abzüge wegen fehlender SSL-Unterstützung vermeiden.

**Q. Worauf sollte ich bei der Domain-Wahl achten, wenn ich grenzüberschreitenden E-Commerce plane?**

A. Wenn Sie später ins Ausland verkaufen möchten, sollten Sie vorab die Markenlage in den geplanten Zielländern prüfen. Außerdem erleichtert eine international bekannte Domain wie „.com“ den späteren Aufbau einer Website für das Ausland. Viele Unternehmen erwägen Subdomains oder eine separate Domain erst, wenn sie Mehrsprachigkeit und Lokalisierung angehen.

**Q. Ist für den Auslands-Onlineshop „.com“ oder eine länderspezifische Domain besser?**

A. Wenn Sie in mehreren Ländern zu verkaufen beginnen, eignet sich eine gTLD wie „.com“, mit der sich Länder und Sprachen über eine einzige Domain trennen lassen. Länderspezifische Domains zeigen das Zielland klar an, gelten aber nur für ein Land, und einige wie „.us“ haben Registrierungsbedingungen (Stand: November 2026). Sie können länderspezifische Domains auch erst ergänzen, wenn feststeht, auf welche Länder Sie beim Verkauf setzen.

## Fazit und Erkenntnisse

Die Einrichtung von Domain und SSL ist die erste Hürde beim Aufbau eines Onlineshops und wird von vielen Verantwortlichen aufgeschoben, weil sie „kompliziert“ klingt. Zerlegt man die Schritte jedoch, zeigt sich: Es sind nur einige einfache Schritte, nämlich Nameserver anpassen und SSL einschalten. Wichtig ist dabei, dass der Shop nach diesen Einstellungen noch nicht „fertig“ ist, sondern lediglich „bereit für den Start“. Domain und SSL sind die Grundlage; wie Sie darauf Produkte präsentieren, Kunden gewinnen und mit Kunden kommunizieren, bestimmt den Erfolg des E-Commerce-Geschäfts. Die Erkenntnis, dass das Erstellen eines Onlineshops und das Wachstum eines E-Commerce-Geschäfts zwei ähnlich wirkende, aber völlig verschiedene Aufgaben sind, entscheidet über den weiteren Betrieb.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Anleitung zum kostenlosen eigenen SSL (Japanisch) - Xserver](https://www.xserver.ne.jp/manual/man_server_ssl.php)
- [So erstellen Sie eine Website: Server, Domain und SSL (Japanisch) - Imagine Pocket](https://imaginepocket.com/create/construction/server/server01/)
- [Bedeutung und Einrichtung von SSL bei Onlineshops (Japanisch) - Epsilon](https://www.epsilon.jp/uriagekoujoiinkai/sellfield/ssl.html)
- [SSL-Zertifikate für WordPress (Japanisch) - Kinsta](https://kinsta.com/jp/docs/wordpress-hosting/wordpress-domains/wordpress-ssl-certificates/)
- [Grundwissen zu Domain und SSL (Japanisch) - myajo](https://myajo.net/tips/2798/)
- [Über Domain und SSL (Japanisch) - CommunityServer](https://communityserver.org/contents/4612/)
- [Verwaltung mehrsprachiger und multiregionaler Websites (Japanisch) - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Lokalisierte Versionen einer Seite (Japanisch) - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Glossar (Japanisch) - JPRS](https://jprs.jp/glossary/index.php?ID=0084)
- [.de-Domains (Englisch) - DENIC](https://www.denic.de/en/domains/de-domains)
- [FAQs (Englisch) - About.US](https://about.us/faqs)
- [Internationale Domains (Japanisch) - Shopify Hilfe-Center](https://help.shopify.com/ja/manual/markets/international-domains)
- [Internationales SEO für Märkte (Japanisch) - Shopify Hilfe-Center](https://help.shopify.com/ja/manual/markets/seo)
- [Sichere Verbindung zum Shopify-Shop aktivieren (Japanisch) - Shopify Hilfe-Center](https://help.shopify.com/ja/manual/domains/ssl)
- [Häufige Fragen (Japanisch) - Let's Encrypt](https://letsencrypt.org/ja/docs/faq/)
- [Eigene Domain (Japanisch) - BASE Apps](https://apps.thebase.com/detail/6)
- [【Domain-App】So ändern Sie die Shop-URL von BASE auf eine separat registrierte Domain (Japanisch) - Hilfe | BASE](https://help.thebase.in/hc/ja/articles/206341002)
- [Funktionsübersicht (Japanisch) - STORES Onlineshop](https://stores.fun/ec/functions)
- [EV UI Moving to Page Info (Englisch) - Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/docs/security/ev-to-page-info.md)
