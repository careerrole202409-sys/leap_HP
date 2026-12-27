---
layout: ec-guide-post.njk
title: "Configurer les droits de douane et les taxes sur Shopify : comment afficher et percevoir les droits en e-commerce transfrontalier"
description: "Comment percevoir au paiement les droits de douane et les taxes à l'importation auprès de clients à l'étranger sur Shopify, uniquement d'après ce que confirme le centre d'aide officiel. Conditions d'utilisation, codes SH, étiquettes DDP, estimation des frais de transaction et points d'attention pour les boutiques situées au Japon."
thumbnail: https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: fr
tags:
  - ec-guide
  - Shopify
  - droits de douane
  - e-commerce transfrontalier
  - vente à l'international
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Une équipe d'experts du e-commerce
---

## En bref : la configuration des droits de douane sur Shopify repose sur trois points : enregistrer les codes SH, activer la fonction et expédier avec des étiquettes DDP

Sur Shopify, vous pouvez encaisser dès le paiement le montant estimé des droits de douane et des taxes à l'importation qui seraient sinon facturés à vos clients à l'étranger. Vous l'activez depuis l'interface d'administration, dans [Paramètres] > [Taxes et droits de douane]. Si vous ne faites rien, le client peut être facturé à l'arrivée du colis.

Trois points sont à retenir :

1. Les conditions d'utilisation sont les suivantes : les produits ont un code SH (numéro de classification des marchandises à l'import-export), vous n'utilisez pas Shopify Fulfillment Network et, si vous utilisez des étiquettes d'expédition, vous passez par un transporteur compatible avec les étiquettes DDP.
2. Une fois la fonction activée, expédiez avec des étiquettes DDP plutôt qu'avec des étiquettes d'expédition classiques. Avec une étiquette classique, le client paie deux fois les droits de douane à la livraison.
3. Les droits de douane et les taxes sont facturés ensemble ; il est impossible de ne percevoir que les taxes. Les frais s'appliquent à chaque commande pour laquelle des droits de douane ont été calculés.

Cet article s'appuie sur le centre d'aide officiel de Shopify (à la date de décembre 2026) pour récapituler les étapes de configuration et les points d'attention au quotidien. Pour comprendre à qui incombent les droits de douane, voir [Qui paie les droits de douane en e-commerce transfrontalier ? DDP et DAP : les différences et comment choisir](/fr/ec-guide/cross-border/cross-border-ec-duties-ddp-dap/).

## Que signifie percevoir les droits de douane et les taxes à l'importation sur Shopify ?

Percevoir les droits de douane et les taxes à l'importation sur Shopify consiste à calculer le montant estimé de ces droits et taxes pour une commande venue de l'étranger, puis à le percevoir auprès du client dès le paiement. Le centre d'aide officiel de Shopify présente cette fonction comme un moyen d'éviter au client une facturation inattendue à la livraison.

Les droits de douane sont une taxe sur les produits importés ; la taxe à l'importation correspond, dans bien des cas, à la taxe sur les ventes du pays de destination, comme la TVA (VAT) ou la GST. Ce sont les autorités douanières de chaque pays qui fixent les montants. Le montant affiché au paiement est une estimation fondée sur les informations disponibles au moment de la commande. Si les informations produit sont inexactes, des droits de douane supplémentaires peuvent encore être facturés au client à la livraison.

## Conditions à vérifier avant l'activation

Pour percevoir les droits de douane et les taxes à l'importation au paiement, trois conditions doivent être remplies (à la date de décembre 2026).

| Condition | Contenu |
|---|---|
| Transporteur | Les boutiques qui utilisent des étiquettes d'expédition passent par un transporteur compatible avec les étiquettes DDP |
| Logistique | Shopify Fulfillment Network n'est pas utilisé |
| Informations produit | Un code SH est appliqué aux produits |

Les conditions du centre d'aide officiel n'imposent pas d'abonnement précis. Il y est toutefois indiqué qu'avec l'abonnement Plus et le B2B dans Markets, les paramètres d'un marché parent B2B peuvent être repris par les marchés enfants. Pour savoir si votre propre abonnement permet d'utiliser la fonction, consultez [Droits de douane et taxes à l'importation] dans votre interface d'administration.

Si vous ne pouvez pas remplir ces conditions, le centre d'aide officiel indique qu'il est possible de calculer les droits de douane et les taxes à l'importation avec une application d'un service externe.

### Autres points d'attention

La page « Points à prendre en compte » du centre d'aide officiel contient les éléments suivants :

- **Impossible de ne percevoir que les taxes** : si vous ne voulez percevoir que la taxe à l'importation, comme pour les commandes vers le Royaume-Uni ou l'UE, n'activez pas cette fonction. Si elle est déjà activée, vous devez la désactiver.
- **Pays et régions où la perception n'est pas possible** : la Russie, l'Irlande du Nord, Porto Rico et l'Irak, notamment. La liste complète figure dans le centre d'aide officiel.
- **Colis concernés** : seuls les colis à destination de l'étranger sont pris en compte. Les colis nationaux et les colis entre États membres de l'UE ne sont pas calculés.

## Étapes de configuration

La configuration commence par la préparation des informations produit.

### 1. Enregistrer le code SH et le pays d'origine des produits

Le code SH est un numéro international, généralement à six chiffres, qui sert à classer les marchandises. Les droits de douane et les taxes à l'importation sont calculés à partir du code SH et du pays d'origine de chaque produit (le pays ou la région où il a été fabriqué ou assemblé).

Il existe trois façons de les enregistrer :

1. **Page produit** : dans [Produits], ouvrez un produit et renseignez le [Pays d'origine] et le [Code du système harmonisé (SH)] dans la section [Expédition]. Si vous ne connaissez pas le code SH, des suggestions sont recherchées dès que vous commencez à saisir la description du produit.
2. **Modification groupée** : dans [Produits], sélectionnez des produits et, via [Modification groupée] > [Colonnes], affichez et modifiez les colonnes du code SH et du pays d'origine. Les codes SH propres à un pays ne peuvent pas être ajoutés de cette façon.
3. **Import CSV** : exportez les informations produit depuis [Paramètres] > [Droits de douane et taxes], modifiez le CSV puis importez-le. Si la plupart de vos produits ont le même pays d'origine, vous pouvez aussi définir un pays d'origine par défaut.

En l'absence de code SH, le calcul se fait à partir de la description et de la catégorie du produit. Si aucune des deux n'existe, le résultat risque d'être inexact.

### 2. Lancer la configuration des droits de douane et des taxes à l'importation

1. Dans l'interface d'administration, ouvrez [Paramètres] > [Taxes et droits de douane].
2. Dans la section [Droits de douane et taxes à l'importation], choisissez [Configurer].
3. Vérifiez que votre transporteur et les intégrations de services externes sont compatibles avec le DDP.
4. Sélectionnez les pays ou régions de destination où vous percevrez les droits de douane et les taxes à l'importation.
5. Examinez les produits signalés comme n'ayant ni code SH ni pays d'origine, et ajoutez les informations manquantes.
6. Confirmez que vous avez mis à jour les politiques et les notifications de la boutique pour la vente à l'international.
7. Lisez les conditions d'utilisation relatives au calcul des droits de douane et des taxes internationales au paiement, puis choisissez [Accepter et activer].

Une fois la fonction activée, des droits de douane et des taxes à l'importation sont facturés sur les commandes venues de l'étranger. Les commandes en provenance du pays ou de la région où vous avez un site de logistique ne sont pas concernées.

### 3. Définir l'affichage par marché

Dans [Markets], vous pouvez choisir, pour chaque marché, s'il faut facturer les droits de douane et les taxes à l'importation et comment les présenter aux clients.

| Paramètre | Options |
|---|---|
| Percevoir les droits de douane et les taxes à l'importation | Activer ou désactiver par marché. Un aperçu s'affiche à l'activation |
| Affichage des taxes | Affichage dynamique des taxes (bascule automatiquement selon le pays) / afficher comme inclus / afficher comme ligne distincte |
| Traitement des droits de douane | Afficher comme ligne distincte (ajoutés au total) / inclure les droits de douane dans le prix (non ajoutés au total du client ; vous réglez vous-même les droits) |

Les valeurs par défaut sont [Affichage dynamique des taxes] et [Afficher comme ligne distincte].

### 4. Vérifier les paramètres associés qui influencent le calcul

Dans [Gérer], sous [Paramètres] > [Taxes et droits de douane] > [Droits de douane et taxes à l'importation], vous pouvez modifier les paramètres suivants :

- **Accords commerciaux préférentiels** : ils concernent les accords, comme l'accord de commerce et de coopération UE-Royaume-Uni ou l'USMCA, qui peuvent réduire les droits de douane. Ils sont pris en compte par défaut dans le calcul. Si vous ne pouvez pas fournir de documents tels que des certificats d'origine, désactivez-les.
- **Taux de droits de douane postaux** : méthode de calcul pour les colis à destination des États-Unis lorsque vous utilisez un opérateur postal comme Canada Post. L'aide ne précise pas s'il s'applique à Japan Post ; vérifiez avant de l'utiliser.
- **Droits de la section 232** : droits de douane sur les colis à destination des États-Unis contenant de l'acier ou de l'aluminium. Vous pouvez indiquer la proportion de métal contenue ; la valeur par défaut est de 100 %.

## Fonctionnement après l'activation

### Expédier avec des étiquettes DDP

Pour les commandes sur lesquelles vous avez perçu des droits de douane, expédiez avec une étiquette DDP et non avec une étiquette d'expédition classique. Avec une étiquette classique, le client se voit facturer de nouveau des droits de douane et des taxes à l'importation à la livraison, et paie donc deux fois.

Parmi les transporteurs avec lesquels on peut acheter des étiquettes DDP via le compte transporteur de Shopify, le centre d'aide officiel cite les quatre suivants :

- Canada Post (uniquement vers les États-Unis)
- DHL Express
- DHL Express Canada
- DHL eCommerce

Si vous utilisez un autre transporteur dans votre compte transporteur Shopify, vous ne pouvez pas acheter l'étiquette d'une commande sur laquelle des droits de douane ont été perçus. Vous devez acheter l'étiquette en dehors de Shopify ou rembourser la commande. Si vous achetez l'étiquette en externe, demandez au transporteur si le DDP est utilisable pour la destination.

Par ailleurs, DDP et DAP se choisissent par pays ou région : l'un ou l'autre. Il est impossible de proposer les deux aux clients d'un même pays.

### Établir des factures commerciales exactes

Toutes les commandes internationales nécessitent une facture commerciale (le document d'expédition présenté à la douane). Si les droits de douane sont payés, indiquez « DDP » comme condition de livraison ; s'ils ne le sont pas, indiquez « DAP ». Le code SH, le pays d'origine, le prix après remise, la quantité ainsi que les droits de douane et taxes à l'importation perçus doivent être identiques sur la facture et dans la commande Shopify.

### Mettre à jour la politique d'expédition et les notifications

Mettez à jour la politique d'expédition dans [Paramètres] > [Politiques]. Si vous utilisez les modèles d'e-mail standard « Confirmation de commande » et « Remboursement de commande », la ligne « Droits de douane » est ajoutée automatiquement. Si vous avez personnalisé les modèles, vous devez ajouter du code pour y insérer la ligne « Droits de douane ».

### Remboursements et soldes

- C'est à vous, en tant que vendeur, de décider de rembourser ou non les droits de douane et les taxes à l'importation. Le remboursement est possible même pour une commande déjà expédiée, mais les fonds utilisés pour acheter l'étiquette DDP ne sont pas restitués par le transporteur.
- Lors d'une vente flash, envisagez de désactiver la perception jusqu'à la fin de l'opération.

### Comparer le montant facturé aux droits réellement appliqués

Dès que vous recevez la première facture du transporteur, comparez le montant perçu au paiement avec les droits de douane appliqués à destination. Si l'écart est important, revoyez vos paramètres.

## Frais de transaction et estimation

Des frais de transaction s'appliquent aux commandes pour lesquelles des droits de douane et des taxes à l'importation ont été calculés. Le centre d'aide officiel indique ce qui suit (à la date de décembre 2026).

| Condition | Frais de transaction |
|---|---|
| Période de réduction temporaire (depuis le 2 février 2025, quel que soit le prestataire de paiement) | 0,5 % |
| Lorsque la réduction ne s'applique pas : Shopify Payments est la passerelle principale | 0,85 % |
| Lorsque la réduction ne s'applique pas : un autre prestataire de paiement est la passerelle principale | 1,5 % |

Les frais s'appliquent à toutes les commandes pour lesquelles des droits de douane et des taxes à l'importation ont été calculés au paiement, même si le montant calculé est nul, et les commandes de test sont incluses. Ils ne s'appliquent pas aux commandes vers le même pays ou la même région que la boutique, aux commandes entre États membres de l'UE, ni aux paiements abandonnés.

### Estimation : une commande de 20 000 yens expédiée à l'étranger

Le centre d'aide officiel ne mentionne que les taux des frais, sans préciser le montant sur lequel ils s'appliquent. L'estimation ci-dessous est donc un ordre de grandeur : le taux multiplié par un montant de commande de 20 000 yens.

| Taux des frais de transaction | Montant indicatif |
|---|---|
| 0,5 % (réduction temporaire) | 100 yens |
| 0,85 % (Shopify Payments est principal) | 170 yens |
| 1,5 % (un autre prestataire de paiement est principal) | 300 yens |

En plus de ces frais, des frais de traitement des paiements s'appliquent séparément. Selon la page tarifaire de Shopify (à la date de décembre 2026), les paiements en ligne de l'abonnement Basic coûtent 3,55 % pour les cartes standard et 3,9 % pour les cartes internationales.

Les frais de dédouanement et les frais d'avance de débours facturés par le transporteur ne sont pas inclus dans le montant perçu par cette fonction. Si vous souhaitez que le client les prenne en charge, l'aide recommande de les intégrer aux frais d'expédition.

## Régimes à connaître selon le pays de destination

Les droits de douane et les taxes dépendent du pays de destination. Les principaux éléments confirmés dans le centre d'aide officiel sont les suivants (à la date de décembre 2026).

| Destination | Ce que dit le centre d'aide officiel |
|---|---|
| États-Unis | Depuis le 29 août 2025, des droits de douane et des taxes à l'importation s'appliquent à toutes les importations, quelle que soit la valeur du colis. Le taux dépend du code SH et du pays d'origine |
| UE | En DDP, la TVA s'applique aux commandes de 150 euros ou moins ; la TVA à l'importation et les droits de douane s'appliquent aux commandes de plus de 150 euros |
| Royaume-Uni | En DDP, avec un numéro d'immatriculation fiscale britannique saisi dans les paramètres de taxes, la TVA s'applique aux commandes de 135 livres ou moins ; la TVA à l'importation et les droits de douane s'appliquent aux commandes de plus de 135 livres |

Le seuil d'exonération (la valeur en deçà de laquelle un colis n'est soumis ni aux droits de douane ni aux taxes) varie selon le pays et la région. Renseignez-vous auprès de l'administration fiscale du pays de destination ou d'un spécialiste.

## Que vérifier lorsque les droits de douane diffèrent de ce qui était prévu

La page « Dépannage » du centre d'aide officiel cite les cas suivants :

| Situation | Cause principale |
|---|---|
| Aucun droit ni taxe n'est perçu et le message « Peut être perçu à la livraison » s'affiche | Code SH manquant ou erroné |
| Les droits et taxes sont de 0 | La commande est sous le seuil d'exonération (de minimis), ou l'immatriculation fiscale n'a pas été saisie |
| Les taxes sont perçues mais pas les droits de douane | La commande est sous le seuil d'exonération des droits de douane, ou vous avez une immatriculation fiscale dans un pays où les droits ne sont pas perçus |
| La facture du transporteur est plus élevée | Code SH manquant ou erroné, la douane a appliqué un autre code SH, le prix sur la facture diffère de la commande, variation du taux de change |

## Points d'attention pour les boutiques basées au Japon

Les boutiques basées au Japon doivent tenir compte des points suivants :

- **Managed Markets n'est pas disponible** : c'est la fonction par laquelle Global-e devient le vendeur et gère les droits de douane et les taxes à l'importation. Selon le centre d'aide officiel, elle concerne les marchands basés aux États-Unis continentaux et certaines boutiques au Canada et au Royaume-Uni. Une boutique au Japon règle le paiement des droits et le dédouanement avec le transporteur ou le commissionnaire en douane avec lequel elle a un contrat.
- **Vérifiez le transporteur pour les étiquettes DDP** : les étiquettes DDP achetables via le compte transporteur de Shopify se limitent aux quatre transporteurs cités dans le centre d'aide officiel. Si vous expédiez depuis le Japon avec EMS de Japan Post par exemple, vérifiez que l'étiquette créée en dehors de Shopify est compatible avec le DDP. Pour EMS, voir le [comparatif des transporteurs internationaux pour le e-commerce transfrontalier](/fr/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/).
- **La taxe sur la consommation japonaise relève d'un autre régime** : pour les opérations d'exportation, voir [La taxe sur la consommation japonaise et le e-commerce transfrontalier](/fr/ec-guide/cross-border/cross-border-ec-consumption-tax/).
- **Configuration d'ensemble de la vente à l'étranger** : les marchés et les frais d'expédition sont traités dans [Comment vendre à l'international avec Shopify : configuration, frais et points de vigilance fiscaux](/fr/ec-guide/cross-border/shopify-international-selling-guide/).

## Shopify et Leap en comparaison (sous l'angle des droits de douane et des taxes)

Comme option pour ceux qui souhaitent confier aussi l'acquisition de clients à l'international à l'IA, nous comparons Shopify à Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Shopify est comparé d'après le centre d'aide officiel et sa page tarifaire, Leap d'après sa page tarifaire et son périmètre fonctionnel (à la date de décembre 2026).

| Critère | Shopify | Leap |
|---|---|---|
| Prix (mensuel) | Basic 3 650 yens (paiement annuel) / 4 850 yens (paiement mensuel), Grow 10 100 / 13 500, Advanced 44 000 / 58 500 | Free 0 yen, Starter 9 800, Basic 39 000, Standard 98 000 (hors taxes) |
| Frais | Paiement par carte : standard 3,55 %, cartes internationales 3,9 % (Basic). Les commandes avec droits de douane calculés supportent en plus des frais de transaction (0,5 à 1,5 %) | E-commerce transfrontalier : 6 % des ventes (frais de paiement par carte bancaire inclus) |
| Prise en charge du transfrontalier | Multilingue, multidevise et gestion des marchés. Les droits de douane et taxes à l'importation estimés peuvent être perçus au paiement | 22 pays principaux, dollar américain, euro et yen. Dans le périmètre examiné pour cet article, aucune fonction de perception des droits de douane et des taxes à l'importation au paiement n'est présentée |
| Acquisition de clients | Campagnes d'e-mailing et autres fonctions intégrées. La création de contenus pour l'étranger, comme des articles, se fait en interne | Blog multilingue (SEO/AIO), newsletters multilingues, CRM et analyse d'audience intégrés |
| B2B | Le B2B dans Markets est disponible avec l'abonnement Plus (d'après le centre d'aide officiel) | Panier dédié au B2B (prix par entreprise, demandes de devis) |
| Personnalisation | Très paramétrable ; les fonctions s'étendent via des applications | Centrée sur les modèles et la modification par chat IA ; la personnalisation fine est limitée |

Si vous voulez affiner dans le détail un fonctionnement qui estime les droits de douane au paiement et expédie en DDP, Shopify convient bien. Si vous accordez plus d'importance à l'attraction de clients à l'étranger qu'aux paramètres de droits de douane et souhaitez confier cette partie à l'IA, Leap est une option.

## FAQ

**Q. Comment configurer la perception des droits de douane au paiement sur Shopify ?**

A. Enregistrez le code SH et le pays d'origine des produits, puis, dans [Paramètres] > [Taxes et droits de douane], choisissez [Configurer] sous [Droits de douane et taxes à l'importation], sélectionnez les pays où percevoir et activez la fonction. Si vous utilisez des étiquettes d'expédition, il vous faut un transporteur compatible avec les étiquettes DDP.

**Q. À partir de quel abonnement la perception des droits de douane est-elle disponible ?**

A. Les conditions du centre d'aide officiel n'imposent aucun abonnement précis. Pour savoir si votre propre abonnement permet d'utiliser la fonction, consultez [Droits de douane et taxes à l'importation] dans votre interface d'administration.

**Q. Quels frais s'appliquent à la perception des droits de douane ?**

A. Grâce à la réduction temporaire, des frais de transaction de 0,5 % s'appliquent aux commandes pour lesquelles des droits de douane et des taxes à l'importation ont été calculés. Lorsque la réduction ne s'applique pas, ils sont de 0,85 % si Shopify Payments est la passerelle principale et de 1,5 % pour les autres prestataires de paiement. Même si le montant calculé est nul, les frais s'appliquent aux commandes calculées.

**Q. Que se passe-t-il pour les produits sans code SH ?**

A. Les droits de douane sont calculés à partir de la description et de la catégorie du produit. Le résultat risque toutefois d'être inexact et le client peut se voir facturer des droits supplémentaires à la livraison ; enregistrez donc les codes au préalable.

**Q. Que se passe-t-il si j'expédie avec une étiquette classique une commande sur laquelle des droits ont été perçus ?**

A. Le client se voit facturer de nouveau les droits de douane et les taxes à l'importation à la livraison et paie deux fois. Expédiez avec une étiquette DDP les commandes sur lesquelles des droits ont été perçus.

## Synthèse et enseignements

Dans la configuration des droits de douane sur Shopify, la préparation en amont et en aval compte plus que l'activation de la fonction. Préparez au préalable les codes SH et les pays d'origine, puis, une fois la fonction activée, expédiez avec des étiquettes DDP et des factures commerciales. Le montant affiché au paiement est une estimation ; comparez-le donc régulièrement aux factures et continuez de revoir vos paramètres.

Autre enseignement : la fonction de Shopify s'arrête au calcul et à la perception des droits. Le paiement à la douane et le dédouanement se règlent avec le transporteur ou le commissionnaire en douane. Pour une boutique au Japon, choisir d'abord un mode d'expédition compatible avec le DDP facilite la configuration.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Droits de douane et taxes à l'importation - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes)
- [Perception des droits de douane et taxes à l'importation internationaux au paiement - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Points à prendre en compte pour percevoir les droits de douane et taxes à l'importation au paiement - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Tâches supplémentaires pour percevoir les droits de douane et taxes à l'importation au paiement - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks)
- [Transporteurs et conditions d'expédition pour les commandes internationales - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Comprendre les frais de douane - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/understanding-customs-fees)
- [Dépannage des droits de douane et taxes à l'importation au paiement - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/troubleshooting)
- [Ajouter des codes SH aux produits - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/shipping/hs-codes)
- [Managed Markets - Centre d'aide Shopify (en anglais)](https://help.shopify.com/en/manual/international/managed-markets)
- [Tarifs - Shopify (Japon)](https://www.shopify.com/jp/pricing)
- [Tarifs - Leap (en japonais)](https://www.leap.site/ja/pricing/)
