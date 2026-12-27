---
layout: ec-guide-post.njk
title: "Shopify : configurer la livraison à l'international – zones, tarifs et points de vigilance"
description: "Comment configurer la livraison internationale sur Shopify, des zones de livraison aux types de tarifs, d'après le Centre d'aide Shopify. Avec un exemple de calcul de tarifs au poids à partir de la grille EMS de Japan Post, et des conseils sur les droits de douane, les articles interdits et les commandes test."
thumbnail: https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-11
topic: cross-border
locale: fr
tags:
  - ec-guide
  - Shopify
  - livraison internationale
  - frais de port
  - e-commerce transfrontalier
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Une équipe d'experts en e-commerce
---

## En bref : sur Shopify, la livraison internationale repose sur les zones de livraison et les tarifs

Pour expédier à l'international avec Shopify, il suffit d'ajouter les pays visés à un marché, de les inscrire dans une zone de livraison, puis de définir les frais de port. Les réglages se font dans l'interface d'administration, sous « Paramètres » > « Expédition et livraison ». Les tarifs peuvent être forfaitaires, selon le montant de la commande, selon le poids, etc.

Le montant des frais de port se déduit en général de la grille tarifaire du service de livraison utilisé. Cet article montre, à partir de la grille EMS de Japan Post (la poste japonaise), comment construire des tarifs au poids dans Shopify. Il rassemble aussi les points de vigilance de la livraison internationale : prise en charge des droits de douane, articles que le courrier international n'accepte pas, vérification par une commande test.

Pour choisir le transporteur lui-même (comparatif DHL, FedEx, EMS), consultez [le comparatif des transporteurs internationaux pour le e-commerce transfrontalier](https://www.leap.site/fr/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/). Le présent article se limite aux réglages dans Shopify et à la façon de fixer les frais de port.

Remarque : les noms de menus de l'administration suivent l'interface anglaise de Shopify. Une explication en français figure entre parenthèses.

## Les réglages nécessaires pour expédier à l'international avec Shopify

Pour expédier à l'international avec Shopify, trois éléments sont nécessaires : inclure le pays de vente dans un marché, configurer la zone de livraison et les tarifs, et renseigner le poids des produits. Si l'un des deux premiers manque, l'acheteur étranger ne peut pas choisir de mode de livraison au paiement (checkout) et ne peut donc pas commander.

1. **Ajouter le pays à un marché** : d'après le Centre d'aide Shopify, pour vendre dans un pays, celui-ci doit faire partie d'un marché actif (un groupe de pays et de régions où vous vendez)
2. **Configurer la zone de livraison et les tarifs** : une zone de livraison est un groupe de pays et de régions auxquels s'applique le même tarif. Les frais de port se définissent zone par zone
3. **Renseigner le poids des produits** : avec des tarifs au poids, un produit sans poids est traité comme pesant 0, et un tarif plus bas que prévu s'applique

### Deux modes de configuration de la livraison (novembre 2026)

Shopify est en train de faire passer progressivement la livraison des « profils d'expédition » classiques aux « options d'expédition par marché ». D'après le Centre d'aide, la plupart des boutiques utilisent encore les profils d'expédition, et lors de la mise à niveau, les tarifs existants sont migrés automatiquement.

Pour savoir quel mode votre boutique utilise, ouvrez « Paramètres » > « Expédition et livraison ». Si une section « Profils d'expédition » apparaît, il s'agit du mode classique ; si c'est une section « Options d'expédition », il s'agit du nouveau mode. Les étapes de cet article portent sur le mode des profils d'expédition, utilisé par la plupart des boutiques.

## Comment configurer les zones de livraison et les tarifs à l'international sur Shopify

Pour créer une zone de livraison à l'étranger sur Shopify, ajoutez une zone dans un profil d'expédition, sélectionnez les pays, puis ajoutez le tarif (l'option d'expédition). Si les mêmes frais de port s'appliquent à tous les produits, le « profil général » (General profile), présent par défaut, suffit.

1. Dans l'administration, ouvrir « Paramètres » > « Expédition et livraison »
2. Dans la section « Profils d'expédition », cliquer sur « Profil général »
3. Dans la section des zones de livraison, cliquer sur « Ajouter une zone » et saisir un nom (par exemple Asie, Amérique du Nord)
4. Sélectionner les pays et régions, puis cliquer sur « Terminé »
5. Cliquer sur « Ajouter une option d'expédition », saisir le nom du mode de livraison, le type de tarif et le montant, puis cliquer sur « Terminé »
6. Pour finir, cliquer sur « Enregistrer »

En principe, on découpe les zones par groupes de pays ayant les mêmes frais de port. Si vous utilisez EMS, calquer les zones sur les zones tarifaires de Japan Post (zones 1 à 5) permet d'appliquer directement la grille.

### Des frais de port différents selon le produit : le profil personnalisé

Pour modifier les frais de port de certains produits seulement, comme des articles fragiles ou volumineux, créez un profil dédié via « Ajouter un profil personnalisé ». D'après le Centre d'aide, on peut créer jusqu'à 99 profils personnalisés, et un produit (ou une variante) ne peut appartenir qu'à un seul profil.

Attention : si une commande contient des produits de profils différents, les frais de port de chaque profil s'additionnent en un seul montant. Multiplier les profils rend donc facilement les commandes groupées plus chères à expédier.

## Les types de tarifs Shopify et leur usage

Shopify permet de définir manuellement trois types de tarifs : forfaitaire, selon le montant de la commande et selon le poids. S'y ajoute le « calcul par le transporteur », qui affiche automatiquement au paiement les tarifs du transporteur.

| Type de tarif | Principe | Adapté si… |
|---|---|---|
| Forfaitaire | Des frais de port fixes par commande | les produits ont à peu près la même taille et le même poids |
| Selon le montant de la commande | Des frais de port différents par tranche de montant | vous voulez un seuil de livraison gratuite |
| Selon le poids | Des frais de port différents par tranche de poids total du panier | vous utilisez un courrier international dont le prix varie beaucoup avec le poids |
| Calcul par le transporteur | Les tarifs d'UPS, FedEx, etc. s'affichent au paiement | vous voulez des frais proches du coût réel du transporteur |

Le calcul par le transporteur (méthode qui utilise le compte d'un transporteur tiers) est, d'après le Centre d'aide, disponible avec les forfaits Advanced et Plus. Avec le forfait Grow, il l'est moyennant un supplément mensuel ou en passant au paiement annuel (novembre 2026).

### Configurer la livraison gratuite

Pour offrir la livraison à partir d'un certain montant, choisissez « Proposer la livraison gratuite » dans l'écran de modification de l'option d'expédition et saisissez le « montant minimum de commande ». Comme le coût réel de l'expédition à l'étranger est élevé, reprendre le même seuil que pour le marché intérieur conduit facilement à vendre à perte.

## Fixer les frais de port à l'international : exemple de calcul à partir de la grille EMS

Les frais de port à l'international se déduisent en principe de la grille du service utilisé, en fixant pour chaque tranche de poids un montant qui ne soit pas inférieur au coût réel. Voici un exemple de construction de tarifs au poids dans Shopify à partir de la grille de l'EMS (Express Mail Service) de Japan Post.

### Les tarifs EMS par zone (novembre 2026)

Le tarif EMS dépend de la zone de destination et du poids. Voici les principaux poids (en yens) :

| Poids | Zone 1 (Chine, Corée du Sud, Taïwan) | Zone 2 (reste de l'Asie) | Zone 3 (Océanie, Canada, Mexique, Moyen-Orient, Europe) | Zone 4 (États-Unis) |
|---|---|---|---|---|
| jusqu'à 500 g | 1 450 | 1 900 | 3 150 | 3 900 |
| jusqu'à 1 kg | 2 200 | 3 150 | 4 400 | 5 300 |
| jusqu'à 2 kg | 3 400 | 4 550 | 6 700 | 7 900 |
| jusqu'à 5 kg | 6 400 | 8 150 | 13 000 | 15 100 |

Dans la grille de Japan Post, les tarifs des zones 3 et 4 incluent des suppléments spéciaux. Pour un colis de 1 kg, l'envoi vers Taïwan coûte 2 200 yens et celui vers les États-Unis 5 300 yens, soit plus du double.

### Exemple : construire des tarifs au poids pour les États-Unis

En appliquant tels quels les tarifs EMS à une zone de livraison « États-Unis », on obtient ceci :

| Tranche de poids dans Shopify | Frais de port |
|---|---|
| 0 à 0,5 kg | 3 900 yens |
| 0,5 à 1 kg | 5 300 yens |
| 1 à 2 kg | 7 900 yens |
| 2 kg et plus (sans plafond) | 15 100 yens |

Trois points demandent de l'attention lors du paramétrage :

1. **Inclure le poids de l'emballage** : d'après le Centre d'aide, pour les tarifs au poids, le poids par défaut du colis défini dans la boutique est ajouté au calcul. Si vous y intégrez le poids du carton et du calage, le résultat se rapproche du poids réellement expédié
2. **Laisser vide le plafond de la tranche la plus haute** : si vous saisissez un plafond, une erreur apparaît au paiement pour les commandes plus lourdes. Dans l'exemple, le tarif de 5 kg est appliqué à partir de 2 kg ; si votre boutique reçoit des commandes de plus de 5 kg, ajoutez d'autres tranches (EMS accepte jusqu'à 30 kg)
3. **Ne pas laisser de trou entre les tranches** : d'après le Centre d'aide, en cas de trou, c'est le tarif de la tranche supérieure suivante qui s'applique, et des frais de port étonnamment élevés peuvent s'afficher

### Trois façons de répartir les frais de port

Pour un produit de 6 000 yens pesant 1 kg expédié en un exemplaire aux États-Unis, les 5 300 yens d'EMS représentent environ 88 % du prix du produit. On peut procéder de trois grandes façons :

| Approche | Frais de port payés par l'acheteur | Charge pour la boutique | Adaptée aux boutiques qui… |
|---|---|---|---|
| Suivre le coût réel (au poids) | 5 300 yens | quasi nulle | vendent de nombreux produits de poids différents |
| Intégrer une partie au prix du produit (ex. forfait de 2 500 yens) | 2 500 yens | 2 800 yens par article | veulent éviter que des frais de port élevés fassent renoncer à l'achat |
| Gratuit au-delà d'un montant (ex. à partir de 30 000 yens) | 0 yen à partir de 30 000 yens | 7 900 yens pour une commande de 2 kg (environ 26 % du montant) | reçoivent beaucoup de commandes groupées et disposent d'une marge brute confortable |

Si vous intégrez une partie des frais au prix du produit, décidez, en tenant compte de la marge brute, si la part supportée par la boutique (2 800 yens dans l'exemple) est répercutée sur les prix à l'international. Pour le seuil de gratuité, le plus prudent est de le placer à un niveau où les frais de port ne dépassent pas la marge brute, même pour une commande pile au seuil.

## Points de vigilance de la livraison internationale avec Shopify

Outre les tarifs, il faut décider à l'avance de qui prend en charge les droits de douane, des produits qui ne peuvent pas être expédiés, de la façon d'établir le bordereau et de la manière d'informer les acheteurs.

### Qui paie les droits de douane et taxes à l'importation (DDP et DAP) ?

Pour les droits de douane et taxes à l'importation, il existe le DDP (Delivered Duty Paid, droits acquittés), où le vendeur supporte les frais, et le DAP (Delivered at Place), où l'acheteur paie à la réception. D'après le Centre d'aide Shopify, avec le DAP, l'acheteur règle les frais d'importation au transporteur, et si ceux-ci n'ont pas été payés à l'avance, le transporteur peut ajouter des frais de recouvrement.

Shopify propose aussi une fonction qui perçoit au paiement le montant estimé des droits de douane et taxes à l'importation. D'après le Centre d'aide, elle exige notamment que les produits aient un code SH (numéro de classification des marchandises importées et exportées) et que, si vous utilisez des étiquettes d'expédition, le transporteur prenne en charge les étiquettes DDP. Les conditions et les pays concernés pouvant évoluer, vérifiez-les dans le Centre d'aide avant de l'utiliser.

### Vérifier ce que le courrier international n'accepte pas

Japan Post n'accepte pas dans le courrier international les marchandises dangereuses pour le transport aérien, comme les bombes aérosols, les parfums, les vernis à ongles, les batteries externes et les cigarettes électroniques. Elle précise qu'elles ne sont pas non plus acceptées par voie maritime. Certains pays de destination interdisent aussi l'importation de certaines marchandises ; les denrées alimentaires et l'alcool demandent une attention particulière.

### Établir le bordereau avec le « Kokusai Yūbin My Page Service »

Pour le courrier international de Japan Post, l'établissement de l'étiquette passe par le « Kokusai Yūbin My Page Service » (espace client du courrier international) ; les étiquettes manuscrites ne sont pas acceptées. Pour les envois vers les pays de l'UE, entre autres, il est recommandé de saisir le code SH du contenu.

### Créer une page sur les frais de port, les délais et les droits de douane

Réunir sur une seule page la grille des frais de port, les délais de livraison indicatifs et la personne qui règle les droits de douane permet d'informer les acheteurs étrangers avant l'achat. Le blog de Shopify recommande lui aussi, quand on livre à l'international, d'indiquer les tarifs des colis internationaux sur la page consacrée à la livraison.

### Vérifier l'affichage des frais de port avec une commande test

Une fois les réglages terminés, passez une commande avec une adresse étrangère et vérifiez que les frais de port s'affichent correctement. D'après le Centre d'aide, un paiement abandonné conserve les frais de port au moment de sa création ; pour vérifier, utilisez donc un nouveau paiement. Si une erreur indiquant que la livraison à l'adresse choisie est impossible apparaît, vérifiez que le pays figure dans le marché et dans la zone de livraison, et que les tranches de poids ne comportent pas de trou.

## Shopify et les outils de e-commerce transfrontalier : fonctionnalités et coûts pour vendre à l'étranger

Shopify a pour atout de permettre de tout paramétrer finement dans une même boutique : livraison, multilingue, multidevise et B2B. En revanche, si vous voulez mener l'acquisition de clients à l'étranger avec peu de moyens humains, d'autres options existent. Voici les principaux points (novembre 2026, d'après les sites officiels de chaque éditeur) :

| Critère | Shopify | Leap |
|---|---|---|
| Prix (mensuel) | À partir de 4 850 yens (paiement mensuel) ou 3 650 yens (paiement annuel) pour Basic | À partir de 0 yen (Free) ; Starter à 9 800 yens (hors taxes) |
| Frais | Paiement par carte en ligne via Shopify Payments : 3,55 % avec Basic (3,9 % pour les cartes étrangères), moins avec les forfaits supérieurs. Services de paiement externes : 2 % de frais de transaction avec Basic | 6 % du chiffre d'affaires (frais de paiement par carte bancaire inclus) |
| Prise en charge du transfrontalier (multilingue, multidevise, paiement) | Traduction de la boutique, affichage des prix en devise locale et Shopify Markets dans tous les forfaits | 22 pays principaux, dollar américain, euro et yen. Paiement par Visa et Mastercard (B2B : virement bancaire et paiement sur facture) |
| Acquisition de clients | Campagnes d'e-mailing, segments de clientèle, automatisation du marketing | Suggestions de localisation, création automatique d'articles de blog multilingues (à partir de Basic), CRM, newsletters multilingues |
| B2B | Shopify B2B (jusqu'à 3 catalogues de Basic à Advanced, illimité avec Plus) | Panier B2B dédié (prix par entreprise, demandes de devis, paiement sur facture) |
| Personnalisation | Forte extension possible grâce aux applications et aux thèmes | Surtout des modèles et la modification par chat IA. Pour un travail de finition poussé, Shopify convient mieux |

Pour ceux qui veulent construire eux-mêmes une configuration de livraison très détaillée et étendre les fonctions avec des applications, Shopify est un bon choix. Pour ceux qui veulent confier à l'IA tout, de la traduction du site à l'acquisition de clients à l'étranger, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est une option.

## FAQ

**Q. Où définir les frais de port à l'international sur Shopify ?**

A. Dans l'administration, sous « Paramètres » > « Expédition et livraison ». Ajoutez dans un profil d'expédition une zone de livraison incluant les pays étrangers, puis ajoutez une option d'expédition (les frais de port) à cette zone. Le pays doit en outre faire partie d'un marché.

**Q. Comment arrêter la livraison à l'international sur Shopify et ne livrer que dans le pays ?**

A. Supprimez les zones de livraison et les tarifs destinés à l'étranger. Le blog de Shopify conseille, si vous n'expédiez pas à l'étranger, de vérifier qu'aucune zone ni aucun tarif international n'est configuré et, le cas échéant, de le supprimer depuis le menu « … » de la zone de livraison.

**Q. Que se passe-t-il pour les frais de port si des produits aux tarifs différents sont dans le même panier ?**

A. Avec les profils d'expédition, les frais de chaque profil s'additionnent en un seul montant. Avec les options d'expédition par marché, seul le tarif le plus élevé parmi ceux qui s'appliquent dans la même option d'expédition est retenu.

**Q. Shopify peut-il calculer automatiquement les frais de port à partir des tarifs du transporteur ?**

A. Avec le calcul par le transporteur, les tarifs d'UPS, FedEx, etc. peuvent s'afficher au paiement. D'après le Centre d'aide, il est disponible avec les forfaits Advanced et Plus, et avec Grow moyennant un supplément mensuel ou le passage au paiement annuel (novembre 2026).

## Synthèse et enseignements

L'expédition internationale sur Shopify démarre dès que le marché, la zone de livraison et les tarifs sont réunis. Le paramétrage en lui-même n'est pas difficile. Le plus délicat est de décider du montant des frais de port. D'après la grille EMS, l'envoi vers les États-Unis coûte plus du double de l'envoi vers Taïwan, et un seuil de livraison gratuite calqué sur le marché intérieur peut vite faire perdre de l'argent.

Le calcul de cet article montre que les frais de port à l'international ne relèvent pas d'une « tâche de paramétrage » mais d'une « conception de prix ». En choisissant d'abord quels produits vendre dans quels pays, on simplifie les zones de livraison et les tranches de tarifs, et l'on évite plus facilement les commandes où les frais de port font perdre de l'argent.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles)
- [Setting up and managing your shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/setting-up-shipping-profiles)
- [Shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates)
- [Setting up shipping zones and rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Third-party carrier-calculated shipping - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping)
- [Troubleshooting and testing shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting)
- [Upgrading to shipping options by market - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/whats-changing-with-shipping)
- [Carriers and shipping terms for international orders - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Collecting international duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Guide des frais de port Shopify (en japonais) - Shopify Japan](https://www.shopify.com/jp/blog/setup-shipping-rates)
- [Tarifs (Japon) - Shopify](https://www.shopify.com/jp/pricing)
- [Tarifs - Leap](https://www.leap.site/fr/pricing/)
- [Grille tarifaire EMS, toutes destinations (en japonais) - Japan Post](https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html)
- [Objets ne pouvant pas être envoyés par courrier international (en japonais) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/attention/restriction/)
