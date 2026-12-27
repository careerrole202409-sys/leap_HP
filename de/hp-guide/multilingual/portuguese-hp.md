---
layout: hp-guide-post.njk
title: "Portugiesische Website erstellen: Der komplette Leitfaden mit allen Besonderheiten"
description: "Unterschiede zwischen Brasilien (PT-BR) und Portugal (PT-PT) verstehen und mit WhatsApp, LGPD und Pix-Zahlung im portugiesischsprachigen Markt erfolgreich sein: die wichtigsten Punkte im Überblick."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pt.svg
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

### Wie die Verwechslung von brasilianischem und europäischem Portugiesisch zum Scheitern führt

„Wir haben unsere Website auf Portugiesisch erstellt, aber bei den Nutzern vor Ort kommt sie überhaupt nicht an“: Dieser Fall ist alles andere als selten.

Der Hauptgrund ist die **Verwechslung von brasilianischem Portugiesisch (PT-BR) und europäischem Portugiesisch (PT-PT)** sowie vor allem das **mangelnde Verständnis für die Social-Media-Kultur und den Kommunikationsstil** auf dem brasilianischen Markt. Auch wenn es sich um dieselbe Sprache „Portugiesisch“ handelt, unterscheiden sich Brasilien und Portugal deutlich in Wortschatz, Rechtschreibung, Grammatik und Nutzerverhalten. Eine Website, die den Ton nicht trifft, verliert das Vertrauen der Nutzer im Handumdrehen.

Dieser Leitfaden erklärt umfassend die technischen, gestalterischen und kulturellen Punkte, die für den Erfolg im portugiesischsprachigen Markt unverzichtbar sind.

---

## 1. Digitales Umfeld und lokale Regeln verstehen

### 1-1. Sprachvariante wählen: brasilianisches (PT-BR) und europäisches Portugiesisch (PT-PT) richtig einsetzen

Portugiesisch sprechen weltweit rund 260 Millionen Menschen. Je nach Hauptverbreitungsgebiet unterscheidet man vor allem zwischen dem **brasilianischen Portugiesisch (Português do Brasil / PT-BR)** und dem **europäischen Portugiesisch (Português Europeu / PT-PT)**. Die Unterschiede sind nicht so groß wie zwischen Japanisch und Chinesisch, doch wer die falsche Zielgruppe anspricht, erzeugt den Eindruck einer fremden Sprache.

- **Brasilianisches Portugiesisch (PT-BR):** Mit Abstand die meisten Sprecher (rund 220 Millionen). Bevorzugt werden lockere, zugängliche Formulierungen. Als Anrede ist „você“ üblich, auch die Rechtschreibung weicht teilweise von der portugiesischen ab (z. B. „fato“, in PT-PT „facto“).
- **Europäisches Portugiesisch (PT-PT):** Wird neben Portugal selbst auch in afrikanischen Ländern wie Mosambik, Angola und Kap Verde verwendet. Bevorzugt wird ein förmlicher Stil, die Anrede mit „tu“ ist ebenfalls weit verbreitet. Außerdem müssen die digitalen Vorschriften der EU (DSGVO) beachtet werden.

**Achtung:** Automatische Übersetzungstools geben häufig brasilianisches Portugiesisch aus. Auf einer Website für Portugal wirkt das besonders unnatürlich. Auch innerhalb Brasiliens unterscheidet sich der gewünschte Stil stark: Förmliche Branchen (Recht, Finanzen, Medizin) verlangen einen anderen Ton als lockere Branchen (E-Commerce, Gastronomie, Unterhaltung). Lassen Sie die Texte in jedem Fall von Muttersprachlern prüfen.

### 1-2. Zeichensalat vermeiden: Akzentbuchstaben korrekt darstellen

Portugiesisch verwendet das lateinische Alphabet, sodass es nicht wie bei Japanisch oder Chinesisch zu Problemen mit Spezialschriften kommt. Dennoch werden die für das Portugiesische typischen **Buchstaben mit Akzentzeichen (Sonderzeichen)** häufig nicht korrekt angezeigt.

Im Portugiesischen kommen häufig folgende Sonderzeichen vor.

```
ã / õ (Nasalvokale), á / é / í / ó / ú (Akut), â / ê / ô (Zirkumflex), à (Gravis), ç (Cedille)
```

Die häufigste Ursache für fehlerhafte Zeichen ist die **fehlende Angabe der Zeichenkodierung** in der HTML-Datei. Tragen Sie unbedingt `<meta charset="UTF-8">` im `<head>` des HTML-Dokuments ein.

Setzen Sie außerdem das `lang`-Attribut passend zur Zielgruppe: `lang="pt-BR"` für Brasilien und `lang="pt-PT"` für Portugal.

### 1-3. Recht und Lizenzen: DSGVO für Portugal und LGPD für Brasilien

Portugal ist EU-Mitglied. Websites, die sich an Nutzer in Portugal (und im EU-Raum) richten, sind daher gesetzlich zur Einhaltung der **DSGVO (Datenschutz-Grundverordnung, englisch GDPR)** verpflichtet.

Bei Verstößen gegen die DSGVO kann ein Bußgeld von bis zu 4 % des weltweiten Jahresumsatzes oder 20 Millionen Euro verhängt werden, je nachdem, welcher Betrag höher ist.

- **Cookie-Einwilligungsbanner:** Ein Banner, das die Einwilligung der Besucher zur Verwendung von Cookies ausdrücklich einholt, ist Pflicht.
- **Datenschutzerklärung:** Sie benötigen eine Seite mit Datenschutzerklärung, die Art, Zweck und Speicherdauer der erhobenen Daten sowie eine eventuelle Weitergabe an Dritte nennt.
- **Einstellungen für Google Analytics und Co.:** Analysetools wie Google Analytics müssen DSGVO-konform konfiguriert werden (z. B. IP-Anonymisierung).

**Hinweis für Brasilien:** Auch in Brasilien gilt mit der **LGPD (Lei Geral de Proteção de Dados)** ein Gesetz, das der DSGVO entspricht. Wer brasilianische Nutzer anspricht, muss den Datenschutz ebenfalls entsprechend umsetzen.

---

## 2. Inhalte und SEO, die vor Ort überzeugen

### 2-1. Lokalisierte Inhalte erstellen: In Brasilien herzlich, in Portugal förmlich

Brasilianische Nutzer erwarten von einer Website vor allem **Nahbarkeit, Wärme und Menschlichkeit**. Ein freundlicher, dialogorientierter Ton kommt besser an als eine steife Unternehmensseite. Portugiesische Nutzer bevorzugen dagegen tendenziell einen ruhigeren, förmlicheren Ausdruck.

- **Für Brasilien:** Sprechen Sie die Nutzer aktiv in der ersten und zweiten Person an und stellen Sie das Gefühl „für Sie gemacht“ in den Vordergrund. Gesichter von Mitarbeitenden und Videobotschaften stärken das Vertrauen.
- **Für Portugal und die EU:** Objektive Vertrauenssignale wie Referenzen, Zertifizierungen und Auszeichnungen sind wichtig. Besonders wirksam ist ein klarer Hinweis auf Datenschutzerklärung und Sicherheit.
- **Für beide:** Wer „Garantie“, „Rückgabe“ und „Support“ klar darstellt, senkt die Hürde für Kauf oder Vertragsabschluss.

### 2-2. Suchmaschinenoptimierung (SEO): hreflang für pt-BR und pt-PT einrichten

In Brasilien und in Portugal hat **Google** einen überwältigenden Marktanteil (jeweils über 95 %). Deshalb sind die Standardmethoden der Google-SEO wirksam, doch für das Portugiesische gibt es einige Besonderheiten.

- **Regionale Unterschiede bei Keywords:** Für dasselbe Produkt oder dieselbe Dienstleistung können in Brasilien und Portugal unterschiedliche Suchbegriffe verwendet werden (z. B. „celular“ (Brasilien) gegenüber „telemóvel“ (Portugal) = Smartphone). Optimieren Sie für die Keywords der Zielregion.
- **hreflang-Attribut einrichten:** Wenn Sie getrennte Seiten für Brasilien und Portugal anbieten, müssen `hreflang="pt-BR"` und `hreflang="pt-PT"` korrekt gesetzt sein. Sonst zeigt Google in den Regionen möglicherweise die falschen Seiten an.
- **Lokale SEO:** Für Ladengeschäfte und Dienstleistungen vor Ort in Brasilien ist ein Eintrag im Google Unternehmensprofil besonders wirksam.

### 2-3. Soziale Netzwerke: Instagram, WhatsApp und YouTube als Einstieg nutzen

Brasilien gehört bei der Social-Media-Nutzung weltweit zur Spitzengruppe. Besonders **Instagram, WhatsApp und YouTube** sind extrem verbreitet, und viele Nutzer beginnen ihren Weg eher über diese Plattformen als über eine Website.

- **Instagram:** Brasilien ist eines der größten Instagram-Länder der Welt. Wenn Sie den Instagram-Feed in Ihre Website einbetten oder Instagram und Website verknüpfen, stärken Sie die Markenkonsistenz und das Engagement.
- **WhatsApp:** WhatsApp wird im geschäftlichen Umfeld sehr intensiv genutzt. Ein Button „Jetzt per WhatsApp beraten lassen“ verbessert die Conversion unmittelbar. Auch automatische Antworten über die WhatsApp Business API sind sinnvoll.
- **YouTube:** Brasilien liegt bei der YouTube-Nutzung weltweit auf Spitzenniveau. Eingebettete Produktvorstellungen und Tutorials auf der Website senken voraussichtlich die Absprungrate und verlängern die Verweildauer.

---

## 3. Design und Schriften für portugiesische Websites: die richtige Wahl

### 3-1. Wirkung von Farben und kulturelle Bedeutung: die richtigen Farben für Brasilien und Portugal

Farben tragen kulturelle Botschaften. Brasilien und Portugal empfinden Farben leicht unterschiedlich.

- **Grün und Gelb (Green / Yellow):** Die Farben der brasilianischen Flagge stehen für eine starke nationale Identität. Für Kampagnen und Feste in Brasilien (Karneval, Juni-Feste usw.) sind sie wirkungsvoll.
- **Blau (Blue):** In Brasilien wie in Portugal beliebt als Symbol für Vertrauen und Aufrichtigkeit. Besonders geeignet für Websites aus den Bereichen Finanzen, Medizin und Technologie.
- **Rot (Red):** Steht für Leidenschaft und Energie und eignet sich für Aktionen und CTA-Buttons. In Brasilien kann Rot jedoch politische Assoziationen (die Farbe bestimmter Parteien) wecken, achten Sie also auf den Kontext.
- **Violett (Purple):** In Brasilien gilt Violett als Farbe, die an „Trauer“ erinnert. Außerhalb von Trauerkontexten sollten Sie es besser nicht großflächig einsetzen.

### 3-2. Empfohlene Schriften und Schriftgrößen: Einstellungen mit Latin-Extended-Unterstützung

Da Portugiesisch lateinische Buchstaben verwendet, gibt es grundsätzlich keine Probleme mit Spezialschriften wie bei Japanisch oder Chinesisch. Weil jedoch Buchstaben mit Akzenten (ã, ç, ê usw.) vorkommen, sollten Sie prüfen, ob die gewählte Schrift diese Glyphen (Zeichenformen) korrekt unterstützt.

Die meisten gängigen Webfonts unterstützen die Sonderzeichen des Portugiesischen. Zur Sicherheit empfiehlt sich eine Schrift mit der Teilmenge **Latin Extended**.

```
font-family: "Inter", "Lato", "Open Sans", "Roboto", sans-serif;
```

Als Schriftgröße gilt der Standard der alphabetischen Schriftkulturen von **16px**. Mit einem Zeilenabstand (line-height) von 1,6 bis 1,8 für den Fließtext wird das Layout gut lesbar.

### 3-3. Layout und Informationsdichte: brasilianische Lebendigkeit und portugiesische Ruhe

Im brasilianischen Webdesign sind leuchtende Farbkombinationen und mutige Bildwelten beliebt. In den letzten Jahren wird es jedoch stark von globalen Designtrends beeinflusst, und auch modernes, aufgeräumtes Design findet breite Akzeptanz.

- **Warme Personenfotos:** Bevorzugt werden inklusive Bilder mit Menschen unterschiedlicher Herkunft und Altersgruppen. Brasilien ist ein Vielvölkerstaat, und Fotos, die einseitig eine Bevölkerungsgruppe zeigen, können dem Markenimage schaden.
- **Klare CTA-Buttons:** Brasilianische Nutzer sind stark handlungsorientiert und reagieren tendenziell gut auf Buttons, die zu konkreten Aktionen auffordern, etwa „Jetzt kaufen“, „Kostenlos testen“ oder „Per WhatsApp beraten lassen“.
- **Für Portugal:** Bevorzugt werden ein ruhigerer Ton und Stil (schlichtes, elegantes Design). Verzichten Sie auf übermäßige Animationen und auffällige Farben und orientieren Sie sich am europäischen Minimalismus.

---

## 4. Kontakt und Einsatz sozialer Netzwerke

### 4-1. Kontaktwege, die zur Conversion führen: Nutzerführung rund um WhatsApp und Instagram-DM

Brasilianische Nutzer bevorzugen deutlich **Kommunikationswege mit sofortiger Reaktion** statt E-Mail-Formularen. Vor allem WhatsApp ist mit einer Verbreitung von nahezu 100 % der vertrauenswürdigste Kanal für geschäftliche Anfragen.

- **WhatsApp-Button:** Ein schwebender Button (dauerhaft unten rechts im Bildschirm) mit „Per WhatsApp beraten lassen“ ist auf brasilianischen Websites nahezu Standard. Gestalten Sie ihn so, dass mit einem Klick der Chat geöffnet wird.
- **Anbindung an Instagram-DM:** Brasilianische Nutzer stellen geschäftliche Anfragen auch per Instagram-DM. Verknüpfen Sie Website und Instagram-Konto und setzen Sie einen Link, der zur DM führt.
- **Für Portugal und die EU:** E-Mail-Formulare und Kontaktformulare sind nach wie vor üblich. Es ist jedoch zwingend ein Kontrollkästchen für die Einwilligung zum Umgang mit personenbezogenen Daten gemäß DSGVO erforderlich.

### 4-2. Mobile Nutzer berücksichtigen: Maßnahmen für langsame Verbindungen und brasilianische Zahlungsmittel

In Brasilien ist die mobile Internetnutzung extrem hoch, und das Smartphone ist das wichtigste Gerät zum Surfen. Vor allem bei niedrigen und mittleren Einkommen nutzen viele das Internet ausschließlich über das Smartphone, ohne PC. Ein Mobile-first-Design ist daher zwingend.

Außerdem sind die Unterschiede in der Netzabdeckung zwischen den Regionen groß: In ländlichen Gebieten sowie im Norden und Nordosten sind viele Nutzer mit langsamen Verbindungen unterwegs. Stellen Sie die Ladegeschwindigkeit an die erste Stelle und beachten Sie Folgendes.

- **Core Web Vitals optimieren:** Gute Werte bei den CWV-Kennzahlen von Google (Stand November 2026: LCP, INP und CLS) wirken sich auch direkt auf das Google-Ranking im brasilianischen Markt aus.
- **Bilder optimieren:** Setzen Sie konsequent auf das WebP-Format, Lazy Loading und passende Auflösungen.
- **Zahlungsmittel unterstützen (bei Online-Shops):** In Brasilien sind das Sofortzahlungssystem „Pix“ und der Bankzahlschein „Boleto“ weit verbreitet. Die Unterstützung von Zahlungsmitteln neben der Kreditkarte wirkt sich direkt auf die Conversion-Rate aus.

---

## Eine portugiesische Website international und mehrsprachig gestalten

Wenn Sie mit einer portugiesischen Website international verkaufen und sie mehrsprachig gestalten, trennen Sie die Seiten für Brasilien und Portugal und passen Schreibweise, Zahlung und Steuern an das jeweilige Land an (Stand: November 2026).

1. **Allgemeine Seite**: Google empfiehlt, auch eine allgemeine URL für Nutzer bereitzuhalten, deren Region sich nicht bestimmen lässt (hreflang `pt`).
2. **Sprachumschaltung**: Schreiben Sie sie in Worten, etwa „Português (Brasil)“. Das W3C weist darauf hin, dass Flaggen keine Sprache darstellen.
3. **Preise und Anzeigebreite**: Zeigen Sie die Preise in Real und Euro an. Laut CLDR (Unicode-Formatdaten nach Region) lauten die Formate „R$ 1.234,56“ und „1234,56 €“. Übersetzte Texte sind oft länger als englische, planen Sie die Buttons daher breiter.
4. **Zahlungsmittel**: Mit einem japanischen Stripe-Konto können Sie das portugiesische MB WAY nutzen, Pix und Multibanco jedoch nicht. In Brasilien sind auch Ratenzahlungen üblich.
5. **Eingabefelder und Einfuhrbedingungen**: Sehen Sie im brasilianischen Adressformular Felder für CEP (Postleitzahl) und bairro (Stadtteil) vor. Auf dem Frachtbrief ist die CPF des Empfängers (Steuernummer; bei Ausländern ohne CPF die Reisepassnummer) erforderlich, und für manche Warengruppen ist eine vorherige Genehmigung nötig.
6. **Steuern in Brasilien**: Die Einfuhrsteuer bis 3.000 US-Dollar beträgt 60 % der Summe aus Ware, Versand und Versicherung. Bei Websites, die im Programm Remessa Conforme der Bundessteuerbehörde zertifiziert sind, fallen bis 50 US-Dollar 0 % an, darüber 60 % abzüglich 30 US-Dollar. Hinzu kommt die ICMS (Steuer auf Waren- und Dienstleistungsverkehr).
7. **Steuern in Portugal**: In der EU wird bei Fernverkäufen an Privatpersonen für Sendungen bis 150 Euro grundsätzlich ein Zoll von 3 Euro je Artikel (z. B. Waren derselben Zolltarifklassifizierung) erhoben (bis 1. Juli 2028). Seit dem 1. November kommt unabhängig vom Wert zudem eine Gebühr von 2 Euro je Artikel hinzu. Dazu fällt Mehrwertsteuer an.

Leap, das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt, zählt Brasilien zu den wichtigsten unterstützten Ländern, Portugal jedoch nicht. Unterstützte Währungen sind US-Dollar, Euro und japanischer Yen.

## FAQ

**Q. Kann ich mit einer einzigen portugiesischen Website sowohl in Brasilien als auch in Portugal verkaufen?**

A. Der Verkauf ist möglich, doch empfehlen wir getrennte Seiten. Neben der Wortwahl unterscheiden sich auch Währung (Real und Euro), Zahlungsmittel und Steuerhinweise. Erstellen Sie zuerst die Seite für Ihr Hauptland und ergänzen Sie für das andere Land eine Seite mit angepasster Sprache, angepassten Preisen, Versandkosten und Steuerhinweisen.

---

## 5. Fazit und Erkenntnisse

### Checkliste für eine erfolgreiche portugiesische Website

- Haben Sie klar unterschieden, ob die Zielgruppe „Brasilien (PT-BR)“ oder „Portugal und EU (PT-PT)“ ist, und Wortschatz, Stil und Ausdrucksweise entsprechend angepasst?
- Ist im HTML `charset="UTF-8"` gesetzt, sodass Sonderzeichen wie ã, ç und ê korrekt angezeigt werden?
- Ist das `hreflang`-Attribut korrekt gesetzt, sodass Google die Seiten für Brasilien und Portugal richtig unterscheiden kann?
- Haben Sie für Websites in Portugal und der EU ein DSGVO-konformes Cookie-Einwilligungsbanner und eine Datenschutzerklärung eingerichtet (für Brasilien nach LGPD)?
- Haben Sie für Brasilien einen schwebenden WhatsApp-Button eingerichtet, der Anfragen in Echtzeit ermöglicht?
- Ist die Website Mobile-first gestaltet und so schlank, dass sie auch bei langsamen Verbindungen angenehm lädt?

Wer all das selbst bewältigen will, braucht breites Fachwissen in Sprache, Kultur und Recht.

Leap ist das Tool für grenzüberschreitenden E-Commerce, bei dem die KI auch die Kundengewinnung übernimmt. Ein einfacher Chat genügt, um einen mehrsprachigen Onlineshop mit mehreren Währungen zu erstellen und die internationale Kundengewinnung voranzutreiben – von SEO bis zum E-Mail-Newsletter.

## Quellen

- [Lokalisierte Versionen Ihrer Seiten - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Indicating the language of a link destination - W3C (Englisch)](https://www.w3.org/International/questions/qa-link-lang)
- [CLDR numbers (Portugiesisch, Brasilien) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt/numbers.json)
- [CLDR numbers (Portugiesisch, Portugal) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt-PT/numbers.json)
- [PIX-Zahlungen - Stripe-Dokumentation](https://docs.stripe.com/payments/pix?locale=ja-JP)
- [Zahlungen mit Multibanco - Stripe-Dokumentation](https://docs.stripe.com/payments/multibanco?locale=ja-JP)
- [MB-WAY-Zahlungen - Stripe-Dokumentation](https://docs.stripe.com/payments/mb-way?locale=ja-JP)
- [Überblick und Hinweise zum grenzüberschreitenden E-Commerce in Brasilien: Export nach Brasilien - JETRO (Japanisch)](https://www.jetro.go.jp/world/qa/SP-241201.html)
- [Quanto vou pagar de impostos? - Receita Federal (brasilianische Bundessteuerbehörde, Portugiesisch)](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/remessas-postal-e-expressa/preciso-pagar-impostos-nas-compras-internacionais/quanto-pagarei-de-imposto)
- [Fim da 'taxa das blusinhas' para compras até US$ 50 agora é lei - Câmara dos Deputados (brasilianisches Abgeordnetenhaus, Portugiesisch)](https://camara.leg.br/noticias/1304183-fim-da-taxa-das-blusinhas-para-compras-ate-us-50-agora-e-lei)
- [EU Customs Reform - European Commission (Englisch)](https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en)
- [Ensuring fairness and safety: €3 customs duty for low-value parcels - European Commission (Englisch)](https://commission.europa.eu/news-and-media/news/ensuring-fairness-and-safety-eur3-customs-duty-low-value-parcels-2026-06-29_en)
- [The temporary EUR 3 customs duty and the Union handling fee: Guidance for Member States and Trade - European Commission (PDF) (Englisch)](https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Customs%20Guidance%20on%20EUR%203%20customs%20duty.pdf)
- [Interaction to Next Paint becomes a Core Web Vital on March 12 - web.dev (Englisch)](https://web.dev/blog/inp-cwv-march-12)
