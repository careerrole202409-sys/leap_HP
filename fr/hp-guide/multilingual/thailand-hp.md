---
layout: hp-guide-post.njk
title: "Créer un site web en thaï : le guide complet des points d'attention"
description: "Interlignage de l'écriture thaïe, lèse-majesté et conformité à la PDPA, usage de LINE Official Account, culture des couleurs des jours de la semaine : les points clés techniques, de design et culturels pour réussir sur le marché thaïlandais."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg
date: 2026-06-09
topic: multilingual
topic_label: Multilinguisme
locale: fr
tags: ['hp-guide']
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en développement international
---

## 0. Introduction

### Écriture thaïe, sensibilité culturelle, environnement mobile : trois difficultés qui s'additionnent

Il n'est pas rare qu'un site web en thaï, une fois publié, ne touche pas du tout les utilisateurs locaux.

La raison tient à trois particularités de la Thaïlande : **son système d'écriture, sa sensibilité culturelle et ses usages mobiles**. Le thaï repose sur une structure de caractères fondamentalement différente de celle du japonais ou de l'anglais. Si la police et les retours à la ligne sont mal gérés, cela provoque des problèmes sérieux : **« caractères déformés », « texte difficile à lire », « manque de crédibilité »**.

Ce guide passe en revue, de façon exhaustive, les points techniques, de design et culturels indispensables pour réussir sur le marché thaïlandais.

---

## 1. Comprendre l'environnement internet et les règles locales

### 1-1. Pas d'espaces, signes tonals, registres de politesse : trois particularités du thaï

Le thaï utilise l'écriture thaïe (อักษรไทย), un alphabet propre composé de 44 consonnes, 15 voyelles et 4 signes tonals. Ses caractéristiques n'ont rien de commun avec le japonais ou le chinois et demandent une attention particulière sur plusieurs points.

- **Pas d'espaces entre les mots :** le thaï n'utilise pas d'espaces pour séparer les mots comme l'anglais. Le texte s'écrit en continu, sans espaces, et le navigateur détermine seul les points de retour à la ligne. Avec une configuration CSS inadaptée, les phrases se coupent à des endroits peu naturels.
- **Voyelles et signes tonals placés au-dessus et au-dessous :** les caractères thaïs superposent voyelles et signes tonals au-dessus et au-dessous des consonnes. Si l'interligne (line-height) est trop serré, ces signes empiètent sur les caractères de la ligne voisine et deviennent illisibles.
- **Contrôle de la qualité de la traduction :** les outils de traduction automatique produisent souvent des niveaux de politesse et des tournures professionnelles peu naturels. Le thaï possède des terminaisons de phrase qui varient selon le degré de formalité (par exemple « ครับ/khrap » pour un locuteur masculin et « ค่ะ/kha » pour une locutrice). Pour un site officiel, une relecture par un locuteur natif est indispensable.

### 1-2. Loi sur la cybercriminalité et lèse-majesté : les points de vigilance

L'environnement internet thaïlandais ne connaît pas de contrôle aussi strict que celui de la Chine, et Google, YouTube, Facebook ou Instagram sont utilisables sans problème. Pour les contenus, en revanche, il faut être attentif à **la loi sur la cybercriminalité (Computer Crime Act)** et **au crime de lèse-majesté (Lèse-majesté)**, notamment sur les points suivants.

**Contenus interdits :**

- Publier des contenus qui critiquent ou insultent la famille royale thaïlandaise (le roi et les membres de la famille royale) : cela expose à des sanctions pénales.
- Publier des positions ou des déclarations susceptibles de provoquer des clivages politiques.
- Orienter vers des services légalement réglementés en Thaïlande (certains jeux d'argent en ligne, par exemple).

Pour une entreprise japonaise qui crée un site professionnel ordinaire, cela pose très rarement problème. Lors de la rédaction des textes ou de contenus liés aux réseaux sociaux, nous recommandons néanmoins d'écarter ces risques en les faisant vérifier par un locuteur natif.

### 1-3. Conformité à la PDPA : bandeau de consentement aux cookies et politique de confidentialité en thaï

Si vous exploitez un service web ou un site e-commerce en Thaïlande, vous devez respecter **la loi sur la protection des données personnelles (PDPA : Personal Data Protection Act)**. Pleinement entrée en vigueur en juin 2022, elle est proche du RGPD européen et fixe des règles strictes pour la collecte, l'utilisation et la gestion des données personnelles.

Concrètement, si vous collectez des informations via un formulaire de contact ou d'inscription à une newsletter, vous devez **afficher une fenêtre de recueil du consentement (bandeau de cookies)** et présenter une politique de confidentialité.

**Solution :** mettez en place un bandeau de consentement aux cookies et rédigez impérativement la page de politique de confidentialité en thaï. Il faut aussi organiser un dispositif capable de gérer et de supprimer les données collectées.

---

## 2. Contenus et SEO appréciés localement

### 2-1. « Chaleur » et « fiabilité » : créer de la proximité avec un ton amical

Les utilisateurs thaïlandais attendent d'un site web de la « chaleur » et de la « fiabilité ». Ils préfèrent un site au **ton amical et accessible** à une impression froide et austère. Pour renforcer la confiance, intégrez les éléments suivants.

- **Coordonnées de l'entreprise :** indiquez clairement l'adresse, le numéro de téléphone et le nom d'un interlocuteur pour montrer qu'il s'agit d'une « entreprise réelle ». En Thaïlande, la possibilité de joindre directement l'entreprise est rassurante.
- **Avis clients et références :** les utilisateurs thaïlandais accordent beaucoup d'importance au bouche-à-oreille et aux évaluations de tiers. Placez des cas clients et des avis à un endroit bien visible.
- **Certifications, labels et distinctions :** afficher activement une certification ISO ou une adhésion à une organisation professionnelle renforce la confiance envers la marque.

### 2-2. Plus de 90 % de part de marché pour Google : mots-clés thaïs et SEO via LINE et les réseaux sociaux

En Thaïlande, Google domine presque entièrement le marché des moteurs de recherche (plus de 90 %), et une stratégie SEO classique orientée Google convient. Quelques précautions propres au thaï s'imposent toutefois.

- **Recherche de mots-clés thaïs :** comme le thaï s'écrit sans espaces entre les mots, l'unité d'une requête de recherche diffère de celle de l'anglais ou du japonais. Il est important de choisir les mots-clés réellement recherchés, du point de vue d'un locuteur natif.
- **SEO local :** les utilisateurs thaïlandais font beaucoup de recherches locales depuis leur smartphone (« restaurant à proximité », par exemple). L'inscription et l'optimisation de la fiche d'établissement Google sont particulièrement efficaces.
- **Trafic issu des réseaux sociaux :** Facebook et LINE apportent beaucoup de visites ; une stratégie de contenu qui relie les pages de réseaux sociaux au site web est donc efficace.

### 2-3. Utiliser un CDN et le domaine co.th : assurer la vitesse d'affichage depuis l'Asie du Sud-Est

Pour un site destiné à la Thaïlande, un hébergement sur un serveur japonais fonctionne sans problème. L'optimisation de la vitesse d'affichage reste cependant un enjeu important.

En Thaïlande, les accès se font surtout par le réseau mobile (4G/5G), mais le débit peut être instable en région. Nous recommandons d'améliorer la vitesse d'accès depuis l'Asie du Sud-Est grâce à un **CDN (Content Delivery Network, réseau de diffusion de contenu)**, à la compression des images et à leur conversion au format WebP. Pour le domaine, un `.com` international ou un `.co.th` (domaine national thaïlandais) renforce la confiance.

---

## 3. Design et polices : les bons choix pour un site thaï

### 3-1. Couleurs des jours de la semaine et sens culturel des couleurs : jaune, rouge, noir et bleu

Les couleurs ont une signification particulière dans la culture thaïlandaise. La Thaïlande connaît notamment la culture des **« couleurs des jours de la semaine »** : on a coutume de porter la couleur correspondant au jour de sa naissance. Il convient aussi de connaître le sens culturel des couleurs suivantes.

- **Jaune (or / jaune) :** la couleur la plus importante, symbole de la famille royale, du bouddhisme et du sacré. C'est aussi la couleur du lundi, et elle véhicule une image positive.
- **Rouge :** couleur du dimanche. Elle exprime l'énergie et la passion, mais peut évoquer des funérailles selon le contexte ; évitez donc de l'utiliser en excès.
- **Noir et bleu foncé (noir / sombre) :** fortement associés au deuil, ils peuvent être perçus comme « de mauvais augure », surtout par les personnes âgées. Mieux vaut éviter de les employer massivement sur un site professionnel.
- **Bleu :** couleur du vendredi, et également couleur emblématique de feu le roi Bhumibol. C'est une couleur familière aux Thaïlandais.

### 3-2. Polices thaïes Sarabun / Noto Sans Thai : un line-height d'au moins 1,8 est indispensable

Le choix de la police thaïe est essentiel en design web. Sans police adaptée, le texte s'affiche avec la police par défaut du système, ce qui donne un rendu grossier, voire des signes supérieurs et inférieurs tronqués.

Le thaï demande aussi un interligne plus large que l'anglais ou le japonais. Si le **line-height n'est pas d'au moins 1,8**, les voyelles et les signes tonals chevauchent les lignes du dessus et du dessous et deviennent illisibles.

Polices et interligne CSS recommandés :
```
font-family: "Sarabun", "Noto Sans Thai", "Prompt", sans-serif;
line-height: 1.8;
```

Google Fonts propose des polices compatibles avec le thaï, comme « Sarabun », « Prompt » et « Kanit » ; elles permettent un bel affichage du thaï.

### 3-3. Mobile uniquement et visuels dignes des réseaux sociaux : la clé du succès

L'usage d'internet en Thaïlande se fait d'abord **sur smartphone (mobile first)**. En 2024, le taux de pénétration d'internet mobile en Thaïlande est très élevé, et beaucoup d'utilisateurs naviguent, achètent et prennent contact uniquement depuis leur smartphone.

Côté design, on apprécie un flat design simple et lumineux, mais aussi **la force d'attraction des visuels**. Utilisez des bannières et des images de produits de haute qualité, et captez l'attention dès le premier écran. Les utilisateurs thaïlandais sont par ailleurs habitués aux interfaces des réseaux sociaux : une mise en page à défilement vertical et une navigation intuitive leur conviennent bien.

---

## 4. Contact et utilisation des réseaux sociaux

### 4-1. LINE Official Account et Facebook Messenger : les deux principaux canaux de contact en Thaïlande

Les utilisateurs thaïlandais préfèrent de loin les **outils de communication instantanés** à l'e-mail. Concevez vos canaux de contact en fonction des particularités du marché thaïlandais.

- **LINE (compte officiel) :** LINE est très répandu en Thaïlande (environ 80 % des utilisateurs de smartphone). Ouvrir un compte professionnel « LINE Official Account » et afficher son QR code sur le site est pratiquement obligatoire.
- **Facebook Messenger :** Facebook est lui aussi très utilisé en Thaïlande, et répondre aux demandes via Messenger est un atout important auprès des utilisateurs. Envisagez d'installer un plugin de chat relié à votre page Facebook.
- **Numéro de téléphone bien visible :** les utilisateurs thaïlandais ont aussi tendance à préférer le contact direct par téléphone. Affichez toujours un numéro de téléphone sur la page de contact.

### 4-2. Interface facile à toucher et affichage rapide : répondre aux exigences d'une société 100 % mobile

La Thaïlande est une société que l'on peut qualifier de **« mobile only »**, au-delà du « mobile first ». La plupart des utilisateurs recherchent des informations, achètent et communiquent uniquement depuis leur smartphone, sans ordinateur.

Le design responsive est une condition absolue, mais on attend davantage encore **des « boutons faciles à toucher », une « interface qui se parcourt entièrement par défilement » et un « affichage initial rapide »**. Compressez systématiquement les images et adoptez le format WebP pour que le site s'affiche vite même quand la connexion mobile est instable.

---

## Rendre un site web en thaï international et multilingue

Pour rendre un site web en thaï international et multilingue, séparez les URL par langue, reliez-les avec hreflang et adaptez les dates, les retours à la ligne et les paiements à la Thaïlande (à novembre 2026).

1. **Séparer les URL :** Google recommande une URL distincte pour chaque langue. La valeur hreflang est `th` pour la version thaïe et `ja` pour la version japonaise. `x-default` désigne la page destinée aux lecteurs pour lesquels aucune langue ne convient.
2. **Envisager aussi une version anglaise :** les recherches en Thaïlande se font surtout en thaï, mais l'anglais est aussi utilisé pour le tourisme et les affaires. Ne placez pas deux langues sur une même page.
3. **Choisir le domaine :** un domaine national comme `.co.th` est rattaché à un pays précis. Si vous ajoutez des langues, des sous-répertoires comme `example.com/th/` sont plus faciles à gérer.
4. **Harmoniser le calendrier :** dans le CLDR (les données régionales d'Unicode), le calendrier principal de la Thaïlande est le calendrier bouddhique. Lors d'un essai avec Node.js 24, `Intl.DateTimeFormat` avec `th-TH` a affiché l'année 2026 comme « 2569 », tandis que `th-TH-u-ca-gregory` a affiché l'année du calendrier grégorien.
5. **Vérifier les retours à la ligne :** en thaï, l'espace marque une coupure de groupe de mots et le retour à la ligne se fait aux limites des mots. Vérifiez que les noms de produits ne se coupent pas au milieu d'un mot.
6. **Vérifier les paiements :** en Thaïlande, on utilise PromptPay (virement par QR code), TrueMoney (portefeuille électronique), les cartes, etc. PromptPay de Stripe est destiné aux comptes thaïlandais (offre limitée aux États-Unis) et ne peut pas servir aux paiements transfrontaliers.
7. **Comparer aussi les places de marché :** en Thaïlande, Shopee et Lazada sont les principales places de marché e-commerce.

Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, ne compte pas la Thaïlande parmi ses principaux pays pris en charge (22 pays). C'est une option si vous élargissez votre activité à d'autres pays.

---

## FAQ

**Q. Si je vends en Thaïlande depuis un site web en thaï, les colis de faible valeur sont-ils aussi soumis aux droits de douane ?**

A. Oui, les colis de faible valeur sont aussi soumis aux droits de douane. Depuis le 1er janvier 2026, la Thaïlande a supprimé le régime d'exonération pour les petits envois par voie aérienne et postale, et des droits de douane s'appliquent à tous les produits importés dont la valeur imposable est d'au moins 1 baht. La TVA (taxe sur la valeur ajoutée) s'applique aussi, et certains produits, comme les boissons alcoolisées ou les appareils électriques, sont en plus soumis à des droits d'accises (à novembre 2026). Les taux de droits varient selon le type de produit : vérifiez-les avant de vendre et indiquez en thaï les frais à la charge de l'acheteur.

---

## 5. Synthèse et enseignements

### Liste de contrôle pour réussir la création d'un site web en thaï

- Avez-vous défini une police qui affiche correctement l'écriture thaïe (Sarabun ou Noto Sans Thai, par exemple) et un line-height d'au moins 1,8 ?
- Un locuteur natif a-t-il vérifié que vos contenus sur la royauté, la religion et la politique n'enfreignent ni la loi thaïlandaise sur la cybercriminalité ni le crime de lèse-majesté ?
- Avez-vous mis en place, pour la conformité à la PDPA, un bandeau de consentement aux cookies et une page de politique de confidentialité en thaï ?
- Avez-vous installé, comme moyens de contact, le QR code du compte officiel LINE et Facebook Messenger ?
- Le site est-il optimisé pour le mobile (responsive, interface facile à toucher, affichage rapide) ?

Tout prendre en charge en interne exige des compétences techniques et des connaissances spécialisées.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Versions localisées de vos pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=fr)
- [Gérer les sites multirégionaux et multilingues - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=fr)
- [Thai Script Resources - W3C](https://www.w3.org/International/sealreq/thai/)
- [CSS3 and International Text - W3C](https://www.w3.org/International/articles/css3-text/)
- [Calendar preference data (CLDR) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-core/supplemental/calendarPreferenceData.json)
- [Paiements PromptPay - Documentation Stripe](https://docs.stripe.com/payments/promptpay)
- [Régime douanier des petits envois : Thaïlande - JETRO](https://www.jetro.go.jp/world/qa/04A-051025.html)
