---
layout: ec-guide-post.njk
title: "Google Shopping : configuration et optimisation | Stratégie d'enchères et flux produits pour maximiser le ROAS"
description: "Fonctionnement de Google Shopping, configuration de Merchant Center, création du flux produits, choix entre Performance Max et campagne Shopping standard : enchères et étiquettes personnalisées pour maximiser le ROAS."
thumbnail: https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-23
topic: marketing
locale: fr
tags:
  - ec-guide
  - Google Ads
  - acquisition et publicité
  - ROAS
  - Performance Max
  - marketing
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Une équipe d'experts du commerce international
---

## En bref : ce qu'il faut savoir pour maximiser le ROAS avec Google Shopping

Quand on gère une boutique en ligne, on finit par se heurter à deux problèmes : « le trafic n'est pas au rendez-vous » et « malgré le budget publicitaire, le ROAS reste instable ». Google Shopping est l'un des leviers les plus efficaces dans ce cas.

Google Shopping est un format publicitaire qui affiche, tout en haut des résultats de recherche Google, l'image du produit, son prix et le nom de la boutique. Contrairement à une annonce textuelle, l'internaute voit l'aspect et le prix du produit avant de cliquer, ce qui permet de n'amener sur votre site que des visiteurs réellement disposés à acheter.

Pour diffuser, il faut enregistrer un flux produits dans Google Merchant Center (GMC) et le relier à un compte Google Ads. Il existe trois grandes façons de créer ce flux : la saisie manuelle dans un tableur, le fichier XML et la synchronisation automatique avec une plateforme e-commerce comme Shopify. Chacune a ses avantages et ses points de vigilance.

Deux types de campagnes sont possibles : « Shopping standard » et « Performance Max » (P-MAX). P-MAX, où l'IA optimise automatiquement tous les emplacements de diffusion, convient aux débutants. Shopping standard convient aux utilisateurs de niveau intermédiaire ou avancé qui veulent piloter le ROAS groupe de produits par groupe de produits.

Cet article suit un parcours progressif, de l'ouverture du compte GMC à la création du flux, puis à la configuration des campagnes et au réglage du ROAS par groupe de produits grâce aux étiquettes personnalisées. Il présente aussi des cas où l'amélioration du flux produits a fait nettement progresser le ROAS. Lisez-le jusqu'au bout.

## Qu'est-ce que Google Shopping ? Fonctionnement et trois atouts

### Une visibilité supérieure à celle des annonces de recherche

Google Shopping affiche des annonces sous forme de carrousel tout en haut des résultats de recherche Google, en fonction des mots-clés saisis par l'internaute. Elles apparaissent souvent au-dessus des annonces textuelles classiques et occupent une grande surface sur smartphone. Lorsqu'une requête contient un nom de produit, par exemple « baskets homme », l'image, le prix et le nom de la boutique s'affichent en liste, et l'internaute peut comparer plusieurs produits côte à côte.

La diffusion ne se limite pas aux résultats de recherche : elle couvre aussi l'onglet Shopping, Google Images, YouTube et Google Maps. Avec une campagne P-MAX, les annonces sont également diffusées sur Gmail, le Réseau Display de Google et les emplacements Demand Gen, ce qui permet de multiplier les points de contact avec une seule campagne.

### Montrer l'information avant le clic pour renforcer l'intention d'achat

Le grand atout de Google Shopping est que l'internaute voit le nom du produit, son prix et le nom de la boutique avant de cliquer. Seuls arrivent sur le site ceux qui connaissent déjà le produit, ce qui réduit le risque qu'un visiteur reparte en se disant « ce n'est pas ce que je pensais ».

De plus, le paiement se fait au clic (pour les campagnes Shopping standard) : si l'annonce est affichée sans être cliquée, aucun coût n'est facturé. Comme elle permet de cibler des internautes à forte intention d'achat, c'est un format dont le rapport coût-efficacité est facile à piloter pour un e-commerçant.

### Un coût par clic souvent inférieur à celui de la recherche

À conditions égales, le coût par clic (CPC) de Google Shopping a tendance à être inférieur à celui des annonces de recherche. Deux facteurs l'expliquent principalement : de nombreux concurrents ne se sont pas encore lancés à cause de la complexité de la configuration, et les emplacements disponibles sont multiples. Dans le cas d'un annonceur, le passage au Shopping a même fait baisser le CPA d'environ cinq fois par rapport à la recherche. Un CPC bas permet d'obtenir plus de sessions avec le même budget et de passer plus facilement à l'étape suivante, comme le remarketing.

## Ouvrir et configurer Google Merchant Center, étape par étape

### Création du compte et enregistrement des informations de l'entreprise

Pour démarrer avec Google Shopping, commencez par créer un compte Google Merchant Center (GMC). Rendez-vous sur la page d'inscription, connectez-vous avec le compte Google de votre choix, puis saisissez le nom de la boutique, le pays et le fuseau horaire.

Une fois dans l'interface d'administration, enregistrez les informations suivantes dans l'ordre :

- Le nom officiel de l'entreprise (le nom de boutique affiché aux internautes)
- L'adresse et le numéro de téléphone (nécessaires pour prouver l'existence réelle de l'entreprise)
- Les frais de livraison (utilisés pour calculer le « prix total » affiché dans l'annonce)
- Les taxes (au Japon, les prix sont généralement enregistrés toutes taxes comprises)

### Validation de la propriété du site web (vérification et revendication)

C'est souvent à cette étape que beaucoup de responsables butent lors de l'inscription à GMC. Google propose plusieurs méthodes pour vérifier que l'annonceur administre bien le site.

Si vous utilisez une plateforme e-commerce comme Shopify, BASE ou STORES, la méthode la plus simple consiste à coller une balise HTML dans la section head du site. L'interface de la plateforme comporte souvent un champ dédié au « code de validation Google » : il suffit d'y coller le code pour terminer la vérification. Si Google Analytics ou Google Tag Manager est déjà installé, vous pouvez aussi choisir une validation via ces outils.

### Liaison avec le compte Google Ads

Une fois GMC configuré, reliez-le à votre compte Google Ads. Dans les paramètres de GMC, ouvrez « Comptes associés », saisissez l'identifiant du compte Google Ads à relier et envoyez la demande de liaison. La liaison est terminée dès que vous acceptez la demande côté Google Ads. Ensuite, les informations produits enregistrées dans GMC sont reprises dans Google Ads et vous pouvez créer des campagnes Shopping.

## Créer le flux produits : trois méthodes (tableur, XML, synchronisation Shopify)

### Méthode 1 : création manuelle dans Google Sheets

Pour créer le flux à la main, téléchargez le modèle Google Sheets depuis « Produits > Flux » dans l'interface GMC. Après avoir renseigné les attributs nécessaires, réglez la « planification de récupération » sur « tous les jours » : il suffira alors de mettre à jour la feuille pour que la modification soit reprise dans GMC le lendemain.

Les principaux attributs obligatoires sont l'identifiant unique du produit (id), le titre (title), la description (description), l'URL de la page produit (link), l'URL de l'image (image_link), la disponibilité (availability), le prix (price) et la marque (brand). La couleur (color), la taille (size) et l'identifiant de groupe de produits (item_group_id) sont facultatifs, mais les renseigner permet d'atteindre plus facilement les internautes qui effectuent des recherches précises.

Cette méthode convient aux catalogues réduits, aux mises à jour peu fréquentes et aux premiers tests de diffusion.

### Méthode 2 : flux XML et intégration système

Quand le catalogue atteint plusieurs centaines ou milliers de produits, la gestion manuelle dans un tableur trouve ses limites. On utilise alors un flux au format XML : votre système de gestion e-commerce ou votre base de données génère automatiquement un XML conforme aux spécifications de Google et l'envoie régulièrement à une URL donnée.

Cette méthode demande un investissement de développement au départ, mais toute modification des informations produits est reprise automatiquement dans GMC, de sorte que les variations de prix et les ruptures de stock sont reflétées quasiment en temps réel. Pour un e-commerçant avec beaucoup de références, il est réaliste de viser à terme l'intégration XML afin de garantir une diffusion stable.

### Méthode 3 : application d'une plateforme e-commerce comme Shopify (recommandée)

Avec Shopify, il suffit d'installer le canal « Google & YouTube » depuis l'App Store et de le connecter au compte GMC pour que la synchronisation du flux soit en place. Les informations produits enregistrées dans Shopify sont automatiquement converties au format Google et envoyées à GMC. Les mises à jour de stock et de prix sont aussi reprises automatiquement, ce qui réduit considérablement le travail de gestion du flux.

BASE, STORES et d'autres plateformes proposent également des applications de synchronisation similaires : c'est le parcours le plus simple pour un débutant. Pour démarrer, mieux vaut d'abord envisager la synchronisation par la plateforme, puis passer au XML lorsqu'un contrôle plus fin du flux devient nécessaire.

## Performance Max ou Shopping standard : comment choisir

### Caractéristiques de la campagne Shopping standard et cas d'usage

La campagne Shopping standard est le format historique : la diffusion se limite au réseau de recherche de Google et à quelques autres emplacements, et vous pouvez régler manuellement les enchères par groupe de produits. Cela permet de décider, par exemple, de renforcer les enchères sur une catégorie à forte marge ou de les baisser sur une marque très disputée.

Lors de la création, choisissez comme objectif « Ventes », comme type de campagne « Shopping » et comme sous-type « Campagne Shopping standard ». Pour les enchères, vous pouvez choisir entre « ROAS cible », « Maximiser les clics » et « CPC manuel ».

Ce type de campagne convient aux annonceurs de niveau intermédiaire ou avancé qui disposent déjà de données de conversion et souhaitent piloter le ROAS par groupe de produits.

### Caractéristiques de la campagne P-MAX et cas d'usage

P-MAX (Performance Max) est un format de campagne où l'IA optimise automatiquement la diffusion sur tous les emplacements à partir du flux produits et des visuels et textes enregistrés. Une seule campagne diffuse sur la recherche, l'onglet Shopping, YouTube, Gmail, Display, Demand Gen et Google Maps, et l'IA détermine elle-même les emplacements et les enchères les plus efficaces.

Pour les enchères, vous choisissez entre « Maximiser la valeur de conversion » (avec possibilité de fixer un ROAS cible) et « Maximiser les conversions » (avec possibilité de fixer un CPA cible). Comme l'apprentissage automatique de Google s'occupe de l'optimisation, aucun réglage fin par emplacement n'est nécessaire. En contrepartie, la transparence sur les lieux de diffusion est moindre qu'avec Shopping standard.

Ce format convient aux annonceurs débutants, à ceux qui veulent d'abord tester Google Shopping, ou à ceux qui cherchent une large couverture sur plusieurs emplacements.

## Enchères et optimisation du flux pour maximiser le ROAS

### Fixer un ROAS cible pour piloter la rentabilité

Parmi les indicateurs qui permettent d'évaluer les résultats de Google Shopping, l'un des plus importants est le ROAS (Return on Advertising Spend, retour sur dépenses publicitaires). Il se calcule ainsi : chiffre d'affaires issu de la publicité ÷ dépenses publicitaires × 100 %. Par exemple, si 10 000 yens de publicité génèrent 100 000 yens de ventes, le ROAS est de 1 000 %.

Pour fixer un ROAS cible, on part du taux de marge brute du produit. Pour un produit à 40 % de marge brute, le ROAS minimal pour rentabiliser la dépense publicitaire est de 250 % ; on fixe l'objectif en y ajoutant la marge de profit souhaitée. Avec une campagne Shopping standard et la stratégie d'enchères « ROAS cible », l'apprentissage automatique de Google ajuste automatiquement les enchères pour atteindre cet objectif.

Comme la valeur de conversion (le montant des achats) doit être transmise correctement à Google Ads grâce au balisage, la première chose à faire est de vérifier que le suivi des conversions fonctionne bien.

### Optimiser le ROAS par groupe de produits avec les étiquettes personnalisées

À mesure que l'on exploite Shopping standard, on souhaite souvent adapter l'objectif de ROAS à la situation des produits : produits à forte marge, produits saisonniers, produits en surstock, etc. La fonction « étiquettes personnalisées » de GMC est alors très utile.

On peut ajouter jusqu'à cinq étiquettes personnalisées dans le flux, des attributs facultatifs que l'on nomme librement, par exemple « high_margin », « sale_item » ou « low_stock ». En segmentant les groupes de produits avec ces étiquettes dans Google Ads et en attribuant à chaque groupe une stratégie d'enchères ou un ROAS cible différent, on répartit le budget selon la rentabilité des produits.

Pour cela, renseignez les étiquettes dans la colonne d'étiquettes personnalisées du flux, puis, dans les paramètres de la campagne Google Ads, subdivisez les « groupes de produits » selon ces étiquettes. La configuration initiale demande du travail, mais elle contribue fortement à stabiliser le ROAS et à optimiser les dépenses publicitaires.

### La qualité du flux : le chemin le plus court vers un meilleur ROAS

Autant que la stratégie d'enchères, voire davantage, c'est la qualité du flux produits qui influe sur le ROAS. Si les informations du flux sont insuffisantes ou si les titres sont vagues, comme « Produit A », Google ne peut pas afficher l'annonce sur les bons mots-clés et les impressions se multiplient auprès d'internautes peu enclins à acheter.

L'optimisation du titre produit est l'amélioration la plus efficace. Avec un format du type « marque + nom du produit + couleur + taille + matière », qui place en début de titre les mots-clés que les internautes sont susceptibles de saisir, le taux de clics comme le taux de conversion s'améliorent plus facilement. La qualité des images compte aussi : utilisez des images haute résolution sur fond blanc et évitez les textes ou cadres en surimpression.

## Études de cas : des flux produits améliorés et un ROAS en forte hausse

### Cas de Keyword Marketing (Keymarke) : le passage à Google Shopping divise le CPA par 5 par rapport à la recherche

D'après un cas publié par l'agence de publicité Keyword Marketing (Keymarke), l'ajout de Google Shopping à un compte qui diffusait des annonces de recherche et display a donné les résultats suivants : un coût par clic environ quatre fois inférieur à celui de la recherche, un CPA environ cinq fois inférieur et un ROAS environ deux fois supérieur.

Comme Google Shopping met en avant l'image et le détail du produit, les internautes sont triés avant même le clic : les clics inutiles diminuent, et le CPA comme le ROAS s'améliorent nettement. Ce cas montre qu'un annonceur qui n'utilise que la recherche peut obtenir de bons résultats rien qu'en ajoutant Google Shopping.

### Un cas où l'optimisation du flux de données a doublé les conversions et divisé le CPA par deux

Dans un compte rendu de séminaire publié par dfplus.io, une plateforme de gestion de flux de données, un cas est présenté où l'optimisation du flux de données de Google Shopping a doublé les conversions et divisé le CPA par deux. Les points d'amélioration cités sont l'ajout dans les titres de mots-clés reflétant l'intention de recherche, le remplacement par des images de meilleure qualité, la saisie exacte des codes GTIN (codes-barres) et la mise à jour en temps réel de la disponibilité.

Améliorer le flux, c'est poser des fondations dont l'effet se prolonge une fois le travail fait. Dans certains cas, améliorer d'abord la qualité du flux plutôt que de modifier la stratégie d'enchères offre le meilleur résultat pour le moins d'effort.

## Vendre aussi à l'étranger avec Google Shopping

Pour vendre aussi à l'étranger avec Google Shopping, il faut ajouter dans Google Merchant Center les pays de vente aux données produits, aligner la langue, la devise et les frais de livraison pour ces pays, puis inclure aussi ces pays comme cibles de diffusion dans Google Ads. Ajouter un pays dans Merchant Center ne l'inclut pas automatiquement dans les campagnes publicitaires : il faut donc configurer les deux interfaces (d'après l'aide de Google Merchant Center, novembre 2026).

### Aligner la langue et la devise du pays de vente

L'aide de Merchant Center indique qu'on peut ajouter à un pays cible, à partir d'une source de données existante, des pays où l'on parle la même langue. Pour diffuser dans un pays d'une autre langue, il faut fournir des données produits traduites dans cette langue. La page de destination du produit doit utiliser la même langue que les données produits, et changer automatiquement la langue ou la devise de la page selon la localisation de l'internaute est considéré comme une infraction aux exigences.

Pour la devise, il faut en principe enregistrer les prix dans une devise prise en charge dans le pays cible. Si l'on ne peut pas fournir de prix en devise étrangère, on peut recourir à la conversion automatique des devises ; l'aide précise toutefois que, avec cette conversion, les consommateurs peuvent avoir le sentiment que l'annonceur n'est pas établi dans leur pays.

### Configurer frais de livraison, taxes et campagne pays par pays

Les frais de livraison doivent être définis pour tous les pays choisis dans la source de données, dans la même devise que les produits. Si vous utilisez la devise du pays cible, respectez les exigences de prix et de taxation de ce pays. Pour Shopping et les fiches gratuites, seules les taxes de type TVA (VAT, GST, etc.) sont concernées. Enfin, créez dans Google Ads une campagne portant sur ces produits et incluez dans le ciblage géographique tous les pays que vous avez ajoutés.

Pour préparer des pages produits multilingues qui serviront de pages de destination, il existe des outils comme Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, avec lequel on peut mener par chat jusqu'à la localisation adaptée aux pays visés.

## FAQ

**Q. À partir de quel budget faut-il démarrer avec Google Shopping ?**

A. Il n'y a pas de réponse unique, mais, pour collecter suffisamment de données au départ, on retient souvent de 3 000 à 5 000 yens par jour. Cependant, lorsque le prix unitaire est élevé, le nombre de conversions reste souvent faible et l'apprentissage de l'IA prend du temps. Considérez les un à deux premiers mois comme une période de collecte de données et observez l'évolution des clics et des conversions plutôt que le ROAS. Une fois assez de données accumulées, passer à une stratégie d'enchères avec ROAS cible aide à stabiliser la campagne.

**Q. Que vérifier lorsque le flux produits est refusé à l'examen ?**

A. La cause la plus fréquente de refus est l'« écart de prix ». Si le prix enregistré dans le flux diffère de celui affiché sur la page produit vers laquelle pointe l'annonce, le produit est refusé. Vérifiez que les prix toutes taxes comprises correspondent. Vient ensuite la « non-conformité des images » : une image avec du texte ou un cadre en surimpression, ou de trop faible résolution, est rejetée. Vérifiez aussi que le lien produit du flux mène bien à la page produit : un lien vers une page en erreur 404 entraîne un refus immédiat.

**Q. Peut-on utiliser à la fois une campagne P-MAX et une campagne Shopping standard ?**

A. Techniquement oui, mais, avec le même compte GMC et les mêmes produits, la campagne P-MAX est souvent diffusée en priorité selon les spécifications de Google. Pour les faire fonctionner en parallèle, il faut ajuster la configuration : par exemple, attribuer tous les produits à P-MAX et seulement certains groupes de produits à Shopping standard, ou jouer sur le réglage de priorité de la campagne P-MAX. Il est plus facile de vérifier les résultats en testant d'abord un seul type, puis en essayant l'autre une fois la gestion maîtrisée.

**Q. Pour diffuser Google Shopping à l'étranger, la page produit doit-elle être dans la même langue que les données produits ?**

A. Oui. L'aide de Google Merchant Center indique que la page de destination du produit doit utiliser la même langue que les données produits (novembre 2026). Si vous diffusez avec des données produits en anglais, préparez une page produit affichée en anglais et configurez-la de sorte que la langue ne change pas automatiquement selon la localisation de l'internaute.

## Synthèse et enseignements : avec Google Shopping, tout se joue sur la qualité du flux et la combinaison des enchères

Google Shopping est un format publicitaire très directement lié à l'acquisition de trafic pour une boutique en ligne. De l'ouverture de Google Merchant Center à la création du flux puis au lancement des campagnes, le chemin n'est pas difficile si l'on suit les étapes une à une.

Le facteur le plus important pour progresser est la « qualité du flux produits ». Un flux précis et détaillé est le carburant qui permet à l'IA d'afficher l'annonce au bon moment à la bonne personne. En y ajoutant la gestion du ROAS par groupe de produits grâce aux étiquettes personnalisées et le bon usage de P-MAX et de Shopping standard, on peut porter le ROAS à un niveau encore supérieur.

Si vous envisagez aussi de diffuser vos publicités en plusieurs langues ou de lancer Google Shopping à l'international, l'optimisation de pages de destination adaptées à chaque marché est indispensable.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Aide Google Ads | À propos des annonces Shopping](https://support.google.com/google-ads/answer/6309035?hl=ja)
- [Aide Google Ads | À propos des campagnes Performance Max](https://support.google.com/google-ads/answer/6309029?hl=ja)
- [Nifty Lifestyle | Qu'est-ce que Google Shopping ?](https://dm.niftylifestyle.co.jp/library/5250/)
- [dfplus.io | Compte rendu du séminaire sur l'optimisation des flux de données (2024)](https://dfplus.io/blog/google-20240306)
- [Prime Numbers | Fonctionnement de Google Shopping](https://primenumbers.co.jp/blog/listingads/google-shopping-ads/)
- [Itsumo. | Avantages de Google Shopping](https://itsumo365.co.jp/blog/post-20174/)
- [MakeShop | Comment démarrer avec Google Shopping](https://www.makeshop.jp/main/knowhow/service/google-shopping-advertising.html)
- [Keyword Marketing | Cas d'adoption de Google Shopping](https://www.kwm.co.jp/blog/shopping-ads/)
- [Configurer des annonces Shopping et fiches gratuites dans plusieurs pays - Aide Google Merchant Center](https://support.google.com/merchants/answer/15404838?hl=ja)
- [Langues et devises acceptées - Aide Google Merchant Center](https://support.google.com/merchants/answer/160637?hl=ja)
