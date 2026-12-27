---
layout: ec-guide-post.njk
title: "Qu'est-ce que Shopify Payments ? Avantages, vérification et configuration expliqués"
description: "Fonctionnement de Shopify Payments, le service de paiement officiel de Shopify : l'avantage des frais de transaction à 0, la vérification et les produits interdits, la configuration pas à pas. Et comment limiter l'abandon de panier et améliorer la conversion avec Apple Pay et Shop Pay."
thumbnail: https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-24
topic: store-setup
locale: fr
tags:
  - ec-guide
  - Shopify
  - création de boutique
  - paiement
  - Shopify Payments
  - réduire l'abandon de panier
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en business international
---

## En bref : Shopify Payments en un coup d'œil

Quand on exploite une boutique Shopify, mettre en place l'environnement de paiement est l'un des points les plus importants, car il influence directement l'expérience client. Cet article présente de façon méthodique « Shopify Payments », le service de paiement fourni officiellement par Shopify : sa description générale, ses avantages, les critères de vérification et les produits interdits, puis la configuration concrète.

La grande particularité de Shopify Payments est qu'il suffit de souscrire un forfait payant de Shopify pour accepter d'un seul coup les principaux moyens de paiement (carte bancaire, Apple Pay, Google Pay, Shop Pay, etc.), sans contracter séparément un prestataire de paiement externe.

De plus, les frais de transaction qui s'appliquent lorsqu'on utilise un service de paiement externe (de 0,6 à 2,0 % selon le forfait Shopify) tombent à 0 yen, ce qui est très attractif pour les e-commerçants qui cherchent à améliorer leur marge. Par ailleurs, l'adoption du paiement express (Apple Pay, Shop Pay, etc.) permet d'espérer moins d'abandons de panier et un meilleur CVR (taux de conversion à l'achat) : un point marketing important, souvent négligé dans les explications de configuration. Cet article aborde aussi cette perspective : comment augmenter le taux d'achat.

## Qu'est-ce que Shopify Payments ? Comprendre le fonctionnement de base

Shopify Payments est le service de paiement officiel que la plateforme e-commerce Shopify fournit elle-même. Habituellement, pour accepter les paiements par carte sur un site e-commerce, il faut candidater séparément auprès d'un prestataire de paiement externe comme GMO Payment Gateway ou Stripe, passer une vérification, puis effectuer la configuration. Cette vérification prend en général de deux semaines à un mois, ce qui entraîne facilement un manque à gagner au début de la vie de la boutique.

Shopify Payments abaisse nettement cet obstacle. Il suffit de saisir dans l'interface d'administration de Shopify les informations sur l'entreprise et le compte bancaire pour commencer à l'utiliser le jour même, sans vérification initiale. Les principaux moyens de paiement pris en charge sont les suivants :

- Cartes bancaires (Visa, Mastercard, American Express, JCB, Diners Club)
- Apple Pay / Google Pay
- Shop Pay (le paiement rapide propre à Shopify)
- Paiement en plusieurs fois avec Shop Pay (uniquement dans les pays pris en charge)

Le délai de versement après le paiement est, selon les indications, de 5 jours ouvrés au minimum et de 11 jours ouvrés au maximum. Comparé à des cycles longs comme une clôture en fin de mois avec paiement en fin de mois suivant, c'est aussi rassurant pour la trésorerie. En outre, les commandes, les ventes, les remboursements et l'état des versements se gèrent ensemble dans l'interface Shopify, un atout qui améliore directement l'efficacité du travail.

Notez aussi qu'à juin 2025, Shopify Payments est disponible dans une quarantaine de pays, dont le Japon, les États-Unis, le Canada, l'Australie et le Royaume-Uni, et n'est pas proposé aux boutiques établies dans d'autres pays.

## Le principal avantage n'est pas seulement « 0 yen de frais de transaction »

Le premier avantage de Shopify Payments est la suppression totale des frais de transaction. Shopify applique ses propres frais de transaction lorsqu'on utilise un service de paiement externe (de 0,5 à 2,0 % selon le forfait). En activant Shopify Payments, ces frais tombent à 0 yen. Pour une boutique réalisant un chiffre d'affaires annuel de plusieurs dizaines à plusieurs centaines de millions de yens, cet écart se traduit directement par un montant de bénéfice annuel.

Cependant, l'économie sur les frais de transaction n'est pas le seul avantage de Shopify Payments. Plus remarquable encore est l'effet du paiement express, comme Apple Pay et Google Pay, sur le CVR (taux de conversion à l'achat).

Sur un site e-commerce, la cause principale des abandons de panier n'est pas seulement le prix ou l'attrait du produit. La corvée de saisie et l'inquiétude pour la sécurité au moment du paiement font partir les clients juste avant l'achat. Apple Pay utilise les données de carte enregistrées et l'authentification biométrique (Face ID, Touch ID) pour finaliser le paiement en quelques pressions. Pas besoin de saisir l'adresse ni le numéro de carte : la friction du parcours d'achat disparaît à la racine.

Shop Pay repose sur la même idée : l'adresse de livraison et les informations de paiement enregistrées une fois par l'utilisateur sont remplies automatiquement aux achats suivants. Cette fonction, qui améliore nettement l'expérience d'achat des clients réguliers, est un élément à ne pas négliger pour les marques qui veulent augmenter la LTV (valeur vie client).

Par ailleurs, Shopify Payments prend en charge 3-D Secure (EMV 3-D Secure) en standard, et satisfait donc sans réglage supplémentaire aux directives de sécurité des cartes devenues obligatoires en avril 2025. Pouvoir offrir aux clients un paiement rassurant tout en limitant le coût des mesures de sécurité est particulièrement important pour les petites et moyennes entreprises.

## Quels produits ne peuvent pas utiliser Shopify Payments ? Produits interdits et précautions

Shopify Payments n'a pas de vérification initiale, mais ses conditions d'utilisation fixent des produits interdits. Les boutiques qui en vendent risquent de voir leur compte suspendu brusquement, non pas à la mise en place mais en cours d'exploitation. Une vérification préalable est donc indispensable.

Voici les principaux exemples de produits et de secteurs pouvant être interdits ou restreints :

- Contenus pour adultes ou à caractère sexuel
- Monnaies virtuelles et crypto-actifs
- Services financiers réglementés
- Produits d'information et produits liés à la vente pyramidale
- Certains appareils de santé (ceux contrevenant à la loi japonaise sur les produits pharmaceutiques et dispositifs médicaux)
- Substances contrôlées et certains produits du tabac
- Produits ou services illégaux en général

L'essentiel est le risque d'une suspension ultérieure, même si l'utilisation se passe bien au départ. Lorsque les ventes augmentent, Shopify peut lancer une vérification supplémentaire et, si une infraction aux conditions est constatée, des cas de retenue des fonds ou de gel du compte ont été signalés. Si vous estimez être dans une zone grise, il est plus prudent de vous renseigner d'abord auprès du support Shopify, ou d'envisager comme solution principale un prestataire de paiement externe.

De plus, même les professionnels dont les produits ne sont pas interdits sont soumis à une règle : si les informations requises ne sont pas entièrement saisies dans les 21 jours suivant la première vente, un remboursement automatique est effectué aux clients. Juste après le lancement de la boutique, il y a beaucoup de réglages et on a tendance à les repousser, mais donnez la priorité à l'achèvement rapide de la configuration des paiements.

## Configurer concrètement Shopify Payments

L'activation de Shopify Payments est simple et se fait entièrement dans l'interface d'administration. Voici la marche à suivre habituelle.

### Étapes d'activation

1. Connectez-vous à l'interface d'administration Shopify et cliquez sur « Paramètres » dans le menu de gauche.
2. Rendez-vous sur la page « Paiements » et cliquez sur le bouton « Activer » de Shopify Payments.
3. Informations sur l'entreprise : indiquez le type d'activité (entrepreneur individuel, société, etc.), l'adresse et le numéro de téléphone de l'entreprise.
4. Informations personnelles : saisissez le nom, la date de naissance et l'adresse du représentant ou du propriétaire.
5. Compte bancaire : enregistrez les coordonnées du compte qui recevra les fonds (nom de la banque, numéro de compte, titulaire).
6. Informations sur les produits : choisissez la catégorie des produits vendus et définissez le libellé de facturation (le nom qui apparaît sur le relevé de carte).
7. Enregistrez les paramètres : c'est terminé.

### Utiliser le mode test

Une fois la configuration terminée, il est recommandé de passer en mode test pour vérifier le fonctionnement du paiement. Avec un numéro de carte de test, vérifiez concrètement tout le parcours, de l'ajout au panier au paiement et à la confirmation de commande. S'il n'y a aucun problème, désactivez le mode test et démarrez l'exploitation réelle.

### Activer Apple Pay / Google Pay

Dès l'activation de Shopify Payments, Apple Pay et Google Pay sont automatiquement utilisables. Toutefois, dans certains cas, Apple Pay nécessite une procédure de vérification du domaine : contrôlez-la dans les paramètres « Paiements » de l'interface d'administration. La condition d'utilisation est de disposer d'un domaine propre avec HTTPS activé.

## Exemples : comment le paiement express change l'expérience d'achat

Parmi les entreprises qui utilisent Shopify, au Japon comme à l'étranger, de nombreuses marques ont nettement amélioré l'expérience d'achat grâce à Apple Pay ou Shop Pay.

Selon des données publiées par l'entreprise américaine Shopify, le paiement avec Shop Pay affiche un taux de conversion jusqu'à 50 % supérieur à celui du parcours de paiement classique (d'après le site officiel de Shopify). L'écart est encore plus marqué chez les utilisateurs mobiles, et dans l'e-commerce actuel, où les achats sur smartphone dominent, l'avantage du paiement express ne cesse de grandir.

Parmi les exemples japonais, la marque DtoC (Direct to Consumer) Anker Japan s'emploie activement à améliorer l'expérience de paiement Shopify dans le cadre de l'optimisation mobile. Anker propose dans sa boutique Shopify japonaise divers moyens de paiement, dont Apple Pay, et privilégie une conception qui raccourcit autant que possible le parcours d'achat sur smartphone. Alors que la part du commerce mobile augmente chaque année, ce type de « réduction des étapes de paiement » est largement reconnu comme une mesure qui agit directement sur les ventes.

Ces exemples le montrent : adopter Shopify Payments n'est pas simplement « ajouter un moyen de paiement », c'est un choix stratégique pour rendre le processus de paiement lui-même plus agréable pour le client.

## Vendre à l'étranger avec Shopify Payments : ce qu'il faut savoir

Shopify Payments permet d'utiliser en bloc les cartes bancaires, Apple Pay et d'autres moyens de paiement, mais cela ne suffit pas à afficher les prix dans la devise locale aux clients étrangers et à les faire payer dans cette devise. Il faut l'associer à une autre fonction, « Shopify Markets », qui gère ensemble la langue, la devise, les prix et l'affichage des droits de douane pour chaque pays ou région.

L'aide officielle de Shopify précise que, pour vendre en plusieurs devises, il faut utiliser Shopify Payments dans la boutique en ligne. Autrement dit, si l'on ne configure que Shopify Markets sans que Shopify Payments soit activé, les clients ne peuvent payer que dans la devise de base de la boutique. Si vous envisagez de vendre à l'étranger, la condition préalable n'est pas seulement de vérifier les produits interdits et de connaître les frais de paiement : il faut aussi avoir réglé les marchés dans Shopify Markets et activé Shopify Payments.

Par ailleurs, ce que Shopify Markets permet de configurer n'est que le cadre de la devise, de la langue et de l'affichage des prix ; traduire le texte même des pages produits dans des tournures naturelles pour le pays visé (la localisation) est un travail distinct. Si vous souhaitez confier aussi la traduction et la localisation, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, fait partie des options à envisager.

## FAQ

**Q. Quels sont les frais de paiement de Shopify Payments ?**

A. Les frais de carte bancaire de Shopify Payments varient selon le forfait Shopify souscrit. Pour un paiement annuel (contrat annuel) en 2025, les valeurs de référence sont de 3,4 % + 0 yen pour le forfait Basic, 3,3 % + 0 yen pour le forfait Shopify et 3,25 % + 0 yen pour le forfait Advanced (elles varient aussi selon le type de carte et la devise). L'essentiel est que les frais de transaction Shopify (0,5 à 2,0 %) qui s'ajoutent lorsqu'on utilise un prestataire de paiement externe deviennent totalement inutiles. Cet écart pèse d'autant plus que le volume de ventes est élevé.

**Q. Comment se déroule la vérification de Shopify Payments ? Le compte peut-il être suspendu ?**

A. La vérification n'est en principe pas nécessaire à la mise en place initiale : une fois les informations requises saisies, l'utilisation est possible le jour même. Toutefois, lorsque les ventes atteignent un certain volume, Shopify peut demander une vérification supplémentaire de l'identité et de l'activité. De plus, si vous vendez des produits interdits ou si un fonctionnement contraire aux conditions d'utilisation est constaté, le compte peut être suspendu et les fonds retenus sans préavis. Nous recommandons vivement de vérifier à l'avance, sur les pages d'assistance de Shopify ou dans son aide officielle, que vos produits ne contreviennent pas aux conditions.

**Q. Peut-on l'utiliser avec d'autres moyens de paiement que Shopify Payments ?**

A. Oui. Une fois Shopify Payments activé, on peut ajouter via des applications externes le paiement différé (NP Atobarai, GMO Atobarai, etc.) ou le paiement en supérette. Attention toutefois : si un prestataire de paiement externe est utilisé « en parallèle » de Shopify Payments (hors intégration directe), Shopify facture séparément les frais de transaction correspondant au service externe. Concevez la combinaison des moyens de paiement de façon stratégique, en fonction des caractéristiques et du comportement d'achat de vos clients cibles.

**Q. Shopify Payments seul suffit-il pour afficher les prix en devise locale aux clients étrangers ?**

A. Non. Pour afficher les prix et encaisser en devise locale, il faut utiliser en plus « Shopify Markets », qui permet de régler chaque pays et région. L'aide officielle de Shopify indique que, pour vendre en plusieurs devises, l'utilisation de Shopify Payments dans la boutique en ligne est nécessaire ; c'est en combinant les deux que la prise en charge multidevise pour les clients étrangers fonctionne.

## Synthèse et enseignements

Shopify Payments réunit trois atouts : aucune vérification initiale, 0 yen de frais de transaction et prise en charge groupée des principaux moyens de paiement. Pour les exploitants de boutiques Shopify, c'est un service de paiement officiel dont il n'y a, en pratique, aucune raison de se passer.

La configuration elle-même est simple, mais comme le montre cet article, l'essentiel de sa valeur réside dans « l'amélioration de l'expérience de paiement grâce à Apple Pay et Shop Pay ». Réduire les étapes jusqu'à la fin du paiement est l'une des mesures au meilleur rapport coût-efficacité pour transformer en achats les utilisateurs acquis à grands frais publicitaires.

Vérifier les produits interdits, terminer rapidement la configuration initiale et tirer activement parti du paiement express : rien qu'en gardant ces trois points en tête, l'effet de Shopify Payments change considérablement.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Centre d'aide Shopify｜Shopify Payments](https://help.shopify.com/ja/manual/payments/shopify-payments)
- [Centre d'aide Shopify｜Conditions de Shopify Payments (Japon)](https://help.shopify.com/ja/manual/payments/shopify-payments/supported-countries/japan)
- [Blog officiel de Shopify｜Qu'est-ce que Shopify Payments ?](https://www.shopify.com/jp/blog/what-is-shopify-payments)
- [FBL｜Avantages et mise en place de Shopify Payments](https://fbl.jp/column/shopify-payments/)
- [Growth Cat｜Avantages et inconvénients de Shopify Payments](https://growth-cat.com/blog/shopify-payments/)
- [Commerce Media｜Qu'est-ce que Shopify Payments ? Frais et configuration](https://commerce-media.info/blogs/ec/shopify-payments)
- [SB Payment Service｜À propos de Shopify Payments](https://www.sbpayment.jp/support/ec/shopify-payment/)
- [KOMOJU｜À propos des services de paiement](https://ja.komoju.com/%E3%82%AB%E3%83%86%E3%82%B4%E3%83%AA%E3%83%BC%E3%81%AA%E3%81%97/payment/)
- [BINDEC｜Effets de la mise en place de Shopify Payments](https://bindec.jp/media/555953150512/)
- [Plus Shipping｜Configurer Shopify Payments](https://plus-shipping.com/blogs/shopify-payments)
- [Flagship｜Shop Pay et 3-D Secure](https://flagship.cc/blogs/columns/shoppay-3ds)
- [Centre d'aide Shopify｜Configuration de Markets](https://help.shopify.com/en/manual/markets)
- [Centre d'aide Shopify｜Vendre en plusieurs devises](https://help.shopify.com/en/manual/payments/shopify-payments/multi-currency)
