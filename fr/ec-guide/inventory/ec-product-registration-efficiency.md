---
layout: ec-guide-post.njk
title: "Comment accélérer la saisie des fiches produits e-commerce : import en masse, CSV et modèles de descriptions"
description: "De l'import CSV en masse à la production de descriptions avec ChatGPT et à l'envoi groupé d'images : les étapes d'import CSV sur Shopify, BASE et EC-CUBE, les astuces contre les caractères illisibles et les erreurs courantes, vus sous l'angle du terrain."
thumbnail: https://images.unsplash.com/photo-1586880244406-556ebe35f282?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80
date: 2026-06-10
topic: inventory
locale: fr
tags:
  - ec-guide
  - import CSV en masse
  - Shopify
  - BASE
  - EC-CUBE
  - saisie des produits
  - gain d'efficacité
  - ChatGPT
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en affaires internationales
---

## En bref : supprimer le goulot d'étranglement de la saisie des produits e-commerce

Dans la gestion d'un site e-commerce, la saisie des produits est une tâche incontournable. Pourtant, des phrases comme « la saisie occupe toute ma journée » ou « chaque vague de nouveautés épuise l'équipe » ne sont pas rares, même dans des entreprises qui réalisent plusieurs dizaines de milliards de yens de chiffre d'affaires annuel. Cet article compare la charge de travail de la saisie produit par produit et celle de l'import CSV en masse, puis présente les étapes d'import CSV sur Shopify, BASE et EC-CUBE, l'astuce de Google Sheets pour éviter les caractères illisibles, le flux de production de descriptions produit avec ChatGPT et l'envoi groupé d'images. L'angle n'est pas « comment saisir », mais « comment gagner du temps » : des méthodes d'efficacité directement applicables sur le terrain.

## Saisie produit par produit ou import CSV en masse : charge de travail et critères de choix

Il existe deux grandes façons de saisir des produits : la saisie individuelle depuis l'interface d'administration et l'import en masse par fichier CSV. Le choix de l'une ou de l'autre crée un écart important dans le temps de travail.

La saisie individuelle prend d'autant plus de temps qu'un produit comporte de champs. Entre le nom du produit, le prix, la quantité en stock, la description, les images, la catégorie, les variantes (taille, couleur, etc.) et les frais de livraison, il faut en pratique compter environ 10 à 15 minutes par SKU (référence de stock), même pour une personne expérimentée. Pour 50 produits, cela dépasse 750 minutes, soit près de deux jours pleins.

À l'inverse, avec l'import CSV en masse, une fois les données bien préparées, 100 ou 200 produits peuvent être importés en quelques minutes. Comme on peut exporter des données depuis un fichier Excel ou un système central existant et les réutiliser, l'effet est particulièrement net lors d'une migration depuis un autre système. À titre indicatif, la saisie individuelle reste pratique pour une petite boutique de 10 produits ou moins, mais à partir de 20 produits, il est raisonnable de payer le coût de configuration initial du CSV et de passer à l'import en masse.

Un autre point souvent oublié concerne l'efficacité des mises à jour. Pour les mises à jour régulières (révision des prix, réapprovisionnement, relecture des descriptions), disposer d'un dispositif qui permet d'écraser les données en une fois par CSV réduit considérablement le coût d'exploitation au quotidien.

## Étapes d'import CSV par plateforme et astuces contre les caractères illisibles

### Cas de Shopify

L'import en masse sur Shopify se fait en important un fichier CSV depuis le menu « Produits » de l'interface d'administration. Le format CSV de Shopify est défini de façon stricte par la plateforme, et les noms de colonnes (Handle, Title, Body (HTML), Vendor, Type, Tags, etc.) doivent être respectés à l'identique. Pour les produits à variantes (combinaisons de tailles et de couleurs, par exemple), une règle propre à Shopify impose de renseigner le même « Handle » sur plusieurs lignes, et c'est souvent là que les personnes qui découvrent l'outil se retrouvent bloquées.

La méthode la plus sûre consiste à exporter un CSV depuis une boutique Shopify existante et à s'en servir comme modèle. Lors d'une migration depuis un autre système e-commerce, il est également recommandé de télécharger d'abord le CSV d'exemple de Shopify, puis de mettre en forme les données pour qu'elles lui correspondent.

Concernant les caractères illisibles, Shopify utilise par défaut l'UTF-8 (sans BOM) ; lorsqu'on enregistre un CSV avec Excel, il passe en Shift-JIS et le japonais s'affiche mal, un problème fréquent. Une solution efficace est d'utiliser Google Sheets. Si vous modifiez les données dans Google Sheets puis les exportez par « Fichier → Télécharger → Valeurs séparées par des virgules (.csv) », le fichier est enregistré en UTF-8. Si vous devez absolument utiliser Excel, choisissez l'encodage UTF-8 (avec BOM) dans « Enregistrer sous », ou convertissez le jeu de caractères dans un éditeur de texte (VSCode, par exemple) avant l'envoi.

### Cas de BASE

BASE permet lui aussi d'utiliser un CSV pour la saisie et la mise à jour en masse des produits. Depuis l'interface d'administration de BASE, récupérez le modèle via « Liste des produits » → « Télécharger le CSV », renseignez les champs nécessaires, puis importez le fichier via « Importer un CSV ». Le format de BASE est relativement simple, mais comme les URL des images sont indiquées directement dans le CSV, il faut avoir placé les images au préalable dans un espace de stockage avec une URL publique. Si vous avez beaucoup d'images, cette préparation prend du temps.

BASE propose aussi une gestion des SKU grâce aux variantes (fonction d'options), mais l'import CSV ne permet de configurer les options que dans une certaine mesure ; pour une structure de variantes complexe, il est donc réaliste de combiner l'import avec une saisie individuelle.

### Cas d'EC-CUBE

EC-CUBE est une plateforme open source souvent adoptée pour les sites e-commerce propres de taille moyenne ou supérieure. Avec EC-CUBE 4, la fonction « Import CSV de produits » est intégrée en standard dans l'interface d'administration, et il suffit de téléverser un fichier CSV pour enregistrer les informations produit en masse. Le format CSV d'EC-CUBE utilise des noms de colonnes propres, comme « ID produit », « Nom du produit », « Classification de spécification 1 » et « Classification de spécification 2 », et chaque variante (spécification) occupe une ligne distincte.

Avec EC-CUBE aussi, le jeu de caractères de base est l'UTF-8, et le manuel officiel recommande lui-même d'utiliser Google Sheets pour l'édition. Comme EC-CUBE tourne sur votre propre serveur, il arrive qu'un import volumineux s'arrête en cours de route à cause de la limite de mémoire PHP ou du délai d'expiration. Il est plus prudent de découper chaque import en lots de quelques centaines de lignes.

## Modèles de descriptions produit et flux de production avec l'IA

### Créer un modèle de description

Plus le nombre de produits augmente, moins il est réaliste de rédiger chaque description à partir de zéro. La première chose à faire est de préparer un modèle de description par catégorie ou par type de produit.

Pour un produit de prêt-à-porter, par exemple, la structure de base ressemble à ceci :

- [Caractéristiques et avantages du produit] (2 à 3 phrases)
- [Matières et caractéristiques techniques]
- [Variantes de tailles et de couleurs]
- [Occasions et usages]
- [Précautions et entretien]

En uniformisant cette structure pour tous les produits, vous obtenez des descriptions cohérentes même lorsque la personne en charge change, et vous assurez aussi, côté SEO, un volume de texte et une structure réguliers.

### Produire des descriptions en série avec ChatGPT

Une fois le modèle prêt, l'utilisation de ChatGPT (GPT-4o, etc.) accélère considérablement la rédaction des descriptions. Le flux de base est le suivant :

1. Rassembler comme données d'entrée le nom du produit, la matière, les caractéristiques, la cible, etc.
2. Écrire dans le prompt : « Rédigez une description produit en suivant le modèle ci-dessous »
3. Transmettre à ChatGPT la structure du modèle et les données d'entrée en une seule fois
4. Relire le texte produit et ne corriger que les passages erronés ou qui sonnent faux

De nombreux responsables e-commerce rapportent que la rédaction d'une description, qui prenait auparavant 30 minutes par produit, peut être ramenée à environ 5 minutes. Et si vous associez Google Sheets et GAS (Google Apps Script) pour appeler une API, il devient possible de semi-automatiser le processus : il suffit de coller les informations produit dans la feuille pour que les descriptions soient générées automatiquement.

Les descriptions générées par l'IA comportent toutefois un risque d'erreurs factuelles. Il est important de fixer comme règle d'exploitation que les valeurs chiffrées et les noms propres, comme les caractéristiques et les noms de matières, soient toujours vérifiés par une personne.

### Utiliser la fonction d'IA intégrée de Shopify (Magic)

Shopify intègre « Shopify Magic », qui génère des descriptions produit par IA : on peut produire une proposition de description directement depuis la page de saisie du produit dans l'interface d'administration. Il suffit d'indiquer le nom du produit et des mots-clés pour obtenir un brouillon, ce qui en fait un bon point d'entrée pour commencer à utiliser l'IA sans installer d'outil externe. En revanche, la précision est élevée pour les marchés anglophones, et la qualité en japonais exige parfois de soigner le prompt.

## Envoi groupé et gestion des images : les points clés

Avec les descriptions, l'envoi des images produit est ce qui alourdit le plus la saisie. Surtout lorsqu'un produit comporte plusieurs images (principale, secondaires, par variante), les coller une à une prend un temps considérable.

Sur Shopify, il suffit d'indiquer l'URL publique de l'image dans la colonne « Image Src » lors de l'import CSV pour effectuer à la fois l'envoi et l'association. La marche à suivre consiste à téléverser au préalable les fichiers d'images dans le menu « Fichiers » de Shopify ou dans un stockage cloud (Google Drive, S3, etc.), à récupérer les URL, puis à les saisir en bloc dans le CSV.

BASE fonctionne de la même manière : on place l'URL publique dans la colonne d'URL d'image du CSV. Pour convertir de nombreuses images en URL publiques d'un seul coup, il est plus efficace de générer des liens de partage dans Google Drive ou d'utiliser un service d'hébergement d'images comme Imgur ou Cloudinary.

Avec EC-CUBE, on peut téléverser les fichiers d'images par FTP dans un dossier précis du serveur, puis indiquer les noms de fichiers dans le CSV. Avec un outil qui synchronise un dossier d'images local et le serveur (FileZilla, etc.), même plusieurs centaines d'images peuvent être transférées d'un coup.

Quelle que soit la plateforme, si vous uniformisez les noms de fichiers d'images selon une règle comme « codeproduit_01.jpg », « codeproduit_02.jpg », vous pouvez générer automatiquement les noms de fichiers avec une fonction de tableur lors de la création du CSV, ce qui réduit fortement les erreurs de recopie.

## Erreurs courantes lors de l'import CSV et solutions

En essayant réellement d'importer un CSV, on rencontre toutes sortes d'erreurs. Voici les principales et leurs solutions.

<strong>Erreur de caractères illisibles</strong> : lorsque le japonais s'affiche sous forme de carrés (« tofu »), il s'agit presque toujours d'un problème de jeu de caractères. Comme indiqué plus haut, créez et enregistrez le CSV dans Google Sheets, ou convertissez-le en UTF-8 dans un éditeur de texte avant de le téléverser à nouveau.

<strong>Erreur de noms de colonnes non conformes</strong> : une seule lettre de différence avec le nom de colonne exigé par la plateforme provoque une erreur. La méthode la plus sûre consiste à télécharger d'abord le CSV d'exemple officiel, puis à en supprimer les colonnes inutiles. Faites aussi attention aux différences de majuscules et de minuscules dans les noms de colonnes.

<strong>Erreur d'enregistrement des variantes (Shopify)</strong> : lorsque vous enregistrez plusieurs variantes d'un même produit, une ligne dont le Handle est vide provoque une erreur. Renseignez le même Handle sur toutes les lignes de variantes, y compris celles autres que la première. Le bon format consiste à n'indiquer le Title que sur la première ligne et à le laisser vide sur les lignes de variantes suivantes.

<strong>Quantité en stock non prise en compte</strong> : sur Shopify comme sur EC-CUBE, pour les produits dont la gestion des stocks n'est pas activée, la quantité renseignée dans la colonne de stock peut ne pas être prise en compte. Vérifiez d'abord le réglage de suivi des stocks avant d'importer le CSV.

<strong>Images qui ne s'affichent pas</strong> : l'image ne s'affiche pas si l'URL est incorrecte ou si l'image est configurée en mode privé. Prenez l'habitude de coller l'URL directement dans le navigateur pour vérifier que l'image s'affiche.

## Variantes de produits et gestion des SKU : points d'attention par plateforme

### Gestion des variantes sur Shopify

Shopify gère les variantes à l'aide de la notion d'option. Un produit peut avoir jusqu'à 3 options (par exemple : couleur, taille, matière), et chaque option peut comporter jusqu'à 100 valeurs. Dans le CSV, les variantes sont exprimées par les colonnes « Option1 Name », « Option1 Value », « Option2 Name » et « Option2 Value », et on ajoute autant de lignes qu'il y a de SKU dans les combinaisons. Avec 3 couleurs et 4 tailles, il faut donc renseigner 12 lignes.

Les codes SKU sont gérés dans la colonne « Variant SKU » du CSV. Si vous faites le lien avec votre système central ou votre système de gestion d'entrepôt (WMS), faire correspondre ces codes SKU conditionne directement la précision du rapprochement des données et de la synchronisation des stocks par la suite.

### Gestion des options sur BASE

BASE configure les variantes avec la « fonction d'options », mais, par rapport à Shopify, la gestion des options par CSV est limitée. Pour attribuer simultanément plusieurs options comme la couleur et la taille, il faut en principe passer par la configuration dans l'interface d'administration, ce qui convient moins bien aux boutiques ayant une structure de SKU complexe. Lorsque vous choisissez une plateforme en anticipant un grand catalogue, faites de cette souplesse de gestion des SKU l'un de vos critères de sélection.

### Gestion des spécifications sur EC-CUBE

EC-CUBE gère les variantes avec la notion de « spécification ». On peut définir jusqu'à deux axes, spécification 1 (par exemple : couleur) et spécification 2 (par exemple : taille), et régler séparément le stock, le prix et le code SKU de chaque combinaison. Dans le CSV, on utilise une ligne par variante, en indiquant explicitement la combinaison du code produit et des spécifications. Comme il faut enregistrer au préalable les spécifications dans le référentiel de l'interface d'administration pour pouvoir en ajouter, n'oubliez pas cette préparation avant l'import CSV.

## La saisie des produits quand on vend aussi à l'étranger

Quand vous vendez aussi vos produits à l'étranger, rationaliser la saisie des produits devient encore plus important qu'en vente sur le seul marché national. Le modèle de description réalisé avec ChatGPT peut aussi servir de base au travail de traduction, mais sur Shopify, le simple ajout d'une langue ne traduit pas automatiquement les noms et les descriptions des produits : l'import de traductions ou un réglage dans une application de traduction reste nécessaire. Notez aussi que si le titre meta et la méta-description SEO d'un produit restent à leurs valeurs par défaut, la traduction de ces champs n'est pas prise en compte. Si vous gérez votre référentiel produit dans un CSV, préparer une feuille de traduction par langue et recopier les données en utilisant le code produit (SKU) comme clé permet d'éviter plus facilement les oublis de mise à jour. Si vous souhaitez confier aussi à l'IA la saisie multilingue des produits et la localisation des descriptions, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est une option à envisager.

## FAQ

**Q. À partir de combien de produits l'import en masse par CSV devient-il intéressant ?**

A. À titre indicatif, il est conseillé d'envisager l'import en masse à partir de 20 produits. En dessous de 10 produits, la saisie individuelle peut s'avérer plus efficace compte tenu du coût de préparation du CSV. Toutefois, pour une migration depuis un système existant ou pour une boutique dont le nombre de produits devrait continuer à croître, prendre dès le départ l'habitude de structurer les données de référence selon le format CSV réduit nettement le coût d'exploitation à long terme.

**Q. Les descriptions produit rédigées avec ChatGPT sont-elles bénéfiques pour le SEO ?**

A. Oui, si elles sont bien utilisées. En revanche, si des descriptions générées en masse avec le même prompt finissent par avoir un contenu presque identique, Google risque de les considérer comme du contenu dupliqué. Il faut varier les informations de caractéristiques saisies pour chaque produit, ou ajouter après la génération des informations propres (origine des matières, contexte de fabrication, etc.). De plus, avec la mise à jour « Helpful Content Update » (HCU) de Google, ce sont les informations réellement utiles aux utilisateurs qui sont valorisées. Pour garantir la qualité, il ne faut pas tout déléguer à l'IA : mieux vaut des descriptions « retravaillées par une personne », enrichies d'expertise et d'avis du point de vue de l'acheteur.

**Q. Comment gérer les données produit quand on vend les mêmes produits sur plusieurs plateformes e-commerce ?**

A. Comme le format CSV diffère d'une plateforme à l'autre, la solution la plus rationnelle consiste à tenir un référentiel unique dans Excel ou Google Sheets, puis à le convertir au format de chaque plateforme. En utilisant le code produit (SKU) comme clé commune et en mettant en place un mécanisme de recopie du référentiel vers la feuille de chaque plateforme par des fonctions ou par GAS, vous évitez plus facilement les oublis de mise à jour et les erreurs de saisie. Au-delà de 500 produits, envisager un PIM (système de gestion des informations produit) peut réduire radicalement la charge de gestion d'une présence multicanale.

**Q. Les informations produit enregistrées par CSV peuvent-elles être traduites telles quelles dans plusieurs langues ?**

A. Non, elles ne sont pas multilingues en l'état. Sur Shopify, même si vous ajoutez une langue, les noms et les descriptions des produits ne sont pas traduits automatiquement ; il faut importer les traductions ou configurer une application de traduction. Même si vous gérez vos données par CSV, il est réaliste de préparer une feuille de traduction distincte pour chaque langue.

## Synthèse et enseignements : accélérer la saisie des produits, c'est bâtir le socle de la croissance e-commerce

La saisie des produits n'est pas une tâche « à faire » : c'est un travail à concevoir de façon stratégique. En mettant en place l'import CSV, en transformant les descriptions en modèles et en intégrant l'IA comme outil d'appui, on peut réduire considérablement le temps de travail des équipes. Le temps libéré peut être consacré à des tâches à plus forte valeur ajoutée, comme la conception de produits, les actions d'acquisition de clients et le service client.

S'attaquer à l'efficacité de la saisie des produits améliore aussi, au bout du compte, la qualité des pages produit, le SEO et la fiabilité de la gestion des stocks. Commencez par vérifier le format CSV adapté à votre plateforme.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Guide de saisie en masse des produits e-commerce et d'utilisation du CSV (en japonais)](https://bindec.jp/media/555953137422/)
- [Procédure complète d'import CSV sur Shopify (en japonais)](https://ul-logi.jp/blog/ec-site/shopify-csv/)
- [EC-CUBE 4 : manuel d'import CSV des produits (officiel, en japonais)](https://www.ec-cube.net/manual/ec-cube4/product/product_csv_upload.php)
- [Génération automatique de descriptions produit grâce à l'IA (ecbeing, en japonais)](https://www.ecbeing.net/ai/contents/detail/61)
- [Flux de production en série de descriptions produit avec ChatGPT (note, en japonais)](https://note.com/ai__worker/n/n7f90d4784f24)
- [Aperçu des fonctions de gestion de l'exploitation e-commerce (mercart, en japonais)](https://mercart.jp/functions/operation)
- [Cas d'efficacité de la saisie et de l'exploitation des produits en boutique e-commerce (note, en japonais)](https://note.com/brightiers/n/n9378d82c66ec)
- [Traduire votre boutique - Centre d'aide Shopify](https://help.shopify.com/en/manual/markets/languages/translate)
- [Langues - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/languages)
