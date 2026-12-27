---
layout: ec-guide-post.njk
title: "Comparatif des systèmes de gestion des stocks pour boutique en ligne｜Comment éliminer les erreurs avec Shopify et un WMS connecté"
description: "Des limites de la gestion des stocks native de Shopify aux différences entre OMS et WMS, en passant par un comparatif des principaux systèmes et la vue d'ensemble de l'automatisation permise par l'intégration : comment éliminer les erreurs de stock dans votre boutique en ligne."
thumbnail: https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop
date: 2026-06-19
topic: inventory
locale: fr
tags:
  - ec-guide
  - Shopify
  - gestion des stocks
  - WMS
  - OMS
  - intégration de systèmes
  - automatisation
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts du commerce à l'international
---

## En bref : que change l'intégration d'un système de gestion des stocks ? Vue d'ensemble

« La commande est arrivée, mais le produit n'est plus en stock. » « Les quantités de plusieurs places de marché ne concordaient pas, et nous avons vendu deux fois le même article. » Quiconque travaille dans le e-commerce a probablement déjà connu l'une de ces situations.

Pour les entreprises de e-commerce réalisant des milliards de yens de chiffre d'affaires annuel, la précision de la gestion des stocks est directement liée au chiffre d'affaires et à la confiance des clients. Avec des mises à jour manuelles par CSV et des contrôles à l'œil nu, il n'est qu'une question de temps avant d'être dépassé à mesure que le nombre de SKU (références de stock) et de canaux de vente augmente.

Cet article s'articule autour de cinq points :

<strong>(1) Ce que permet la gestion des stocks native de Shopify, et ses limites</strong>  
<strong>(2) La différence entre le type « gestion centralisée des stocks (OMS) » et le type « gestion d'entrepôt (WMS) », et les critères de choix</strong>  
<strong>(3) Caractéristiques et tarifs des principaux systèmes (Next Engine, Logikura, Hapilogi, mylogi, etc.)</strong>  
<strong>(4) Vue d'ensemble de l'automatisation rendue possible par l'intégration OMS et WMS</strong>  
<strong>(5) Concevoir le système pour éviter les erreurs d'expédition et les ventes en double, avec une estimation du rapport coût-bénéfice</strong>

Si vous êtes responsable e-commerce ou dirigeant et que vous touchez aux limites de la gestion manuelle, lisez cet article jusqu'au bout.

---

## Ce que les fonctions standard de Shopify permettent et ne permettent pas

### Les fonctions de gestion des stocks incluses dans Shopify

Shopify offre à lui seul un certain niveau de gestion des stocks. Sur la page produit de l'interface d'administration, on peut consulter le stock de chaque variante (SKU) par couleur et par taille, et si l'option « Suivre la quantité » est activée, le stock est décrémenté automatiquement. L'import et l'export en masse par CSV permettent aussi de mettre à jour d'un coup les stocks d'un nombre assez important de produits.

La page des stocks de l'administration permet en outre de filtrer par état d'expédition ou par quantité en stock, et l'on peut choisir produit par produit de « continuer à vendre » ou de « rendre l'achat impossible » en cas de rupture.

### Trois situations où les fonctions standard atteignent leurs limites

Cependant, à mesure que l'activité grandit, il arrive forcément un moment où les fonctions standard de Shopify ne suffisent plus.

<strong>Problème 1 : l'augmentation du nombre de SKU</strong>  
Avec des produits aux nombreuses variantes comme les vêtements ou l'alimentaire (couleur, taille, saveur, etc.), le nombre de SKU peut atteindre plusieurs centaines, voire plusieurs milliers. Si l'on continue alors à mettre à jour manuellement par CSV, les oublis de mise à jour et les erreurs de saisie deviennent fréquents.

<strong>Problème 2 : la gestion de plusieurs entrepôts</strong>  
Quand on utilise à la fois un entrepôt propre et une logistique externalisée (3PL, logistique tierce), il est difficile de connaître avec précision le stock de chaque site avec les fonctions standard de Shopify, et décider à la main de quel entrepôt expédier chaque commande finit par ne plus suivre.

<strong>Problème 3 : la vente multicanal</strong>  
Si l'on vend à la fois sur Shopify et sur Amazon, Rakuten, Yahoo! Shopping, etc., et que l'on met à jour séparément le stock de chaque place de marché, le stock des produits populaires n'est pas répercuté en temps réel : l'un des canaux affiche une rupture tandis que l'autre continue de vendre en excès. C'est ce qu'on appelle la « vente en double ».

---

## « Gestion centralisée des stocks (OMS) » ou « gestion d'entrepôt (WMS) » : différences et critères de choix

### Le rôle de chacun

Les systèmes de gestion des stocks se répartissent en deux grands types.

Le <strong>type OMS (système de gestion des commandes / Order Management System)</strong> centralise les données de commandes provenant de plusieurs canaux de vente et automatise l'affectation des stocks et les instructions d'expédition. Comme c'est le système qui détermine par quel canal la vente a eu lieu et de quel entrepôt le stock sera expédié, il convient aux vendeurs multicanaux.

Le <strong>type WMS (système de gestion d'entrepôt / Warehouse Management System)</strong> est spécialisé dans les opérations physiques de l'entrepôt : contrôle à la réception, gestion des emplacements, préparation de commandes (picking) et contrôle à l'expédition. Il vise à savoir précisément où se trouve chaque article et en quelle quantité, et à améliorer la précision des expéditions.

### Lequel choisir : repères

En règle générale, <strong>si vous avez 50 SKU ou plus et que vous vendez sur au moins deux places de marché ou canaux</strong>, l'adoption d'un OMS est une option réaliste. Si vous disposez en outre d'un entrepôt propre et que vous expédiez plus de 1 000 colis par mois, un WMS mérite aussi d'être envisagé.

En combinant OMS et WMS, on peut automatiser entièrement le flux « import des commandes → affectation des stocks → instruction d'expédition → travail en entrepôt → mise à jour du stock ». C'est la conception idéale, qui limite le plus les erreurs et réduit aussi les coûts de personnel.

---

## Comparatif des principaux systèmes : caractéristiques, tarifs et mode d'intégration avec Shopify

### Next Engine (Hamee Corporation)

Système de type OMS très connu dans le e-commerce japonais. Il prend en charge plus de 50 places de marché et solutions de boutique, dont Amazon, Rakuten, Yahoo! Shopping et Shopify, et automatise en une seule plateforme la gestion des commandes, la gestion des stocks, la création de produits et la connexion à l'entrepôt. L'intégration avec Shopify fonctionne par API en temps réel, de l'import des commandes jusqu'à la mise à jour des stocks, le tout de façon automatique.

Le tarif se compose d'un abonnement de base de 2 200 yens par mois (taxes comprises) et d'une facturation à l'usage selon le nombre de commandes, de l'ordre de quelques yens à une dizaine de yens par commande. La grille devient plus avantageuse à mesure que le volume augmente, et le système est très utilisé par les entreprises de e-commerce dont le chiffre d'affaires mensuel dépasse 10 millions de yens.

### Logikura

Système SaaS fort de ses fonctions WMS, qui prend en charge le picking et le contrôle à l'expédition par scan de codes-barres. L'intégration avec Shopify se fait automatiquement par API, et la synchronisation des quantités est quasi instantanée. Le coût mensuel varie selon la taille ; des formules permettent de démarrer à petite échelle, ce qui convient aux entreprises de e-commerce disposant de leur propre entrepôt.

### Hapilogi (Hapilogi Co., Ltd.)

Sa particularité est de proposer ensemble le service d'expédition (3PL) et le système. Pour les vendeurs qui n'ont pas d'entrepôt et veulent externaliser, il est pratique de disposer à la fois du travail en entrepôt et du WMS. L'intégration avec Shopify passe par une application, et les données de commandes sont transmises automatiquement à l'entrepôt.

### mylogi (Mylogi Inc.)

WMS cloud relativement récent, qui se distingue par des tarifs faciles d'accès : aucun frais initial et des abonnements mensuels à partir de quelques dizaines de milliers de yens. Il peut se connecter à Shopify, mais aussi à BASE et ColorMe Shop, et il est de plus en plus choisi comme premier WMS par les petites et moyennes entreprises de e-commerce.

---

## Vue d'ensemble de l'automatisation permise par l'intégration OMS et WMS

### Enchaîner automatiquement « import des commandes → instruction d'expédition → mise à jour du stock »

Lorsque l'intégration est bien conçue, le flux suivant fonctionne sans intervention humaine.

<strong>ÉTAPE 1 : import des commandes</strong>  
Les données de commandes de plusieurs places de marché sont automatiquement rassemblées dans l'OMS. Le contenu des commandes, les informations clients et le statut des paiements sont gérés de façon centralisée, et le système se charge de la détection des doublons et du traitement des annulations.

<strong>ÉTAPE 2 : affectation des stocks et instruction d'expédition</strong>  
L'OMS consulte l'état des stocks, affecte automatiquement le stock et envoie l'instruction d'expédition à l'entrepôt (WMS). À ce stade, on sait de quel entrepôt, avec quel transporteur et à quel moment la commande sera expédiée.

<strong>ÉTAPE 3 : travail en entrepôt et expédition</strong>  
Le WMS génère la liste de picking, puis le contrôle par scan de codes-barres, l'emballage et l'édition de l'étiquette d'expédition sont réalisés. Le double contrôle destiné à éviter les erreurs d'expédition est aussi assuré par le système.

<strong>ÉTAPE 4 : mise à jour du stock et du statut</strong>  
Une fois l'expédition terminée, les quantités sont répercutées en temps réel sur Shopify et sur chaque place de marché. Le numéro de suivi est aussi communiqué automatiquement au client par e-mail.

En automatisant ce cycle, on peut ramener à presque zéro un travail qui occupait auparavant les équipes pendant plusieurs heures par jour.

---

## Concevoir le système pour éviter les erreurs d'expédition et les ventes en double

### Où surviennent les erreurs d'expédition

La plupart des erreurs d'expédition se concentrent là où une personne décide à vue. Ordres d'expédition écrits à la main, mise à jour du stock par collage de CSV, picking à l'œil sans codes-barres : tant que ces étapes analogiques existent, les erreurs ne tomberont jamais à zéro.

Le principe de base de la conception du système est de remplacer autant que possible les étapes qui font intervenir le jugement humain. Concrètement, trois mesures sont efficaces.

<strong>(1) Affectation des stocks en temps réel</strong>  
Dès que la commande est confirmée, le système réserve le stock et le répercute immédiatement sur les quantités affichées dans les autres canaux. On écarte ainsi le risque de vendre le même produit simultanément sur plusieurs canaux.

<strong>(2) Contrôle par code-barres obligatoire</strong>  
À l'expédition, le système vérifie par scan de codes-barres que le produit est le bon et que la quantité est correcte. Comme on ne s'en remet pas uniquement à l'œil, la précision ne baisse pas, même en période de forte activité.

<strong>(3) Intégration en temps réel des annulations et des retours</strong>  
Lorsqu'une annulation ou un retour survient, l'information parvient aussitôt à l'OMS et au WMS, et les quantités en stock sont rétablies. Si cette liaison est tardive, il reste des commandes impossibles à expédier et des écarts de stock s'accumulent.

### Comment raisonner sur le rapport coût-bénéfice

Le coût d'adoption d'un système de gestion des stocks varie selon la taille, mais se situe généralement entre 30 000 et 300 000 yens par mois. En face, l'estimation du coût de personnel et du traitement des erreurs de la gestion manuelle donne ceci :

- Temps passé par une personne à mettre à jour les stocks : 2 heures par jour × 20 jours par mois = 40 heures par mois
- Converti à 3 000 yens de l'heure : environ 120 000 yens par mois
- Coût de traitement par erreur d'expédition (réexpédition, gestion de la réclamation, remboursement, etc.) : en moyenne de 5 000 à 10 000 yens

À raison de 10 erreurs d'expédition par mois, cela représente à lui seul un coût de 50 000 à 100 000 yens par mois. Comparé au coût du système, on observe dans bien des cas un retour sur investissement en 1 à 3 mois après la mise en service.

---

## Exemples concrets : des entreprises qui ont transformé leur exploitation grâce à l'intégration de systèmes

### Iris Ohyama : l'optimisation de la gestion des stocks e-commerce

Iris Ohyama, qui propose un large éventail d'articles ménagers et d'électroménager, gère des dizaines de milliers de SKU, voire plus, sur plusieurs canaux dont Amazon, Rakuten et sa propre boutique en ligne. L'entreprise a mis en place une gestion centralisée des stocks reposant sur l'intégration OMS et WMS, et a obtenu la synchronisation des stocks en temps réel entre les canaux ainsi que l'automatisation des expéditions. C'est un cas de référence dans le e-commerce : il limite à la fois le surstock et le risque de rupture, et traite un grand volume de commandes avec peu de personnel.

### Visionary Holdings (Megane Super, etc.) : la transformation numérique de la gestion des stocks

Visionary Holdings, qui exploite notamment Megane Super, s'est attaqué à la gestion unifiée des stocks des magasins physiques et du e-commerce. Dans le cadre d'une stratégie omnicanale, le groupe a mis en place un système qui gère en temps réel et de façon centralisée le stock des magasins et celui du e-commerce, ce qui rend possibles des expériences comme « en rupture en magasin, mais commandable en ligne » ou « retrait en magasin du stock en ligne ». Ce cas est remarqué pour avoir résolu par l'automatisation la complexité de la gestion des SKU.

---

## La gestion des stocks quand on vend aussi à l'étranger

Pour la gestion des stocks quand on vend aussi à l'étranger, l'essentiel est de suivre le stock par site selon « où se trouve quoi et en quelle quantité », et de renseigner dans la base produits les informations nécessaires au dédouanement.

Dans Shopify, on peut enregistrer des entrepôts, des magasins ou des services de logistique externalisée comme des « emplacements » (Locations) et gérer le stock de chacun. Le nombre d'emplacements que l'on peut ajouter dépend de la formule. Même si le stock se trouve dans un entrepôt à l'étranger ou chez un prestataire logistique, l'enregistrer comme emplacement permet de le suivre séparément de l'entrepôt national. L'emplacement auquel les commandes en ligne sont affectées peut être défini par des règles d'affectation automatique fondées sur la disponibilité du stock et la distance par rapport au client.

L'autre point concerne les informations produit nécessaires à la douane. Dans Shopify, on peut enregistrer pour chaque produit le pays d'origine et le code SH (code HS, servant à classer les marchandises dans le commerce international), et les saisir ou les corriger en masse par édition groupée ou par CSV. Ces informations servent à l'estimation des droits de douane et des taxes à l'importation affichée aux clients étrangers au moment du paiement. Shopify indique que des codes manquants ou erronés peuvent entraîner des retards au dédouanement, une saisie ou un refus d'importation.

Si vous êtes connecté à un OMS ou à un WMS, décidez d'abord dans quel système gérer le pays d'origine et le code SH, et vers quels systèmes les synchroniser : les expéditions à l'étranger pourront alors suivre plus facilement le même flux que les expéditions nationales. Si vous souhaitez gérer ensemble, dans une boutique en ligne propre tournée vers l'étranger, les pays de vente de chaque produit et l'affichage des prix en plusieurs devises, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est aussi une option.

---

## FAQ

**Q. Faut-il choisir Next Engine ou Logikura ?**

A. La différence principale tient à leur rôle : type OMS ou type WMS. Si vous vendez sur plusieurs places de marché et canaux et souhaitez d'abord automatiser la gestion des commandes, Next Engine (OMS) convient. Si vous avez votre propre entrepôt et voulez améliorer la précision du picking et du contrôle en entrepôt, Logikura (WMS) est plus adapté. Si vous avez les deux besoins, l'association de Next Engine et d'un WMS est aussi une configuration courante.

**Q. Jusqu'à quelle taille la gestion des stocks standard de Shopify suffit-elle ?**

A. À titre indicatif, avec jusqu'à 50 SKU, Shopify comme seul canal de vente et quelques centaines de commandes par mois, les fonctions standard peuvent suffire. Au-delà, le décalage dans la mise à jour des stocks et le risque d'erreurs de saisie augmentent. Si vous vendez déjà sur au moins deux places de marché, nous vous conseillons d'étudier assez tôt un système externe.

**Q. Combien de temps faut-il pour mettre en place un système de gestion des stocks ?**

A. Avec un OMS ou un WMS en mode SaaS, beaucoup de systèmes peuvent être opérationnels en 2 à 4 semaines environ, paramétrage et intégration compris. En revanche, si une connexion avec vos systèmes existants (ERP ou systèmes centraux) est nécessaire ou si les personnalisations sont nombreuses, cela peut prendre 2 à 3 mois, voire davantage. Avant la mise en place, il est important de clarifier vos besoins et de demander au fournisseur une estimation de la durée du projet.

**Q. Si je vends aussi à l'étranger, dois-je gérer le stock séparément du stock national ?**

A. Si le stock se trouve dans un entrepôt à l'étranger ou chez un prestataire logistique, il faut en principe le gérer séparément par site. Dans Shopify, on peut enregistrer des entrepôts comme emplacements et gérer le stock de chacun. En cas d'expédition directe depuis l'entrepôt national vers l'étranger, on peut utiliser le même stock que pour le marché national ; mais si vous enregistrez le pays d'origine et le code SH de chaque produit, ces informations servent à l'estimation des droits de douane et des taxes à l'importation affichée aux clients étrangers.

---

## Synthèse et enseignements : systématiser la gestion des stocks n'est pas une défense, mais un investissement pour progresser

L'automatisation de la gestion des stocks n'est pas une simple mesure défensive pour réduire les erreurs. Le temps et les ressources libérés en confiant au système les tâches qui exigeaient une intervention humaine peuvent être consacrés à des activités offensives : développement de nouveaux produits, marketing, ouverture de nouveaux canaux.

Comme présenté dans cet article, la première étape consiste à évaluer votre situation selon trois axes (nombre de SKU, nombre de canaux de vente, nombre de commandes mensuelles), puis à choisir entre un système de gestion centralisée des stocks (OMS), un système de gestion d'entrepôt (WMS) ou une combinaison des deux.

Les principaux systèmes comme Next Engine, Logikura, Hapilogi et mylogi ont chacun des points forts différents. Si une seule erreur d'expédition survient chaque mois, comparez dès maintenant son coût de traitement au coût du système. Dans la plupart des cas, plus la transition vers un système est précoce, meilleur est le rapport coût-bénéfice.

Une fois la gestion des stocks de votre boutique en ligne optimisée, l'étape suivante se dessine : le e-commerce transfrontalier et l'expansion sur les marchés étrangers. Même pour une présence multicanale sur plusieurs places de marché à l'étranger (Amazon Global, Shopify Markets, Lazada, etc.), la base d'automatisation des stocks bâtie sur le marché national reste directement exploitable.

---

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

---

## Sources et références

- [Qu'est-ce qu'un système de gestion des stocks ? Importance de la gestion des stocks en boutique en ligne et avantages de l'adoption (en japonais) - Shopify](https://www.shopify.com/jp/blog/inventory-management-system)
- [Comparatif des systèmes de gestion des stocks pour boutique en ligne (en japonais) - StockCrew](https://stockcrew.co.jp/insights/24-0016)
- [Tableau comparatif des systèmes de gestion des stocks (en japonais) - ASPIC](https://www.aspicjapan.org/asu/article/31244)
- [Shopify et intégration OMS/WMS (en japonais) - bindec](https://bindec.jp/media/555953145751/)
- [Qu'est-ce qu'un WMS ? (en japonais) - Nippon Express](https://www.nittsu.co.jp/v-site/85.html)
- [Fonctions de gestion des stocks de Shopify et intégration avec Next Engine (en japonais) - Next Engine](https://next-engine.net/ec-blog/shopify-stock-management/)
- [Points clés pour choisir un WMS (système de gestion d'entrepôt) (en japonais) - Nippon Express](https://www.nipponexpress.com/dcx/jp/blog/questions-help-you-choose-wms/index.html)
- [Managing locations - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/locations-management)
- [Adding HS codes to products - Shopify Help Center](https://help.shopify.com/en/manual/international/shipping/hs-codes)
