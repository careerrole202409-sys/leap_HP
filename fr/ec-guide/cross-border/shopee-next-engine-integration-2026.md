---
layout: ec-guide-post.njk
title: "Shopee se connecte à NEXT ENGINE : gestion des commandes et des stocks sur 7 marchés, coûts et points de configuration (novembre 2026)"
description: Shopee Japan a annoncé le 25 novembre 2026 la connexion des données de commandes et de stocks avec NEXT ENGINE. À partir de sources officielles, cet article détaille les tarifs de Bynd, l'écart entre 7 marchés et 6 pays, le délai de mise à jour des stocks, les étapes de configuration et les pièges, ainsi que le coût supplémentaire pour 30, 100 et 300 ventes par mois.
thumbnail: https://images.unsplash.com/photo-1508964942454-1a56651d54ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: fr
tags:
  - ec-guide
  - e-commerce transfrontalier
  - Shopee
  - NEXT ENGINE
  - gestion des stocks
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : la connexion entre Shopee et NEXT ENGINE

Shopee Japan a annoncé le 25 novembre 2026 qu'il est désormais possible de relier les données de commandes et de stocks de la place de marché « Shopee » au système japonais de gestion centralisée du e-commerce « NEXT ENGINE ». La connexion passe par « Bynd », le système de gestion du e-commerce transfrontalier de Sterfield.

- **Ce que cela permet** : importer les commandes de Shopee dans NEXT ENGINE et répercuter sur Shopee les stocks de NEXT ENGINE
- **Marchés concernés** : selon l'annonce de Shopee, 7 marchés : Taïwan, Singapour, Malaisie, Thaïlande, Philippines, Vietnam et Brésil. Le site officiel de Bynd indique 6 pays, sans le Brésil ; pour vendre au Brésil, il faut donc vérifier avant de s'inscrire
- **Coût** : Bynd coûte 100 000 yens de frais initiaux, 39 800 yens par mois (hors taxes) et 1 % de commission de vente. Les tarifs de NEXT ENGINE et les commissions de Shopee s'y ajoutent séparément
- **Délais de mise à jour** : les commandes Shopee arrivent immédiatement dans NEXT ENGINE, et les variations de stock dans NEXT ENGINE sont transmises à Bynd en 10 minutes environ
- **Coût supplémentaire par commande** : pour un article à 4 000 yens, environ 473 yens avec 100 ventes par mois et environ 204 yens avec 300 ventes (calcul de cet article)

Les informations datent du 30 novembre 2026.

## Qu'est-ce que la connexion entre Shopee et NEXT ENGINE ?

La connexion entre Shopee et NEXT ENGINE est un dispositif qui place Bynd entre les deux pour que les données de commandes et de stocks de Shopee puissent être gérées dans NEXT ENGINE. Le manuel officiel de NEXT ENGINE précise lui aussi que la connexion à Shopee nécessite d'utiliser Bynd.

| Service | Société | Rôle |
|---|---|---|
| Shopee | Shopee Japan (filiale japonaise) | Place de marché pour vendre à des acheteurs d'Asie du Sud-Est, de Taïwan et du Brésil |
| Bynd | Sterfield | Gestion des produits, commandes et expéditions Shopee, et connexion avec NEXT ENGINE |
| NEXT ENGINE | NE | Gestion centralisée des commandes et des stocks de plusieurs places de marché et de la boutique en propre |

### La connexion des stocks avait commencé en juillet 2026

La synchronisation automatique des stocks entre Bynd et NEXT ENGINE est une fonction annoncée par Sterfield le 7 juillet 2026. L'annonce de juillet expliquait déjà que les informations de commandes et de décrément de stock de Shopee sont transmises automatiquement à NEXT ENGINE. Elle concernait alors 6 pays, sans le Brésil.

L'annonce de novembre est la présentation, par la filiale japonaise de Shopee, d'une connexion des commandes et des stocks pour 7 marchés.

### L'indication du Brésil diffère selon les pages officielles

Le Brésil figure parmi les marchés pris en charge dans l'annonce de Shopee, mais pas dans la liste des pays du site officiel de Bynd (en novembre 2026). La page de soutien à Shopee de Sterfield distingue aussi 7 pays où l'on peut vendre depuis le Japon et 6 pays d'Asie où Bynd permet d'enregistrer les produits en une seule fois.

Par ailleurs, lorsqu'on ouvre une nouvelle boutique sur Shopee, le premier marché que l'on peut choisir est l'un des suivants : Singapour, Taïwan, Malaisie ou Philippines. On ne peut pas ouvrir une boutique sur les 7 marchés dès le départ.

## Ce que permet la connexion

### Les commandes se consultent dans NEXT ENGINE

Les informations de commande générées sur Shopee sont importées dans NEXT ENGINE et gérées avec les commandes du e-commerce national. Dans la configuration de Bynd, on enregistre l'« adresse e-mail d'importation des informations de commande » de NEXT ENGINE et l'on active la « notification de commande vers NEXT ENGINE ». Une fois l'e-mail de commande importé, une pièce de commande est créée dans [Nouvelles réceptions] de l'écran de gestion des commandes de NEXT ENGINE et le stock est affecté.

### La mise à jour des stocks devient automatique

Lorsque le stock change dans NEXT ENGINE, il est répercuté sur le stock de Shopee via Bynd. Quand une commande arrive sur Shopee, le stock de NEXT ENGINE diminue aussi.

| Sens des données | Délai de mise à jour |
|---|---|
| Commande Shopee (Bynd) → NEXT ENGINE | Immédiat, dès la commande |
| Variation de stock dans NEXT ENGINE → Shopee (Bynd) | 10 minutes environ après la variation |

La connexion des stocks réduit les ventes en surstock (vendre plus que le stock disponible) et les ventes manquées, mais ne les empêche pas complètement. La FAQ officielle de NEXT ENGINE explique que le traitement de mise à jour des stocks s'exécute une fois toutes les 5 à 10 minutes ; si les commandes affluent en moins de 5 minutes, des ventes en surstock peuvent donc survenir. Pour les produits populaires ou en promotion, la FAQ officielle conseille d'enregistrer à l'avance un stock plus bas.

### Mise en ligne des produits et demandes clients en japonais (fonction de Bynd)

Bynd importe les informations produit depuis une boutique en ligne en japonais, puis l'IA traduit, attribue les catégories et convertit les devises avant la mise en ligne sur Shopee. L'IA répond automatiquement aux discussions des acheteurs ; pour les demandes difficiles à traiter par l'IA, on peut répondre en japonais à l'e-mail reçu. Les messages de discussion sont reçus une fois par heure. Les boutiques de 6 pays se gèrent sur un seul écran, et l'on peut aussi déléguer la demande d'ouverture de boutique et l'exploitation des ventes.

## Combien ça coûte ? Tarifs de Bynd et de NEXT ENGINE

Les principaux coûts de la connexion sont les tarifs de Bynd et ceux de NEXT ENGINE (en novembre 2026).

| Poste | Bynd | NEXT ENGINE (hors taxes) |
|---|---|---|
| Frais initiaux | 100 000 yens | 0 yen |
| Abonnement mensuel | 39 800 yens (hors taxes) | 3 000 yens (jusqu'à 200 commandes) |
| Coût selon le nombre de commandes ou le chiffre d'affaires | Commission de vente de 1 % | De 201 à 400 commandes, 35 yens par commande ; de 401 à 1 000, 30 yens ; de 1 001 à 3 000, 25 yens, etc. |
| Autres | Contrat à reconduction automatique. Résiliation possible à la fin du mois où la démarche est terminée | À partir d'un an après la souscription, frais de maintenance annuels de 15 000 yens. Applications payantes en sus |

Chez NEXT ENGINE, ajouter des boutiques ne coûte rien : même si l'on crée une boutique par marché Shopee, seul le tarif lié au nombre de commandes augmente. Les commandes annulées sont elles aussi facturées dès lors que leurs données ont été importées.

### Simulation : coût supplémentaire à 30, 100 et 300 ventes par mois

Nous avons calculé le coût supplémentaire pour une entreprise qui gère 300 commandes nationales par mois dans NEXT ENGINE et commence à vendre sur Shopee un article à 4 000 yens. Les montants sont hors taxes et la commission de Bynd est calculée à 1 % du chiffre d'affaires.

| Coût | 30 ventes/mois | 100 ventes/mois | 300 ventes/mois |
|---|---|---|---|
| Abonnement mensuel de Bynd | 39 800 yens | 39 800 yens | 39 800 yens |
| Commission de vente de Bynd (1 %) | 1 200 yens | 4 000 yens | 12 000 yens |
| Hausse du tarif à l'usage de NEXT ENGINE | 1 050 yens | 3 500 yens | 9 500 yens |
| **Total du coût supplémentaire** | **42 050 yens** | **47 300 yens** | **61 300 yens** |
| Par commande | environ 1 402 yens | 473 yens | environ 204 yens |
| Part du chiffre d'affaires | environ 35,0 % | environ 11,8 % | environ 5,1 % |

Les frais initiaux de Bynd ne figurent pas dans le tableau. Répartis sur 12 mois, ils représentent environ 8 333 yens par mois, soit environ 83 yens de plus par commande avec 100 ventes par mois. L'essentiel du coût supplémentaire est l'abonnement mensuel, un coût fixe : plus le nombre de commandes augmente, plus la charge par commande diminue.

### Les commissions de Shopee s'ajoutent aussi

Shopee ne perçoit ni frais initiaux ni abonnement fixe, mais prélève une commission de vente et d'autres frais lors d'une vente. Les taux pour les vendeurs standard sont les suivants (en novembre 2026, TVA incluse).

| Marché | Commission de vente | Commission de paiement |
|---|---|---|
| Taïwan | 12,75 % (14,55 % à partir du 11 décembre) | 2,50 % |
| Philippines | 9,46 % | 2,24 % |
| Brésil | 13,75 % | 2,00 % |
| Singapour | 15,75 % | 3,00 % |
| Vietnam | 16,00 % | 6,00 % |
| Malaisie | 19,17 % | 3,78 % |
| Thaïlande | 21,13 % | 3,21 % |

À Singapour, en Malaisie, au Vietnam, en Thaïlande et au Brésil, s'ajoute une commission de croissance du trafic de 2 % (hors TVA). Les simulations par marché, y compris les frais d'expédition de la plateforme aux Philippines et la commission par commande en Malaisie et au Vietnam, sont présentées dans la [comparaison entre Shopee et eBay](/fr/ec-guide/cross-border/shopee-vs-ebay-comparison/).

Si 100 articles à 4 000 yens sont vendus par mois à Taïwan, la commission de Shopee de 15,25 % représente 61 000 yens. Avec le coût supplémentaire de Bynd et NEXT ENGINE de 47 300 yens, le total atteint 108 300 yens, soit environ 27,1 % d'un chiffre d'affaires de 400 000 yens (en supposant que l'acheteur ne paie pas de frais de port ; l'expédition, l'emballage, etc. sont en sus).

## Étapes de configuration

La configuration se fait dans les écrans de gestion de Bynd et de NEXT ENGINE et ne nécessite aucun développement particulier. D'après le manuel officiel de Bynd (mis à jour le 26 novembre 2026) et celui de NEXT ENGINE, le déroulement est le suivant.

1. **Faire correspondre les codes produit** : réécrire les codes produit de Bynd (le SKU pour les produits à variantes) avec les codes produit de NEXT ENGINE
2. **Ajouter une boutique générique dans NEXT ENGINE** : créer une boutique pour chaque marché Shopee, par exemple « Shopee Taïwan »
3. **Configurer l'importation des commandes** : enregistrer dans Bynd l'« adresse e-mail d'importation des informations de commande » de la boutique générique et activer la « notification de commande vers NEXT ENGINE »
4. **Activer la synchronisation des stocks dans Bynd** : sur la page de modification du canal de vente, activer la connexion des stocks et la « synchronisation des stocks depuis NEXT ENGINE », puis générer les identifiants
5. **Saisir les identifiants dans NEXT ENGINE** : dans l'écran de modification de la boutique, saisir l'URL de mise à jour des stocks, le compte de la boutique et la clé d'authentification, et choisir « Ver.2 » comme version de l'API de mise à jour des stocks
6. **Associer les produits** : dans le « paramétrage de connexion des stocks » de l'« enregistrement groupé des produits de place de marché », choisir la boutique Shopee concernée et téléverser le CSV
7. **Lancer la mise à jour automatique des stocks** : activer le « traitement de mise à jour des stocks » dans l'exécution automatique de NEXT ENGINE

Bynd indique qu'il faut compter environ 1 à 2 mois entre la demande et le début des ventes.

## Points d'attention faciles à manquer

### Paramétrage des stocks

- **Ne pas utiliser le partage de stock entre boutiques** : avec l'option « partager le stock entre les boutiques » de Bynd, les quantités en stock risquent de diverger entre les boutiques. Pour les produits connectés, décochez cette option
- **Ne pas utiliser le même code produit pour plusieurs produits** : dans Bynd, afin d'éviter des mises à jour erronées, ce produit est exclu de la synchronisation des stocks
- **Enregistrer les nouveaux produits avec un stock de 0** : la quantité en stock est écrasée par celle envoyée par NEXT ENGINE
- **Un simple enregistrement laisse le produit en rupture** : la quantité en stock n'est pas envoyée tant que le stock ne change pas dans NEXT ENGINE. Pour vendre tout de suite, mettez à jour la quantité dans NEXT ENGINE
- **Associer chaque nouveau produit** : dans le « paramétrage de connexion des stocks » de NEXT ENGINE, ajoutez le nouveau produit à la boutique Shopee concernée
- **Corriger les informations produit dans Bynd** : même corrigées dans l'écran de gestion de Shopee, elles sont écrasées par le contenu de Bynd lors d'une mise à jour ultérieure depuis Bynd

### Expédition et annulation

Pour les expéditions via le service logistique de Shopee « SLS », on utilise l'e-mail de notification de demande d'expédition envoyé par Bynd. Le déroulement est le suivant : imprimer l'étiquette depuis l'URL de l'e-mail, préparer chaque commande dans un colis et l'envoyer à l'entrepôt Shopee au Japon. On peut aussi émettre le bordereau EMS de La Poste japonaise, mais seuls certains vendeurs peuvent l'utiliser. La notification est envoyée après la vérification effectuée à chaque heure pile ; elle peut donc arriver jusqu'à 59 minutes après celle de Shopee.

Si l'acheteur annule la commande avant l'expédition, l'annulation peut être effective sans approbation. À la réception de la notification d'annulation de Bynd, arrêtez l'expédition de cette commande. Le manuel de connexion de Bynd ne précise pas si le stock de NEXT ENGINE est rétabli automatiquement en cas d'annulation ; mieux vaut le vérifier avant la mise en place.

## Comparer les méthodes de gestion des stocks sur Shopee

Pour gérer les stocks de Shopee, on peut les mettre à jour dans l'écran de gestion de Shopee ou connecter un système de gestion externe par API. Si l'on n'utilise pas NEXT ENGINE, le système de gestion des stocks « Rakuraku Zaiko » est aussi une option. Il prend en charge 32 places de marché et paniers principaux, dont Shopee (article officiel publié en septembre 2025) ; les frais initiaux sont gratuits et l'abonnement mensuel est payant.

Comparé avec une boutique en propre, cela donne ce qui suit (en novembre 2026).

| Critère | Shopee géré à la main | Bynd + NEXT ENGINE | Leap (boutique en propre) |
|---|---|---|---|
| Frais initiaux | 0 yen | 100 000 yens (Bynd) | 0 yen (avec un modèle) |
| Abonnement mensuel | 0 yen | Bynd 39 800 yens (hors taxes) + NEXT ENGINE à partir de 3 000 yens (hors taxes) | À partir de 0 yen (hors taxes) |
| Commissions | Commission de vente, commission de paiement, etc. de Shopee | Les commissions de gauche + 1 % de Bynd | 6 % du chiffre d'affaires (frais de paiement par carte inclus) |
| Marchés de vente | 7 marchés | 6 pays (l'annonce de Shopee indique 7 marchés) | 22 pays principaux |
| Gestion des stocks | Mise à jour dans l'écran de gestion de Shopee | Synchronisation automatique avec NEXT ENGINE | Gestion par chat et formulaire |
| Langues | Anglais (chinois traditionnel pour Taïwan) | Traduction par l'IA | À partir de 1 langue (Free) ou 3 langues (Starter) |
| Devises et paiement | Les ventes sont perçues via Payoneer | Identique à gauche. La devise des prix est convertie par Bynd | Dollar américain, euro, yen. Carte bancaire |
| Acquisition de clients | Campagnes et publicités de Shopee | Identique à gauche | Blog multilingue (SEO/AIO), newsletters (selon le forfait) |
| Prise en charge du B2B | Aucune fonction dédiée trouvée sur les pages publiques | Aucune fonction dédiée trouvée pour Shopee | Panier dédié au B2B |

- Pour simplement tester si les produits se vendent sur Shopee, avec peu de commandes, **commencer à la main depuis l'écran de gestion de Shopee**
- Si vous utilisez déjà NEXT ENGINE, que les commandes Shopee augmentent et que le travail de mise à jour ou les ventes en surstock commencent à vous préoccuper, **Bynd + NEXT ENGINE**
- Pour vendre à l'étranger, Europe et Amérique du Nord comprises, sous votre propre marque en commençant par l'acquisition de clients, **Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA**

Sur une boutique en propre, les acheteurs ne sont pas déjà rassemblés comme sur une place de marché. Choisissez selon que vous préférez tester rapidement sur la place de marché ou faire grandir votre propre site, et envisagez aussi de combiner les deux.

### Autres canaux de vente transfrontaliers utilisables avec NEXT ENGINE

La liste des places de marché et paniers pris en charge par NEXT ENGINE comprend, en plus de Shopee, Shopify, eBay, Cafe24, Live Commerce et Zenplus (en novembre 2026). Pour la connexion automatique de Shopify, eBay, Cafe24 et Zenplus, une application est nécessaire.

## FAQ

**Q. Peut-on se connecter à Shopee avec NEXT ENGINE seul ?**

A. Non. Le manuel officiel de NEXT ENGINE indique que la connexion à Shopee nécessite d'utiliser Bynd, de Sterfield. Le contrat et les tarifs de Bynd s'ajoutent séparément.

**Q. En combien de minutes le stock est-il répercuté sur Shopee ?**

A. Environ 10 minutes après la variation du stock dans NEXT ENGINE. Les commandes Shopee sont transmises immédiatement à NEXT ENGINE dès leur création.

**Q. Quels outils de gestion des stocks sont compatibles avec Shopee ?**

A. Par exemple NEXT ENGINE (via Bynd) et Rakuraku Zaiko.

**Q. Peut-on aussi connecter les stocks de Shopee Brésil ?**

A. Les pages officielles ne disent pas la même chose, il faut donc vérifier avant de s'inscrire. L'annonce de Shopee Japan parle de 7 marchés, Brésil compris, et le site officiel de Bynd de 6 pays, sans le Brésil (en novembre 2026).

**Q. Pourquoi un produit Shopee reste-t-il en rupture de stock ?**

A. La quantité en stock n'a peut-être pas été envoyée par NEXT ENGINE. Un simple enregistrement du produit dans Bynd n'envoie pas la quantité en stock. Mettez à jour la quantité dans NEXT ENGINE, puis vérifiez que les codes produit correspondent et que la connexion des stocks est activée.

## Synthèse et enseignements

Avec Bynd, Shopee et NEXT ENGINE peuvent relier la gestion des commandes et des stocks. Les tarifs de Bynd sont de 100 000 yens de frais initiaux, 39 800 yens par mois (hors taxes) et 1 % de commission de vente.

Ce qu'il faut retenir, c'est que la connexion des stocks n'est pas un dispositif pour vendre davantage, mais pour réduire le travail et les incidents après la vente. Dans la simulation, le coût supplémentaire représentait environ 35 % du chiffre d'affaires à 30 ventes par mois, et environ 5 % à 300 ventes. Même avec le même dispositif, la charge varie beaucoup selon qu'on le met en place « avant de vendre » ou « après avoir vendu ». Testez d'abord la réaction du marché avec peu de produits et, une fois le volume de commandes visible, insérez votre prix unitaire et votre nombre de commandes dans la formule de la simulation pour décider.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Shopee prend en charge la connexion avec « NEXT ENGINE » (25 novembre 2026, en japonais) - Shopee Japan (PR TIMES)](https://prtimes.jp/main/html/rd/p/000000139.000075777.html)
- [Le stock de NEXT ENGINE, directement vers l'Asie du Sud-Est (7 juillet 2026, en japonais) - Sterfield (PR TIMES)](https://prtimes.jp/main/html/rd/p/000000021.000025214.html)
- [Comment configurer la synchronisation des stocks avec NEXT ENGINE (en japonais) - Bynd](https://bynd.ne.jp/docs-nextengine)
- [Manuel d'expédition SLS (en japonais) - Bynd](https://bynd.ne.jp/docs-ship-sls)
- [Manuel d'expédition EMS (en japonais) - Bynd](https://bynd.ne.jp/docs-ship-ems)
- [Gestion des annulations de commande et approbation des demandes (en japonais) - Bynd](https://bynd.ne.jp/docs-cancel)
- [Manuel de gestion du chat Shopee (en japonais) - Bynd](https://bynd.ne.jp/docs-chat)
- [Enregistrement des produits et mise en ligne sur Shopee (en japonais) - Bynd](https://bynd.ne.jp/docs-listing)
- [Tarifs (en japonais) - Bynd](https://bynd.ne.jp/pricing)
- [Fonctions (en japonais) - Bynd](https://bynd.ne.jp/features)
- [Questions fréquentes (en japonais) - Bynd](https://bynd.ne.jp/faq)
- [Ouverture de boutique et soutien aux ventes sur Shopee (en japonais) - Sterfield](https://sterfield.co.jp/shopee/)
- [Tarifs (en japonais) - NEXT ENGINE](https://next-engine.net/price/)
- [Places de marché et paniers pris en charge (en japonais) - NEXT ENGINE](https://next-engine.net/manageable-systems/)
- [Paramétrage et exploitation de la connexion des stocks : Shopee (en japonais) - NEXT ENGINE](https://manual.next-engine.net/main/category/stock/stk_settei-unyou/zaiko_shopee/)
- [Paramétrage de l'importation des e-mails de commande : générique (en japonais) - NEXT ENGINE](https://manual.next-engine.net/main/stock/stk_settei-unyou/zaiko_hanyo/4748/)
- [Enregistrement du compte pour la connexion des stocks : générique (en japonais) - NEXT ENGINE](https://manual.next-engine.net/main/stock/stk_settei-unyou/zaiko_hanyo/4975/)
- [Ventes en surstock fréquentes sur les produits populaires et en promotion (en japonais) - NEXT ENGINE](https://manual.next-engine.net/faq/received-order/3319/)
- [Se lancer dans le e-commerce transfrontalier (en japonais) - Shopee Japan](https://shopee.jp/start/)
- [À propos des différentes commissions (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/11750)
- [Révision de la commission de vente à Taïwan et modification de la limite de mises en ligne (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/28898)
- [Introduction de la commission de croissance du trafic (Traffic Growth Fee) (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/28206)
- [Malaisie : commission de plateforme d'infrastructure (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/25331)
- [Vietnam : commission de plateforme d'infrastructure (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/25227)
- [Philippines : commission de vente et frais d'expédition de la plateforme (Platform Shipping Fee) (en japonais) - Shopee Seller Education Hub](https://shopee.jp/edu/article/23665)
- [Gérer à moindre coût les stocks du e-commerce transfrontalier avec Rakuraku Zaiko (en japonais) - Rakuraku Zaiko](https://zaiko.greenwich.co.jp/mall/crossborder-ec-ebay-shopee-mercarishops-zenplus-rakurakuzaiko-inventorymanagement-202509)
- [Tarifs (en japonais) - Rakuraku Zaiko](https://zaiko.greenwich.co.jp/pricing)
- [Tarifs - Leap](https://www.leap.site/ja/pricing/)
- [Gestion des produits et des commandes (en japonais) - Leap](https://www.leap.site/ja/services/product-order-management/)
- [Conditions d'utilisation (en japonais) - Leap](https://www.leap.site/ja/terms/)
