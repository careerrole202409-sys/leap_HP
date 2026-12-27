---
layout: hp-guide-post.njk
title: "Créer un site web en ourdou : points d'attention et guide complet"
description: "Mise en page RTL (de droite à gauche), réglage de la police nastaliq, réglementation de la PTA, usage de WhatsApp Business : les points clés pour réussir un site en ourdou destiné au marché pakistanais."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
date: 2026-06-09
topic: multilingual
topic_label: Site multilingue
locale: fr
tags: ['hp-guide']
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: "Équipe d'experts en développement international"
---

## 0. Introduction

### Mise en page RTL et culture islamique : les deux grands pièges d'un site en ourdou

Lorsqu'un site web en ourdou n'est pas du tout utilisé par les internautes pakistanais, la cause profonde est souvent passée inaperçue.

Le piège principal est **le sens de l'écriture**. L'ourdou repose sur l'alphabet arabe et se lit et s'écrit **de droite à gauche (RTL : Right to Left)**. Si l'on se contente de traduire en ourdou un site japonais ou anglais ordinaire, le flux du texte s'inverse et toute la mise en page s'effondre.

Par ailleurs, au Pakistan, où l'ourdou est surtout utilisé, WhatsApp et YouTube exercent une influence écrasante, et la prise en compte de la culture mobile et de la culture islamique locales conditionne directement la crédibilité d'un site.

Ce guide présente de façon exhaustive les points techniques, de design et culturels indispensables pour qu'un site en ourdou fonctionne correctement.

---

## 1. Comprendre l'environnement internet et les règles locales

### 1-1. Police nastaliq, UTF-8 et dir="rtl" : le trio de réglages indispensables

L'ourdou s'écrit dans la **police nastaliq (Nastaliq)**, une extension de l'alphabet arabe. Il partage des lettres avec l'arabe et le persan, mais il y ajoute des lettres qui lui sont propres (ٹ, ڈ, ڑ, ں, ہ, etc.), si bien qu'une police arabe ordinaire ne l'affiche pas correctement.

- **Indiquer impérativement l'encodage UTF-8 :** sans la balise `<meta charset="UTF-8">`, les caractères ourdous s'affichent de façon illisible.
- **Définir les attributs lang et dir :** avec `<html lang="ur" dir="rtl">`, le navigateur reconnaît correctement l'affichage RTL de l'ourdou.
- **Ne pas confondre avec l'arabe :** l'arabe (`lang="ar"`) et l'ourdou (`lang="ur"`) sont deux langues différentes. Utilisez l'attribut lang qui correspond au contenu.

**Attention :** la traduction automatique vers l'ourdou comporte de fréquentes erreurs de flexion grammaticale et de formules de politesse. Pour les formulations courtoises destinées aux entreprises en particulier, la relecture par un locuteur natif est indispensable.

### 1-2. Inversion de toute la mise en page RTL : changer seulement le texte ne suffit pas

Le problème technique le plus souvent négligé sur un site en ourdou est la mise en œuvre de la **mise en page RTL (de droite à gauche)**. Il ne suffit pas de changer le sens du texte : il faut inverser toute la structure de la page.

**Erreurs de mise en œuvre fréquentes :**

- `direction: rtl;` n'est appliqué qu'au texte, tandis que la navigation et les marges (padding/margin) ne sont pas inversées à gauche et à droite
- des icônes ou des flèches (→) conçues pour le LTR sont conservées telles quelles, et leur sens est inversé en RTL
- les champs de saisie des formulaires restent alignés à gauche, et le texte ourdou saisi déborde du côté droit

Le sens du texte se définit non pas en CSS mais par `dir="rtl"` sur l'élément `html`, et il faut aussi échanger le padding et le margin de gauche et de droite (situation en novembre 2026). Pour une méthode plus efficace, on recommande les propriétés logiques du CSS (comme `margin-inline-start`) ou la **bibliothèque RTLCSS**, qui bascule automatiquement entre LTR et RTL. Par ailleurs, les chaînes qui se lisent de gauche à droite, comme les numéros de téléphone, peuvent perdre leur ordre au milieu d'un texte RTL : placez-les dans un élément portant `dir="ltr"` (situation en novembre 2026).

### 1-3. Réglementation de la PTA et vitesse de connexion : un marché où l'internet touche environ 46 % de la population

Au Pakistan, la **PTA (Pakistan Telecommunication Authority)**, l'organisme chargé de réguler les télécommunications et les contenus, surveille les contenus web. Les contenus touchant aux valeurs de l'islam ou critiquant l'État peuvent faire l'objet d'une réglementation.

Par ailleurs, le taux de pénétration d'internet au Pakistan était d'environ 46 % en 2025, un pays encore en développement à cet égard, et **la vitesse de connexion est instable dans de nombreuses régions** : la vitesse d'affichage des pages influe donc directement sur le taux d'abandon.

**Mesures recommandées :** compressez les images au format WebP et chargez en différé (Lazy Load) le JavaScript inutile, c'est la base. Un serveur situé au Japon ou en Asie du Sud-Est convient, mais appuyez-vous sur un CDN rapide pour les accès depuis le Pakistan et optimisez la page pour que la partie visible sans défilement s'affiche vite. L'installation de SSL (HTTPS) est obligatoire.

---

## 2. Contenus appréciés localement et stratégie SEO

### 2-1. « Fiabilité » et « sincérité » : étoffer les informations sur l'entreprise selon les valeurs de l'islam

Les internautes pakistanais attendent fortement d'un site web de la « fiabilité » et de la « sincérité ». Compte tenu du contexte religieux et culturel, les points suivants sont particulièrement importants.

- **Informations détaillées sur l'entreprise :** indiquez l'adresse, le numéro de téléphone, le nom du responsable, etc., afin de montrer qu'il s'agit d'une « entreprise réelle ».
- **Respect de l'islam :** veillez à la certification halal (pour les produits alimentaires et pharmaceutiques) et à des formulations et des images qui ne heurtent pas les valeurs islamiques. Il faut éviter les photos très dénudées et les contenus religieusement sensibles.
- **Présentation des réalisations :** chiffrer le nombre d'utilisateurs ou de transactions renforce la confiance. Les avis et les témoignages d'utilisateurs sont par ailleurs très efficaces auprès des internautes pakistanais.

### 2-2. Forte hausse des recherches ourdoues de longue traîne : hreflang et usage de Google

Au Pakistan, Google est le moteur de recherche dominant, et **le SEO pour Google** est la base. Les recherches de longue traîne en ourdou ont connu ces dernières années une croissance rapide, et l'étoffement des contenus en ourdou est la clé pour attirer du trafic.

- **Recherche de mots-clés en ourdou :** traduire tels quels des mots-clés anglais ne suffit pas. Vérifiez avec un locuteur natif quels termes sont réellement utilisés dans les recherches au Pakistan.
- **Configuration de la balise hreflang :** sur les pages en ourdou, indiquez `<link rel="alternate" hreflang="ur">` pour transmettre correctement à Google la langue et la région ciblées.
- **Utilisation de Google Business Profile :** les recherches du type « near me » (près de chez moi) augmentent rapidement au Pakistan. En renseignant votre fiche en ourdou, vous améliorez nettement votre visibilité dans les recherches locales.

### 2-3. Le score LCP avant le domaine .pk : optimiser les Core Web Vitals

Au Pakistan, le domaine `.pk` renforce la proximité et la confiance auprès des utilisateurs locaux. Toutefois, un domaine `.com` international fonctionne sans problème.

Ce qui compte, c'est moins le domaine que la vitesse des pages. La vitesse moyenne des connexions mobiles au Pakistan est souvent inférieure à celle du Japon, et une optimisation axée sur les **Core Web Vitals (en particulier le LCP : Largest Contentful Paint)** est directement liée au classement dans les résultats de recherche. Nous vous conseillons d'enregistrer votre site dans Google Search Console et de vérifier régulièrement l'état d'indexation du site en ourdou.

---

## 3. Design et polices d'un site en ourdou : les bons choix

### 3-1. Vert, blanc et or dominent : la palette de couleurs de la culture pakistanaise et islamique

Les couleurs portent des messages importants dans la culture pakistanaise et islamique. Pour la conception d'un site en ourdou, il faut connaître la signification des couleurs suivantes.

- **Vert (Green) :** c'est la couleur la plus importante. Couleur emblématique de l'islam, elle figure aussi sur le drapeau pakistanais. Symbole de « foi », de « prospérité » et de « paix », elle est très appréciée comme couleur principale. Utilisez-la volontiers comme couleur d'accent d'un site d'entreprise.
- **Blanc (White) :** le blanc du drapeau pakistanais représente « la coexistence avec les minorités » ; c'est un symbole de propreté et de sincérité. Très utilisé comme couleur de fond, il n'a aucune connotation négative.
- **Or et jaune (Gold) :** appréciés comme symboles de noblesse et d'opulence. Associés au vert, ils donnent une impression de qualité.
- **Rouge et noir (Red / Black) :** utilisables comme couleurs d'emphase ou d'avertissement, mais un usage généralisé sur toute la page peut donner une impression de mauvais augure. Limitez-les à un usage ponctuel, par exemple pour les boutons d'appel à l'action (CTA).

### 3-2. Auto-héberger Noto Nastaliq Urdu : un interligne de 2,0 à 2,5 est indispensable

Pour afficher l'ourdou, il est indispensable de spécifier une police dédiée. Avec les polices par défaut pour le japonais ou l'anglais, les ligatures des caractères ourdous ne sont pas rendues correctement et les lettres s'affichent désunies.

Déclaration de police CSS recommandée :
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

« Noto Nastaliq Urdu » est une police open source développée par Google, que l'on peut auto-héberger (sur son propre serveur) comme police web. Les polices ourdoues ont tendance à être volumineuses : réalisez un **sous-ensemble (subsetting)** qui ne conserve que les glyphes utilisés, afin de limiter l'effet sur la vitesse d'affichage. De plus, comme le texte ourdou demande beaucoup d'espace vertical, un **interligne (line-height) de 2,0 à 2,5** environ, assez large, améliore la lisibilité.

### 3-3. Design mobile RTL : le menu hamburger se place aussi à l'extrémité droite

Au Pakistan, l'accès à internet se fait très majoritairement par smartphone, et **un design mobile first** est une condition absolue. L'affichage mobile en RTL diffère dans le détail de celui d'un site LTR, par exemple pour la position du menu hamburger (le bord droit est le plus naturel) ou le sens du défilement : vérifiez toujours le fonctionnement sur smartphone.

En matière de design, on apprécie les mises en page simples et lisibles. Pour des contenus en ourdou qui tendent à être riches en texte, il est important de ménager des marges suffisantes (principalement du côté droit, en RTL) pour renforcer la lisibilité. Du point de vue de la culture islamique, soyez aussi très prudent dans **le choix des photos de personnes** et évitez en particulier les images où des femmes sont très dénudées.

---

## 4. Contact et usage des réseaux sociaux

### 4-1. WhatsApp Business, YouTube et Facebook : les trois grands outils du Pakistan

Au Pakistan, la plupart des demandes et des négociations commerciales passent par **WhatsApp**. Un renvoi direct vers WhatsApp offre un taux de conversion nettement supérieur à celui d'un formulaire e-mail.

- **WhatsApp Business :** c'est un outil indispensable. Sur la page de contact, placez bien en évidence un bouton de lien direct vers WhatsApp Business (`https://wa.me/indicatif-pays+numéro-de-téléphone`). L'indicatif du Pakistan est le **+92**.
- **YouTube :** c'est la plateforme vidéo qui a la plus grande portée au Pakistan (plus de 55,9 millions d'utilisateurs). Il est efficace de publier sur YouTube des vidéos de présentation des produits et de la marque, puis de les intégrer au site.
- **Facebook :** c'est le deuxième réseau social du Pakistan (plus de 49,4 millions d'utilisateurs). Placer un lien vers la page Facebook officielle de l'entreprise renforce la confiance des utilisateurs locaux.

### 4-2. Mobile first et sous-ensemble de police : s'adapter à la situation des télécommunications au Pakistan

Le Pakistan est une société mobile first, et la grande majorité des utilisateurs accèdent à internet uniquement avec un smartphone, sans ordinateur. Le design adaptatif (responsive) est une condition obligatoire.

Comme la vitesse de connexion est instable dans de nombreuses régions, l'allègement des pages est particulièrement important. Compressez les images au format WebP et chargez en différé (Lazy Load) toutes les images autres que celles nécessaires à la partie visible sans défilement. Si vous auto-hébergez une police ourdoue, combiner le sous-ensemble du fichier de police et le réglage `font-display: swap;` permet d'éviter les décalages de mise en page pendant le chargement de la police.

---

## Comment rendre un site web en ourdou international et multilingue

Pour rendre un site web en ourdou international et multilingue, séparez les URL de celles de la version anglaise et adaptez au pays le sens de l'écriture, l'affichage des chiffres et les informations de dédouanement (situation en novembre 2026).

1. **Séparez l'URL de la version anglaise** : la Constitution du Pakistan fait de l'ourdou la langue nationale et autorise aussi l'usage officiel de l'anglais jusqu'à ce que la transition soit prête. Google recommande de séparer les URL par langue et de les indiquer avec hreflang (attribut qui désigne les pages par langue). Rédigez aussi le titre dans la même langue et la même écriture que le texte.
2. **Décidez des pages par pays** : l'ourdou figure aussi à la huitième annexe de la Constitution indienne. Si le contenu varie selon le pays, utilisez `ur-PK` pour le Pakistan et `ur-IN` pour l'Inde, et prévoyez aussi `ur` pour les personnes dont la région ne peut pas être déterminée.
3. **Indiquez le sens dans le HTML** : le W3C (organisme des standards du web) recommande d'indiquer le sens par l'attribut `dir` plutôt qu'en CSS, et d'écrire les marges et l'alignement du texte avec `start` et `end`. Placez les noms de produits en anglais et les numéros de téléphone dans un élément `dir="ltr"`, et n'inversez ni les logos ni les photos. Vérifiez aussi la prise en charge du RTL (de droite à gauche) par les thèmes et les extensions.
4. **Vérifiez les chiffres selon le pays** : en affichant 1234567 roupies indiennes avec Node.js 24 pour cet article, `ur-PK` a donné « ₹1,234,567.00 » et `ur-IN` « ₹ ۱۲٬۳۴٬۵۶۷٫۰۰ » : la forme des chiffres comme le séparateur de milliers changent. Les chiffres des dates changent aussi.
5. **Informez l'acheteur sur le dédouanement** : selon DHL Pakistan, les destinataires particuliers doivent fournir notamment une copie de leur pièce d'identité (CNIC), et leur nom doit correspondre à celui du bordereau. Selon le JETRO, outre les droits de douane, la taxe sur les ventes et d'autres taxes s'appliquent, et il existe des articles interdits ou restreints à l'importation.

Pour réunir création de site et acquisition de clients à l'international, il existe Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Toutefois, le Pakistan ne fait pas partie des pays où la vente est prise en charge.

---

## FAQ

**Q. Pour vendre au Pakistan, faut-il préparer un site en ourdou ou en anglais ?**

A. Si vous cherchez des clients entreprises, nous vous conseillons de commencer par l'anglais ; si vous vendez à des consommateurs, préparez à la fois l'ourdou et l'anglais. Lorsque vous préparez les deux, ne placez pas le texte d'origine et sa traduction sur une même page : séparez les URL et traduisez jusqu'au corps du texte. En effet, Google détermine la langue à partir du contenu affiché de la page, et non à partir de l'attribut lang ou de l'URL. Avant de commencer à vendre, vérifiez aussi que l'outil de e-commerce que vous utilisez prend en charge la vente vers le Pakistan.

---

## 5. Synthèse et enseignements

### Liste de contrôle pour réussir la création d'un site web en ourdou

- `<html lang="ur" dir="rtl">` est-il défini et la mise en page RTL appliquée à toute la page ?
- Une police compatible avec l'ourdou (Noto Nastaliq Urdu, etc.) est-elle indiquée en auto-hébergement, avec un interligne large ?
- Toute la mise en page, y compris la navigation, les marges et les icônes, a-t-elle été inversée pour le RTL ?
- A-t-on pris en compte la culture islamique (choix des images, formulations) ?
- La balise hreflang (`hreflang="ur"`) et Google Search Console sont-ils configurés ?
- Un bouton de lien direct vers WhatsApp Business est-il placé bien en évidence ?

La mise en œuvre d'une mise en page RTL exige une conception fondamentalement différente de celle d'un site LTR, ainsi que de solides connaissances techniques.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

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
- [Trade Control System | Pakistan - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [Customs Duty System | Pakistan - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
