---
layout: blog-post.njk
title: "Installer Shutto Translation, étape par étape : de la balise JavaScript à la mise en ligne"
description: Guide détaillé pour installer Shutto Translation, l'outil qui rend un site web multilingue en 3 minutes seulement. De la création du compte à la pose de la balise JavaScript, en passant par les procédures selon l'environnement (WordPress, Shopify, etc.), les exclusions de traduction et les points à vérifier avant la mise en ligne, toutes les informations utiles aux ingénieurs et aux responsables web.
thumbnail: https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-11
topic: marketing
locale: fr
tags:
  - blog
  - multilinguisme
  - Shutto Translation
  - création de site web
  - localisation
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en affaires internationales
---

## En bref : l'installation de Shutto Translation dans ses grandes lignes et comment utiliser cet article
Vous voulez rendre votre site web multilingue, mais créer des pages traduites à partir de zéro coûte trop cher et prend trop de temps ? C'est pour les responsables confrontés à ce problème que « Shutto Translation » est apprécié. Cet outil SaaS de multilinguisation, proposé par e-365 Inc. (anciennement e-Agency), permet de rendre l'ensemble du site multilingue en 3 minutes environ, simplement en ajoutant une ligne de JavaScript dans la balise head.
Cet article se présente comme un guide de mise en œuvre qui rassemble au même endroit les informations dont les ingénieurs et les responsables web ont besoin pour réaliser l'installation. Il aborde successivement cinq points : 1. les trois étapes de base, de la création du compte à l'enregistrement des URL dans le tableau de bord puis à la pose de la balise d'installation ; 2. les procédures selon l'environnement : sites statiques, WordPress, Shopify, ColorMe Shop et futureshop ; 3. la pose via Google Tag Manager et ses points d'attention ; 4. les exclusions de traduction pour protéger les données personnelles et confidentielles ; 5. les points de vérification du fonctionnement avant la mise en ligne définitive.
Que vous envisagiez d'installer Shutto Translation ou que vous ayez déjà souscrit et butiez sur la pose de la balise, ce guide est conçu pour vous mener jusqu'à la mise en ligne en suivant simplement les étapes. Nous vous invitons à le lire jusqu'au bout.

## Qu'est-ce que Shutto Translation ? Les bases à connaître avant l'installation
Shutto Translation est un outil qui rend l'ensemble d'un site multilingue grâce à la traduction automatique par IA, en insérant simplement une ligne de JavaScript (la balise d'installation) dans la balise head du HTML. Il prend en charge plus de 100 langues, dont l'anglais, le chinois (simplifié et traditionnel), le coréen, le thaï, le vietnamien et l'indonésien, et couvre ainsi presque toutes les langues nécessaires pour l'Asie du Sud-Est, l'Asie de l'Est et les États-Unis.
L'essentiel de son fonctionnement tient à la « méthode par balise ». Comme il suffit d'apporter des modifications minimales au code source du site existant, elle s'applique largement, quel que soit le type de CMS et que le site soit statique ou dynamique. Blogs, sites e-commerce, sites d'entreprise, espaces membres, formulaires : toute page qui produit du HTML peut être traduite.
Outre la traduction automatique, l'outil propose la modification des traductions depuis l'interface d'administration, un dictionnaire pour éviter les erreurs de traduction des noms propres et la personnalisation du design de la barre de changement de langue. Avec la fonction de prise en charge des moteurs de recherche étrangers, il est aussi possible de générer automatiquement des pages statiques afin que les pages traduites soient indexées par Google à l'étranger.
Les tarifs suivent la grille de formules en vigueur depuis la révision de mars 2026 : la formule d'entrée coûte à partir de 8 800 yens par mois (taxes comprises ; 100 pages, 500 000 caractères par mois). Il n'y a pas de frais initiaux et un essai gratuit de 30 jours est proposé.

### Un exemple de mise en œuvre : NTT DATA Intramart
NTT DATA Intramart, fournisseur de plateformes informatiques pour les entreprises, a rendu multilingues avec Shutto Translation des pages de grande ampleur dépassant le million de caractères, et a réduit ses coûts de traduction habituels à environ un dixième. Parmi les raisons de sa décision, l'entreprise cite « la grande précision de la traduction », « une interface d'administration intuitive », « une prise en main qui permet de traduire soi-même, même pour des responsables peu familiers de l'informatique » et « un bon rapport qualité-prix ». L'outil est reconnu comme une solution réaliste pour la multilinguisation de sites de grande taille.

## Les trois étapes de base : de la création du compte à la pose de la balise et à la mise en ligne
Le processus d'installation de Shutto Translation se résume à trois étapes. En les suivant dans cet ordre, vous évitez de refaire inutilement le travail.

### STEP 1 : créer le compte et enregistrer les URL dans le tableau de bord
Commencez par vous inscrire à l'essai gratuit sur le site officiel de Shutto Translation (https://www.submit.ne.jp/shutto-translation). Une fois le compte créé avec votre adresse e-mail et vos informations de base, vous accédez au tableau de bord.
Après vous être connecté au tableau de bord, enregistrez les URL des pages à traduire. Les URL peuvent aussi être enregistrées en une fois par CSV, ce qui permet de configurer efficacement même un site e-commerce comptant de nombreuses fiches produit. Une fois les URL enregistrées, les pages sont chargées automatiquement et les textes à traduire sont extraits. À ce stade, vous choisissez aussi les langues de traduction et activez ou désactivez la publication automatique des traductions.

### STEP 2 : récupérer la balise d'installation (balise JavaScript) et la placer dans la balise head
Dans le menu « Paramètres du site » du tableau de bord, copiez la « balise d'installation ». Cette balise est un code propre à chaque compte, au format suivant.
`<script src="https://xxxxxxxx.shutto-translation.com/st.js"></script>`
Insérez cette balise dans la balise head de toutes les pages du site. Lors de la pose, tenez compte des points suivants.

- Placez la balise après (plus bas que) la balise title et la balise canonical
- Même si vous avez plusieurs comptes, n'utilisez toujours qu'une seule balise d'installation par site (poser plusieurs balises en double peut provoquer des dysfonctionnements imprévus)
- Si vous ne pouvez pas la placer dans la balise head, placez-la juste après l'ouverture de la balise body (en haut)
- Pour les sites dont l'URL ou le code source diffère selon l'appareil (par exemple, des HTML séparés pour PC et smartphone), placez-la dans le code source de tous les appareils

Si vous ne gérez pas vous-même le site, transmettez le code ci-dessus et ces points d'attention à l'agence ou au prestataire de développement, et confiez-lui le travail.

### STEP 3 : publier les traductions et vérifier la barre de changement de langue
Si la « publication automatique » est réglée sur « désactivée », vous devez effectuer la publication depuis le tableau de bord. Sélectionnez les pages concernées dans la liste des pages du tableau de bord, puis cliquez sur « Publier la traduction » pour les publier en une fois.
Après la publication, vérifiez les réglages de la barre de changement de langue. Si elle est sur « Ne pas afficher », cochez « Afficher la barre de changement de langue » et réglez la position d'affichage et les langues affichées. Il est également important de vérifier la « langue de la première visite », qui permet de contrôler dans quelle langue le site s'affiche lorsqu'un visiteur y accède pour la première fois.
Enfin, accédez au site réel et vérifiez que la barre de changement de langue s'affiche correctement et que l'affichage traduit ne pose pas de problème. La mise en ligne est alors terminée.

## Procédures selon l'environnement : WordPress, Shopify, ColorMe Shop et futureshop
La façon de poser la balise d'installation varie selon le CMS ou la plateforme e-commerce que vous utilisez. Passons en revue les procédures pour les environnements les plus représentatifs.

### Sites statiques et sites HTML
Dans les environnements où le HTML peut être modifié directement, ajoutez la balise d'installation dans la balise `<head>` de toutes les pages. S'il existe un fichier d'en-tête commun, il suffit de modifier ce seul fichier pour que le changement s'applique à toutes les pages.

### WordPress
Sur WordPress, la méthode standard consiste à modifier le fichier header.php du thème et à insérer la balise d'installation juste avant la balise `</head>`. Si vous modifiez directement le thème, le réglage risque de disparaître lors d'une mise à jour du thème ; l'utilisation d'un thème enfant est donc recommandée. Avec une extension comme « Insert Headers and Footers », il est possible d'ajouter le script dans la balise head sans modifier le code.

### ColorMe Shop
Sur ColorMe Shop, depuis février 2026, il suffit d'ajouter l'application Shutto Translation depuis la boutique d'applications pour l'installer. Recherchez « shutto翻訳 » dans la boutique d'applications, ajoutez l'application, et vous passez à la création du compte Shutto Translation. Il n'est plus nécessaire de poser la balise directement dans le HTML, ce qui facilite encore le démarrage de la multilinguisation. Si vous souhaitez souscrire après l'essai gratuit de 30 jours, effectuez les démarches depuis l'interface d'administration de Shutto Translation.
La méthode traditionnelle, qui consiste à modifier directement le HTML dans l'interface d'administration de ColorMe Shop, reste possible. Dans ce cas, ouvrez le HTML commun depuis « Design » → « Modification du modèle » dans l'interface d'administration et insérez la balise d'installation dans la balise `<head>`.

### futureshop
futureshop a conclu un partenariat officiel avec Shutto Translation : en faisant la demande via le formulaire dédié, un compte d'essai gratuit est émis sous 3 jours ouvrables. Modifiez le modèle HTML dans l'interface d'administration de futureshop et insérez la balise d'installation dans la balise head. L'emplacement de la balise diffère selon que vous utilisez « Commerce Creator » ou le futureshop standard ; il est donc recommandé de consulter la page du manuel officiel (https://www.submit.ne.jp/shutto-translation/hc/manual/futureshop).

### Shopify
Sur Shopify, ouvrez le fichier theme.liquid depuis l'éditeur de thème et ajoutez la balise d'installation juste avant la balise `</head>`. Dans la structure des thèmes de Shopify, theme.liquid est le modèle commun à toutes les pages ; il suffit donc de le modifier à un seul endroit pour l'appliquer à l'ensemble du site.

## Pose via Google Tag Manager (GTM) et points d'attention
Il est également possible de gérer la balise d'installation de Shutto Translation avec Google Tag Manager. Si vous utilisez déjà GTM, vous pouvez gérer les balises sans modifier directement le HTML, avec l'avantage que le responsable peut les configurer et les modifier de façon autonome, sans mobiliser de ressources de développement.
Voici la procédure de pose avec GTM.

1. Accéder au conteneur GTM et sélectionner « Balises » → « Nouvelle »
2. Choisir « HTML personnalisé » comme type de balise et coller le code de la balise d'installation de Shutto Translation
3. Définir « All Pages (toutes les pages) » comme déclencheur
4. Enregistrer la balise, vérifier son fonctionnement en mode aperçu, puis la publier

La pose via GTM comporte toutefois un point d'attention important. L'Adblock (bloqueur de publicités) utilisé par certains internautes bloque parfois GTM lui-même. Si la balise n'est posée que via GTM, Shutto Translation ne fonctionnera pas dans l'environnement des utilisateurs qui ont activé Adblock. Si vous souhaitez limiter l'effet d'Adblock, envisagez de combiner GTM et la pose directe dans la balise head, ou de privilégier la pose directe.
En outre, un déclencheur GTM mal configuré peut faire que la balise ne se déclenche que sur certaines pages. Si vous souhaitez l'appliquer à toutes les pages, vérifiez toujours que le déclencheur est bien « All Pages ». Le manuel officiel (https://www.submit.ne.jp/shutto-translation/hc/manual/googletagmanager) explique également la configuration en détail.

## Exclusions de traduction : ce qu'il faut absolument faire pour protéger les données personnelles et confidentielles
Lors de l'installation de Shutto Translation, un réglage facile à négliger mais très important est celui des « exclusions de traduction ». Parmi les informations traitées sur un site, certaines ne devraient pas passer par un outil de traduction.
Voici les emplacements typiques où une exclusion de traduction est nécessaire :

- Les pages ou les parties où s'affichent des données personnelles telles que nom, adresse, numéro de téléphone ou adresse e-mail
- Les formulaires dans lesquels les utilisateurs saisissent des données personnelles, comme les formulaires d'inscription ou de commande
- Les documents professionnels très confidentiels, comme les contrats, les devis et les factures
- Les informations numériques telles que références de produit, prix et quantités en stock, pour lesquelles la conversion de langue présente un risque d'erreur de traduction

Il existe deux façons de paramétrer l'exclusion. La première consiste à ajouter un attribut spécifique au HTML de la partie à exclure. En ajoutant l'attribut translate="no" ou la classe dédiée de Shutto Translation à l'élément HTML à exclure, le texte qu'il contient n'est pas traduit. La seconde consiste à modifier depuis le tableau de bord les réglages des pages à traduire, afin d'exclure une page entière de la traduction.
Le manuel officiel de Shutto Translation indique également expressément que, pour les parties contenant des données personnelles, « il est recommandé de configurer une exclusion de traduction ou de les retirer des pages à traduire ». Du point de vue du RGPD (GDPR) et des lois sur la protection des données personnelles de chaque pays, ingénieurs et responsables web ne doivent pas négliger cette vérification.
Pour les détails de la configuration, consultez la page du manuel officiel (https://www.submit.ne.jp/shutto-translation/hc/manual/exclusion_setting).

## Liste de vérification du fonctionnement avant la mise en ligne définitive
Une fois la pose de la balise et les réglages de traduction terminés, vérifiez impérativement les points suivants avant la mise en ligne définitive. Si vous publiez en omettant cette vérification, les utilisateurs risquent de voir des informations erronées sur les pages traduites.

### Vérification de l'affichage
- La barre de changement de langue s'affiche-t-elle correctement sur toutes les pages ?
- Le passage à toutes les langues cibles (anglais, chinois, coréen, etc.) fonctionne-t-il normalement ?
- L'affichage traduit est-il intact sur PC, tablette et smartphone ? (utilisez la fonction d'aperçu par appareil)

### Vérification de la qualité de traduction
- Y a-t-il des textes dont la traduction automatique est très erronée ? (en particulier les descriptions de produits, les boutons d'appel à l'action et la navigation)
- Les noms propres, tels que noms d'entreprises, de produits et de lieux, s'affichent-ils correctement ? (vérifiez l'application du dictionnaire)
- Y a-t-il des pages dont la mise en page est cassée par la traduction ? (vous pouvez ajuster le CSS avec la fonction de modification du contenu)

### Vérification des exclusions
- Les formulaires contenant des données personnelles sont-ils exclus de la traduction ?
- Les parties soumises à une exclusion de traduction ne sont-elles effectivement pas traduites ?

### Vérification des fonctions
- L'état de la publication automatique (activée ou désactivée) est-il celui que vous souhaitiez ?
- La langue de la première visite est-elle bien celle que vous souhaitiez ?
- Si vous avez posé la balise via Google Tag Manager, se déclenche-t-elle sur toutes les pages ? (vérifiez dans le mode aperçu de GTM)

Si la liste de vérification révèle des problèmes, corrigez les textes avec la fonction de traduction manuelle du tableau de bord, puis republiez. Vous pouvez consulter le détail des fonctions par catégorie depuis la page d'accueil du manuel officiel (https://www.submit.ne.jp/shutto-translation/hc/manual).

## FAQ

**Q. Je ne sais pas si je peux la placer dans la balise head. Cela fonctionne-t-il aussi en la plaçant dans la balise body ?**

A. La pose dans la balise head est recommandée, mais si, pour une raison quelconque, elle n'est pas possible, cela fonctionne en la plaçant juste après l'ouverture de la balise body (tout en haut). La condition est que la balise soit chargée au moment du chargement de la page ; évitez donc de la placer à la fin de la balise body. De plus, si vous la placez dans la balise head, elle doit se trouver après la balise title et la balise canonical.

**Q. Après la pose sur WordPress, la balise a disparu lors de la mise à jour du thème. Que faire ?**

A. Si vous avez modifié directement le thème WordPress, la mise à jour du thème peut écraser la modification et faire disparaître le réglage. Pour l'éviter, créez un thème enfant et placez-y la balise, ou utilisez une extension comme « Insert Headers and Footers ». Avec une pose via une extension, les mises à jour du thème n'ont aucun effet. La gestion centralisée avec Google Tag Manager est aussi une option valable, mais choisissez-la en tenant compte de l'effet d'Adblock.

**Q. Mon site e-commerce compte plusieurs milliers de fiches produit. Dois-je enregistrer toutes les pages dans le tableau de bord ?**

A. Shutto Translation dispose d'une « fonction d'enregistrement automatique des pages ». Si vous l'activez alors que la balise d'installation est posée sur le site, les pages consultées par les visiteurs sont automatiquement enregistrées dans le tableau de bord. Une fonction d'enregistrement groupé par CSV est également proposée : il suffit de préparer la liste des URL des fiches produit au format CSV pour toutes les enregistrer d'un coup. Même pour un site e-commerce de plusieurs milliers de pages, l'enregistrement manuel page par page n'est pas nécessaire.

## Synthèse et enseignements : ouvrir sûrement la porte de l'international avec Shutto Translation
L'installation de Shutto Translation commence par la pose d'une seule ligne de balise JavaScript. En vous appuyant sur le déroulement de base en trois étapes (création du compte, enregistrement des URL, pose de la balise et publication), en choisissant la méthode de pose adaptée à votre environnement, puis en réalisant les exclusions de traduction et la vérification avant la mise en ligne, vous pouvez transformer au plus vite un site web existant en site multilingue.
Si NTT DATA Intramart a pu réaliser la multilinguisation d'un million de caractères pour un dixième du coût, il existe aussi des cas comme celui de la mairie de Midori, dans la préfecture de Gunma, où le site touristique d'une collectivité a automatisé le travail de traduction et considérablement réduit sa charge de travail. Les bénéfices de la multilinguisation ne dépendent ni du secteur ni de la taille.
Cependant, il ne suffit pas de faire parvenir le site aux clients du monde entier : la question suivante qui se pose est de savoir si le contenu y inspire confiance. Même si les pages sont traduites, si elles ne correspondent pas aux centres d'intérêt et aux valeurs des utilisateurs locaux, elles ne conduiront ni à des demandes ni à des achats.
Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, propose, en plus de l'utilisation d'outils de traduction tels que Shutto Translation, ceci : en choisissant la langue et le pays cible, l'IA formule des propositions de localisation que l'on peut appliquer telles quelles. Si l'approche « ne pas traduire, mais refaire pour le marché local » vous intéresse, nous vous invitons à l'envisager également.

## Sources et références
- [shutto Translation : manuel de la méthode de publication (STEP 3)](https://www.submit.ne.jp/shutto-translation/hc/manual/publishing)
- [shutto Translation : liste des manuels d'utilisation](https://www.submit.ne.jp/shutto-translation/hc/manual)
- [Le service de multilinguisation de sites web « shutto Translation » expliqué en détail (bizly)](https://bizly.jp/shuttohonyaku-explanation/)
- [Simple ! L'outil de traduction de sites web « shutto Translation » (CMS Technodoor)](https://techno-door.net/function/shutto-translation/)
- [shutto Translation : informations sur le service partenaire (futureshop)](https://www.future-shop.jp/tieup/problem/sales/shuttotranslation/)
- [Rendez votre boutique multilingue en 3 minutes seulement ! « shutto Translation » arrive sur la boutique d'applications (ColorMe Shop)](https://shop-pro.jp/news/20260216-shutto-translation/)
- [IT trend : shutto Translation, fiche produit](https://it-trend.jp/ai_translation_tool/13717)

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.
