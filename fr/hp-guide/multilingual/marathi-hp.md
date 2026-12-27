---
layout: hp-guide-post.njk
title: "Créer un site web en marathi : points d'attention et guide complet"
description: "Écriture devanagari, paiement UPI, usage de WhatsApp, serveur à Bombay : les points essentiels pour toucher les internautes du Maharashtra, l'État de Bombay."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/in.svg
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

### Cap sur le Maharashtra, l'État de Bombay : conquérir la troisième langue de l'Inde

Le marathi est la langue officielle du Maharashtra, l'État où se trouve Bombay (Mumbai), la plus grande métropole économique de l'Inde. Avec environ 83 millions de locuteurs natifs, c'est la troisième langue du pays.

L'anglais est certes compris en Inde, mais avec la diffusion fulgurante des smartphones, le nombre de personnes qui utilisent Internet dans leur « langue maternelle locale » explose, surtout parmi les habitants des villes de province (Tier 2 et Tier 3).

Ce guide présente de façon exhaustive ce qu'il faut maîtriser pour conquérir les internautes du Maharashtra, dotés d'un fort pouvoir d'achat : la conception propre à l'écriture devanagari, la construction de la confiance au niveau local et les particularités indiennes en matière de mobile et de paiement.

---

## 1. Comprendre l'environnement Internet et les règles locales

### 1-1. Le piège de la traduction littérale et la culture Marathish : écrire en langage courant

Le marathi s'écrit, comme le hindi, avec l'**écriture devanagari (Devanagari)**.

- **Le piège de la traduction littérale (sanskritisation) :** les outils de traduction produisent souvent des mots rigides d'origine sanskrite qu'on n'emploie pas dans la vie quotidienne, ce qui donne aux utilisateurs locaux une impression « peu naturelle et mécanique ». Il est indispensable de faire retoucher le texte par un locuteur natif pour obtenir des « expressions naturelles du quotidien ».
- **Mélange avec l'anglais (Hinglish/Marathish) :** sur les sites indiens, il est courant de ne pas traduire de force en marathi les termes techniques et les noms de marque, mais de les laisser en anglais (alphabet latin) ou d'utiliser des mots forgés à partir de l'anglais.

### 1-2. Pas de restrictions et des opportunités, mais sans oublier le bouton de changement de langue

L'Inde ne connaît pas de censure d'Internet aussi forte que celle de la Chine, et Google, YouTube et Meta (Facebook, Instagram, WhatsApp) y sont utilisés à la plus grande échelle du monde.

**Les pièges techniques et d'interface à éviter :**

- Faire un site « uniquement » en marathi (les internautes indiens passent souvent de l'anglais à leur langue maternelle, et l'absence de bouton de changement de langue leur paraît peu pratique)
- Des formulaires complexes (comme ils n'aiment pas saisir de longs textes, c'est une cause importante d'abandon)

L'intégration de contenus Google ou de réseaux sociaux ne pose aucun problème. Les contenus utilisant des vidéos YouTube ont même tendance à être préférés à la lecture de texte.

### 1-3. Serveur dans la région de Bombay, domaine en .in recommandé

Le choix du serveur et du domaine a un effet direct sur la vitesse d'affichage et la fiabilité du site.

Si votre cible est le Maharashtra (donc l'Inde), le mieux est d'utiliser un serveur dans la **région « Bombay (Mumbai) »** d'AWS, de Google Cloud ou d'un autre fournisseur, ce qui permet d'obtenir une vitesse d'affichage remarquable. Pour le domaine, nous recommandons vivement d'obtenir un **`.in`** ou un **`.co.in`**, afin de montrer que vous exercez votre activité en Inde et de rassurer les internautes.

---

## 2. Contenus et SEO appréciés localement

### 2-1. Le paiement UPI et des coordonnées locales : les signaux de confiance les plus puissants

Les consommateurs indiens vérifient très sévèrement si « cette entreprise est vraiment digne de confiance ». Ils sont particulièrement prudents pour le paiement et la saisie de données personnelles.

- **Paiement UPI et paiement à la livraison (COD) :** pour une boutique en ligne ou un service, la prise en charge de l'« UPI (Unified Payments Interface) » via Google Pay ou PhonePe, ou la mention claire du « paiement à la livraison (Cash on Delivery) », influe directement sur la conversion.
- **Coordonnées locales :** afficher bien en vue l'adresse d'un bureau local au Maharashtra (par exemple à Bombay ou à Pune) et un numéro de téléphone joignable sur place est le plus grand gage de confiance.

### 2-2. Google à 99 % de part de marché : recherche vocale et SEO de longue traîne

En Inde, **Google** représente **environ 99 %** de la part de marché des moteurs de recherche.

- **Optimisation pour la recherche vocale (Voice Search) :** les internautes indiens qui utilisent les langues locales recourent beaucoup à la « recherche vocale » du smartphone plutôt qu'à la saisie. Il est très efficace d'inclure dans les titres, par exemple sur les pages de FAQ, des formulations (langage naturel) avec lesquelles les internautes poseraient leurs questions à l'oral.
- **SEO localisé :** cibler des mots-clés de longue traîne comprenant des noms de villes précis comme « Bombay » ou « Pune » permet de conquérir des clients potentiels.

### 2-3. Concilier contenus riches (vidéo) et Core Web Vitals

Les Indiens aiment les vidéos et les images riches, mais dès que l'on quitte les grandes villes comme Bombay, la qualité du réseau (en particulier la stabilité de la 4G/5G) devient inégale.

Même en adoptant une présentation riche, appliquez rigoureusement l'optimisation de la vitesse d'affichage recommandée par Google, par exemple images au format WebP, utilisation du cache du navigateur et chargement différé du JavaScript inutile, afin de respecter les indicateurs des Core Web Vitals (LCP, INP, CLS ; en novembre 2026).

---

## 3. Design et polices : les bonnes pratiques pour un site en marathi

### 3-1. Safran et éléments festifs : un design qui intègre la culture

Pour le design web en Inde, et en particulier au Maharashtra, il est important de respecter la culture et la sensibilité aux couleurs du lieu.

- **Safran (orange) et rouge :** dans le contexte de l'hindouisme et de l'histoire du Maharashtra, ce sont des couleurs très propices, symboles d'énergie. On les apprécie comme couleurs d'accent.
- **Éléments festifs :** lors des grandes fêtes locales comme Diwali ou Ganesh Chaturthi, intégrer un design festif aux bannières ou à certaines parties du site fait bondir l'engagement.

### 3-2. L'interligne de l'écriture devanagari est la question la plus importante

Dans le design web en marathi (écriture devanagari), **le réglage de la hauteur de ligne (Line Height) est le point technique le plus important**.

L'écriture devanagari place des signes vocaliques (matras) **au-dessus et au-dessous** de la lettre de base. Si l'on garde le même interligne (line-height) qu'en anglais, il se produit un grave défaut d'affichage : **les signes de la ligne du haut et ceux de la ligne du bas se chevauchent, et le texte devient illisible**. Prévoyez un interligne plus généreux que pour l'écriture latine (1,5 à 1,6 ou plus).

Police CSS et interligne recommandés :
```
font-family: 'Mukta', 'Noto Sans Devanagari', sans-serif;
line-height: 1.6;
```

« Mukta » est une police Google Fonts très populaire, développée en Inde, qui affiche joliment l'écriture devanagari et prend aussi en charge l'indonésien et l'anglais.

### 3-3. Une interface flexible qui anticipe l'expansion du texte

La mise en page doit être conçue en partant de l'**« expansion du texte (Text Expansion) »** qui survient lors de la traduction de l'anglais vers le marathi.

Le marathi occupe plus de largeur de caractères que l'anglais ; le texte des boutons ou des titres devient souvent environ 1,5 fois plus long qu'en anglais. Évitez les boutons à largeur fixe et les mises en page à hauteur rigide, et concevez une interface fluide (flexible) qui s'étend selon la quantité de texte.

---

## 4. Moyens de contact et utilisation des réseaux sociaux

### 4-1. WhatsApp et Click to Call : en Inde, les deux sont indispensables

La communication professionnelle en Inde est passée entièrement de l'e-mail au chat, et **WhatsApp** en est le centre.

- **Intégration de WhatsApp :** placer en bas à droite du site un bouton flottant « Nous contacter sur WhatsApp » est « indispensable » sur le marché indien. Le taux de conversion est nettement supérieur à celui des formulaires e-mail.
- **Click to Call (appel en un clic) :** les internautes indiens ont un fort besoin de « parler directement pour vérifier ». Sur la version mobile du site, placez donc bien en vue une fonction qui permet d'appeler en touchant le numéro de téléphone (lien `tel:`).

### 4-2. L'un des plus grands marchés « mobile first » du monde : concevoir en prenant Android comme référence

L'Inde est l'un des plus grands marchés « mobile first » du monde. Les accès depuis un ordinateur se limitent à certaines activités B2B, et pour un site B2C ou grand public, il faut s'attendre à ce que plus de 90 % des accès viennent de smartphones.

Concevez l'interface en prenant entièrement pour référence l'écran du smartphone (en particulier les appareils Android) et envisagez une navigation facile à utiliser d'un seul pouce (par exemple une barre de navigation en bas).

---

## Comment rendre un site en marathi international et multilingue

Pour rendre un site en marathi international et multilingue, on sépare les URL des versions en hindi (qui utilise la même écriture) et en anglais, et on adapte à l'Inde l'affichage des prix, le paiement, le dédouanement et l'étiquetage des produits (en novembre 2026).

1. **Séparer les URL par langue** : utilisez `mr` pour le marathi, `hi` pour le hindi et `en-IN` pour l'anglais destiné à l'Inde, et faites-les se référencer mutuellement avec hreflang (indication des versions par langue). Google détermine la langue d'après le contenu affiché et non d'après l'attribut lang ; il faut donc traduire non seulement le menu, mais aussi le corps du texte. Le titre s'écrit lui aussi dans la même langue et la même écriture que le corps.
2. **Harmoniser les chiffres des prix** : lorsque, dans cet article, on a transmis 1234567 roupies à Node.js 24, `hi-IN` a donné « ₹12,34,567.00 » et `mr-IN` a donné « ₹१,२३४,५६७.०० », avec des chiffres et des séparateurs de milliers différents. Les documents de Google pour l'Inde recommandent les chiffres anglais et le séparateur de chiffres en lakh (100 000).
3. **Vérifier les moyens de paiement** : la possibilité d'utiliser l'UPI se vérifie auprès de la société de paiement. Le Japon ne figure pas parmi les pays pris en charge pour l'UPI par Stripe.
4. **Informer l'acheteur sur les formalités de dédouanement** : selon les douanes indiennes, les importations de particuliers par courrier express sont elles aussi soumises aux droits de douane et autres taxes, et une pièce d'identité telle que l'Aadhaar ou le passeport est exigée. À usage commercial, l'IEC (code d'importateur-exportateur) est également obligatoire.
5. **Préparer l'étiquetage des produits importés** : selon la JETRO (Organisation japonaise du commerce extérieur), les emballages de vente au détail des produits importés doivent obligatoirement indiquer le nom de l'importateur, la quantité nette et le prix de vente maximum (MRP), entre autres. Depuis juillet 2026, les opérateurs de e-commerce sont aussi tenus de proposer une fonction permettant de rechercher et de trier les produits importés par pays d'origine. Vérifiez auprès d'un spécialiste si vous êtes concerné.

Si vous souhaitez avancer en même temps sur la création et l'acquisition de clients, il existe Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. L'Inde fait partie des pays de vente pris en charge, mais le paiement se fait par carte bancaire et les devises sont le dollar américain, l'euro et le yen.

---

## FAQ

**Q. Si je vends en Inde, dois-je créer d'abord le site en marathi ou en anglais ?**

A. Si vous vendez dans toute l'Inde, nous vous conseillons de créer d'abord la version anglaise, puis d'ajouter la version marathi lorsque vous voulez augmenter vos clients au Maharashtra. La version anglaise peut aussi servir aux lecteurs de pays autres que l'Inde. Pour la version marathi, en commençant par les pages produit les plus consultées, les informations sur la livraison et les retours et les textes de l'écran de paiement, vous limitez le volume à traduire.

---

## 5. Synthèse et enseignements

### Liste de contrôle pour réussir un site en marathi

- Avez-vous défini un « interligne (line-height) » adapté pour que les signes situés au-dessus et au-dessous des lettres devanagari ne se chevauchent pas ?
- L'interface est-elle assez flexible pour supporter l'expansion du texte propre au marathi ?
- Existe-t-il un « sélecteur de langue » entre l'anglais et le marathi pour que les utilisateurs choisissent la langue qu'ils préfèrent ?
- Avez-vous installé un « bouton WhatsApp » ou un « lien d'appel » qui abaisse la barrière pour vous contacter ?
- L'UPI fait-il partie des moyens de paiement, ou des éléments de confiance locaux, comme une adresse, sont-ils clairement indiqués ?

Construire et ajuster tout cela de A à Z demande des connaissances techniques et culturelles propres à l'Inde.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Versions localisées de vos pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Gérer les sites multirégionaux et multilingues - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Modifier les liens de titre dans les résultats de recherche Google - Google Search Central](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [App and website localization for Indian users (PDF) - Think with Google](https://thinkwithgoogle.com/_qs/documents/13326/App_and_website_localization_for_Indian_users.pdf)
- [cldr-json: Marathi and Hindi numbers - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/main/cldr-json/cldr-numbers-full/main)
- [Paiements UPI - Documentation Stripe](https://docs.stripe.com/payments/upi)
- [FAQ – Import of Gifts and Personal Imports through Courier (PDF) - Chennai Customs](https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf)
- [Système de contrôle du commerce | Inde - JETRO (Organisation japonaise du commerce extérieur)](https://www.jetro.go.jp/world/asia/in/trade_02.html)
- [Legal Metrology (Packaged Commodities) Amendment Rules, 2026, The Gazette of India (PDF) - Fox Mandal](https://foxmandal.in/wp-content/uploads/2026/02/Legal-Metrology-Packaged-Commodities-Amendment-Rules-2026.pdf)
- [Web Vitals - web.dev](https://web.dev/articles/vitals)
