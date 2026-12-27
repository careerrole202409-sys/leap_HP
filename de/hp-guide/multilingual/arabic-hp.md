---
layout: hp-guide-post.njk
title: "Arabische Website erstellen: Worauf es ankommt – der vollständige Leitfaden"
description: "Technik, Design und Kultur im Überblick: So bauen Sie eine Website, der man im arabischsprachigen Raum (Naher Osten und Nordafrika) vertraut – von RTL-Layout über Schriften und SEO bis zu Kontaktwegen."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/sa.svg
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

### Warum nur übersetzte Websites im arabischsprachigen Raum scheitern

Arabisch ist die Sprache eines riesigen Markts mit weltweit rund 300 Millionen Sprecherinnen und Sprechern, gilt aber in der Webentwicklung als eine der anspruchsvollsten Sprachen.

Der wichtigste Grund ist die besondere Schreibrichtung von rechts nach links, kurz **„RTL (Right-to-Left)“**. Wer den Text nur übersetzt, riskiert **zerstörte Layouts, auseinanderfallende Buchstaben und unbeabsichtigte Botschaften** – und damit einen erheblichen Schaden für das Markenimage.

Dieser Leitfaden erklärt ausführlich, worauf es bei Technik, Design und Kultur ankommt, um eine Website zu bauen, der man im arabischsprachigen Raum (Naher Osten und Nordafrika) vertraut.

---

## 1. Grundlagen der arabischen Darstellung

### 1-1. Die Wahl der Sprachvariante: Arabisch passend zur Zielregion einsetzen

Im Arabischen gibt es das **„Modern Standard Arabic (MSA)“**, das in offiziellen Zusammenhängen und auf Websites verwendet wird, und die in jedem Land eigenen „Dialekte (Ammiyya)“ der Alltagssprache.

- **Modern Standard Arabic:** Wird in Nachrichten, Wirtschaft, auf Websites und in Büchern verwendet. Da es im gesamten arabischen Raum verstanden wird, gilt für Websites die eiserne Regel, MSA zu verwenden.
- **Regionale Dialekte:** Sie unterscheiden sich stark zwischen Ägypten, den Golfstaaten und dem Maghreb. Auf Websites sollten sie vermieden werden, es sei denn, es handelt sich um eine besonders lockere B2C-Kampagnenseite.

**Hinweis:** Arabische Buchstaben werden verbunden geschrieben. Fügt man Leerzeichen zwischen Buchstaben ein oder bricht mitten im Wort unnatürlich um, wird der Text unverständlich. Außerdem müssen je nach Region „Hindi-Ziffern (östlich-arabische Ziffern)“ oder „westarabische Ziffern“ gewählt werden.

### 1-2. Gespiegeltes Layout: Die gesamte Website von rechts nach links umkehren

Die wichtigste technische Anforderung bei arabischen Websites ist das **„gespiegelte Layout (Mirroring)“**. Nicht nur der Text, sondern die gesamte Struktur der Website muss horizontal gespiegelt werden.

Elemente, die für RTL gespiegelt werden müssen:

- Position des Logos (wandert in der Regel nach oben rechts)
- Reihenfolge der Navigationsmenüs
- Position der Seitenleiste (von links nach rechts)
- Symbole mit Richtungsbezug (z. B. Pfeile für „vor“ und „zurück“)

Wichtig ist, im HTML-Tag `<html dir="rtl" lang="ar">` anzugeben und im CSS Abstände und Positionen nicht mit links und rechts, sondern mit `start` und `end` zu schreiben, damit sie sich an die Schreibrichtung anpassen (Stand: November 2026). Wird das versäumt, entsteht beim Nutzer der Eindruck, die Seite stamme von jemandem, der die Sprache weder lesen noch schreiben kann.

### 1-3. Schriften und Schriftgröße: Arabische Schrift gut lesbar machen

Arabische Schrift hat komplexe Rundungen, sodass Standard-Systemschriften oft schlecht lesbar sind. Außerdem wird der Text sehr schwer lesbar, wenn die **Schriftgröße nicht um etwa 2 bis 4 px größer als bei Englisch** eingestellt wird.

**Lösung:** Verwenden Sie moderne Webfonts wie Google Fonts. Mit einer Schrift, die im arabischen Raum beliebt ist, wirkt die Seite professionell.

```
font-family: "Tajawal", "Cairo", "Noto Sans Arabic", sans-serif;
```

Außerdem kennt das Arabische keine Kursivschrift. Heben Sie Stellen stattdessen durch Fettdruck oder Farbwechsel hervor und setzen Sie nicht erzwungen Kursivschrift ein.

---

## 2. Inhalte und SEO-Maßnahmen, die vor Ort geschätzt werden

### 2-1. Lokalisierte Inhalte erstellen: Vertrauenswürdige und überzeugende Informationen

Nutzerinnen und Nutzer im Nahen Osten und im arabischen Raum legen Wert auf „Niveau“ und „Aufrichtigkeit“ einer Marke. Außerdem ist große Rücksicht auf den religiösen und kulturellen Hintergrund unverzichtbar.

- **Bilder sorgfältig auswählen:** Zu viel nackte Haut (etwa Kleidung, die Schultern oder Knie zeigt) kann als sehr respektlos gelten. Bezüge zu Alkohol und Schweinefleisch sind tabu.
- **Gastfreundschaft zeigen:** In der arabischen Kultur zählt das „Willkommenheißen“. Eine höfliche Begrüßung zum Beispiel auf der Kontaktseite schafft Vertrauen.
- **Seriosität belegen:** Wirksam ist es, internationale Referenzen, fachliche Zertifizierungen und die Zusammenarbeit mit lokalen Partnern hervorzuheben.

### 2-2. Suchmaschinenoptimierung (SEO): Auf die wichtigen lokalen Dienste eingehen

Im arabischsprachigen Raum hat Google einen Marktanteil von etwa 90 % oder mehr, doch das Arabische bringt eigene SEO-Besonderheiten mit.

- **Wortformen bei Keywords:** Arabische Wörter verändern sich je nach Wortwurzel komplex. Bei der Keyword-Auswahl müssen mehrere Wortformen berücksichtigt werden, nach denen Nutzer suchen könnten.
- **Kalenderangabe:** Wenn der islamische Kalender (Hidschri) und der gregorianische Kalender nebeneinander angezeigt oder zur Auswahl angeboten werden, zeigt das Rücksicht auf die lokalen Gepflogenheiten.
- **Bedeutung sozialer Medien:** Besonders in den Golfstaaten (Saudi-Arabien, Vereinigte Arabische Emirate usw.) ist die Nutzung von X (Twitter), Snapchat und Instagram extrem hoch, und eine Anbindung daran trägt indirekt auch zum SEO bei.

### 2-3. Domain und Server wählen: Wie die physische Umgebung das Ranking beeinflusst

Bei einer breiten Zielgruppe genügt eine `.com`-Domain. Liegt der Schwerpunkt auf einem bestimmten Land (z. B. Saudi-Arabien `.sa` oder Vereinigte Arabische Emirate `.ae`), erhöht eine länderspezifische Domain Glaubwürdigkeit und SEO-Bewertung.

Auch der Serverstandort ist wichtig. In einigen Ländern des Nahen Ostens wird das Internet streng zensiert, aber nicht vollständig gesperrt wie in China. Wegen der großen Entfernung ist es jedoch zwingend, bei Auslieferung von einem japanischen Server ein CDN (z. B. Cloudflare) zu nutzen, um die Antwortzeiten vor Ort zu verkürzen.

---

## 3. Design und Schriften für arabische Websites: Was richtig ist

### 3-1. Wirkung und kulturelle Bedeutung von Farben: Die richtigen Farben für das Land

Machen Sie sich die kulturelle Bedeutung von Farben bewusst. Besonders die folgenden Farben haben im arabischen Raum eine starke Aussage.

- **Grün (Green):** Die heiligste und beliebteste Farbe. Sie steht für „Paradies“, „Islam“ und „Frieden“ und wird häufig für Logos und als Hauptfarbe verwendet.
- **Gold/Silber (Gold/Silver):** Symbole für „Reichtum“, „Erfolg“ und „Pracht“. Sie eignen sich gut, um einen hochwertigen Eindruck zu erzeugen.
- **Blau (Blue):** Steht für „Schutz“ und „Spiritualität“ und ist tendenziell beliebt.
- **Rot (Red):** Steht für Energie und Bewegung, weckt aber in manchen Zusammenhängen stark die Assoziation „Gefahr“, daher ist beim Einsatz Vorsicht geboten.

### 3-2. Empfohlene Schriften und Schriftgrößen: Einstellungen für bessere Lesbarkeit

Arabische Typografie ist nicht bloß Text, sondern hat einen stark künstlerischen Charakter. Allein die Schriftwahl entscheidet, ob die Website „traditionell und autoritär“ oder „modern und innovativ“ wirkt.

Für Unternehmenswebsites gibt eine moderne serifenlose Schrift auf Basis der **Kufi-Schrift** (z. B. Tajawal) einen klaren, professionellen Eindruck. Wer Tradition betont, ist mit Schriften der Naskh-Familie gut beraten.

Da arabische Buchstaben oben und unten „Punkte“ und „Zusatzzeichen“ tragen, muss der Zeilenabstand (`line-height`) etwa das 1,5-Fache des englischen Werts betragen, sonst überlappen sich die Zeichen und werden unlesbar.

### 3-3. Bildauswahl: Unhöfliche Gesten und Kleidung vermeiden

Bei Bildmaterial sind auch Haltung und Mimik von Personen zu beachten. Bilder, auf denen man etwa „mit der linken Hand die Hand schüttelt“ oder „die Fußsohle zeigt“, gelten im arabischen Raum als sehr respektlos.

Wir empfehlen, nach Möglichkeit Kleidung zu zeigen, die der lokalen Kultur vertraut ist, und Fotos, die die Lebensweise der Mehrheit widerspiegeln und den Menschen vor Ort Sicherheit vermitteln (oder zurückhaltende, abstrakte Fotos).

---

## 4. Kontaktwege und Nutzung sozialer Medien

### 4-1. Anlaufstellen und Social-Media-Anbindung, die zu Conversions führen: So gestalten Sie die richtigen Wege

In der Geschäftskommunikation im arabischsprachigen Raum gibt es Werkzeuge, die beliebter sind als E-Mail.

- **WhatsApp:** Im gesamten Nahen Osten und in Nordafrika de facto die Geschäftsinfrastruktur. Wenn der Kontaktbutton direkt zu WhatsApp führt (Click to Chat), steigt die Conversion-Rate deutlich.
- **Wert auf Telefon legen:** Im arabischsprachigen Raum ist die Kultur des persönlichen Gesprächs stark ausgeprägt. Wenn die Telefonnummer gut sichtbar ist und deutlich wird, dass Anrufe auf Arabisch beantwortet werden, ist das ein großer Vorteil.

### 4-2. Optimierung für mobile Nutzer: Auf die Smartphone-Gesellschaft eingehen

Im Nahen Osten gibt es sowohl Länder mit superschnellem 5G wie Saudi-Arabien und die Vereinigten Arabischen Emirate als auch Regionen mit instabilen Verbindungen wie Ägypten.

Um alle Nutzer zu erreichen, muss die mobile Optimierung konsequent sein: unnötige schwere Skripte entfernen und leichte Seiten gestalten. Besonders die RTL-Umstellung (Links-rechts-Spiegelung) per JavaScript ist rechenintensiv, daher empfiehlt sich ein Aufbau, bei dem die Spiegelung möglichst strukturell per CSS (Flexbox oder Grid) erfolgt.

---

## So machen Sie eine arabische Website international und mehrsprachig

Um eine arabische Website international und mehrsprachig aufzustellen, vergeben Sie für jede Sprache eine eigene URL, bauen das Layout so, dass Sprachen mit beiden Schreibrichtungen mit demselben CSS dargestellt werden, und legen die Zahlenschreibweise je Land fest (Stand: November 2026).

1. **Für jede Sprache eine eigene URL verwenden**: Google empfiehlt, für jede Sprachversion eine eigene URL zu nutzen und diese mit hreflang (Angabe, mit der Suchmaschinen die Seiten der einzelnen Sprachen erkennen) auszuzeichnen. Vermeiden Sie automatische Weiterleitungen, die auf einer vermuteten Sprache beruhen, und setzen Sie stattdessen Links zu den anderen Sprachversionen.
2. **Das Layout mit einem einzigen CSS teilen**: Das W3C (Gremium für Webstandards) empfiehlt, die Schreibrichtung nicht per CSS, sondern mit dem HTML-Attribut `dir` anzugeben und Abstände und Positionen nicht mit links und rechts, sondern mit `start` und `end` zu schreiben. So muss das CSS bei einem Richtungswechsel nicht neu geschrieben werden.
3. **Eingebettete Zeichenfolgen umschließen**: Stehen in einem arabischen Satz englische Markennamen, Modellnummern oder URLs, kann die Reihenfolge durcheinandergeraten. Per Programm eingefügte Zeichenfolgen sollten in ein Element mit `<bdi>` oder `dir="auto"` gesetzt werden.
4. **Die Zahlenschreibweise je Land festlegen**: Beim Test in diesem Artikel mit `Intl.NumberFormat` in Node.js 24 und dem Wert 1234 wurde bei `ar-SA` (Saudi-Arabien) und `ar-EG` (Ägypten) „١٬٢٣٤“ und bei `ar-AE` (Vereinigte Arabische Emirate) „1,234“ angezeigt. Da die Standardschreibweise je nach Land abweicht, sollte sie passend zum Zielland innerhalb der Website einheitlich festgelegt werden.
5. **Für den Sprachwechsel keine Flaggen verwenden**: Flaggen stehen für Länder, nicht für Sprachen. Da viele Länder dieselbe Sprache sprechen, sollte die Sprache mit ihrem eigenen Namen wie „العربية“ angezeigt werden.

Eine Möglichkeit, Websiteerstellung und internationale Kundengewinnung gemeinsam voranzutreiben, ist Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Zu den von den E-Commerce-Funktionen von Leap unterstützten Ländern (22 wichtige Länder) gehören allerdings keine arabischen Staaten.

---

## FAQ

**Q. Sollte man beim Verkauf im arabischsprachigen Raum die Seiten nach Ländern trennen?**

A. Wenn sich Preise, Versand und Verkaufsbedingungen je nach Land unterscheiden, sollten Sie trennen; sind sie gleich, ist es realistisch, mit einer einzigen arabischen Seite ohne Länderangabe (hreflang `ar`) zu beginnen. Bei einer Trennung nach Ländern geben Sie zuerst die Sprache und dann das Land an, etwa `ar-SA` (Saudi-Arabien) oder `ar-AE` (Vereinigte Arabische Emirate), und lassen die Seiten aufeinander verweisen. Google empfiehlt, auch eine `ar`-Seite ohne Länderangabe für Personen bereitzuhalten, deren Region nicht bestimmt werden kann. Prüfen Sie vor dem Verkaufsstart auch, ob das verwendete E-Commerce-Tool den Verkauf in das jeweilige Land unterstützt.

---

## 5. Fazit und Erkenntnisse

### Checkliste für eine erfolgreiche arabische Website

- Wurde im HTML-Tag `dir="rtl"` gesetzt und das gesamte Layout gespiegelt?
- Wurde das Arabische korrekt in MSA (Modern Standard Arabic) übersetzt?
- Enthalten Bilder und Formulierungen keine kulturellen oder religiösen Tabus (nackte Haut, Alkohol usw.)?
- Wurde ein für Arabisch geeigneter Webfont verwendet und die Schriftgröße ausreichend groß gewählt?
- Wurde als Kontaktmöglichkeit ein Weg zu WhatsApp, dem vor Ort gängigen Kanal, eingerichtet?

Die RTL-Unterstützung für Arabisch erfordert bei der nachträglichen Anpassung einer bestehenden Website einen enormen Aufwand.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Localized Versions of your Pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=en)
- [Managing Multi-Regional and Multilingual Sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=en)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [Arabic & Persian Layout Requirements - W3C](https://www.w3.org/TR/alreq/)
- [cldr-numbers-full - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/main/cldr-json/cldr-numbers-full/main)
- [Indicating the language of a link destination - W3C](https://www.w3.org/International/questions/qa-link-lang)
- [Using select to link to localized content - W3C](https://www.w3.org/International/questions/qa-navigation-select)
