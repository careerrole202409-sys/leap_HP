---
layout: ec-guide-post.njk
title: "EC-CUBE multilingue et e-commerce transfrontalier : plugins, mise en œuvre et coûts"
description: "EC-CUBE permet-il une boutique multilingue et multidevise ? Ce que permet le changement de langue et de devise, ce qui manque, plugins, prestataire ou outils externes, coûts indicatifs et différences avec Leap, d'après la documentation officielle."
thumbnail: https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: fr
tags:
  - ec-guide
  - EC-CUBE
  - e-commerce transfrontalier
  - multilingue
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : EC-CUBE propose en standard le changement d'affichage de la langue et de la devise, le reste est à développer

Pour vendre à l'international avec EC-CUBE, les fonctions intégrées se limitent au changement de la langue et de la devise affichées. Selon la documentation officielle, la langue d'affichage peut être le japonais ou l'anglais, et le symbole et le format de la devise se modifient par une variable d'environnement. En revanche, le changement de devise ne calcule pas de taux de change, et les données enregistrées dans la base de données, comme les noms de produits, ne sont pas traduites.

Pour exploiter une boutique destinée à une clientèle étrangère, il faut donc l'une de ces trois solutions : installer un plugin multilingue, faire appel à un prestataire de développement ou combiner EC-CUBE avec des services externes. Le logiciel EC-CUBE est gratuit sous licence GPL, mais le serveur, le développement et la maintenance sont facturés en plus.

Cet article vérifie l'état de la prise en charge du multilingue et du multidevise d'EC-CUBE à partir de la documentation officielle en date de décembre 2026, puis présente quatre façons de procéder, des repères de coûts et les différences avec Leap.

## EC-CUBE permet-il le multilingue et l'e-commerce transfrontalier ?

EC-CUBE peut servir à des boutiques multilingues et transfrontalières, mais les fonctions intégrées ne suffisent pas à elles seules. EC-CUBE 4 intègre un mécanisme de changement d'affichage de la langue et de la devise, auquel on ajoute du développement ou des plugins pour obtenir une boutique transfrontalière.

EC-CUBE est un système japonais open source de création de boutiques en ligne, développé et proposé par Lockon Inc. Son code source est public et GitHub affiche la licence GPL-2.0. La documentation officielle pour développeurs indique que la dernière version est la 4.3 (documentation mise à jour le 16 décembre 2026).

### Fonctions intégrées confirmées par la documentation officielle

La documentation officielle pour développeurs d'EC-CUBE 4 confirme les fonctions intégrées suivantes concernant le multilingue et le multidevise.

| Élément | Contenu de la documentation officielle |
|---|---|
| Langue d'affichage | Japonais par défaut. Changement par la variable d'environnement ECCUBE_LOCALE ; seuls le japonais ou l'anglais sont disponibles pour le moment |
| Fichiers de traduction | Les fichiers messages.xxx.yaml et validators.xxx.yaml du dossier src/Eccube/Resource/locale sont chargés |
| Contenu de la base de données | À ce stade, les données conservées dans la base de données ne sont pas traduites |
| Portée du changement | La langue d'affichage change à la fois dans la boutique et dans l'interface d'administration |
| Devise affichée | Yen japonais par défaut. Le symbole et le format se changent avec la variable d'environnement ECCUBE_CURRENCY |
| Taux de change | Seuls le symbole et le format de la devise changent ; aucun taux de change n'est calculé |
| Fuseau horaire | Asia/Tokyo par défaut. Modifiable avec la variable d'environnement ECCUBE_TIMEZONE ; les dates et heures sont enregistrées en UTC dans la base de données |

Ces réglages ne se font pas dans l'interface d'administration, mais en modifiant le fichier .env sur le serveur. Par exemple, pour afficher la boutique en anglais et en dollars américains, on indique ECCUBE_LOCALE=en et ECCUBE_CURRENCY=USD.

### Ce que les fonctions intégrées ne couvrent pas

Le changement intégré ne suffit pas pour exploiter une boutique destinée à l'étranger. À partir de la documentation officielle et d'un article de vérification d'un prestataire de développement qui a testé EC-CUBE 4 (2019, vérifié avec la 4.0.2), les principales lacunes sont les suivantes.

1. **Quand on change de langue, l'interface d'administration change aussi** : avec la configuration standard, il est impossible d'utiliser une administration en japonais côté équipe au Japon tout en affichant une boutique en anglais à l'étranger
2. **Les noms de produits, les noms de catégories et les prix ne peuvent pas être conservés par langue** : il faut enregistrer séparément des produits pour le japonais et pour l'anglais
3. **Il n'y a pas de conversion automatique des taux de change** : les prix en yens et en dollars sont à gérer soi-même
4. **L'expédition et le paiement sont à prévoir à part** : le calcul des frais de port selon le pays et le poids, ainsi que le paiement par cartes étrangères, se complètent avec des plugins ou un service de paiement sous contrat

Concernant l'expédition, un autre développeur avait relevé en 2018 (avec EC-CUBE 4.0.1) que le calcul des frais de port selon le pays et le poids ne fait pas partie des fonctions intégrées, et que les champs du formulaire d'adresse (second prénom et champ japonais de lecture phonétique, le « furigana ») sont à revoir. Les spécifications de la version actuelle ont pu changer ; vérifiez donc les spécifications officielles des fonctions avant la mise en place.

## Quatre façons de vendre à l'international avec EC-CUBE

Pour se lancer dans l'e-commerce transfrontalier avec EC-CUBE, on peut distinguer quatre approches.

| Approche | Contenu | Cas adapté |
|---|---|---|
| 1. Utiliser le changement de langue et de devise intégré | Passer à l'anglais et à une devise étrangère via .env | Petite boutique pour l'étranger dont l'exploitant peut utiliser l'administration en anglais |
| 2. Utiliser un plugin multilingue | Afficher uniquement la partie publique (front) en plusieurs langues | Conserver l'administration en japonais et ajouter des pages en anglais ou dans d'autres langues |
| 3. Combiner avec des services externes | Compléter depuis l'extérieur d'EC-CUBE avec des services de traduction, d'achat pour compte de tiers, etc. | Recevoir des commandes de l'étranger en modifiant le moins possible l'EC-CUBE existant |
| 4. Confier à un prestataire de développement | Développer ensemble multilingue, multidevise, expédition et paiement | Vendre sérieusement dans plusieurs pays |

### Approche 1 : utiliser le changement de langue et de devise intégré

Utiliser le changement intégré est la solution qui coûte le moins cher, mais elle ne permet pas d'afficher en même temps une boutique en japonais et une boutique en anglais.

L'article de vérification de Bit Hive (EC-CUBE 4.0.2) conclut que cette solution ne convient pas à une boutique transfrontalière exploitée depuis le Japon pour le Japon et les États-Unis. La raison : il est impossible de séparer une administration en japonais, un front en japonais pour le Japon et un front en anglais pour l'étranger. Le même article présente comme contournement l'installation de deux EC-CUBE, l'un en japonais et l'autre en anglais, mais l'administration et la gestion des stocks sont alors en double.

### Approche 2 : utiliser un plugin multilingue

Un plugin multilingue est une extension qui permet d'afficher le front d'EC-CUBE dans d'autres langues en plus du japonais.

Parmi les solutions publiques figure un plugin open source expérimental sur GitHub (licence LGPL-2.1). L'administration et le front en japonais restent inchangés, et l'on peut ajouter des fronts en anglais et en chinois via des URL comme /en/ ou /cn/. Les noms de produits, les descriptions et les noms de catégories peuvent aussi être saisis par langue depuis l'administration.

Toutefois, l'auteur du plugin explique lui-même qu'il ne sert guère qu'à changer l'affichage pour des étrangers résidant au Japon et qu'on ne peut pas parler d'e-commerce transfrontalier. D'après les informations publiques, il est prévu pour la série 4.0 et oblige à réécrire certains fichiers du noyau d'EC-CUBE. Le changement d'affichage de la devise, les réglages d'expédition et le paiement demandent un traitement distinct.

Par ailleurs, la boutique officielle d'EC-CUBE vend des plugins multilingues payants. Les versions compatibles, les langues et les prix varient selon le plugin ; consultez la page du produit dans la boutique officielle. Les plugins multilingues cités dans d'anciens articles sont en grande partie destinés à la série 3 d'EC-CUBE et ne fonctionnent pas avec la série 4 actuelle.

### Approche 3 : combiner avec des services externes

Combiner avec des services externes consiste à ne pas modifier beaucoup EC-CUBE lui-même et à compléter la traduction, l'achat pour compte de tiers ou l'expédition internationale par des services extérieurs.

On trouve par exemple des services SaaS qui traduisent les écrans d'une boutique en ligne existante, ainsi que des services d'achat pour compte de tiers qui achètent des produits au Japon à la place d'acheteurs étrangers et les expédient à l'étranger. Nos articles explicatifs présentent [la traduction de boutiques en ligne avec WOVN.io](/fr/ec-guide/cross-border/wovn-multilingual-ec/) et [le fonctionnement de ZenLink](/fr/ec-guide/cross-border/what-is-zenlink/). Les paniers et versions pris en charge varient selon le service ; vérifiez sur la page officielle de chaque société si EC-CUBE 4.3 est pris en charge.

Avec les services d'achat pour compte de tiers, les produits sont expédiés vers un entrepôt au Japon ; il n'est donc pas nécessaire de mettre en place soi-même l'expédition internationale et les paiements depuis l'étranger. En contrepartie, l'apparence de la boutique et l'acquisition de clients pour les acheteurs étrangers sont à envisager séparément.

### Approche 4 : confier à un prestataire de développement

Confier le projet à un prestataire permet de réaliser le multilingue, le multidevise, l'expédition et le paiement selon ses propres exigences, mais c'est l'approche qui demande le plus de budget et de temps.

Le code source d'EC-CUBE pouvant être modifié librement, on peut développer des tables de produits par langue, le calcul des frais de port par pays et même l'intégration de services de paiement locaux. Lors de la commande, vérifiez les points suivants dès l'étape du devis.

- Les pays et langues visés (à fixer d'abord, avant de demander des devis)
- La possibilité de garder l'interface d'administration en japonais
- La façon de conserver les prix des produits par langue et par devise
- Le calcul des frais de port internationaux et les pays pris en charge par le service de paiement utilisé
- Qui assure la maintenance après la mise en ligne (mises à jour de version et correction des vulnérabilités)

## Combien coûte l'e-commerce transfrontalier avec EC-CUBE ?

Le coût de l'e-commerce transfrontalier avec EC-CUBE varie fortement selon le développement, le serveur et la maintenance, même si le logiciel est gratuit.

La licence du logiciel est GPL-2.0 et la version téléchargeable est utilisable gratuitement. En revanche, le serveur, le nom de domaine et les mesures de sécurité sont à votre charge. La documentation officielle pour développeurs d'EC-CUBE contient aussi un avertissement : les versions d'EC-CUBE 4.0.6 et antérieures comportent des vulnérabilités de gravité « élevée » et il faut passer à la version 4.0.6-p1 ou ultérieure.

Voici des repères de coûts publiés par des prestataires de développement (article de GXO Inc., édition 2026 ; il ne s'agit pas de prix officiels, mais de repères propres à chaque société).

| Contenu | Repère de coût |
|---|---|
| Développement sur mesure basé sur Magento ou EC-CUBE, avec cinq langues et intégration des paiements des principaux pays | 8 à 12 millions de yens |
| Idem, avec en plus l'intégration à un système d'entrepôt, le calcul automatique des droits de douane, etc. | 12 à 20 millions de yens |
| Ajout de fonctions multilingues à un EC-CUBE existant | environ 2 à 6 millions de yens |

Le même article indique que, selon la structure du site existant, refaire le site à neuf peut revenir moins cher au total.

### Exemple de calcul : comparer le coût de développement et une commission en pourcentage

Un coût de développement supplémentaire et une commission proportionnelle au chiffre d'affaires ne se présentent pas de la même façon. Voici un calcul simple à partir de chiffres publiés.

- EC-CUBE : si l'on retient pour l'ajout de fonctions multilingues à un site existant le bas de la fourchette du tableau, soit 2 millions de yens, réparti à parts égales sur 3 ans (36 mois), cela représente environ 56 000 yens par mois (hors serveur, maintenance et frais de paiement)
- Leap : la commission pour l'e-commerce transfrontalier est de 6 % du chiffre d'affaires (frais de paiement par carte de crédit inclus). Avec 500 000 yens de ventes mensuelles à l'étranger, la commission s'élève à 30 000 yens par mois (le tarif mensuel du forfait est à part)

Ce ne sont que des exemples. Quand les ventes à l'étranger augmentent, le montant de la commission de Leap croît proportionnellement au chiffre d'affaires, alors que le coût de développement d'EC-CUBE ne change pas. L'option la moins chère dépend du volume de ventes ; refaites donc le calcul avec vos propres prévisions.

## Comparaison entre EC-CUBE et Leap

EC-CUBE et Leap sont des outils aux logiques différentes : « construire en toute liberté » d'un côté, « tout confier par le chat » de l'autre. La comparaison fondée sur les informations officielles de décembre 2026 est la suivante.

| Élément | EC-CUBE | Leap |
|---|---|---|
| Coût | Logiciel gratuit (GPL-2.0). Serveur, développement et maintenance en sus | Forfait mensuel plus commission de 6 % du chiffre d'affaires pour l'e-commerce transfrontalier (frais de carte inclus) |
| Frais de paiement | Selon le service de paiement sous contrat | Inclus dans les 6 % (carte de crédit : Visa et Mastercard. Pour les boutiques réservées au B2B, virement bancaire et paiement sur facture également) |
| Multilingue | En standard, changement d'affichage entre japonais et anglais ; l'administration change aussi. La gestion des données produits par langue passe par le développement ou des plugins | De 1 à 10 langues selon le forfait (illimité en Enterprise). Propositions de localisation et correction automatique |
| Multidevise | Changement du symbole et du format de la devise affichée uniquement ; aucun calcul de taux de change | Dollar américain, euro et yen. Conversion automatique au taux de la veille et affichage |
| Pays pris en charge | Selon le développement et les contrats de paiement | 22 pays principaux. Pays de vente réglables produit par produit |
| Acquisition de clients | Non confirmée comme fonction standard dans la documentation officielle | Création automatique de blog multilingue (SEO/AIO), newsletters multilingues, CRM, analyse des accès |
| B2B | Non confirmé comme fonction standard dans la documentation officielle | Panier dédié au B2B (prix par entreprise, demande de devis) |
| Personnalisation | Code source modifiable, grande liberté | Centrée sur les modèles et l'édition par chat IA ; les développements fins sont plus limités qu'avec EC-CUBE |
| Charge d'exploitation | Serveur, mises à jour de version et sécurité à la charge de votre société ou du prestataire | Solution cloud : pas de serveur à préparer ni à mettre à jour |

### Que choisir ?

Pour choisir, raisonnez selon les conditions suivantes.

- Si vous exploitez déjà une boutique nationale avec EC-CUBE, que vous disposez d'un prestataire de développement et d'une organisation de maintenance, et que vous souhaitez l'adapter à des systèmes centraux ou à des processus qui vous sont propres, le développement sur la base d'EC-CUBE convient
- Si vous voulez peaufiner le design et les fonctions, EC-CUBE, dont le code source est modifiable, est adapté. Si la liberté compte aussi pour vous, Shopify et d'autres solutions sont envisageables
- Si vous manquez de personnel pour le développement et l'exploitation et que vous souhaitez confier à l'IA l'ensemble, de la création d'un site multilingue et multidevise à l'acquisition de clients à l'étranger par le SEO et les newsletters, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est adapté. Il suffit de discuter avec lui, et il prend en charge l'affichage des produits par pays ainsi que le multidevise

## FAQ

**Q. EC-CUBE prend-il en charge plusieurs langues ?**

A. Oui, mais en standard seulement le changement d'affichage entre le japonais et l'anglais. Selon la documentation officielle, la langue d'affichage se change avec la variable d'environnement ECCUBE_LOCALE, et seuls le japonais ou l'anglais sont disponibles pour le moment. Les noms de produits et autres données enregistrés dans la base de données ne sont pas traduits.

**Q. Peut-on créer une boutique en chinois avec EC-CUBE ?**

A. Pas avec les seuls réglages standard. La documentation officielle ne mentionne que le japonais et l'anglais. L'ajout de fichiers de traduction (messages.xxx.yaml) permet certes de traduire les textes de l'interface dans d'autres langues, mais la traduction des informations produits et l'affichage par langue doivent être pris en charge par des plugins ou du développement.

**Q. Peut-on garder l'administration en japonais et passer seulement la boutique en anglais ?**

A. Pas avec le changement intégré, car la boutique et l'administration changent en même temps. Pour n'afficher que le front en plusieurs langues, il faut un plugin multilingue ou une modification par un prestataire de développement.

**Q. EC-CUBE convertit-il automatiquement les prix selon le taux de change ?**

A. Non. D'après la documentation officielle, le changement de devise ne fait que modifier le symbole et le format, sans calculer de taux de change. Les prix en devise étrangère se fixent soi-même ou se gèrent par plugin ou développement.

## Synthèse et enseignements

Avant de se lancer dans l'e-commerce transfrontalier avec EC-CUBE, il faut bien retenir que « prise en charge du multilingue » et « prise en charge du transfrontalier » sont deux choses différentes. Le changement de langue et de devise intégré modifie les textes à l'écran et le symbole de la devise ; ce qui fait le contenu d'une boutique transfrontalière, à savoir les informations produits par langue, le calcul des taux de change, les frais de port par pays et les paiements depuis l'étranger, est à ajouter par des plugins ou du développement.

Pour choisir votre approche, commencez par décider « quoi vendre, dans quels pays ». Une fois les pays et les langues fixés, les fonctions nécessaires se précisent et les devis des prestataires deviennent plus faciles à comparer. De plus, une fois le site créé, rien ne garantit que des visiteurs étrangers y viendront. Il est important d'estimer le coût et l'effort globaux, y compris la façon dont vous développerez ensuite vos pages et articles multilingues.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Multilinguisme - Documentation développeur EC-CUBE 4](https://doc4.ec-cube.net/i18n_multilingualization)
- [Devise - Documentation développeur EC-CUBE 4](https://doc4.ec-cube.net/i18n_currency)
- [Fuseau horaire - Documentation développeur EC-CUBE 4](https://doc4.ec-cube.net/i18n_timezone)
- [Dernière version - Documentation développeur EC-CUBE 4](https://doc4.ec-cube.net/quickstart/latest_version)
- [Documentation développeur EC-CUBE 4 (page d'accueil)](https://doc4.ec-cube.net/)
- [EC-CUBE/ec-cube - GitHub](https://github.com/EC-CUBE/ec-cube)
- [kztomita/eccube4-multilingual-plugin - GitHub](https://github.com/kztomita/eccube4-multilingual-plugin)
- [Les fonctions multilingues d'EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20190412)
- [Le plugin de multilinguisme d'EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20220730)
- [À propos de la prise en charge du multilingue dans EC-CUBE 4 Ver. 4.0.1 - Blog de personnalisation d'EC-CUBE](https://eccube.hatenablog.com/entry/ec-cube4_for_multilanguage)
- [Coûts de développement d'un site e-commerce multilingue : exigences fonctionnelles et choix du prestataire (édition 2026) - GXO](https://gxo.co.jp/column/multilingual-ec-site-development-cost-2026)
- [Tarifs - Leap](https://www.leap.site/fr/pricing/)
