---
layout: hp-guide-post.njk
title: "Chinesische Website erstellen: Wichtige Hinweise und vollständiger Leitfaden"
description: "Verstehen Sie die Besonderheiten des chinesischen Internets (Great Firewall, Baidu, WeChat) und erfahren Sie, welche technischen, SEO- und Designaspekte vor Ort über den Erfolg entscheiden."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/cn.svg
date: 2026-06-09
topic: multilingual
topic_label: Mehrsprachigkeit
locale: de
tags: ['hp-guide']
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Expertenteam für internationales Geschäft
---

## 0. Einleitung

### Was passiert, wenn man die Besonderheiten des chinesischen Internets ignoriert

„Wir haben eine chinesische Website erstellt, aber vor Ort sieht sie kaum jemand“ – dieser Fall ist keineswegs selten.

Der Hauptgrund liegt im eigenständigen Internet Chinas. Google, YouTube, Facebook und andere Dienste sind dort gesperrt. Wer eine Website wie für den japanischen Markt aufbaut, riskiert fatale Probleme: **„Die Seite wird gar nicht erst angezeigt“, „das Design bricht“, „sie wird in der Suche nirgends gefunden“.**

Dieser Leitfaden erklärt umfassend, welche technischen, gestalterischen und kulturellen Punkte für den Erfolg auf dem chinesischen Markt unverzichtbar sind.

---

## 1. Internet-Umfeld und lokale Regeln verstehen

### 1-1. Die Wahl der Schriftzeichen: Vereinfacht und traditionell richtig einsetzen

Das Chinesische kennt grob zwei Schriftformen: **vereinfachte Zeichen (Kurzzeichen)** und **traditionelle Zeichen (Langzeichen)**. Sie müssen je nach Zielregion klar getrennt eingesetzt werden.

- **Vereinfachte Zeichen (Simplified Chinese):** Verwendet in Festlandchina, Singapur und Malaysia. Es handelt sich um vereinfachte Schriftzeichen mit weniger Strichen.
- **Traditionelle Zeichen (Traditional Chinese):** Verwendet in Taiwan, Hongkong und Macau. Sie sind den alten japanischen Zeichenformen (Kyūjitai) ähnlich und haben mehr Striche.

**Achtung:** Wer nur mit einem Übersetzungstool konvertiert, macht bei regionalen Formulierungen und Eigennamen oft Fehler (Beispiel: „Taxi“ heißt auf dem Festland „出租车“, in Taiwan „計程車“). Eine Prüfung durch Muttersprachler ist Pflicht.

### 1-2. Ladegeschwindigkeit und Zugangshürden: Umgang mit der Great Firewall

In China gibt es ein leistungsfähiges Zensursystem namens **„Goldener Schild“ (Great Firewall)**. Dadurch sind alle Google-Dienste (Suche, Maps, Gmail, YouTube usw.) sowie Facebook, X (Twitter) und Instagram nicht erreichbar.

Was Sie nicht tun sollten

- YouTube-Videos einbetten (der Videobereich bleibt leer)
- Google Maps einbetten (die Karte wird nicht angezeigt)
- Google Fonts verwenden (das Laden wird nicht abgeschlossen, und die gesamte Seite wird extrem langsam)

Videos müssen über chinesische Plattformen (Bilibili oder Youku) oder direkt vom eigenen Server ausgespielt werden. Für Karten ist Baidu Maps (百度地图) üblich.

### 1-3. Recht und Lizenz: ICP-Lizenz und Server vor Ort

Wer eine Website auf einem Server in China betreibt, muss laut Gesetz die **„ICP-Registrierung (Internet Content Provider)“** beantragen.

Websites ohne ICP-Lizenz werden auf Servern in China zwangsweise geschlossen. Die Beantragung ist jedoch an strenge Bedingungen geknüpft, etwa die „Gründung einer lokalen chinesischen Gesellschaft“.

**Lösung:** Für japanische Unternehmen ohne Gesellschaft vor Ort sind üblicherweise nicht Server auf dem Festland, sondern **„Server in Hongkong“** oder **„schnelle Server in Japan“** die Wahl. Dann ist keine ICP-Lizenz nötig. Um dennoch eine gute Ladegeschwindigkeit vom Festland aus sicherzustellen, sind schlanke Bilder und ein CDN (Content Delivery Network) wichtig.

---

## 2. Inhalte und SEO, die vor Ort überzeugen

### 2-1. Lokalisierte Inhalte: Informationen, denen chinesische Nutzer vertrauen

Chinesische Nutzer erwarten von einer Website stark „Offizialität“ und „reale Existenz“. Da sie gegenüber betrügerischen Websites sehr misstrauisch sind, sollten Sie vertrauensbildende Informationen an gut sichtbarer Stelle platzieren.

- **Transparente Unternehmensangaben:** Adresse, Telefonnummer, Gründungsjahr, Stammkapital usw. ausführlich angeben.
- **Amtliche Nachweise und Zertifizierungen:** Vorhandene Genehmigungen oder Auszeichnungen mit Logo gut sichtbar zeigen.
- **Leistungen in Zahlen:** Erfolge mit Zahlen belegen, etwa „Anzahl der Kunden: ○○“ oder „seit ○○ Jahren am Markt“.

### 2-2. Suchmaschinenoptimierung (SEO): Maßnahmen für Baidu

Da Google in China nicht nutzbar ist, sind Maßnahmen für **Baidu (百度)**, die Suchmaschine mit dem größten Marktanteil, unverzichtbar. Baidu-SEO hat andere Eigenheiten als Google-SEO.

- **Meta-Tags sind wichtig:** Das `meta keywords`-Tag, das bei Google heute kaum noch eine Rolle spielt, wertet Baidu weiterhin aus.
- **Vorrang der Startseite:** Die Startseite wird deutlich höher bewertet als untergeordnete Seiten. Vorteilhaft ist daher ein Aufbau, der wichtige Informationen auf der Startseite bündelt.
- **Indexierungsgeschwindigkeit:** Baidu crawlt seltener als Google. Sie sollten Sitemaps daher aktiv über die Webmaster-Tools von Baidu (百度站长平台) einreichen.

### 2-3. Domain und Server wählen: Hongkong-Server als realistische Option

Der physische Serverstandort wirkt sich direkt auf das Suchranking und die Nutzererfahrung aus. Ideal wäre das chinesische Festland, doch dort steht die erwähnte ICP-Lizenz im Weg.

Als realistische Option werden **Server in Hongkong** empfohlen, die über Standleitungen mit dem Festland verbunden sind. Auch bei einem Server in Japan lohnt es sich, einen Anbieter mit guter Anbindung nach China zu wählen – das wirkt sich auch auf das SEO positiv aus. Bei der Domain ist `.cn` (chinesische Domain) oft an die Registrierung einer lokalen Gesellschaft geknüpft; eine globale `.com`-Domain ist unproblematisch.

---

## 3. Design und Schriften für chinesische Websites: So geht es richtig

### 3-1. Wirkung von Farben und kulturelle Bedeutung: Der richtige Umgang mit Farben in China

Farben tragen kulturelle Botschaften. Für Design auf dem chinesischen Markt sollten Sie die Bedeutung der folgenden Farben kennen.

- **Rot (Red):** Die beliebteste Farbe. Sie steht für „Glück“, „Wohlstand“ und „Feier“. Sie wird oft für Sonderaktionen und wichtige Schaltflächen (CTA) verwendet.
- **Gold (Gold):** Symbol für „Reichtum“ und „Vornehmheit“. In Kombination mit Rot entsteht ein hochwertiger und glückverheißender Eindruck.
- **Weiß (White):** Als Hintergrundfarbe unproblematisch. Als häufiges Gestaltungselement kann es jedoch an „Beerdigung (Trauer)“ erinnern, daher ist auf Seiten zu festlichen Anlässen Vorsicht geboten.

### 3-2. Empfohlene Schriften und Schriftgrößen: Lesbarkeit vereinfachter Zeichen

Chinesische Schriftzeichen haben viele Striche und sind komplex. Eine **etwas größere Schriftgröße (ab 14 px bis 16 px)** als bei lateinischen Schriften verbessert daher die Lesbarkeit.

Wird weiterhin eine japanische Schrift (Meiryo oder Hiragino) angegeben, werden chinesische Schriftzeichen (vereinfachte Zeichen) mitunter nicht korrekt dargestellt und durch eine unpassende „chinesische Schrift“ (die sogenannte HeiTi) ersetzt (Han-Unifikation-Problem). Geben Sie im CSS unbedingt vorrangig die folgenden chinesischen Standardschriften an.

```
font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
```

### 3-3. Layout und Informationsdichte: Welches Design auf dem chinesischen Markt gut ankommt

Früher dominierte im chinesischen Webdesign der „Portaltyp“, der eine Seite mit unzähligen Links füllt. Heute bevorzugt man unter dem Einfluss von Smartphone-Apps ein **„flaches Design“** und **„Mobile First“** mit viel Weißraum.

Dennoch gibt es weiterhin eine stärkere Vorliebe für „Auffälliges“ und „Bewegung“ als in Japan. Mit einem automatisch abspielenden Video im ersten Bildschirmbereich oder leuchtenden Bannern sollten Sie auf visuelle Wirkung achten. Außerdem ist es im chinesischen Web üblich, Links so einzustellen, dass sie „in einem neuen Tab geöffnet werden (target="_blank")“.

---

## 4. Kontaktmöglichkeiten und Nutzung von Social Media

### 4-1. Kontaktwege, die zu Konversionen führen: WeChat und Online-Chat

Im Geschäft mit China werden E-Mail-Formulare kaum genutzt. Nutzer wollen „sofort fragen“ und bevorzugen daher Kommunikationstools mit hoher Unmittelbarkeit.

- **WeChat (微信):** Ein Muss. Platzieren Sie auf der Kontaktseite nicht nur ein E-Mail-Formular, sondern unbedingt den **QR-Code** der zuständigen Person oder des offiziellen Accounts.
- **Online-Chat:** Ein dauerhaft unten rechts eingeblendeter Chatbot oder eine Live-Chat-Funktion mit Mitarbeitern (etwa Baidu Shangqiao) steigert die Konversionsrate deutlich.

### 4-2. Optimierung für mobile Nutzer: Eine der weltweit am stärksten mobilen Gesellschaften

China ist eine der weltweit am stärksten „mobile-first“ geprägten Gesellschaften. Viele Nutzer erledigen alles allein per Smartphone, ganz ohne PC. Die Optimierung für die Smartphone-Darstellung (Responsive Design) ist daher eine absolute Voraussetzung.

Dauert das Laden von Bildern zu lange, springen Nutzer sofort ab. Da die Verbindungsgeschwindigkeit in manchen Regionen instabil ist, sollten Sie Bilder konsequent komprimieren und den ersten Bildschirmbereich so abstimmen, dass er sofort erscheint.

---

## So machen Sie eine chinesische Website international und mehrsprachig

Um eine chinesische Website international und mehrsprachig aufzustellen, trennen Sie die URLs für vereinfachte und traditionelle Zeichen und unterteilen nur dort weiter nach Ländern oder Regionen, wo sich Begriffe, Preise und Verkaufsbedingungen unterscheiden (Stand: November 2026).

1. **URLs für vereinfachte und traditionelle Zeichen trennen und per hreflang angeben**: Mit hreflang (Angabe, die Google die Seiten der einzelnen Sprachversionen mitteilt) können Sie `zh-Hans` für vereinfachte und `zh-Hant` für traditionelle Zeichen verwenden. Die Versionen müssen sich außerdem gegenseitig referenzieren.
2. **Bei Aufteilung nach Land oder Region Ländercodes verwenden**: Für Taiwan wird mit `zh-TW` auf traditionelle Zeichen geschlossen. Für Leser vereinfachter Zeichen in den USA lautet der Code `zh-Hans-US`. Soll dieselbe Version mit vereinfachten Zeichen mehreren Ländern wie Singapur und Malaysia gezeigt werden, genügt `zh-Hans` ohne Ländercode.
3. **Unterschiede zwischen Taiwan und Hongkong bei den Begriffen prüfen**: Auch bei traditionellen Zeichen lautete „Italien“ in den Ländernamen-Daten von Node.js 24 in Taiwan „義大利“ und in Hongkong „意大利“. Konvertieren Sie nicht nur die Zeichenform aus den vereinfachten Zeichen, sondern lassen Sie den Text von Personen aus der Zielregion korrekturlesen.
4. **Preisen einen Währungscode beifügen**: Im Standardformat von Node.js 24 wurde der Taiwan-Dollar bei `zh-TW` als „$1,280.00“ und der Renminbi bei `zh-CN` als „¥1,280.00“ dargestellt – schwer von US-Dollar oder Yen zu unterscheiden. Mit einer Schreibweise wie „TWD 1,280.00“ ist die Unterscheidung möglich.
5. **Umschalt-Links als „简体中文“ und „繁體中文“ beschriften**: Der Linktext wird in der Sprache des Ziels geschrieben. Flaggen stehen für Länder, nicht für Sprachen, und eignen sich daher nicht als Link zu übersetzten Seiten.

Eine Möglichkeit, Websiteerstellung und internationale Kundengewinnung gemeinsam voranzutreiben, ist Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Die E-Commerce-Funktionen von Leap unterstützen das chinesische Festland, Taiwan, Hongkong, Singapur und Malaysia. Als Währungen stehen jedoch nur US-Dollar, Euro und Yen zur Verfügung; Taiwan-Dollar und Renminbi werden nicht unterstützt.

---

## FAQ

**Q. Wenn ich auf Chinesisch international verkaufe: Sollte ich zuerst die Seite in vereinfachten oder in traditionellen Zeichen erstellen?**

A. Entscheiden Sie zuerst nach dem Land bzw. der Region, in der Sie verkaufen: Für das chinesische Festland, Singapur und Malaysia beginnen Sie mit vereinfachten Zeichen, für Taiwan und Hongkong mit traditionellen Zeichen. Auch die Art der Kundengewinnung ist ein Entscheidungskriterium. Auf dem chinesischen Festland ist Google dauerhaft gesperrt, sodass Kundengewinnung über Google kaum zu erwarten ist. Laut Statcounter lag der Anteil von Google an den Suchmaschinen im Oktober 2026 in Taiwan bei 80,02 % und in Hongkong bei 89,59 %. Wer testen und dabei Kunden über Google gewinnen möchte, kann mit der Version in traditionellen Zeichen beginnen.

---

## 5. Fazit und Erkenntnisse

### Checkliste für eine erfolgreiche chinesische Website

- Haben Sie je nach Zielgruppe „vereinfachte“ oder „traditionelle“ Zeichen gewählt?
- Haben Sie Google-Dienste (YouTube, Maps, Fonts) entfernt oder durch Alternativen ersetzt?
- Haben Sie einen Server gewählt, für den keine ICP-Lizenz nötig ist (Hongkong oder Japan)?
- Haben Sie SEO-Maßnahmen für Baidu umgesetzt (Meta-Tags, Sitemap)?
- Haben Sie den WeChat-QR-Code als Kontaktweg eingebunden?

Wer all das selbst umsetzen möchte, benötigt Fachwissen und technische Kenntnisse.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Localized Versions of your Pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=en)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=en)
- [Requirements for Chinese Text Layout - W3C](https://www.w3.org/TR/clreq/)
- [Indicating the language of a link destination - W3C](https://www.w3.org/International/questions/qa-link-lang)
- [Using select to link to localized content - W3C](https://www.w3.org/International/questions/qa-navigation-select)
- [Safety and security: China travel advice - GOV.UK](https://www.gov.uk/foreign-travel-advice/china/safety-and-security)
- [Search Engine Market Share in Taiwan - Statcounter](https://gs.statcounter.com/search-engine-market-share/all/taiwan)
- [Search Engine Market Share in Hong Kong - Statcounter](https://gs.statcounter.com/search-engine-market-share/all/hong-kong)
