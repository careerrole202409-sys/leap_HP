---
layout: ec-guide-post.njk
title: "PayPal ou Stripe : frais, devises et simplicité de mise en place pour le e-commerce transfrontalier"
description: "Comparaison de PayPal et Stripe du point de vue du e-commerce transfrontalier. Frais lors d'un paiement d'un acheteur étranger, conversion de devises, devises prises en charge, versements et simplicité de mise en place, d'après les informations officielles, avec une simulation de frais pour un même chiffre d'affaires."
thumbnail: https://images.unsplash.com/photo-1601597111158-2fceff292cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: fr
tags:
  - ec-guide
  - e-commerce transfrontalier
  - PayPal
  - Stripe
  - paiement
  - frais
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : l'écart de frais entre PayPal et Stripe dépend de « l'encaissement en yens ou de la conversion d'une devise étrangère »

Comparer PayPal et Stripe, c'est mettre côte à côte deux services de paiement permettant d'encaisser des acheteurs étrangers, selon les frais, les devises, les versements et la simplicité de mise en place.

- Pour un encaissement en yens, les frais sont de 3,6 % chez Stripe et de 4,10 % plus des frais fixes chez PayPal (40 yens par transaction en yens). Pour 10 000 yens de ventes, Stripe prélève 360 yens et PayPal 450 yens (en décembre 2026).
- Si vous encaissez en devise étrangère et convertissez en yens, Stripe ajoute 2 % de frais de conversion. PayPal ajoute 3 % au taux de change de base (4 % selon le type de conversion). Dans la simulation de 100 dollars américains convertis en yens, l'écart sur le montant net est d'environ 250 yens (en supposant 1 dollar = 150 yens).
- Côté devises, Stripe permet de facturer les clients dans plus de 135 devises. PayPal fixe des frais fixes pour chaque devise que vous recevez.
- Côté versements, Stripe ne propose pas de versement quotidien au Japon. PayPal crédite d'abord un solde que vous retirez vers un compte bancaire, et les retraits inférieurs à 50 000 yens coûtent 250 yens.
- En règle générale : ajoutez PayPal si vous vendez vers des pays où les acheteurs connaissent bien ce service, et choisissez Stripe si vous privilégiez le coût du paiement seul et la facilité de développement. Les deux sont des services de paiement : la création du site et l'acquisition de clients restent à prévoir à part.

## Quelle est la différence entre PayPal et Stripe ?

La principale différence entre PayPal et Stripe tient à la manière dont l'acheteur paie. PayPal est un service de paiement où l'acheteur règle avec le moyen de paiement enregistré dans son compte PayPal. Stripe est un service de paiement où l'acheteur peut régler directement sur le site du vendeur par carte (Visa, Mastercard, etc.) ou avec Apple Pay, Google Pay, etc.

| Critère | PayPal | Stripe |
|---|---|---|
| Frais initiaux, abonnement mensuel | Aucun (frais uniquement à la réception du paiement ; information officielle) | Pas de frais de configuration ni de frais de résiliation (information officielle) |
| Moyens de paiement de l'acheteur | Paiement par compte PayPal, cartes, etc. | Cartes, Apple Pay, Google Pay, Alipay, WeChat Pay, etc. |
| Usage adapté | Vente vers des pays où les acheteurs connaissent bien PayPal, facturation | Intégration au site, page de paiement personnalisable, paiements récurrents |

## Comparaison des frais de PayPal et de Stripe

Lorsque vous encaissez un acheteur étranger, les frais sont de 3,6 % chez Stripe et de 4,10 % plus des frais fixes chez PayPal. Il s'agit dans les deux cas du taux de base pour un encaissement en yens ; le coût de conversion de devises s'ajoute séparément.

### Frais lors d'un paiement d'un acheteur étranger

| Critère | PayPal | Stripe |
|---|---|---|
| Taux pour un paiement par carte | Transaction nationale 3,60 % plus frais fixes. Pour une transaction internationale, 0,50 % s'ajoute, soit 4,10 % plus frais fixes | 3,6 % (la page de tarifs officielle de Stripe n'indique pas de taux supplémentaire pour les cartes émises à l'étranger) |
| Frais fixes | Par transaction. 40 yens pour le yen japonais, 0,30 dollar américain, 0,35 euro | Aucun (rubrique des paiements par carte) |
| Lorsqu'une conversion de devises est nécessaire | 3,00 % ajoutés au taux de change de base (4,00 % selon le type de conversion) | 2 % |
| En cas de remboursement | Pas de frais pour le remboursement lui-même. Les frais prélevés à la réception du paiement ne sont pas restitués | Pas de frais pour le remboursement lui-même (sauf virement bancaire). Les frais de paiement et de conversion de devises ne sont pas restitués |
| Rétrofacturation (demande d'annulation du paiement auprès de l'émetteur de la carte) | 1 300 yens par dossier peuvent être facturés | Le montant contesté et les frais correspondants sont débités du solde |

Remarque : En décembre 2026. Pour PayPal, il s'agit des taux des transactions commerciales standard du barème officiel (mis à jour le 22 janvier 2026). Pour Stripe, il s'agit des taux de la page de tarifs officielle pour le Japon.

Chez PayPal, une « transaction internationale » désigne une transaction dont les marchés d'enregistrement de l'expéditeur et du destinataire diffèrent, et non le pays d'émission de la carte. De son côté, la page de tarifs officielle de Stripe n'indique, dans la rubrique des paiements par carte, qu'un seul coût supplémentaire : « 2 % lorsqu'une conversion de devises est nécessaire ». Certains articles comparatifs affirment que 1 % ou 1,5 % s'ajoutent aux cartes étrangères chez Stripe, mais le barème officiel des paiements par carte ne le mentionne pas. Certains moyens de paiement, comme le prélèvement bancaire, affichent 1,5 % « applicable aux transactions internationales » : ne les confondez pas.

### Lorsque vous utilisez d'autres moyens de paiement sur Stripe

D'après la page de tarifs officielle de Stripe, les taux d'Alipay, de WeChat Pay, d'Apple Pay et de Google Pay sont les mêmes que ceux des cartes, soit 3,6 % (plus 2 % lorsqu'une conversion de devises est nécessaire). Si vous souhaitez ajouter Alipay ou WeChat Pay pour des acheteurs chinois, le taux reste donc identique à celui des cartes.

### Les autres frais de PayPal

Lorsque vous retirez votre solde PayPal vers un compte bancaire japonais, des frais de 250 yens s'appliquent si le montant d'un retrait est inférieur à 50 000 yens. À partir de 50 000 yens, il n'y a pas de frais (hors conversion de devises).

## Simuler les frais pour un même chiffre d'affaires

À chiffre d'affaires égal, le montant qui vous reste diffère selon que vous encaissez en yens ou que vous convertissez une devise étrangère en yens. Voici deux cas calculés à partir des taux officiels.

### Cas 1 : encaissement en yens d'un acheteur étranger

| Montant de la vente | Stripe (3,6 %) | PayPal (4,10 % + 40 yens) | Leap (6 %) |
|---|---|---|---|
| 2 000 yens | Frais 72 yens, net 1 928 yens | Frais 122 yens (6,1 %), net 1 878 yens | Frais 120 yens, net 1 880 yens |
| 10 000 yens | Frais 360 yens, net 9 640 yens | Frais 450 yens (4,5 %), net 9 550 yens | Frais 600 yens, net 9 400 yens |
| 50 000 yens | Frais 1 800 yens, net 48 200 yens | Frais 2 090 yens (environ 4,2 %), net 47 910 yens | Frais 3 000 yens, net 47 000 yens |

Les frais fixes de PayPal s'appliquent à chaque transaction : plus le prix du produit est bas, plus la part des frais est élevée. Pour un produit à 2 000 yens, le coût de PayPal monte à 6,1 %.

### Cas 2 : encaissement de 100 dollars américains en devise étrangère, puis conversion en yens

Simulation avec 1 dollar = 150 yens (soit 15 000 yens de ventes).

| Service | Calcul | Net (converti en yens) |
|---|---|---|
| Stripe | 3,6 % + 2 % de conversion = 5,6 % (840 yens) | Environ 14 160 yens (coût 5,6 %) |
| PayPal | Frais de 4,10 dollars + 0,30 dollar = 4,40 dollars. Sur les 95,60 dollars restants (équivalant à 14 340 yens), 3 % (environ 430 yens) sont perdus à la conversion | Environ 13 910 yens (coût d'environ 7,3 %) |

Remarque : Le taux de change est une hypothèse pour la simulation. Si la majoration de conversion de PayPal est de 4 %, le net baisse encore. Les frais de retrait ne sont pas inclus.

Dans cette simulation, pour un même chiffre d'affaires de 100 dollars, Stripe vous laisse environ 250 yens de plus. Plus vous encaissez en devise étrangère et convertissez en yens, plus le coût de conversion pèse dans le coût total.

### Un ordre de grandeur pour 100 ventes par mois

Pour 100 commandes par mois en provenance de l'étranger (1 million de yens de ventes), d'un montant moyen de 10 000 yens et encaissées en yens, les frais sont les suivants :

- Stripe : 36 000 yens (3,6 %)
- PayPal : 45 000 yens (4,10 % donnent 41 000 yens, et les frais fixes de 40 yens × 100 commandes, 4 000 yens)

L'écart est de 9 000 yens par mois. En contrepartie, PayPal permet de ne pas perdre les acheteurs qui veulent « payer avec PayPal ». Comparez l'écart de frais et l'effet sur les ventes avec vos propres chiffres.

## Devises prises en charge et facilité des versements

Stripe permet de facturer dans plus de 135 devises. Toutefois, seuls des yens sont versés sur un compte bancaire japonais : la devise étrangère est d'abord convertie en yens par Stripe, puis versée.

### Devises et versements de Stripe

- Devises : vous pouvez facturer vos clients dans plus de 135 devises (selon Stripe).
- Compte de versement : un compte d'épargne ordinaire ou un compte courant au Japon. Les services de comptes virtuels comme Wise ou Payoneer, qui n'ouvrent pas de compte à votre nom, ne peuvent pas servir de compte de versement au Japon.
- Calendrier des versements : au Japon, les versements quotidiens ne sont pas disponibles. Le réglage initial est manuel, et les versements hebdomadaires ou mensuels sont aussi possibles.
- Premier versement : il est généralement programmé dans un délai de 7 à 14 jours après le premier paiement finalisé en environnement de production (selon le secteur, le pays et le niveau de risque).

### Devises et versements de PayPal

- Devises : des frais fixes sont définis pour chaque devise reçue (yen japonais, dollar américain, euro, livre sterling, dollar de Hong Kong, etc.). Les montants des autres devises sont consultables dans le barème officiel.
- Versements : les sommes reçues arrivent d'abord dans le solde PayPal. Pour les transférer vers un compte bancaire, il faut les retirer. Les retraits inférieurs à 50 000 yens coûtent 250 yens.

## Simplicité de mise en place et différences d'exploitation

La simplicité de mise en place dépend du panier d'achat que vous utilisez et du degré de personnalisation de la page de paiement que vous souhaitez.

### Étapes de mise en place

Avec PayPal, vous ouvrez un compte professionnel, terminez la vérification d'identité, puis réglez PayPal comme moyen de paiement dans le panier que vous utilisez. Sur Shopify, un compte PayPal Express Checkout est préparé automatiquement lors de la création de la boutique.

Avec Stripe, vous créez un compte, puis enregistrez des justificatifs d'identité et un compte bancaire. Si vous souhaitez démarrer sans intégration au site, vous pouvez aussi créer un lien de paiement (Payment Link) et envoyer l'URL. Pour l'intégrer à votre site ou utiliser des paiements récurrents, vous passez par l'API ou par des intégrations officielles.

### La différence du point de vue de l'acheteur

- PayPal : les acheteurs qui ont un compte PayPal peuvent payer sans saisir de numéro de carte. Pour ceux qui connaissent PayPal, c'est un moyen de paiement rassurant.
- Stripe : l'acheteur n'a pas besoin de créer de compte Stripe et peut payer par carte ou avec Apple Pay, etc. La page de paiement peut être adaptée à votre site.

### Les dispositifs de protection du vendeur

PayPal propose une protection des vendeurs, qui s'applique aux transactions remplissant des conditions : vente de biens physiques depuis un compte à adresse japonaise, expédition vers l'adresse de livraison et preuve de livraison valide, notamment. Stripe propose Radar, un outil de détection de la fraude. Aucun des deux ne supprime totalement les pertes liées à la fraude et aux rétrofacturations ; il faut donc se prémunir, par exemple en choisissant un mode d'expédition avec numéro de suivi.

## Bien choisir pour le e-commerce transfrontalier, différences entre PayPal et Stripe, et comparaison avec Leap

Le choix de base dépend de ce que vous voulez : seulement mettre en place le paiement, ou aussi avancer sur la création du site et l'acquisition de clients. PayPal et Stripe sont tous deux des services de paiement ; la création du site et l'acquisition de clients à l'international n'en font pas partie.

| Critère | PayPal | Stripe | Leap |
|---|---|---|---|
| Positionnement | Service de paiement | Service de paiement | Outil permettant d'avancer de la création du site e-commerce transfrontalier jusqu'à l'acquisition de clients et à l'exploitation |
| Tarif | Pas de frais initiaux ni d'abonnement mensuel | Pas de frais de configuration | Le forfait Gratuit coûte 0 yen par mois. À partir du forfait Starter, dès 9 800 yens par mois (hors taxes, en novembre 2026) |
| Frais | Transaction internationale 4,10 % plus frais fixes. Conversion de devises en sus | 3,6 %. 2 % de plus si une conversion de devises est nécessaire | 6 % des ventes (frais de paiement par carte bancaire inclus) |
| Prise en charge du e-commerce transfrontalier | Réception possible en plusieurs devises. Le site multilingue n'est pas couvert | Facturation possible dans plus de 135 devises. Le site multilingue n'est pas couvert | Multilingue et multidevise. Réglage des produits par pays, conversion automatique au taux de change de la veille |
| Moyens de paiement | Paiement par compte PayPal, cartes, etc. | Cartes, Apple Pay, Google Pay, Alipay, WeChat Pay, etc. | Carte bancaire (Visa, Mastercard). Pour la boutique réservée au B2B, virement bancaire et paiement sur facture également pris en charge |
| Fonctions d'acquisition de clients | Non couvert | Non couvert | Création automatique d'articles de blog pour le SEO, newsletters, CRM, analyse des visites (selon le forfait) |
| B2B | Facturation possible avec l'outil de facturation | Fonction de facturation (Invoicing) disponible. 0,4 % par facture payée | Panier réservé au B2B (demande de devis, prix par entreprise) |

Le choix selon la situation se présente ainsi :

- Si vous vendez vers des pays où les acheteurs sont habitués à PayPal et souhaitez ajouter un moyen de paiement à votre panier actuel, choisissez PayPal.
- Si vous voulez réduire le coût du paiement seul et utiliser une page de paiement personnalisée, des paiements récurrents ou Alipay et WeChat Pay pour la Chine, choisissez Stripe.
- Vous pouvez aussi proposer les deux. Lorsque l'acheteur peut choisir son moyen de paiement, vous pouvez peut-être réduire les abandons sur la page de paiement.
- Si vous voulez confier à l'IA l'ensemble, de la création du site à l'acquisition de clients à l'international, choisissez Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Le moyen de paiement est la carte bancaire (Visa, Mastercard) ; PayPal et Stripe n'en font pas partie.
- Si vous souhaitez personnaliser finement le design et les fonctions, Shopify ou une solution similaire convient mieux.

Pour un même chiffre d'affaires de 10 000 yens, les frais de Leap sont de 600 yens. Cela paraît plus élevé que les 450 yens de PayPal ou les 360 yens de Stripe, mais les 6 % de Leap incluent les frais de paiement par carte et constituent un tarif qui comprend aussi les fonctions de création et d'exploitation du site.

## FAQ

**Q. Entre PayPal et Stripe, lequel a les frais les plus bas ?**

A. Pour un encaissement en yens, les 3,6 % de Stripe sont inférieurs aux 4,10 % plus frais fixes (40 yens en yens) de PayPal. Pour la conversion d'une devise étrangère en yens, Stripe ajoute 2 % et PayPal 3 % (4 % selon le type de conversion) : Stripe reste aussi le moins cher (en décembre 2026).

**Q. Les frais de Stripe augmentent-ils avec la carte d'un acheteur étranger ?**

A. Le barème officiel des paiements par carte n'indique pas de taux supplémentaire pour les cartes émises à l'étranger. Seuls 2 % s'ajoutent lorsqu'une conversion de devises est nécessaire. Certains articles comparatifs parlent de 1 % ou de 1,5 % en plus ; vérifiez ce qu'indique la page de tarifs officielle.

**Q. Peut-on mettre en place PayPal et Stripe en même temps ?**

A. Oui. L'acheteur peut choisir son moyen de paiement, ce qui permet de servir à la fois ceux qui veulent utiliser PayPal et ceux qui préfèrent payer par carte. Comme la gestion des frais et des versements se répartit entre deux services, vous devez consulter les relevés séparément.

**Q. Lequel verse l'argent le plus vite ?**

A. On ne peut pas le dire de façon générale. Stripe ne propose pas de versement quotidien au Japon ; le réglage initial est manuel, et les versements hebdomadaires ou mensuels sont possibles. Avec PayPal, vous pouvez retirer le solde quand vous le souhaitez, mais les retraits inférieurs à 50 000 yens coûtent 250 yens.

**Q. En cas de remboursement, les frais prélevés à la réception du paiement sont-ils restitués ?**

A. Dans les deux cas, non. Stripe précise officiellement que les frais de paiement et de conversion de devises de la transaction d'origine ne sont pas remboursés. PayPal ne facture pas non plus de frais pour rembourser l'acheteur, mais les frais payés à la réception du paiement ne sont pas restitués.

## Synthèse et enseignements

Pour comparer PayPal et Stripe, il ne suffit pas de regarder l'écart entre « 3,6 % » et « 4,10 % ». Le montant qui vous reste change selon que vous encaissez en yens ou en devise étrangère avec conversion. Même pour un chiffre d'affaires identique de 100 dollars, PayPal laisse environ 13 910 yens et Stripe environ 14 160 yens : le coût de conversion explique une grande partie de l'écart.

En revanche, les frais les plus bas ne sont pas forcément les plus favorables aux ventes. Si le service ne correspond pas aux moyens de paiement utilisés dans le pays de l'acheteur, celui-ci abandonne sur la page de paiement. Fixez d'abord les pays de vente, le prix moyen et la devise d'encaissement, puis simulez avec vos propres chiffres avant de choisir : vous aurez moins à y revenir par la suite.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Tarifs - Stripe](https://stripe.com/jp/pricing)
- [Tarifs des moyens de paiement locaux - Stripe](https://stripe.com/jp/pricing/local-payment-methods)
- [Devises prises en charge - Documentation Stripe](https://docs.stripe.com/currencies)
- [Recevoir des versements de Stripe - Documentation Stripe](https://docs.stripe.com/payouts)
- [Fonctionnement des litiges - Documentation Stripe](https://docs.stripe.com/disputes/how-disputes-work)
- [Frais du compte professionnel PayPal (Premier), mis à jour le 22 janvier 2026 - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/jp-merchant-fees-22-jan-2026.pdf)
- [Frais du compte professionnel PayPal (Premier) - PayPal](https://www.paypal.com/jp/business/paypal-business-fees)
- [Protection des vendeurs PayPal (dernière mise à jour : 13 juin 2024) - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/seller-protection-061324.pdf)
- [PayPal Express Checkout - Centre d'aide Shopify](https://help.shopify.com/ja/manual/payments/paypal)
- [Tarifs - Leap](https://www.leap.site/ja/pricing/)
