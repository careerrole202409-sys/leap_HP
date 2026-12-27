---
layout: hp-guide-post.njk
title: "Website auf Urdu erstellen: Hinweise und vollständiger Leitfaden"
description: "RTL-Layout (von rechts nach links), Einrichtung der Nastaliq-Schrift, PTA-Vorschriften, Einsatz von WhatsApp Business: die wichtigsten Punkte für Urdu-Websites für den pakistanischen Markt."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
date: 2026-06-09
topic: multilingual
topic_label: Mehrsprachigkeit
locale: de
tags: ['hp-guide']
author: Leap-Redaktion
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: "Expertenteam für internationales Business"
---

## 0. Einleitung

### RTL-Layout und islamische Kultur: die zwei großen Stolperfallen bei Urdu-Websites

Wenn eine Urdu-Website von Nutzern in Pakistan überhaupt nicht angenommen wird, steckt dahinter oft eine grundlegende Ursache, die leicht übersehen wird.

Die größte Stolperfalle ist die **Schreibrichtung**. Urdu basiert auf der arabischen Schrift und wird **von rechts nach links (RTL: Right to Left)** gelesen und geschrieben. Wer eine gewöhnliche japanische oder englische Website einfach ins Urdu übersetzt, kehrt den Textfluss um, und das gesamte Layout bricht zusammen.

Hinzu kommt: In Pakistan, wo Urdu vor allem gesprochen wird, haben WhatsApp und YouTube überragenden Einfluss, und die Rücksicht auf die lokale Mobilfunk- und islamische Kultur entscheidet unmittelbar über die Glaubwürdigkeit einer Website.

Dieser Leitfaden erläutert umfassend die technischen, gestalterischen und kulturellen Punkte, die für das einwandfreie Funktionieren einer Urdu-Website unverzichtbar sind.

---

## 1. Internetumfeld und lokale Regeln verstehen

### 1-1. Nastaliq-Schrift, UTF-8 und dir="rtl": das Dreierpaket als erste Pflichteinstellung

Urdu wird in der **Nastaliq-Schrift (Nastaliq)** geschrieben, einer Erweiterung der arabischen Schrift. Es teilt Buchstaben mit Arabisch und Persisch, enthält aber zusätzliche urdu-spezifische Buchstaben (ٹ, ڈ, ڑ, ں, ہ usw.). Mit einer gewöhnlichen arabischen Schrift wird es daher nicht korrekt dargestellt.

- **UTF-8 unbedingt angeben:** Ohne `<meta charset="UTF-8">` werden die Urdu-Zeichen als unleserliche Zeichen angezeigt.
- **lang- und dir-Attribut setzen:** Mit `<html lang="ur" dir="rtl">` erkennt der Browser die RTL-Darstellung von Urdu korrekt.
- **Nicht mit Arabisch verwechseln:** Arabisch (`lang="ar"`) und Urdu (`lang="ur"`) sind verschiedene Sprachen. Verwenden Sie das jeweils passende lang-Attribut für den Inhalt.

**Hinweis:** Bei maschinellen Übersetzungen ins Urdu treten häufig Fehler bei Kasusbeugung und Höflichkeitsformen auf. Besonders bei höflichen Formulierungen für Geschäftskunden ist die Prüfung durch Muttersprachler unerlässlich.

### 1-2. Das gesamte RTL-Layout spiegeln: Nur den Text zu ändern reicht nicht

Das am leichtesten übersehene technische Problem bei Urdu-Websites ist die Umsetzung des **RTL-Layouts (von rechts nach links)**. Es genügt nicht, die Textrichtung zu ändern; die gesamte Seitenstruktur muss gespiegelt werden.

**Häufige Umsetzungsfehler:**

- `direction: rtl;` wird nur für den Text gesetzt, während Navigation und Abstände (padding/margin) links und rechts nicht gespiegelt sind
- Icons und Pfeile (→) bleiben für LTR ausgelegt, und ihre Bedeutung ist in RTL umgekehrt
- Formularfelder bleiben linksbündig, sodass Urdu-Eingaben am rechten Rand überlaufen

Die Schreibrichtung wird nicht per CSS, sondern mit `dir="rtl"` am `html`-Element festgelegt, und auch padding und margin werden links und rechts vertauscht (Stand: November 2026). Als effizientere Methoden werden außerdem logische CSS-Eigenschaften (z. B. `margin-inline-start`) und die **RTLCSS-Bibliothek** empfohlen, die automatisch zwischen LTR und RTL umschaltet. Zeichenfolgen, die von links nach rechts gelesen werden, etwa Telefonnummern, können in RTL-Text ihre Reihenfolge verlieren; setzen Sie sie daher in ein Element mit `dir="ltr"` (Stand: November 2026).

### 1-3. PTA-Vorschriften und Verbindungsgeschwindigkeit: ein Markt mit rund 46 % Internetnutzung

In Pakistan überwacht die **PTA (Pakistan Telecommunication Authority)**, die Behörde für Telekommunikations- und Inhaltsregulierung, Webinhalte. Inhalte, die islamische Werte oder den Staat kritisieren, können der Regulierung unterliegen.

Außerdem lag die Internetverbreitung in Pakistan 2025 bei etwa 46 %, das Land ist in dieser Hinsicht noch in Entwicklung, und **in vielen Regionen ist die Verbindungsgeschwindigkeit instabil**. Die Ladegeschwindigkeit der Seiten wirkt sich daher unmittelbar auf die Absprungrate aus.

**Empfohlene Maßnahmen:** Komprimieren Sie Bilder im WebP-Format und laden Sie nicht benötigtes JavaScript verzögert (Lazy Load); das ist die Grundlage. Ein Server in Japan oder Südostasien ist unproblematisch, nutzen Sie jedoch ein CDN, das für Zugriffe aus Pakistan schnell ist, und optimieren Sie so, dass der sichtbare Bereich zügig erscheint. Die Einrichtung von SSL (HTTPS) ist Pflicht.

---

## 2. Inhalte und SEO-Maßnahmen, die vor Ort geschätzt werden

### 2-1. „Vertrauenswürdigkeit“ und „Aufrichtigkeit“: Unternehmensangaben nach islamischen Werten ausbauen

Nutzer in Pakistan erwarten von einer Website ausdrücklich „Vertrauenswürdigkeit“ und „Aufrichtigkeit“. Vor dem religiösen und kulturellen Hintergrund sind die folgenden Punkte besonders wichtig.

- **Ausführliche Unternehmensangaben:** Geben Sie Adresse, Telefonnummer, Ansprechpartner usw. an, um zu zeigen, dass es sich um ein „real existierendes Unternehmen“ handelt.
- **Rücksicht auf den Islam:** Achten Sie auf Halal-Zertifizierung (bei Lebensmitteln und Arzneimitteln) sowie auf Formulierungen und Bilder, die islamischen Werten nicht widersprechen. Fotos mit viel nackter Haut und religiös sensible Inhalte sollten vermieden werden.
- **Referenzen zeigen:** Zahlen zu Nutzern oder Geschäftsabschlüssen stärken das Vertrauen. Außerdem sind Nutzerbewertungen und Empfehlungen (Testimonials) bei Nutzern in Pakistan sehr wirksam.

### 2-2. Urdu-Longtail-Suchen nehmen stark zu: hreflang und Google nutzen

In Pakistan ist Google die vorherrschende Suchmaschine, und **SEO für Google** ist die Grundlage. In den letzten Jahren haben Longtail-Suchen auf Urdu rasant zugenommen, und ein Ausbau der Urdu-Inhalte entscheidet über die Besucherzahlen.

- **Keyword-Recherche auf Urdu:** Englische Keywords einfach zu übersetzen reicht nicht aus. Prüfen Sie gemeinsam mit Muttersprachlern, mit welchen Begriffen in Pakistan tatsächlich gesucht wird.
- **hreflang-Tag setzen:** Setzen Sie auf Urdu-Seiten `<link rel="alternate" hreflang="ur">`, um Google Sprache und Zielregion korrekt mitzuteilen.
- **Google-Unternehmensprofil nutzen:** Suchen nach „near me“ (in meiner Nähe) nehmen in Pakistan stark zu. Wenn Sie Angaben auf Urdu im Unternehmensprofil hinterlegen, steigt die Sichtbarkeit in der lokalen Suche erheblich.

### 2-3. LCP-Wert vor der pk-Domain: Core Web Vitals optimieren

In Pakistan erhöht eine `.pk`-Domain die Vertrautheit und das Vertrauen bei lokalen Nutzern. Eine globale `.com`-Domain lässt sich jedoch problemlos betreiben.

Wichtiger als die Domain ist die Seitengeschwindigkeit. Die durchschnittliche Mobilfunkgeschwindigkeit in Pakistan ist häufig niedriger als in Japan, und eine Optimierung mit Blick auf die **Core Web Vitals (insbesondere LCP: Largest Contentful Paint)** hängt direkt mit dem Suchranking zusammen. Wir empfehlen, die Seite in der Google Search Console zu registrieren und den Indexierungsstatus der Urdu-Website regelmäßig zu prüfen.

---

## 3. Design und Schriften für Urdu-Websites: Was richtig ist

### 3-1. Grün, Weiß und Gold dominieren: Farbgestaltung nach pakistanischer und islamischer Kultur

Farben tragen in der pakistanischen und islamischen Kultur wichtige Botschaften. Für das Design von Urdu-Websites sollten Sie die Bedeutung der folgenden Farben kennen.

- **Grün (Green):** die wichtigste Farbe. Sie ist die Symbolfarbe des Islam und auch auf der pakistanischen Flagge zu finden. Sie steht für „Glauben“, „Wohlstand“ und „Frieden“ und ist als Hauptfarbe weithin beliebt. Setzen Sie sie aktiv als Akzentfarbe auf Unternehmenswebsites ein.
- **Weiß (White):** Das Weiß der pakistanischen Flagge steht für „das Zusammenleben mit Minderheiten“ und symbolisiert Sauberkeit und Aufrichtigkeit. Es wird häufig als Hintergrundfarbe verwendet und hat keine negative Bedeutung.
- **Gold und Gelb (Gold):** beliebt als Symbol für Vornehmheit und Reichtum. In Kombination mit Grün entsteht ein hochwertiger Eindruck.
- **Rot und Schwarz (Red / Black):** einsetzbar als Hervorhebungs- und Warnfarben, doch bei häufigem Einsatz auf der ganzen Seite können sie unheilvoll wirken. Beschränken Sie sie auf einzelne Elemente, etwa CTA-Buttons.

### 3-2. Noto Nastaliq Urdu selbst hosten: line-height 2,0 bis 2,5 ist ein Muss

Für die Darstellung von Urdu ist die Angabe einer eigenen Schrift unverzichtbar. Mit den Standardschriften für Japanisch oder Englisch werden die Ligaturen der Urdu-Zeichen nicht korrekt gerendert, und die Buchstaben erscheinen auseinandergerissen.

Empfohlene CSS-Schriftangabe:
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

„Noto Nastaliq Urdu“ ist eine von Google entwickelte Open-Source-Schrift, die sich als Webfont selbst hosten (auf dem eigenen Server ablegen) lässt. Urdu-Schriften neigen zu großen Dateien. Führen Sie daher ein **Subsetting** durch, bei dem nur die verwendeten Glyphen herausgelöst werden, um die Auswirkung auf die Ladegeschwindigkeit gering zu halten. Da Urdu-Text viel vertikalen Platz benötigt, verbessert außerdem ein großzügiger **line-height von etwa 2,0 bis 2,5** die Lesbarkeit.

### 3-3. RTL-Mobildesign: Auch das Hamburger-Menü gehört an den rechten Rand

In Pakistan erfolgt der Internetzugang überwiegend über Smartphones, und **ein Mobile-First-Design** ist eine absolute Voraussetzung. Die mobile Darstellung im RTL-Layout unterscheidet sich in Details von LTR-Websites, etwa bei der Position des Hamburger-Menüs (am rechten Rand ist natürlich) und der Scrollrichtung. Prüfen Sie die Funktion daher unbedingt auf dem Smartphone.

Gestalterisch sind einfache, übersichtliche Layouts beliebt. Bei Urdu-Inhalten, die oft viel Text enthalten, ist es wichtig, für ausreichend Abstand zu sorgen (bei RTL vor allem auf der rechten Seite) und die Lesbarkeit zu erhöhen. Aus Sicht der islamischen Kultur sollten Sie außerdem bei der **Auswahl von Personenfotos** sehr sorgfältig vorgehen und vor allem Bilder meiden, auf denen Frauen viel Haut zeigen.

---

## 4. Kontaktwege und Nutzung sozialer Medien

### 4-1. WhatsApp Business, YouTube und Facebook: die drei wichtigsten Werkzeuge in Pakistan

In Pakistan laufen die meisten geschäftlichen Anfragen und Verhandlungen über **WhatsApp**. Die direkte Weiterleitung zu WhatsApp erzielt eine deutlich höhere Conversion-Rate als ein E-Mail-Formular.

- **WhatsApp Business:** ein unverzichtbares Werkzeug. Platzieren Sie auf der Kontaktseite an gut sichtbarer Stelle einen Button mit direktem Link zu WhatsApp Business (`https://wa.me/Landesvorwahl+Telefonnummer`). Die Landesvorwahl von Pakistan ist **+92**.
- **YouTube:** die Videoplattform mit der größten Reichweite in Pakistan (über 55,9 Millionen Nutzer). Es ist wirkungsvoll, Produkterklärungen und Markenvideos auf YouTube zu veröffentlichen und in die Website einzubetten.
- **Facebook:** das zweitgrößte soziale Netzwerk in Pakistan (über 49,4 Millionen Nutzer). Ein Link zur offiziellen Facebook-Seite des Unternehmens stärkt das Vertrauen der Nutzer vor Ort.

### 4-2. Mobile First und Schrift-Subsetting: auf die Telekommunikationslage in Pakistan eingehen

Pakistan ist eine Mobile-First-Gesellschaft, und die große Mehrheit der Nutzer geht nur mit dem Smartphone ins Internet, ohne PC. Responsive Design ist Pflicht.

Da die Verbindungsgeschwindigkeit in vielen Regionen instabil ist, ist eine schlanke Seite besonders wichtig. Komprimieren Sie Bilder im WebP-Format und laden Sie alle Bilder, die nicht im sichtbaren Bereich benötigt werden, verzögert (Lazy Load). Wenn Sie eine Urdu-Schrift selbst hosten, verhindern Sie Layoutverschiebungen während des Ladens der Schrift, indem Sie das Subsetting der Schriftdatei mit der Einstellung `font-display: swap;` kombinieren.

---

## So machen Sie eine Urdu-Website international und mehrsprachig

Um eine Urdu-Website international und mehrsprachig zu machen, trennen Sie die URLs von denen der englischen Version und passen Schreibrichtung, Zahlendarstellung und Zollhinweise an das jeweilige Land an (Stand: November 2026).

1. **URL von der englischen Version trennen**: Die Verfassung Pakistans bestimmt Urdu zur Landessprache und lässt bis zur Vorbereitung der Umstellung auch den englischen amtlichen Gebrauch zu. Google empfiehlt, die URLs je Sprache zu trennen und mit hreflang (Attribut zur Kennzeichnung von Seiten je Sprache) anzugeben. Auch den Titel schreiben Sie in derselben Sprache und Schrift wie den Text.
2. **Seiten je Land festlegen**: Urdu steht auch in der Achten Anlage der indischen Verfassung. Wenn sich Inhalte je Land unterscheiden, verwenden Sie `ur-PK` für Pakistan und `ur-IN` für Indien und halten zusätzlich `ur` für Nutzer bereit, deren Region sich nicht bestimmen lässt.
3. **Die Richtung im HTML festlegen**: Das W3C (Organisation für Webstandards) empfiehlt, die Richtung nicht per CSS, sondern mit dem `dir`-Attribut anzugeben und Abstände und Textausrichtung mit `start` und `end` zu schreiben. Englische Produktnamen und Telefonnummern setzen Sie in ein Element mit `dir="ltr"`; Logos und Fotos werden nicht gespiegelt. Prüfen Sie auch die RTL-Unterstützung (von rechts nach links) von Themes und Plugins.
4. **Zahlen je Land prüfen**: Als für diesen Artikel 1234567 indische Rupien mit Node.js 24 angezeigt wurden, ergab `ur-PK` „₹1,234,567.00“ und `ur-IN` „₹ ۱۲٬۳۴٬۵۶۷٫۰۰“. Sowohl die Form der Ziffern als auch die Tausendertrennung ändern sich. Auch die Ziffern bei Datumsangaben ändern sich.
5. **Käufer zum Zoll informieren**: Laut DHL Pakistan benötigen private Empfänger unter anderem eine Kopie eines Ausweises (CNIC), und der Name muss mit dem Frachtbrief übereinstimmen. Laut JETRO fallen neben Zöllen auch Umsatzsteuer und weitere Abgaben an, und es gibt Einfuhrverbote und beschränkte Waren.

Wer Website-Erstellung und internationale Kundengewinnung zusammenführen möchte, findet Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Pakistan gehört allerdings nicht zu den unterstützten Verkaufsländern.

---

## FAQ

**Q. Sollte man für den Verkauf nach Pakistan eine Urdu- oder eine englische Website bereitstellen?**

A. Wenn Sie Geschäftskunden suchen, empfehlen wir, mit Englisch zu beginnen; wenn Sie an Endverbraucher verkaufen, sollten Sie sowohl Urdu als auch Englisch bereitstellen. Wenn Sie beides anbieten, stellen Sie Original und Übersetzung nicht nebeneinander auf einer Seite dar, sondern trennen Sie die URLs und übersetzen Sie bis zum Haupttext. Google bestimmt die Sprache nämlich anhand der angezeigten Inhalte der Seite und nicht anhand des lang-Attributs oder der URL. Prüfen Sie vor dem Verkaufsstart auch, ob das verwendete E-Commerce-Tool den Verkauf nach Pakistan unterstützt.

---

## 5. Fazit und Erkenntnisse

### Checkliste für eine erfolgreiche Urdu-Website

- Ist `<html lang="ur" dir="rtl">` gesetzt und das RTL-Layout auf die gesamte Seite angewendet?
- Ist eine Urdu-fähige Schrift (z. B. Noto Nastaliq Urdu) selbst gehostet angegeben und der line-height großzügig eingestellt?
- Ist das gesamte Seitenlayout, einschließlich Navigation, Abständen und Icons, für RTL gespiegelt?
- Wurde auf die islamische Kultur Rücksicht genommen (Bildauswahl, Formulierungen)?
- Sind das hreflang-Tag (`hreflang="ur"`) und die Google Search Console eingerichtet?
- Ist ein Button mit direktem Link zu WhatsApp Business an gut sichtbarer Stelle platziert?

Die Umsetzung eines RTL-Layouts erfordert eine grundlegend andere Konzeption als bei LTR-Websites und setzt fundiertes technisches Wissen voraus.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Constitution of Pakistan (Article 251) - Constitute](https://www.constituteproject.org/constitution/Pakistan_2018?lang=en)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Influencing your title links in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [RTL Guidelines - Firefox Source Docs (Mozilla)](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [Bidirectionality - Codex (Wikimedia)](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html)
- [cldr-json: Urdu (India) numbers, version 47 - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json/cldr-numbers-full/main/ur-IN)
- [Importing a Parcel in Pakistan? - DHL Pakistan](https://www.dhl.com/discover/en-pk/logistics-advice/import-export-advice/importing-a-parcel-in-pakistan-)
- [Handelskontrollsystem | Pakistan - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [Zollsystem | Pakistan - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
