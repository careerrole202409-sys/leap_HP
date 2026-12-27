---
layout: ec-guide-post.njk
title: "Guide complet de configuration des paiements pour un site e-commerce : carte bancaire, paiement différé et paiement en supérette"
description: "Les moyens de paiement proposés influencent directement le taux d'abandon de panier et le chiffre d'affaires. Ce guide présente la part de chaque moyen de paiement au Japon, la configuration de Shopify Payments, le fonctionnement du paiement différé et du paiement en supérette, ainsi que les combinaisons recommandées selon la clientèle visée."
thumbnail: https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-07-02
topic: store-setup
locale: fr
tags:
  - ec-guide
  - Création de boutique en ligne
  - Configuration des paiements
  - Paiement par carte bancaire
  - Paiement différé
  - Shopify
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en affaires à l'international
---

## En bref : configurer les paiements d'un site e-commerce sans erreur

Contrairement au design ou à l'acquisition de clients, les moyens de paiement sont souvent un réglage « remis à plus tard ». Pourtant, leur richesse influence directement le taux d'abandon de panier, et donc le chiffre d'affaires. Cet article présente en quelques minutes : 1. la part de chaque moyen de paiement et son lien avec l'abandon de panier, 2. les étapes d'activation avec Shopify Payments ou un prestataire de paiement, 3. le fonctionnement du paiement différé (Paidy, NP Atobarai) et du paiement en supérette, ainsi que les points de vigilance à l'installation, 4. les combinaisons de paiement recommandées selon la clientèle visée, 5. la comparaison des frais et la manière de hiérarchiser les priorités. Il ne s'agit pas de « tout proposer » : l'essentiel est de choisir en fonction de votre clientèle.

## Pourquoi on ne peut pas remettre à plus tard la configuration des paiements

### Part de chaque moyen de paiement et lien avec l'abandon de panier

Selon l'enquête sur l'usage des télécommunications du ministère japonais des Affaires intérieures et des Communications, le paiement par carte bancaire est le moyen le plus utilisé pour les achats sur Internet (76,7 %), devant la monnaie électronique ou paiement par identifiant (38,5 %) et le paiement en supérette (34,7 %). Le paiement par identifiant a ces dernières années dépassé le paiement en supérette et le paiement à la livraison, et sa présence ne cesse de croître. Par ailleurs, une étude du Baymard Institute cite parmi les principales causes d'abandon de panier le fait que « les moyens de paiement proposés étaient trop peu nombreux » : un choix insuffisant se traduit directement par des ventes perdues. La configuration des paiements est donc un levier de ventes au même titre que l'acquisition de clients ou le design.

## Activer les moyens de paiement selon la plateforme (ASP)

### Les étapes pour activer Shopify Payments

Shopify intègre en standard un système de paiement appelé « Shopify Payments ». Il suffit de l'activer dans l'interface d'administration, sous « Paramètres > Paiements », puis de renseigner les informations requises, comme les coordonnées bancaires, pour accepter les cartes bancaires, Apple Pay et Google Pay. Attention toutefois : si la configuration du compte n'est pas terminée dans les 21 jours suivant la première vente, les paiements reçus sont automatiquement remboursés aux acheteurs. Il faut donc impérativement la finaliser avant le lancement. Pour utiliser des moyens autres que Shopify Payments, comme PayPal, Amazon Pay, le paiement en supérette ou le virement bancaire, il faut passer par un service de paiement externe tel que KOMOJU.

### Les étapes pour accepter les cartes bancaires via un prestataire de paiement

Pour accepter les cartes bancaires sur votre propre site e-commerce, il existe deux approches : le « contrat direct », conclu séparément avec chaque réseau de cartes, et le « modèle de commerçant agrégé », qui passe par un prestataire de paiement. Le contrat direct est conclu avec l'acquéreur et permet de limiter les frais, mais il est en pratique réservé aux entreprises réalisant un gros volume de ventes. La plupart des e-commerçants choisissent le modèle agrégé, qui permet de déposer un seul dossier pour que le prestataire effectue les demandes auprès de plusieurs sociétés de cartes. Il apporte aussi des avantages opérationnels, comme la mise en place du système de paiement et la centralisation du suivi des encaissements.

## Paiement différé et paiement en supérette : fonctionnement et points de vigilance

### Fonctionnement et examen d'admission de Paidy et NP Atobarai

Paidy est un service de paiement différé utilisable avec seulement une adresse e-mail et un numéro de téléphone mobile, sans carte bancaire ni création de compte. Le commerçant est payé le 20 du mois suivant, après une clôture en fin de mois, et le versement a lieu quel que soit l'état des paiements de l'utilisateur : le commerçant ne supporte donc pas de risque d'impayé. Les frais s'élèvent à environ 3,5 % à 6,5 % du montant des ventes selon le nombre d'échéances, et il n'y a en principe ni frais initiaux ni abonnement mensuel. NP Atobarai, de son côté, ne demande pas de création de compte : l'acheteur règle, après réception du produit, la facture qui lui est envoyée, en supérette, en banque ou à la poste. Il est adopté par de grands sites marchands tels que Rakuten Ichiba, Animate Online Shop et minne. Dans les deux cas, l'examen d'admission du commerçant prend généralement une à deux semaines, ce qu'il faut prévoir à l'avance.

### Points d'attention pour le paiement en supérette

Le paiement en supérette est utilisable même par les jeunes et les seniors qui n'ont pas de carte bancaire, et il contribue donc directement à élargir la clientèle. En revanche, comme le moment du paiement dépend de l'utilisateur, un décalage apparaît facilement entre la commande et la confirmation de l'encaissement, et une annulation automatique peut survenir à l'expiration du délai de paiement. Les frais démarrent aux alentours de 143 yens par transaction et, selon le contrat, des frais minimaux mensuels peuvent s'y ajouter. Il est donc important d'estimer le coût en fonction du nombre de transactions prévu.

## Composer les combinaisons de paiement recommandées selon la clientèle visée

### Clientèle jeune : miser sur le paiement mobile et le BNPL

Si votre cible principale est composée de jeunes qui n'ont pas, ou ne peuvent pas avoir, de carte bancaire, il est efficace de proposer en priorité, en plus des paiements par identifiant comme Amazon Pay ou PayPay, un paiement différé (BNPL, « achetez maintenant, payez plus tard ») comme Paidy. En y associant un service dont le paiement échelonné est sans frais, vous pouvez abaisser la barrière d'achat, même pour des produits chers.

### Clientèle senior et entreprises : miser sur la supérette, la carte bancaire et le virement

Si votre clientèle est surtout composée de seniors ou d'entreprises, le plus sûr est de bâtir l'offre sur le paiement par carte bancaire, le virement bancaire et le paiement en supérette, qui sont des moyens familiers. Dans les transactions entre entreprises en particulier, le virement bancaire, qui s'utilise comme un paiement sur facture, et les services de paiement différé pour particuliers comme NP Atobarai rassurent les acheteurs. Si vous visez aussi des clients étrangers dans le cadre d'un e-commerce transfrontalier, le paiement par carte bancaire, répandu à l'échelle internationale, est le moyen à mettre en place en priorité.

## Comparer les frais et choisir par ordre de priorité

Les frais varient selon le moyen de paiement : à partir d'un peu plus de 3 % pour la carte bancaire, à partir d'environ 143 yens par transaction pour le paiement en supérette, et environ 3,5 à 6,5 % du montant des ventes pour le paiement différé. Plus vous proposez de moyens de paiement, plus les frais s'accumulent. Commencez donc par la carte bancaire, la plus utilisée, puis ajoutez, selon votre clientèle, le paiement par identifiant, le paiement en supérette et le paiement différé. Pour choisir un service de paiement, nous vous conseillons de vérifier aussi trois points : sa compatibilité avec votre système e-commerce, le niveau de sécurité et de support, et une simulation des coûts d'installation et d'exploitation sur le long terme.

## Moyens de paiement pour vendre aussi à l'étranger

Pour les acheteurs étrangers, le principe est de s'appuyer sur le paiement par carte bancaire des réseaux internationaux et de permettre l'affichage et le règlement des prix dans la devise de l'acheteur. Le paiement en supérette présenté dans cet article repose sur des commerces situés au Japon : il ne convient pas aux acheteurs étrangers.

Mettez en place les paiements internationaux dans l'ordre suivant :

1. Choisissez les pays où vous vendez et proposez un paiement par carte bancaire utilisable par les acheteurs de ces pays.
2. Prenez en charge l'affichage et le règlement des prix en devise locale. Avec Shopify, si vous utilisez Shopify Payments et activez les réglages de vente à l'international (Marchés), l'acheteur voit les prix dans sa devise locale et peut aussi payer dans cette devise à la caisse. Par défaut, les prix sont convertis automatiquement au taux de change du marché, et vous pouvez aussi les fixer individuellement par pays ou région (en novembre 2026).
3. Installez un sélecteur de pays permettant à l'acheteur de choisir son pays ou sa région (avec Shopify, il est nécessaire pour vendre en devise locale).
4. Vérifiez sur la page des tarifs du service de paiement utilisé que la conversion de devise ou le règlement par des cartes émises à l'étranger n'entraîne pas de frais supplémentaires.

Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, accepte le paiement par carte bancaire (Visa et Mastercard). Si vous choisissez une devise de référence par produit, les prix sont convertis automatiquement et affichés en dollars américains, en euros et en yens au taux de change de la veille. Les frais s'élèvent à 6 % des ventes, frais de paiement par carte bancaire inclus (en novembre 2026).

## FAQ

**Q. Je viens d'ouvrir ma boutique en ligne : quel moyen de paiement dois-je mettre en place en premier ?**

A. Le principe est de commencer par le paiement par carte bancaire, le plus utilisé. L'enquête du ministère japonais des Affaires intérieures place d'ailleurs la carte bancaire en première position, et la plupart des plateformes e-commerce la proposent en standard. Vous pouvez ensuite ajouter, selon votre clientèle, le paiement en supérette, le paiement par identifiant et le paiement différé, afin d'élargir progressivement votre public sans excès.

**Q. Le paiement différé expose-t-il à un risque de ne pas être payé ?**

A. Le risque d'impayé est quasi inexistant pour le commerçant dans la plupart des cas. La plupart des services de paiement différé, comme Paidy ou NP Atobarai, se chargent de l'examen de solvabilité de l'acheteur et versent le montant au commerçant, que l'utilisateur ait réellement payé ou non. La garantie et le calendrier de versement variant selon les services, vérifiez les conditions avant de signer.

**Q. Plus je propose de moyens de paiement, plus les frais augmentent-ils ?**

A. Oui, les frais s'accumulent. Multiplier les moyens de paiement élargit le choix, mais des frais sont prélevés pour chacun d'eux. Plutôt que de tout installer d'un coup, il est plus réaliste de commencer par les moyens adaptés à votre clientèle et à vos produits, puis d'en ajouter progressivement en observant les résultats.

**Q. Quels moyens de paiement proposer pour vendre aussi à des acheteurs étrangers ?**

A. Commencez par le paiement par carte bancaire des réseaux internationaux et permettez l'affichage et le règlement des prix dans la devise de l'acheteur. Les moyens de paiement conçus pour être utilisés au Japon, comme le paiement en supérette, ne conviennent pas aux acheteurs étrangers. Avec Shopify, Shopify Payments et les réglages de vente à l'international (Marchés) permettent l'affichage et le règlement en devise locale (en novembre 2026).

## Synthèse et enseignements

La configuration des paiements paraît discrète comparée au design ou à l'acquisition de clients, mais c'est une mesure décisive pour limiter les abandons de panier et accroître les ventes. En plaçant d'abord le paiement par carte bancaire, le plus utilisé, au centre de votre offre, puis en y associant paiement par identifiant, paiement en supérette et paiement différé selon votre clientèle et vos produits, vous construisez un ensemble de paiements sans gaspillage. Cependant, plus on ajoute de moyens de paiement, plus il y a de points à examiner : conception des écrans, prise en charge multilingue, choix des moyens de paiement adaptés aux clients étrangers.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Yomuyomu Color Me « Quels moyens de paiement offrent la meilleure satisfaction client sur un site e-commerce ? Comparaison, taux d'utilisation et critères de choix »](https://shop-pro.jp/yomyom-colorme/84511)
- [ROBOT PAYMENT « Comment mettre en place le paiement par carte bancaire sur un site e-commerce : avantages et points de vigilance »](https://www.robotpayment.co.jp/blog/creditcard/5046/)
- [ebisumart « Moyens de paiement et informations sur les comptes pour un site e-commerce »](https://ebisumart.com/blog/ec-accounts/)
- [Epsilon « Comment choisir ses moyens de paiement »](https://www.epsilon.jp/uriagekoujoiinkai/sellfield/kessai_conv2.html)
- [Hands « Comment ajouter des moyens de paiement à un site e-commerce »](https://www.hands-inc.co.jp/column/how-to-add-payment-to-ec-site/)
- [Cloud EC « Informations sur les services de paiement »](https://www.cloudec.jp/ecnews/payment_service/)
- [SB Payment Service « Qu'est-ce que Paidy ? Modes de paiement, frais, fonctionnement et avantages »](https://www.sbpayment.jp/support/ec/paidy/)
- [futureshop « Tirer parti du paiement différé Paidy et ses effets sur un site e-commerce »](https://www.future-shop.jp/magazine/paidy-seminar)
- [futureshop « Les avantages du paiement différé pour l'e-commerce : taux d'utilisation, traitement des commandes et points de vigilance »](https://www.future-shop.jp/magazine/deferred-payment-atobarai-column)
- [Ministère japonais des Affaires intérieures et des Communications « Enquête sur l'usage des télécommunications 2023 (volet ménages) »](https://www.soumu.go.jp/johotsusintokei/statistics/pdf/HR202300_001.pdf)
- [Baymard Institute « Cart Abandonment Rate Statistics »](https://baymard.com/lists/cart-abandonment-rate)
- [Centre d'aide Shopify « Tarification en devise locale »](https://help.shopify.com/fr/manual/international/pricing)
- [Centre d'aide Shopify « Multidevise »](https://help.shopify.com/fr/manual/payments/shopify-payments/store-currency/multi-currency)
