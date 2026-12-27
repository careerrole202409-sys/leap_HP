---
layout: ec-guide-post.njk
title: "Vendre à l'international avec Shopify : configuration, frais et points de vigilance fiscaux"
description: "Comment démarrer la vente à l'international avec Shopify depuis une boutique basée au Japon : configuration des marchés, devises, langues, expédition et droits de douane, ainsi que les coûts (abonnement, frais de paiement par carte étrangère, frais de conversion de devises). Avec une simulation de frais pour une commande de 10 000 yens et les points fiscaux, comme l'exonération japonaise de la taxe sur la consommation à l'export (état en novembre 2026)."
thumbnail: https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-11
topic: cross-border
locale: fr
tags:
  - ec-guide
  - Shopify
  - vente à l'international
  - e-commerce transfrontalier
  - frais
  - droits de douane
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : vendre à l'international avec Shopify, c'est configurer les « marchés » et connaître 4 frais

Pour vendre à l'international avec Shopify, vous créez des « marchés » (Markets) dans votre boutique actuelle au Japon, puis vous réglez pays par pays la devise, la langue, l'expédition et les taxes. La création de marchés régionaux est disponible avec tous les forfaits, et il n'est pas nécessaire de recréer une boutique.

Côté coûts, outre l'abonnement mensuel, quatre postes suffisent pour avoir une vue d'ensemble : 1. les frais de paiement des cartes émises à l'étranger, 2. les frais de conversion de devises lors d'un paiement en devise locale, 3. les frais de transaction des services de paiement externes, 4. les frais de transaction lorsque les droits de douane sont perçus au paiement. Cet article résume la configuration et les coûts d'après l'aide officielle de Shopify, avec une simulation de frais pour une commande de 10 000 yens et des points de vigilance fiscaux comme l'exonération japonaise de la taxe sur la consommation à l'export.

## Qu'est-ce que la vente à l'international avec Shopify ?

La vente à l'international avec Shopify consiste à créer, dans une même boutique, un « marché » par pays ou région, à adapter la devise, la langue, les prix, l'expédition et les taxes aux clients de ce pays, et à vendre directement aux consommateurs étrangers.

### Vous pouvez vendre à l'étranger avec votre boutique actuelle

Pour débuter à l'international, vous pouvez conserver votre boutique pour le marché national. À la création de la boutique, un « marché national » correspondant au pays de la boutique et un « marché international » à l'état inactif sont créés automatiquement. Pour chaque marché, vous pouvez remplacer notamment la devise, la disponibilité des produits, le contenu du thème, le domaine, la langue et les taxes.

### Conditions à vérifier avant de commencer

L'aide officielle de Shopify indique les conditions suivantes pour la vente à l'international.

1. Pour encaisser dans plusieurs devises, il faut utiliser « Shopify Payments » ou « Adyen » comme processeur de paiement. Sinon, les clients sont facturés dans la devise par défaut de la boutique (le yen pour une boutique japonaise).
2. Des frais d'expédition doivent être définis pour tous les pays et régions où vous vendez. Un marché ne peut être activé que dans les pays et régions disposant de frais d'expédition.
3. Seuls les clients situés dans les pays ou régions inclus dans un marché actif peuvent passer à la caisse.

## Comment configurer la vente à l'international sur Shopify

La configuration se déroule plus facilement dans l'ordre suivant, de la création du marché à son activation. Les noms de l'interface d'administration suivent l'aide officielle de Shopify à novembre 2026.

### 1. Créer un marché

Les marchés se créent dans la page [Marchés] de l'interface d'administration.

1. Dans l'interface d'administration, accédez à [Marchés] puis cliquez sur [Créer un marché]
2. Saisissez un nom et choisissez le statut de publication (pour vérifier avant de publier, [Brouillon])
3. Dans [Comprend], cliquez sur [Ajouter une condition], choisissez [Région] et sélectionnez les pays ou régions où vous vendez
4. Cliquez sur [Enregistrer]

Si vous vendez de la même façon dans toute l'Europe, regroupez-la en un seul marché ; si vous souhaitez adapter les prix ou le contenu pays par pays, créez un marché par pays.

### 2. Définir la devise et les prix locaux

La devise d'un marché est, au départ, celle de la région choisie. Pour la modifier, ouvrez le marché, choisissez une devise avec le « + » à côté de [Devise], décidez si les prix convertis sont arrondis à l'unité supérieure, puis enregistrez. Les prix sont convertis automatiquement au taux de change du marché, mais vous pouvez aussi fixer le taux manuellement, régler l'arrondi, ajuster les prix en pourcentage et définir des prix de produits par pays. Si vous vendez en devise locale, vous devez ajouter à la boutique un « sélecteur de pays » permettant aux clients de choisir leur pays.

### 3. Ajouter des langues et traduire

Lorsque vous ajoutez une langue, l'application de traduction officielle de Shopify, « Translate & Adapt », s'installe automatiquement. Les traductions peuvent être ajoutées manuellement ou automatiquement grâce à la traduction par IA de Shopify. D'après la fiche de l'App Store, l'application est gratuite et la traduction automatique est gratuite jusqu'à 2 langues. Une fois la langue publiée, la page de paiement et les notifications par e-mail s'affichent aussi dans la langue du client. Les forfaits Basic, Grow et Advanced permettent de vendre jusqu'à 20 langues, et le forfait Plus jusqu'à 30.

### 4. Choisir les domaines ou les sous-répertoires

Chaque marché peut se voir attribuer un domaine, un sous-répertoire et une langue. Pour les URL par langue, on utilise des sous-répertoires comme `example.com/de` ou des sous-domaines comme `de.example.com`.

### 5. Définir les zones et les tarifs d'expédition

Les pays et régions vers lesquels vous expédiez à l'étranger s'ajoutent comme zones d'expédition dans [Expédition et livraison] des paramètres, où vous fixez aussi les tarifs. Seuls les pays et régions inclus dans un marché peuvent être ajoutés aux zones d'expédition. Les produits expédiés à l'étranger doivent avoir un code SH (code du Système harmonisé, ou code HS : numéro international de classification des marchandises).

### 6. Vérifier les modes de paiement

Avec Shopify Payments, vous pouvez encaisser dans la devise locale du client par carte bancaire, Shop Pay, Apple Pay, Google Pay et PayPal Express. L'écran de configuration du marché affiche également les modes de paiement locaux disponibles pour chaque pays.

### 7. Décider du traitement des taxes et des droits de douane

Pour percevoir les droits de douane à l'avance au paiement, réglez cela dans [Paramètres] > [Taxes et droits de douane], rubrique [Droits de douane et taxes d'importation] de l'interface d'administration. Le détail est expliqué dans le chapitre « Taxes et droits de douane à surveiller pour la vente à l'international avec Shopify ».

### 8. Activer le marché et le tester

Une fois les frais d'expédition définis pour tous les pays du marché, faites passer le statut de [Brouillon] à [Actif] et enregistrez. Avant la publication, il est prudent de vérifier, par exemple avec l'aperçu de la page de paiement, comment la devise, la langue et les frais d'expédition s'affichent pour les clients.

## Les frais de la vente à l'international sur Shopify

Les coûts de la vente à l'international sur Shopify se répartissent entre l'abonnement mensuel et les frais par commande. Tous les montants ci-dessous ont été vérifiés sur la page tarifaire et dans l'aide de Shopify, et correspondent à novembre 2026.

### Abonnements mensuels

| Forfait | Mensualité avec paiement annuel | Mensualité avec paiement mensuel |
|---|---|---|
| Basic | 3 650 yens | 4 850 yens |
| Grow | 10 100 yens | 13 500 yens |
| Advanced | 44 000 yens | 58 500 yens |
| Plus | à partir de 368 000 yens | à partir de 368 000 yens |

Après un essai gratuit de 3 jours, la plupart des forfaits sont disponibles pendant les 3 premiers mois à 150 yens par mois.

### Frais de paiement et frais de transaction de Shopify Payments

| Frais | Basic | Grow | Advanced | Plus |
|---|---|---|---|---|
| Taux standard des cartes nationales (en ligne) | 3,55 % | 3,4 % | 3,25 % | 2,9 % |
| Taux des cartes étrangères (en ligne) | 3,9 % | 3,85 % | 3,8 % | 3,75 % |
| Frais de transaction des services de paiement externes | 2 % | 1 % | 0,6 % | 0,2 % |

Aux cartes des clients étrangers s'applique le « taux des cartes étrangères », ce qui rend le taux de frais plus élevé que pour les commandes nationales. Les frais de transaction des services de paiement externes s'appliquent lorsque vous utilisez un service de paiement autre que Shopify Payments. Si Shopify Payments est votre service de paiement principal, les transactions PayPal n'entraînent pas ces frais de transaction.

### Frais de conversion de devises

Lorsque vous encaissez dans la devise locale du client, la conversion vers la devise de versement (le yen) entraîne des frais de conversion de devises. Dans les régions de Shopify Payments autres que les États-Unis et la France, dont le Japon, ils sont de 2 %. En cas de remboursement, les frais de conversion de devises et les frais de carte ne sont pas restitués. Par ailleurs, les frais de transaction à l'étranger que la banque du client facture à son client ne sont pas facturés à la boutique.

### Frais de transaction liés au calcul des droits de douane

Les commandes pour lesquelles les droits de douane et taxes d'importation sont calculés au paiement entraînent des frais de transaction. Depuis le 2 février 2025, ils sont temporairement réduits à 0,5 %. Le taux habituel est de 0,85 % avec Shopify Payments et de 1,5 % avec les autres services de paiement.

### Simulation : un produit à 10 000 yens vendu en dollars américains à un client étranger

Avec le forfait Basic, supposons qu'un client américain achète un produit à 10 000 yens en dollars américains avec une carte émise aux États-Unis. Les frais sont calculés avec les taux publiés.

| Poste | Taux | Montant approximatif |
|---|---|---|
| Frais de paiement par carte étrangère | 3,9 % | 390 yens |
| Frais de conversion de devises | 2 % | 200 yens |
| Total | 5,9 % | 590 yens |
| (À titre indicatif) Si les droits de douane sont aussi calculés au paiement | +0,5 % | +50 yens |

Si un client national achetait le même produit avec une carte nationale, le taux serait de 3,55 %, soit 355 yens : une commande étrangère coûte donc environ 235 yens de frais en plus. L'aide de Shopify explique que les frais de conversion de devises sont inclus dans le prix en devise locale affiché au client. Cette simulation donne un ordre de grandeur dans le cas où la boutique prend à sa charge l'ensemble des frais.

## Taxes et droits de douane à surveiller pour la vente à l'international avec Shopify

Pour la vente à l'international avec Shopify, trois points fiscaux comptent : la taxe japonaise sur la consommation, les droits de douane et la taxe sur la valeur ajoutée du pays de destination, et le réglage d'affichage des prix de Shopify.

### La taxe japonaise sur la consommation est exonérée à l'export

Selon l'administration fiscale japonaise (Agence fiscale nationale), les opérations d'exportation réalisées par les entreprises assujetties sont exonérées de la taxe sur la consommation. La taxe sur la consommation payée sur les achats et frais engagés pour l'exportation peut être déduite en tant que crédit de taxe sur les achats dans la déclaration. Pour bénéficier de l'exonération, une preuve d'exportation est nécessaire, et les documents doivent être conservés 7 ans. Pour un envoi postal, les colis ou envois EMS de 200 000 yens ou moins par colis peuvent être justifiés par le document d'acceptation de Japan Post et la souche du bordereau d'expédition. Au-delà de 200 000 yens, un permis d'exportation est requis. Pour le traitement concret, consultez un conseiller fiscal.

### Prix TTC et « affichage dynamique des taxes »

Les boutiques basées au Japon doivent vendre à des prix taxes comprises. Si vous réglez l'affichage des taxes d'un marché sur « affichage dynamique des taxes », le prix est ajusté aux taxes du pays de destination à partir du prix hors taxe sur la consommation japonaise. Par exemple, un produit à 1 100 yens taxes comprises (taux de 10 %) s'affiche à 1 000 yens dans les régions où les taxes ne sont pas incluses dans le prix.

### Droits de douane et TVA du pays de destination

Lors d'une expédition à l'étranger, des droits de douane et des taxes d'importation peuvent être réclamés au client à l'arrivée du colis. Si vous percevez le montant estimé à l'avance au paiement, le client n'a pas de mauvaise surprise à la livraison. La perception au paiement répond aux conditions suivantes.

1. Enregistrer le code SH et le pays d'origine des produits
2. Utiliser un transporteur compatible avec les conditions de droits acquittés (DDP)
3. Droits de douane et taxes sont toujours perçus ensemble ; il est impossible de ne percevoir que les taxes
4. Pour chaque pays, il faut choisir l'une ou l'autre option : DDP ou DAP (condition où le client paie les droits à la réception)

Selon la destination, la boutique doit s'immatriculer fiscalement sur place. Au Royaume-Uni, par exemple, lorsque vous vendez directement à des consommateurs, depuis l'étranger, des colis de 135 livres sterling ou moins, vous devez vous immatriculer à la taxe sur la valeur ajoutée (TVA) et la percevoir lors de la vente.

### Managed Markets n'est pas disponible pour les boutiques basées au Japon

Shopify propose « Managed Markets », où Global-e agit comme vendeur et se charge de l'immatriculation et du paiement des taxes locales ainsi que de la gestion des droits de douane. Toutefois, seules les boutiques basées aux États-Unis continentaux et certaines boutiques du Canada et du Royaume-Uni peuvent l'utiliser (à novembre 2026). Les boutiques basées au Japon doivent planifier en partant du principe qu'elles géreront elles-mêmes taxes et droits de douane.

## Comparaison entre Shopify et Leap (sous l'angle de la vente à l'international)

Shopify se distingue par sa liberté de configuration et sa vaste offre d'applications, mais l'acquisition de clients à l'étranger reste à votre charge. Pour ceux qui souhaitent aussi déléguer l'acquisition de clients, nous l'avons comparé à Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA (à novembre 2026).

| Critère | Shopify | Leap |
|---|---|---|
| Tarif | À partir de 3 650 yens/mois (Basic, paiement annuel) | À partir de 0 yen/mois (hors taxes) |
| Frais | Cartes à partir de 3,55 %, cartes étrangères à partir de 3,9 %, conversion 2 % | 6 % des ventes (frais de paiement par carte inclus) |
| Prise en charge transfrontalière | Jusqu'à 20 langues, paiement en devise locale, Shop Pay, PayPal, etc. | De 1 langue à illimité selon le forfait ; dollar américain, euro, yen ; Visa et Mastercard |
| Acquisition de clients | Envoi d'e-mails, segments de clients, automatisation, extensible par applications | Création automatique de blogs multilingues, newsletters multilingues, CRM |
| BtoB | Shopify B2B (jusqu'à 3 catalogues hors Plus) | Panier dédié BtoB (prix par entreprise, demandes de devis) |
| Personnalisation | Des milliers d'applications ; thèmes par marché à partir d'Advanced | Surtout des modèles et l'édition par chat ; moins flexible que Shopify |

Si vous voulez peaufiner le design et les fonctions, Shopify convient ; si vous voulez confier à l'IA, dans un seul chat, jusqu'à l'acquisition de clients à l'étranger, Leap est plus adapté.

## FAQ

**Q. De quel forfait ai-je besoin pour vendre à l'international avec Shopify ?**

A. La création de marchés régionaux est disponible avec tous les forfaits : vous pouvez donc débuter à l'international dès le forfait Basic. La personnalisation du thème par marché est incluse à partir du forfait Advanced, tout comme les tarifs d'expédition en temps réel des transporteurs externes.

**Q. Qui paie les droits de douane des clients étrangers ?**

A. Dans la configuration par défaut, des droits de douane et taxes d'importation peuvent être réclamés au client à l'arrivée du colis. Il existe aussi des réglages permettant de percevoir le montant estimé à l'avance au paiement, ou d'inclure les droits dans le prix pour que la boutique les prenne en charge.

**Q. La taxe japonaise sur la consommation s'applique-t-elle aux ventes à l'étranger ?**

A. Les opérations d'exportation réalisées par les entreprises assujetties sont exonérées de la taxe sur la consommation. Pour bénéficier de l'exonération, il faut conserver 7 ans les documents prouvant l'exportation ; pour les colis ou envois EMS de 200 000 yens ou moins, le document d'acceptation de Japan Post et la souche du bordereau d'expédition suffisent.

**Q. Puis-je vendre à l'international avec Shopify sans parler anglais ?**

A. Avec la traduction par IA de l'application Translate & Adapt, les pages produits et autres contenus se traduisent automatiquement. La traduction automatique est gratuite jusqu'à 2 langues, et les erreurs ou tournures peu naturelles peuvent être corrigées à la main ; il est donc prudent de faire relire par un locuteur natif avant la publication.

## Synthèse et enseignements

Avec Shopify, vous pouvez démarrer la vente à l'international avec votre boutique actuelle en créant des marchés et en réglant devise, langue, expédition et taxes. Côté coûts, l'écart avec la vente nationale tient moins à l'abonnement mensuel qu'aux « frais par commande », où s'additionnent le taux des cartes étrangères et les frais de conversion de devises. Comme le montre la simulation d'environ 590 yens pour une commande de 10 000 yens, il importe de fixer les prix en partant du principe que les commandes étrangères coûtent plus cher en frais que les commandes nationales.

Autre enseignement : une fois la configuration terminée, les clients étrangers ne viennent pas d'eux-mêmes. Savoir préparer aussi l'acquisition de clients, avec des contenus dans la langue locale et des envois d'e-mails, fait la différence entre réussite et échec à l'international.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Tarifs (Japon) - Shopify](https://www.shopify.com/jp/pricing)
- [Outils de vente à l'international - Centre d'aide Shopify](https://help.shopify.com/en/manual/international)
- [Marchés - Centre d'aide Shopify](https://help.shopify.com/en/manual/markets)
- [Création et activation de marchés - Centre d'aide Shopify](https://help.shopify.com/en/manual/markets/getting-started/set-up-markets)
- [Conditions et points à considérer pour utiliser les marchés - Centre d'aide Shopify](https://help.shopify.com/en/manual/markets/getting-started/requirements-and-considerations)
- [Tarification en devise locale - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/pricing)
- [Frais et coûts - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/pricing/fees)
- [Paiements - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/payments)
- [Localisation et traduction - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/languages)
- [Conditions et points à considérer pour vendre en plusieurs langues - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/languages/requirements)
- [Translate & Adapt - Shopify App Store](https://apps.shopify.com/translate-and-adapt)
- [Zones d'expédition et marchés - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/shipping/shipping-zones)
- [Ajouter des codes SH aux produits - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/shipping/hs-codes)
- [Droits de douane et taxes d'importation - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes)
- [Points à considérer pour la perception des droits de douane et taxes d'importation au paiement - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Perception des droits de douane et taxes d'importation internationaux au paiement - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Tarification incluant droits de douane et taxes - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/tax-inclusive)
- [Taxes au Japon - Centre d'aide Shopify](https://help.shopify.com/en/manual/taxes/japan)
- [Managed Markets - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/managed-markets)
- [No.6551 Exonération des opérations d'exportation (en japonais) - Agence fiscale nationale du Japon](https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6551.htm)
- [VAT and overseas goods sold directly to customers in the UK - GOV.UK](https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk)
- [Tarifs - Leap](https://www.leap.site/fr/pricing/)
