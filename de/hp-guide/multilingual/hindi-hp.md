---
layout: hp-guide-post.njk
title: "Hindi-Website erstellen: Worauf es ankommt – der vollständige Leitfaden"
description: "Von der Devanagari-Schrift über mobiles SEO bis zu WhatsApp: Die wichtigsten technischen, gestalterischen und kulturellen Punkte, mit denen Sie auf dem indischen Markt Erfolg haben."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/in.svg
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

### Die besonderen Hürden von Devanagari-Schrift und mobiler Nutzung

„Wir haben eine Hindi-Website gebaut, aber sie kommt bei indischen Nutzern überhaupt nicht an“ – das ist kein Einzelfall.

Der Hauptgrund: Die Website wurde erstellt, ohne **Zeichenkodierung, Schriftdarstellung, mobile Nutzungsgewohnheiten und den kulturellen Kontext Indiens** zu berücksichtigen.

Hindi verwendet mit Devanagari ein eigenes Schriftsystem und erfordert eine völlig andere typografische Behandlung als Englisch. Hinzu kommt: Über 70 % der Internetnutzer in Indien greifen per Smartphone zu. Mobile Optimierung ist deshalb Pflicht.

Dieser Leitfaden erklärt umfassend, welche technischen, gestalterischen und kulturellen Punkte auf dem indischen Markt entscheidend sind.

---

## 1. Devanagari-Schrift und grundlegende Sucheinstellungen

### 1-1. Schreibweise: Unicode und Devanagari richtig einsetzen

Hindi wird in **Devanagari (Devanagari script)** geschrieben. Es ist ein völlig anderes Schriftsystem als das lateinische Alphabet, und für die korrekte Verwendung im Web sind einige wichtige Grundlagen nötig.

- **Immer Unicode verwenden:** Der Unicode-Bereich für Hindi ist U+0900 bis U+097F. Früher verbreitete Legacy-Schriften wie „Kruti Dev“, „Shusha“ oder „Chanakya“ sind im Web kaum kompatibel und führen zu fehlerhaften Zeichen und dazu, dass Suchmaschinen den Text nicht erkennen. Verwalten Sie sämtlichen Text in Unicode (UTF-8).
- **Dateien als UTF-8 speichern:** Stellen Sie die Kodierung der HTML-Dateien auf UTF-8 ein und geben Sie im HTTP-Header ausdrücklich `Content-Type: text/html; charset=utf-8` an, um fehlerhafte Zeichen zu vermeiden.
- **HTML-Sprachattribut setzen:** Mit `<html lang="hi">` behandeln Browser und Screenreader den Inhalt korrekt als Hindi (Google bestimmt die Sprache nicht anhand des lang-Attributs, sondern anhand des sichtbaren Seiteninhalts. Stand: November 2026).

**Hinweis:** Wenn Sie nur mit einem Übersetzungstool ins Hindi übertragen, wirken regionale Redewendungen und Höflichkeitsnuancen oft unnatürlich. Wir empfehlen dringend, den Text abschließend von indischen Muttersprachlern prüfen zu lassen.

### 1-2. Schriftwahl: Veraltete Schriften vermeiden und Ligaturen korrekt darstellen

Devanagari ist ein Schriftsystem, in dem sich Konsonanten und Vokale zu komplexen „Ligaturen“ (Konjunkten) verbinden. Bei falscher Schriftwahl verbinden sich die Zeichen nicht richtig, und der Text erscheint verzerrt.

Legen Sie für die Website unbedingt eine Webschrift mit Devanagari-Unterstützung fest. **„Noto Sans Devanagari“** von Google unterstützt Unicode vollständig und stellt alle Ligaturen korrekt dar. Sie gilt derzeit als die am meisten empfohlene Webstandardschrift. Sie ist kostenlos über Google Fonts verfügbar; auch wenn Nutzer die Schrift nicht installiert haben, lädt der Browser sie automatisch herunter und zeigt sie an.

```
font-family: 'Noto Sans Devanagari', 'Hind', sans-serif;
```

Das sollten Sie vermeiden

- Legacy-Schriften wie Kruti Dev oder Shusha im Web verwenden (Kopieren, Einfügen und Suche funktionieren nicht richtig. Stand: November 2026)
- Schriften für Japanisch oder Englisch unverändert auf Hindi-Text anwenden (die Zeichen erscheinen als Kästchen (□) oder in falscher Form)

### 1-3. Technische Einstellungen für die Suche: hreflang, URLs und Sprachsuche

In Indien hat Google einen Anteil von rund 98 % am Suchmaschinenmarkt, sodass Google-SEO zugleich SEO für den indischen Markt ist. Hindi-Inhalte haben jedoch andere technische Anforderungen als englische.

- **hreflang-Attribut setzen:** Wenn Sie sowohl eine englische als auch eine Hindi-Version haben, setzen Sie `<link rel="alternate" hreflang="hi" href="...">`. So kann Google genau entscheiden, welche Seite es Nutzern welcher Sprache anzeigt.
- **URL-Gestaltung:** Hindi-Zeichen in Devanagari direkt in der URL zu verwenden (z. B. `/मोबाइल-फोन`) ist technisch möglich, wird beim Teilen von Links aber kodiert und schwer lesbar. Aus Gründen der besseren Verwaltbarkeit sind Slugs in lateinischer Schrift wie `/mobile-phone-hindi` die praktikablere Wahl.
- **Sprachsuche:** In Indien wächst die Sprachsuche um 270 % pro Jahr, und auch Sprachanfragen auf Hindi nehmen stark zu. Wer umgangssprachliche, gesprächsnahe Suchbegriffe natürlich in die Inhalte einbindet, gewinnt mehr Besucher über die Sprachsuche.

---

## 2. Inhalte und SEO-Maßnahmen, die vor Ort geschätzt werden

### 2-1. Lokalisierte Inhalte: Vertrauensbeweise, die indische Nutzer erwarten

Indische Nutzer verlangen von Websites starke Vertrauensbeweise. Da sie Betrugsseiten gegenüber sehr wachsam sind, sollten Sie die folgenden Vertrauenssignale an auffälliger Stelle platzieren.

- **Unternehmensangaben:** Indische Adresse, Telefonnummer, Gründungsjahr und GST-Nummer (Goods and Services Tax, die Steuernummer für Unternehmen in Indien) ausführlich anzugeben, belegt, dass es sich um ein real existierendes Unternehmen handelt.
- **Auszeichnungen und Zertifizierungen zeigen:** Falls Sie ISO-Zertifizierungen oder Branchenauszeichnungen haben, platzieren Sie die Logos deutlich oben auf der Seite oder im Footer.
- **Erfolge in Zahlen:** Konkrete Zahlen wie „○○ Unternehmen im Einsatz“, „seit ○○ Jahren am Markt“ oder „○○ % Kundenzufriedenheit“ stärken die Glaubwürdigkeit.
- **Kundenbewertungen veröffentlichen:** Indische Nutzer richten sich vor einem Kauf oder einer Anfrage stark nach Bewertungen und Empfehlungen. Google-Bewertungen und echte Kundenstimmen steigern die Abschlussquote.

### 2-2. Suchmaschinenoptimierung (SEO): mobiles SEO für über 70 % Smartphone-Nutzer

Über 70 % der Internetnutzer in Indien greifen per Smartphone auf das Web zu. Gerade die Hindi-Nutzergruppe (einschließlich neuer Nutzer in Kleinstädten und ländlichen Regionen) surft fast ausschließlich mit dem Smartphone. Mobile Unterstützung ist kein „Nice-to-have“, sondern Pflicht.

- **Responsives Design:** Setzen Sie ein responsives Design ein, dessen Layout sich automatisch an die Bildschirmgröße anpasst.
- **Optimierung der Ladezeit:** In Indien ist die Verbindungsgeschwindigkeit in vielen Regionen instabil, und bei langen Ladezeiten springen Nutzer sofort ab. Komprimieren Sie Bilder im WebP-Format und streben Sie an, dass der sichtbare Bereich innerhalb von 3 Sekunden erscheint.
- **Leicht antippbare Oberfläche:** Planen Sie Schaltflächen von mindestens 44 × 44 px ein, damit sie sich gut mit dem Finger bedienen lassen.

Google nutzt den „Mobile-First-Index“ und bestimmt das Suchranking anhand der mobilen Version einer Seite. Mobile Optimierung wirkt sich daher auch beim SEO direkt positiv aus.

### 2-3. Meta-Tags und strukturierte Daten: Korrekte Darstellung in Hindi-Suchergebnissen

In Indien, wo Google den Suchmaschinenmarkt dominiert, gibt es keine besonderen Beschränkungen wie in China. Für die Optimierung von Hindi-Inhalten in der Google-Suche sind aber die folgenden Punkte wichtig.

- **Meta-Tags auf Hindi:** Wenn Sie den `<title>`-Tag und `<meta name="description">` auf Hindi (in Devanagari) verfassen, verbessert sich die Darstellung in den Hindi-Suchergebnissen.
- **Strukturierte Daten (Schema.org) nutzen:** Wenn Sie für Unternehmensangaben, Produkte, FAQs usw. strukturierte Daten nach Schema.org hinterlegen, werden diese leichter in den Rich Results von Google angezeigt.
- **Registrierung in der Google Search Console:** Reichen Sie die Sitemaps der Hindi- und der englischen Version ein und prüfen Sie regelmäßig den Indexierungsstatus.

---

## 3. Design und Schriften für Hindi-Websites: Was richtig ist

### 3-1. Wirkung von Farben und kulturelle Bedeutung: Die richtigen Farben für Indien

Farben haben in der indischen Kultur eine tiefe Bedeutung. Verstehen Sie beim Design einer Hindi-Website die kulturelle Bedeutung der folgenden Farben, bevor Sie die Farbwahl treffen.

- **Safran (Orange):** Eine der heiligsten Farben und ein Symbol für Indien. Sie steht für „Reinheit“, „Mut“ und „Hoffnung“ und findet sich auch in der Nationalflagge. Geeignet, wenn Sie einen positiven Eindruck vermitteln möchten.
- **Grün (Green):** Symbolisiert „Wohlstand“, „Natur“ und „Wachstum“. Besonders passend für Unternehmen aus Landwirtschaft, Natur und Gesundheit.
- **Rot (Red):** Steht für „Energie“, „Leidenschaft“ und „Feiern“ und wird bei Hochzeits- und Festtagsseiten am häufigsten verwendet. Auch für CTA-Buttons wirksam.
- **Weiß (White):** In Indien kann Weiß mit „Trauer“ assoziiert werden. Als Hintergrundfarbe ist es unproblematisch, auf Seiten zu Feiern und Festen sollten Sie es aber nicht übermäßig einsetzen.

### 3-2. Empfohlene Schriften und Schriftgrößen: Lesbarkeit der Devanagari-Schrift

Devanagari ist komplexer aufgebaut als das lateinische Alphabet und hat eine charakteristische Buchstabenform mit einer „Shirorekha“ (horizontale Linie) am oberen Rand. Ohne passende Schriftgröße und passenden Zeilenabstand überlagern sich die Zeichen und sind schwer zu lesen.

Für Devanagari-Text empfehlen wir eine **größere Schriftgröße (16 px bis 18 px oder mehr)** und einen **größeren Zeilenabstand (line-height: etwa 1,8 bis 2,0)** als bei englischem Text. Wenn oberhalb der Zeichen „Matras“ (Vokalzeichen) stehen, wirken Zeilen bei zu engem Abstand übereinander gelagert.

```
font-family: 'Noto Sans Devanagari', 'Hind', sans-serif;
font-size: 16px;
line-height: 1.9;
```

Auch **„Hind“** ist eine hochwertige Webschrift für Hindi, die über Google Fonts verfügbar ist. Als Fallback zusammen mit Noto Sans Devanagari eingetragen, sind Sie auf der sicheren Seite.

### 3-3. Layout und Informationsdichte: Mobile-First und Flat Design in Indien

Beim Webdesign in Indien dominiert das „Mobile-First-Flat-Design“, das die Lesbarkeit auf dem Smartphone an die erste Stelle setzt.

Allerdings mögen indische Nutzer tendenziell viele Informationen und haben wenig Scheu davor, viel auf einmal geboten zu bekommen. Reichhaltige Inhalte vermitteln eher den Eindruck „Diese Website meint es mit dem Geschäft ernst“ als allzu schlichte. Zudem gibt es in Indien viele religiöse Feste und Feiertage; saisonale Inhalte zu Diwali (Lichterfest) oder Holi (Fest der Farben) erzielen eine hohe Interaktion. Achten Sie darauf, Ihre Aktualisierungen am lokalen Kalender auszurichten.

---

## 4. Kontaktwege und Nutzung sozialer Medien

### 4-1. Kontaktmöglichkeiten, die zu Conversions führen: WhatsApp und Click-to-Call

Im indischen Geschäftsalltag ist WhatsApp das zentrale Kommunikationsmittel. Da man Wege mit hoher Unmittelbarkeit gegenüber E-Mail-Formularen bevorzugt, sollten Sie die Wege zur Kontaktseite sorgfältig gestalten.

- **WhatsApp Business:** In Indien ist der geschäftliche Einsatz von WhatsApp sehr verbreitet. Wenn Sie auf der Kontaktseite die WhatsApp-Nummer der Ansprechperson oder einen QR-Code für WhatsApp Business angeben, sinkt die Hürde für Geschäftsgespräche deutlich.
- **Click-to-Call (Anruf per Tipp auf die Telefonnummer):** Da viele per Smartphone zugreifen, sollten Telefonnummern immer als Link im Format `<a href="tel:+91...">` hinterlegt sein.
- **Kontaktformular vereinfachen:** Je mehr Felder, desto höher die Abbruchrate. Beschränken Sie sich auf etwa drei Felder: Name, Telefonnummer und Nachricht.

### 4-2. Optimierung für mobile Nutzer: konsequent auf günstige Smartphones und langsame Verbindungen ausrichten

Viele Nutzer in Indien verwenden günstige Smartphones, und zur Zielgruppe können auch Nutzer in ländlichen Regionen mit instabiler Verbindung gehören. Schlanke Seiten sind daher nicht nur eine Frage des Komforts, sondern der Erreichbarkeit.

- **Bilder komprimieren und WebP einsetzen:** Mit WebP statt JPEG/PNG lässt sich die Dateigröße bei gleichbleibender Bildqualität deutlich verringern.
- **Lazy Loading umsetzen:** Mit dem Attribut `loading="lazy"` an Bildern werden Bilder außerhalb des Bildschirms erst geladen, wenn sie gebraucht werden, und die erste Darstellung wird schneller.
- **CDN (Content Delivery Network) nutzen:** Mit einem CDN, das Knoten in Indien betreibt, verbessert sich die Antwortzeit des Servers auch bei Zugriffen aus großer Entfernung.

---

## So machen Sie eine Hindi-Website international und mehrsprachig

Eine Hindi-Website machen Sie international und mehrsprachig, indem Sie sie zusammen mit einer englischen Version veröffentlichen und Sprache, Preise, Hinweise zu Zahlung und Zoll sowie Einwilligungstexte auf Indien abstimmen (Stand: November 2026).

1. **URL von der englischen Version trennen**: Kennzeichnen Sie mit hreflang (Angabe der Seiten je Sprache) Hindi als `hi-IN` und Englisch für Indien als `en-IN`. Setzen Sie außerdem Links zum Sprachwechsel.
2. **In Alltagssprache umsetzen**: Googles Unterlagen für Indien raten dazu, wissenschaftlich klingende Wort-für-Wort-Übersetzungen zu vermeiden, bis hin zu Fehlermeldungen alles zu übersetzen und – abgesehen von Markennamen u. Ä. – keine Schriftarten zu mischen. Bei den Suchbegriffen sollten Sie auch Hindi in lateinischer Schrift prüfen.
3. **Preise nach Lakh (100.000) gliedern**: Googles Unterlagen empfehlen englische Ziffern (0 bis 9) und die Stellengliederung nach Lakh (100.000). Als wir in diesem Beitrag 1234567 Rupien mit Node.js 24 formatieren ließen, ergab `ja-JP` „₹1,234,567.00“ und `hi-IN` „₹12,34,567.00“.
4. **Zahlung und Zoll erklären**: Googles Unterlagen empfehlen, UPI und Nachnahme anzubieten. In Stripe gehört Japan jedoch nicht zu den Ländern, in denen UPI akzeptiert werden kann. Auch bei der Einfuhr durch Privatpersonen per Kurier fallen Zölle usw. an, und ein Ausweisdokument wie ein Reisepass ist erforderlich. Prüfen Sie außerdem, welche Waren verboten oder eingeschränkt sind.
5. **Einwilligungstexte bereitstellen**: Das Datenschutzgesetz Digital Personal Data Protection Act gilt auch für Verarbeitungen im Ausland, die mit dem Angebot von Waren oder Dienstleistungen an Personen in Indien zusammenhängen. Für Hinweis und Einwilligungsanfrage muss eine Lesefassung in Englisch oder in einer Sprache der Achten Anlage (Eighth Schedule) der Verfassung (22 Sprachen, darunter Hindi) zur Wahl stehen. Die Regeln zum Hinweis wurden im November 2025 im Gazette of India verkündet und sollen 18 Monate nach der Verkündung in Kraft treten. Prüfen Sie den aktuellen Stand.

Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, unterstützt den Verkauf nach Indien. Als Zahlungsmittel stehen Kreditkarten (Visa, Mastercard) zur Verfügung, als Währungen US-Dollar, Euro und Japanischer Yen.

---

## FAQ

**Q. Welche Sprache sollte ich beim Verkauf nach Indien nach Hindi ergänzen?**

A. Wir empfehlen, zuerst eine englische Version bereitzustellen und danach die Sprachen zu ergänzen, die in den Regionen gesprochen werden, in denen Sie verkaufen möchten. Beim Zensus 2011 lag der Anteil der Menschen mit der jeweiligen Muttersprache bei Hindi bei 43,63 %, bei Bengalisch bei 8,03 %, bei Marathi bei 6,86 % und bei Telugu bei 6,70 %. Entscheiden Sie nicht allein nach der Größe des Anteils, sondern richten Sie sich nach den Regionen, aus denen viele Anfragen und Bestellungen kommen. Bei jeder ergänzten Sprache übersetzen Sie zuerst Startseite, Produkt- und Zahlungsseiten.

---

## 5. Fazit und Erkenntnisse

### Checkliste für eine erfolgreiche Hindi-Website

- Ist die Dateikodierung auf UTF-8 eingestellt und `<html lang="hi">` angegeben?
- Wurden Legacy-Schriften wie Kruti Dev vermieden und Webschriften wie Noto Sans Devanagari eingerichtet?
- Wird Devanagari mit mindestens 16 px Schriftgröße und mindestens 1,8 Zeilenabstand gut lesbar dargestellt?
- Funktionieren Darstellung und Bedienung auf dem Smartphone einwandfrei (Responsive, Button-Größe, Ladezeit)?
- Gibt es auf der Kontaktseite einen WhatsApp-Kontakt oder einen QR-Code?
- Sind bei paralleler Nutzung mit der englischen Version hreflang-Tags gesetzt und die Sitemaps in der Google Search Console eingereicht?

Alles davon im eigenen Haus umzusetzen, erfordert Fachwissen und technisches Know-how.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [App and website localization for Indian users (PDF) - Think with Google](https://thinkwithgoogle.com/_qs/documents/13326/App_and_website_localization_for_Indian_users.pdf)
- [cldr-json: Hindi numbers - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/main/cldr-json/cldr-numbers-full/main/hi)
- [UPI payments - Stripe Documentation](https://docs.stripe.com/payments/upi)
- [FAQ – Import of Gifts and Personal Imports through Courier (PDF) - Chennai Customs](https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf)
- [Trade Control System | India - JETRO](https://www.jetro.go.jp/world/asia/in/trade_02.html)
- [The Digital Personal Data Protection Act, 2023 (PDF) - Ministry of Electronics and IT, Government of India](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [Digital Personal Data Protection Rules, 2025, The Gazette of India (PDF) - Ministry of Electronics and IT, Government of India](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Census of India 2011, Language (Table C-16, PDF) - Office of the Registrar General, India](https://censusindia.gov.in/nada/index.php/catalog/42458/download/46089/C-16_25062018.pdf)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Why use the language attribute? - W3C](https://www.w3.org/International/questions/qa-lang-why)
- [Mangal font family - Microsoft Learn](https://learn.microsoft.com/en-us/typography/font-list/mangal)
