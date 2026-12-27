---
layout: ec-guide-post.njk
title: "Shopify multilingue : ajouter des langues et choisir une application de traduction"
description: "Rendre une boutique Shopify multilingue, en distinguant ce que permettent les fonctions natives et ce que font les applications de traduction. Étapes pour ajouter et publier des langues, limite de la traduction automatique de Translate & Adapt, comparaison des tarifs d'applications comme Weglot, éléments non traduisibles et points d'attention pour le SEO international."
thumbnail: https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-11
topic: cross-border
locale: fr
tags:
  - ec-guide
  - Shopify
  - multilinguisme
  - application de traduction
  - e-commerce transfrontalier
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : rendre Shopify multilingue

Avec ses fonctions natives, Shopify permet de proposer la boutique dans 20 langues au maximum (30 pour Shopify Plus). Cependant, en ajoutant simplement une langue, seuls les textes fixes des thèmes compatibles et du paiement sont traduits. Les descriptions de produits et le contenu des pages doivent être traduits avec l'application gratuite officielle de Shopify « Translate & Adapt » ou avec une application de traduction d'un autre éditeur.

- **Déroulement** : vérifier le thème → ajouter la langue dans « Paramètres » > « Langues » → traduire → publier
- **Pour commencer gratuitement** : Translate & Adapt. Pour les boutiques situées au Japon, la traduction automatique se limite à 2 langues en plus de la langue par défaut
- **Pour traduire automatiquement 3 langues ou plus** : des applications payantes comme Weglot ou Langify
- **À noter** : certains éléments, comme les tags ou les images de produits, ne se traduisent pas. Lorsqu'une langue est dépubliée, son URL renvoie une erreur 404

Cet article présente la procédure de configuration et le choix des applications d'après l'aide officielle et le Shopify App Store (en novembre 2026). Il aborde aussi la différence entre traduction et localisation.

## Qu'est-ce que le multilinguisme sous Shopify ?

Le multilinguisme sous Shopify consiste à ajouter plusieurs langues à une même boutique afin que les clients étrangers puissent la parcourir et y acheter dans leur propre langue. Lorsque vous publiez une langue, une URL dédiée est créée pour elle, et le paiement comme les e-mails de notification s'affichent aussi dans la langue du client. Les parties non traduites restent affichées dans la langue par défaut.

### Ce que les fonctions natives permettent et ne permettent pas

Les fonctions natives se limitent à « l'ajout et la publication de langues » et à « la traduction des textes fixes ». L'aide officielle de Shopify explique que, lorsqu'on ajoute une langue, seuls les thèmes compatibles et le paiement reçoivent des traductions, et que le reste du contenu nécessite l'importation de traductions ou une application.

| Élément | Fonction native | Application de traduction nécessaire |
|---|---|---|
| Ajout et publication de langues | ○ | － |
| Textes fixes du thème (boutons, etc.) | ○ (thèmes compatibles uniquement) | － |
| Paiement | ○ (traductions disponibles en 49 langues) | Ajustements fins avec des applications d'autres éditeurs |
| Descriptions de produits, collections, blog, pages | × (import par CSV possible) | ○ |
| URL par langue et hreflang | ○ (automatique) | － |

### Nombre de langues pouvant être ajoutées

Les forfaits Basic, Grow, Shopify et Advanced permettent d'utiliser jusqu'à 20 langues pour vendre, et Shopify Plus jusqu'à 30 langues (aide officielle, en novembre 2026). La page des tarifs précise également que la traduction de la vitrine est incluse dans tous les forfaits Basic, Grow, Advanced et Plus.

## Comment configurer le multilinguisme sous Shopify

La configuration du multilinguisme sous Shopify se fait en 4 étapes.

1. **Vérifier que le thème prend en charge le multilinguisme** : tous les thèmes gratuits de Shopify le prennent en charge. Pour les thèmes d'autres éditeurs, renseignez-vous auprès du développeur
2. **Afficher le sélecteur de langue** : de nombreux thèmes proposent un sélecteur de langue, qui s'active dans les paramètres du thème. À défaut, ajoutez-le avec une application
3. **Ajouter la langue** : dans l'interface d'administration, allez dans « Paramètres » > « Langues », cliquez sur « Ajouter une langue », choisissez la langue, puis activez le domaine qui l'utilisera
4. **Traduire et publier** : ajoutez les traductions avec Translate & Adapt ou un autre outil, puis publiez la langue depuis le menu situé à côté d'elle dans « Paramètres » > « Langues »

L'aide officielle recommande de préparer les traductions ou d'installer une application de traduction avant d'ajouter une langue. Si vous publiez sans traduction, seuls les textes fixes du thème et du paiement sont traduits.

### 3 points à connaître avant la configuration

1. **Changement de la langue par défaut** : les traductions déjà présentes dans la nouvelle langue par défaut sont supprimées. Exportez les traductions avant de la modifier
2. **Dépublication d'une langue** : les traductions ne disparaissent pas, mais l'URL de cette langue renvoie une erreur 404. Configurez des redirections au préalable
3. **Réglage de la langue par marché** : pour définir une langue différente selon le marché, des domaines internationaux (par exemple avec des sous-répertoires) sont nécessaires. Sans eux, tous les marchés ont le même réglage de langue

## Utiliser Translate & Adapt et connaître la limite de la traduction automatique

Translate & Adapt est l'application de traduction gratuite fournie par Shopify. Elle s'installe automatiquement lorsque vous ajoutez une nouvelle langue et permet de traduire les produits, les collections, les articles de blog, les politiques et les pages.

### Pour les boutiques au Japon, la traduction automatique se limite à 2 langues

Les boutiques situées au Japon peuvent, en principe, traduire automatiquement 2 langues seulement en plus de la langue par défaut. Les boutiques des 14 pays cités dans l'aide officielle (dont les États-Unis, le Canada et l'Allemagne) peuvent traduire automatiquement jusqu'à 8 langues et utiliser la mise à jour automatique hebdomadaire des traductions. Le Japon ne figure pas dans la liste.

Les points d'attention de la traduction automatique sont les suivants :

- L'emplacement d'une langue déjà traduite automatiquement ne peut pas être remplacé par une autre langue. Même si vous supprimez la langue, l'emplacement n'est pas restitué
- Les traductions ajoutées ou modifiées manuellement ne sont pas écrasées par la traduction automatique
- Les politiques juridiques (conditions d'utilisation, etc.) ne peuvent pas être traduites automatiquement et doivent l'être manuellement
- À partir de la troisième langue, il faut recourir à la traduction manuelle, à l'import par CSV ou à des applications d'autres éditeurs

### Traduction manuelle et ajustements par marché

Dans Translate & Adapt, vous pouvez modifier la traduction côte à côte avec le texte d'origine. Même pour une même langue, vous pouvez changer l'orthographe, les formulations, les images et le logo selon le marché. Par exemple, pour l'anglais, il est possible de distinguer les formulations destinées aux États-Unis et celles destinées au Royaume-Uni.

## Choisir une application de traduction pour Shopify : comparaison des tarifs

On choisit une application de traduction en fonction du « nombre de langues à traduire automatiquement » et de « la part d'effort de traduction que l'on veut économiser ». Pour 2 langues au maximum, ou pour une traduction manuelle, Translate & Adapt convient ; pour traduire automatiquement 3 langues ou plus d'un seul coup, les applications payantes sont à envisager.

| Application | Forfait gratuit | Exemple de forfait payant | Caractéristiques |
|---|---|---|---|
| Translate & Adapt (Shopify) | Gratuite | Aucun | Traduction automatique limitée à 2 langues pour les boutiques au Japon. La traduction manuelle accepte autant de langues que nécessaire |
| Weglot | 1 langue, 2 000 mots | Business : environ 5 056 yens/mois (3 langues, 50 000 mots) | Traduction par IA de DeepL, Google et Microsoft. Compatible avec le SEO, notamment hreflang |
| Langify | Jusqu'à 5 langues (traduction manuelle) | Basic : environ 2 765 yens/mois (jusqu'à 20 langues, 10 000 mots de traduction par IA) | Gestion détaillée de la traduction manuelle. Prend aussi en charge les traductions d'applications d'autres éditeurs |
| Transcy | 1 langue, 1 devise | Continental : environ 10 902 yens/mois (15 langues, 15 devises) | Menus de changement de langue et de devise intégrés en standard |

Remarque : Informations du Shopify App Store en novembre 2026. Les montants en yens sont indicatifs, selon le taux de change ; la facturation réelle se fait dans la devise de facturation de la boutique.

### Exemple de simulation : une boutique en 3 langues avec paiement mensuel

En associant le forfait Basic de Shopify (4 850 yens en paiement mensuel) à Weglot Business (environ 5 056 yens/mois), les frais fixes mensuels s'élèvent à environ 9 906 yens. S'y ajoutent des frais de paiement variables selon le chiffre d'affaires. Si vous traduisez automatiquement 2 langues avec Translate & Adapt et la troisième manuellement, il n'y a aucun coût d'application. Arbitrer entre l'effort de traduction et le coût de l'application est le point clé du choix.

## Ce que Shopify ne traduit pas et précautions pour le SEO international

Même avec une application de traduction, certains éléments restent non traduisibles. L'aide officielle et la page des exigences de Translate & Adapt citent les éléments suivants :

- Les tags des produits, des blogs, etc.
- Les balises title et meta description des produits laissées par défaut (traduisibles une fois personnalisées)
- La partie « products » de l'URL
- Les images de produits, les filtres de collections, les formulaires créés avec Shopify Forms, les textes d'instructions du paiement manuel
- L'affichage d'applications d'autres éditeurs qui ne prennent pas en charge le mécanisme de traduction de Shopify

Quand quelque chose « n'est pas traduit », vérifiez d'abord s'il figure dans cette liste. Pour le texte à l'intérieur des images, il faut refaire les images pour chaque langue.

### SEO international : hreflang est ajouté automatiquement

Sous Shopify, les balises hreflang (balises qui indiquent aux moteurs de recherche les versions linguistiques et régionales de chaque page) sont générées automatiquement selon les réglages des marchés et des langues, et reprises dans le plan du site. La redirection automatique ne s'applique pas aux robots d'exploration des moteurs de recherche, de sorte que chaque version linguistique est indexée.

Le format d'URL peut être un sous-répertoire (par exemple yourstore.com/fr/), un sous-domaine ou un domaine par pays. Dans l'aide officielle, le sous-répertoire est recommandé à la plupart des boutiques, car il est simple à configurer et partage la réputation du domaine d'origine. Il y est aussi précisé que les moteurs de recherche valorisent le contenu localisé de façon originale.

## La différence entre traduction et localisation

La traduction consiste à remplacer des mots par ceux d'une autre langue ; la localisation consiste à adapter au pays visé, selon sa culture, ses habitudes et son comportement d'achat, jusqu'aux formulations et à la façon de présenter le contenu. Le multilinguisme de Shopify est avant tout un mécanisme de traduction. Translate & Adapt permet aussi de changer les formulations selon le marché, mais c'est à l'exploitant de réfléchir à ce qu'il faut changer et comment, puis de le corriger à la main.

Voici des exemples d'éléments à revoir lors de la localisation :

- Les unités et les tailles (cm/pouces, tailles japonaises/tailles internationales)
- La manière de transmettre l'attrait du produit (pays sensibles aux fonctionnalités, pays sensibles à l'histoire)
- Le texte dans les images, les mannequins des photos et les scènes d'utilisation

### Faire avancer la localisation avec l'IA

Avec Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, il suffit de choisir la langue et le pays visé pour que l'IA propose la localisation, que vous pouvez ensuite corriger directement.

| Élément | Shopify (fonctions natives + Translate & Adapt) | Leap |
|---|---|---|
| Prix (mensuel) | Basic : à partir de 4 850 yens (paiement mensuel) | À partir de 0 yen (forfaits payants à partir de 9 800 yens, hors taxes) |
| Frais | Paiement par carte en ligne avec Shopify Payments : pour Basic, 3,55 % au niveau national et 3,9 % à l'international. Avec un prestataire de paiement externe, frais de transaction (2 % pour Basic) | 6 % du chiffre d'affaires (frais de paiement par carte inclus) |
| Multilinguisme | Jusqu'à 20 langues (30 pour Plus). Traduction automatique limitée à 2 langues pour les boutiques au Japon | De 1 à 10 langues selon le forfait, illimité |
| Multidevise et paiement | Prix affichés en devise locale (Shopify Payments requis) | Dollar américain, euro, yen, paiement par carte |
| Localisation | Ajustement manuel par marché par l'exploitant | L'IA propose et corrige |
| Acquisition de clients | Création de campagnes e-mail (tous les forfaits) | Newsletters, CRM, rédaction de blog par IA |
| BtoB | Shopify B2B (de Basic à Advanced, jusqu'à 3 catalogues ; illimité pour Plus) | Panier dédié au BtoB |
| Personnalisation | Très extensible avec les thèmes et les applications | Inférieure à Shopify |

Remarque : En novembre 2026. Informations issues des pages de tarifs et de l'aide officielle de chaque éditeur.

Si vous souhaitez peaufiner le design et les fonctionnalités avec des applications, Shopify est le bon choix ; si vous voulez confier à l'IA la localisation et l'acquisition de clients à l'étranger, Leap convient mieux.

## FAQ

**Q. Combien de langues Shopify prend-il en charge ?**

A. Shopify prend en charge jusqu'à 20 langues avec les forfaits Basic, Grow, Shopify et Advanced, et jusqu'à 30 langues avec Shopify Plus. Toutefois, pour une boutique située au Japon, Translate & Adapt ne traduit automatiquement que 2 langues en plus de la langue par défaut.

**Q. Existe-t-il des applications de traduction gratuites pour Shopify ?**

A. Oui. Translate & Adapt, l'application officielle de Shopify, est gratuite et permet la traduction automatique de 2 langues au maximum, ainsi que la traduction manuelle d'autant de langues que nécessaire. Weglot, Langify et Transcy proposent aussi des forfaits gratuits aux fonctions limitées.

**Q. Pourquoi rien n'est traduit alors que j'ai ajouté une langue sous Shopify ?**

A. Parce qu'en ajoutant simplement une langue, seuls les textes fixes du thème et du paiement sont traduits. Les descriptions de produits et autres contenus doivent être traduits avec une application de traduction. Certains éléments, comme les tags, les images de produits ou l'affichage d'applications d'autres éditeurs, ne peuvent pas être traduits en raison du fonctionnement du système.

**Q. Peut-on vendre à l'étranger avec la seule traduction automatique de Shopify ?**

A. On peut vendre avec la seule traduction automatique, mais il est recommandé de faire vérifier par une personne les noms de produits, les termes techniques et les formulations de la marque. Comme les traductions corrigées à la main ne sont pas écrasées par la traduction automatique, il est efficace de commencer par les pages produits les plus visitées.

## Synthèse et enseignements

Pour le multilinguisme de Shopify, les rôles sont répartis : « l'ajout de langues » relève des fonctions natives, « la traduction du contenu » relève des applications. Pour les boutiques au Japon, l'application gratuite Translate & Adapt ne traduit automatiquement que 2 langues ; à partir de 3 langues, il faut donc assumer le coût d'une application payante ou l'effort de la traduction manuelle.

Autre point facile à négliger : une traduction réussie ne garantit pas les ventes. La localisation, qui adapte au pays visé jusqu'aux unités, aux formulations et au texte des images, n'est pas un réglage d'outil, mais un travail consistant à décider « comment changer ». Si vous déterminez d'abord à quels clients de quel pays vous voulez transmettre quel message, avant même de penser au nombre de langues, le choix de l'application devient aussi plus simple.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Vendre dans plusieurs langues - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages)
- [Exigences et points à considérer pour vendre dans plusieurs langues - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Gérer les langues de la boutique - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages/manage-languages)
- [Ajouter des traductions avec l'application Translate & Adapt - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [Traduire automatiquement le contenu avec l'application Translate & Adapt - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app/automatic-translation)
- [Exigences et points à considérer pour utiliser l'application Translate & Adapt - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app/requirements)
- [SEO international pour les marchés - Centre d'aide Shopify (japonais)](https://help.shopify.com/ja/manual/markets/seo)
- [Forfaits et tarifs - Shopify Japon](https://www.shopify.com/jp/pricing)
- [Shopify Translate & Adapt - Shopify App Store](https://apps.shopify.com/translate-and-adapt?locale=ja)
- [Weglot ‑ Translate Your Store - Shopify App Store](https://apps.shopify.com/weglot?locale=ja)
- [langify ‑ translate your store - Shopify App Store](https://apps.shopify.com/langify?locale=ja)
- [Transcy - Shopify App Store](https://apps.shopify.com/transcy-multiple-languages?locale=ja)
- [Tarifs - Leap (japonais)](https://www.leap.site/ja/pricing/)
