---
layout: ec-guide-post.njk
title: "Comparatif des services de paiement pour le e-commerce transfrontalier : frais et devises prises en charge"
description: Comparaison, d'après les informations officielles, des frais, de la conversion de devises et des devises prises en charge par Stripe, PayPal, Payoneer et d'autres services de paiement utilisés en e-commerce transfrontalier, avec une simulation des frais selon le chiffre d'affaires mensuel.
thumbnail: https://images.unsplash.com/photo-1580519542036-c47de6196ba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-20
topic: cross-border
locale: fr
tags:
  - ec-guide
  - e-commerce transfrontalier
  - services de paiement
  - Stripe
  - PayPal
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : on compare les services de paiement du e-commerce transfrontalier selon « frais + conversion de devises »

Un service de paiement pour le e-commerce transfrontalier est un dispositif qui permet d'encaisser les paiements de clients à l'étranger et de recevoir le chiffre d'affaires dans la devise que l'entreprise souhaite utiliser. Pour les comparer, il ne suffit pas de regarder le taux des frais de paiement : il faut raisonner en coût total, en incluant les frais supplémentaires dus à la conversion de devises, les moyens de paiement pris en charge et la manière dont le chiffre d'affaires reçu est viré ou versé. Cet article se concentre sur Stripe, PayPal et Payoneer, avec les taux confirmés sur leurs sites officiels, et présente comme option de comparaison Leap, dont les frais de e-commerce transfrontalier sont inclus dans les 6 % du chiffre d'affaires.

## Quatre critères pour comparer les services de paiement du e-commerce transfrontalier

Pour comparer les services de paiement du e-commerce transfrontalier, ces quatre critères permettent d'organiser la comparaison.

1. **Frais de paiement** : le taux de frais du paiement par carte de crédit lui-même
2. **Frais de conversion de devises** : les frais supplémentaires lorsque la devise utilisée par le client diffère de celle que l'entreprise souhaite recevoir
3. **Moyens de paiement pris en charge** : si le service gère, en plus des cartes de crédit, les moyens de paiement locaux répandus à l'étranger (Alipay, WeChat Pay, UnionPay, etc.)
4. **Modalités de versement et de virement** : à quelle fréquence et par quel moyen le chiffre d'affaires reçu peut être transféré sur le compte de l'entreprise

## Comparatif des principaux services de paiement (en novembre 2026)

| Service | Frais de paiement | Frais de conversion de devises | Particularités |
|---|---|---|---|
| Stripe | 3,6 % | +2 % si une conversion de devises est nécessaire (5,6 % au total) | Taux simple. Nombreuses fonctions pour les développeurs |
| PayPal | 3,60 % + 40 yens pour un paiement national au Japon, +0,5 % pour un paiement venant de l'étranger (4,10 % + 40 yens au total) | Le taux de change peut inclure des frais de conversion allant jusqu'à 4 % | Très connu dans le monde entier, facile à utiliser pour les acheteurs à l'étranger |
| Payoneer | La seule information confirmée officiellement est les frais annuels de compte (voir ci-dessous) | Les chiffres varient selon les sources, non confirmés | Service de compte permettant de recevoir son chiffre d'affaires en plusieurs devises. Les virements entre comptes Payoneer sont sans frais |
| Leap (paiement intégré au site de e-commerce transfrontalier lui-même) | 6 % du chiffre d'affaires (frais de paiement inclus) | Aucun frais de conversion supplémentaires (on choisit une devise de référence par produit, et la conversion se fait automatiquement au taux de la veille) | Prend en charge les cartes de crédit (Visa et Mastercard). Aucun contrat avec un prestataire de paiement n'est nécessaire |

Nous avons aussi cherché des informations sur Airwallex, mais les frais de paiement au Japon variaient fortement selon les sources (un article indiquait 3,20 % + 40 yens, un autre 1,2 % + un montant fixe) et nous n'avons pas pu confirmer d'information de première main sur le site officiel. Cet article n'indique donc pas de taux précis. Si vous envisagez de souscrire, vérifiez impérativement auprès du site officiel d'Airwallex ou de son interlocuteur.

## Comparer le coût total, cartes émises à l'étranger et conversion de devises comprises

Stripe paraît simple avec ses « 3,6 % de frais de paiement », mais lorsque le paiement d'un client exige une conversion de devises, +2 % s'ajoutent, pour un total de 5,6 %. Chez PayPal, un paiement national coûte 3,60 % + 40 yens, tandis qu'un paiement venant de l'étranger ajoute encore +0,5 %, soit 4,10 % + 40 yens, et le taux de change peut en plus inclure des frais de conversion allant jusqu'à 4 %. Dans les deux cas, il faut vérifier non seulement le « taux de base », mais aussi ce qui s'ajoute lorsqu'un client étranger paie.

## Comparer selon les modalités de versement et de virement

Payoneer est un service de compte qui permet de recevoir son chiffre d'affaires en plusieurs devises ; d'après les indications, les virements avec une personne disposant d'un compte Payoneer n'entraînent pas de frais pour le destinataire. En revanche, ce que l'on peut confirmer dans la FAQ officielle, ce sont les frais annuels de compte : ils sont facturés 12 mois après l'inscription et supprimés si 6 000 dollars américains ou plus sont reçus pendant cette période. Les taux précis des frais de paiement et de réception n'ont pas pu être confirmés sur la page tarifaire du site officiel ; cet article présente donc uniquement les frais annuels de compte.

## Notre simulation | Frais pour 3 millions de yens de chiffre d'affaires mensuel

À partir des taux publiés, nous simulons les frais pour un chiffre d'affaires mensuel de 3 millions de yens, avec un paiement moyen de 10 000 yens (300 paiements), en supposant qu'une conversion de devises a lieu.

- **Stripe** : 3 millions de yens × 5,6 % = 168 000 yens
- **PayPal** : 3 millions de yens × 4,10 % + 40 yens × 300 paiements = 123 000 yens + 12 000 yens = 135 000 yens
- **Leap** : 3 millions de yens × 6 % = 180 000 yens (frais de paiement et conversion de devises inclus)

Dans cette simulation, les 6 % de Leap paraissent élevés si l'on ne regarde que les taux de base de Stripe et de PayPal. La différence est qu'avec Leap, il n'y a ni contrat distinct avec un prestataire de paiement ni paramétrage supplémentaire de la conversion de devises, et que la création et l'exploitation du site de e-commerce transfrontalier sont comprises dans un tarif unique. Le choix dépend de la possibilité de consacrer du temps à sélectionner séparément un service de paiement.

## FAQ

**Q. Quel est le service de paiement le moins cher pour le e-commerce transfrontalier ?**

A. Si l'on ne compare que les frais de paiement de base, les 3,6 % de Stripe semblent bas, mais lorsqu'une conversion de devises a lieu, +2 % s'ajoutent et l'on arrive à 5,6 %. Chez PayPal, un paiement de l'étranger coûte 4,10 % + 40 yens, auxquels peuvent s'ajouter des frais de change. Le coût total varie selon le pays d'où vos clients achètent et la devise qu'ils utilisent ; il est donc important de ne pas décider sur un seul taux.

**Q. Les frais de conversion de devises s'ajoutent-ils aux frais du service de paiement ?**

A. Oui. Lorsque la devise du client diffère de celle que l'entreprise souhaite recevoir, de nombreux services appliquent des frais de conversion de devises en plus des frais de paiement. Beaucoup de services, comme Stripe et PayPal, ajoutent la conversion au taux de base.

**Q. Les moyens de paiement locaux étrangers, comme Alipay ou WeChat Pay, sont-ils pris en charge ?**

A. Cela dépend du service. PayPal, comparé dans cet article, prend en charge notamment les cartes UnionPay, mais les moyens de paiement locaux acceptés doivent être vérifiés service par service sur le site officiel.

**Q. Existe-t-il un moyen de se lancer dans le e-commerce transfrontalier sans service de paiement ?**

A. Certains services, comme Leap, intègrent la fonction de paiement dès la création du site de e-commerce transfrontalier, ce qui permet d'accepter les paiements par carte de crédit de l'étranger sans signer de contrat distinct avec un prestataire de paiement.

## Synthèse et enseignements

Si l'on choisit un service de paiement pour le e-commerce transfrontalier en ne regardant que le taux des frais de paiement, on risque de passer à côté des frais supplémentaires liés à la conversion de devises et aux cartes émises à l'étranger. Les services dont les taux sont affichés officiellement, comme Stripe et PayPal, se comparent tels quels, mais pour d'autres les chiffres diffèrent selon les sources ; avant de souscrire, il faut donc toujours vérifier les conditions les plus récentes sur le site officiel ou auprès de l'interlocuteur. Si l'on ne veut pas s'imposer la tâche de choisir un service de paiement séparément, on peut aussi opter pour un outil où le paiement est intégré dès le départ.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Tarifs - Stripe (officiel)](https://stripe.com/jp/pricing)
- [Frais pour les commerçants - PayPal (officiel)](https://www.paypal.com/jp/business/fees)
- [Comparatif des prestataires de paiement compatibles avec l'international : choisir selon les moyens de paiement et les frais pour le e-commerce transfrontalier et le tourisme entrant - Catalogue FinTech de MCB](https://catalog.monex.co.jp/article/?p=52407)
- [Questions fréquentes (FAQ) - Frais annuels - Payoneer (officiel)](https://payoneer-japanese.custhelp.com/app/answers/detail/a_id/44320/)
