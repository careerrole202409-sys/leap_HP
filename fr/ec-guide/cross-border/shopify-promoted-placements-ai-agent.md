---
layout: ec-guide-post.njk
title: "Shopify ajoute des emplacements payants aux recherches des agents IA : fonctionnement des Promoted Placements et préparation des boutiques (décembre 2026)"
description: Shopify a créé « Promoted Placements », des emplacements payants dans le catalogue de produits que consultent les agents IA. Ce guide résume, d'après les documents officiels de Shopify, la commission de 0,3 % des développeurs, le supplément à la charge du marchand, les conditions réservées aux États-Unis et l'aperçu développeur sur invitation, puis explique comment les entreprises japonaises peuvent se préparer.
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: fr
tags:
  - ec-guide
  - e-commerce transfrontalier
  - Shopify
  - agents IA
  - Promoted Placements
  - IA
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : que sont les Promoted Placements de Shopify ?

Les Promoted Placements sont un mécanisme qui insère des emplacements payants dans les résultats de recherche du catalogue de produits de Shopify, le « Global Catalog », que consultent les agents IA (IA qui recherche des produits et mène les achats à la place de l'utilisateur). Ce mécanisme figure dans la documentation destinée aux développeurs de Shopify, et plusieurs médias étrangers spécialisés en marketing l'ont relayé début décembre 2026.

- **Flux d'argent** : le développeur qui a créé l'agent IA perçoit une commission de base de 0,3 % sur les achats réalisés via cet agent. Si le marchand prend en charge un supplément, le taux de commission augmente
- **Charge pour le marchand** : le supplément est versé via « Shop Campaigns », le service publicitaire de Shopify. Lorsque la diffusion vers d'autres plateformes est activée dans Shop Campaigns, la Catalog API (diffusion vers les agents IA et autres applications qui utilisent le catalogue de Shopify) est également incluse
- **Zone concernée** : le supplément ne s'applique qu'aux produits d'une campagne active aux États-Unis et tarifés en dollars américains. La diffusion via la Catalog API dans Shop Campaigns n'existe qu'aux États-Unis
- **Situation actuelle** : il s'agit d'un aperçu développeur sur invitation. Shopify indique que les taux et les spécifications peuvent changer avant la disponibilité générale

Cet article ne présente que ce que les documents officiels de Shopify permettent de confirmer, et explique ce que les entreprises qui vendent du Japon vers l'étranger peuvent préparer dès maintenant. Les informations datent du 8 décembre 2026.

## Fonctionnement des Promoted Placements

Le mécanisme des Promoted Placements est le suivant : lorsqu'un développeur appelle la recherche de son agent IA avec l'identifiant d'un catalogue, Shopify insère des produits payants parmi les résultats normaux et, si un achat a lieu, le développeur reçoit une commission.

### Qu'est-ce que le Global Catalog ?

Le Global Catalog est un catalogue de produits que Shopify met à la disposition des développeurs et qui permet de rechercher, de façon transversale, les produits des marchands présents sur Shopify. Les agents IA trouvent des produits grâce à trois fonctions : la recherche (search_catalog), la consultation par identifiant de produit (lookup_catalog) et la récupération des détails d'un produit (get_product).

### Déroulement jusqu'à l'insertion d'emplacements payants

1. Le développeur active, dans un catalogue enregistré, le paramètre « Earn commission » (gagner une commission)
2. L'agent ajoute l'identifiant de ce catalogue lors de sa recherche
3. Shopify renvoie un résultat classé qui mélange des produits payants (Promoted) et des produits normaux (Organic). Les produits payants portent une information sur le taux de commission
4. L'acheteur est dirigé vers la page produit avec l'URL telle que Shopify l'a renvoyée. Si l'achat aboutit, le développeur reçoit sa commission

Dans les informations d'un produit payant, le type est toujours indiqué comme « affiliate » (commission de recommandation) ; les produits normaux n'ont pas cette information.

### Qui reçoit combien ?

| Élément | Contenu des documents officiels |
|---|---|
| Taux de commission de base | 0,3 % (30 bps) du montant d'achat des produits concernés |
| Part que le marchand peut ajouter | Si le marchand verse un supplément dans Shop Campaigns, celui-ci s'ajoute au taux de base. Le taux total est présenté sous la forme d'un seul chiffre ; l'exemple donné est 1,5 % |
| Condition de versement du supplément | Uniquement lorsque l'acheteur finalise son achat dans Shop (l'application Shop ou shop.com) |
| Périmètre du supplément | Uniquement les produits d'une campagne active aux États-Unis, tarifés en dollars américains |
| API de panier et de paiement | Les achats lancés depuis les fonctions de panier et de paiement de Shopify destinées aux agents ne reçoivent que le taux de base |
| Produits donnant droit à commission | Tous les produits concernés de la commande achetée qui sont achetables dans le Global Catalog, et pas seulement le produit sur lequel on a cliqué |
| Méthode d'attribution | Dernier clic indirect, sur une durée de 7 jours |
| Paiement | Une fois par mois, via le système de paiement de Shopify pour les partenaires. L'achat est confirmé après une période de rétention vérifiée par Shopify |
| Produits exclus | Les produits vendus en dehors de Shopify ne deviennent pas des emplacements payants et ne donnent lieu à aucune commission |
| Cas sans commission | Commandes annulées, retournées ou remboursées, accès frauduleux, achats du développeur lui-même ou de personnes liées, et achats dont les paramètres d'URL ont disparu ou ont été modifiés |

Pour les produits avec supplément, l'URL du produit renvoyée par Shopify ne pointe pas vers la boutique en ligne du marchand, mais vers une page de Shop (shop.com). Les développeurs doivent utiliser cette URL sans la modifier.

### Obligations de transparence pour les développeurs

Shopify demande aux développeurs trois choses :

- Informer les utilisateurs qu'une commission peut être perçue
- Afficher les emplacements payants de manière à les distinguer des résultats normaux
- Ne pas noyer cette information dans le pied de page ou la politique de confidentialité

Shopify cite les règles de la FTC (Federal Trade Commission) américaine ainsi que les règles publicitaires de l'UE et du Royaume-Uni, tout en précisant que la formulation et l'emplacement relèvent du développeur.

## Coût pour le marchand : fonctionnement de Shop Campaigns

Le coût que supporte le marchand est le coût d'acquisition client (CAC) payé lorsqu'une commande aboutit dans Shop Campaigns (le service publicitaire de Shopify à la performance). Aucun frais portant le nom de Promoted Placements n'est facturé séparément au marchand.

Les principales conditions confirmées dans le Centre d'aide de Shopify sont les suivantes.

| Élément | Contenu |
|---|---|
| Mode de facturation | À la performance. La facturation a lieu lorsque le client utilise une offre ou passe commande après avoir vu l'annonce. Le montant de chaque cas peut être supérieur ou inférieur à la moyenne définie, mais la moyenne se rapproche du montant fixé |
| Budget | On fixe un budget quotidien. La part non dépensée est reportée au sein de la semaine allant du dimanche au samedi, et le plafond de paiement hebdomadaire est de 7 fois le budget quotidien |
| Remboursement, annulation | Même si la commande est annulée ou remboursée, le coût d'acquisition client n'est pas restitué |
| Période d'attribution | Les commandes passées dans les 7 jours suivant le clic sont prises en compte. Après l'arrêt de la campagne, des facturations peuvent encore arriver pendant 7 jours au maximum |
| Diffusion vers d'autres plateformes | Facultative, mais si on la choisit, la diffusion se fait sur toutes les plateformes proposées. On ne peut pas les exclure une par une |
| Pays pris en charge | Catalog API, ChatGPT, Microsoft Monetize, Pinterest, Snapchat et X : États-Unis uniquement. Bing, Google et Meta : Australie, Canada, Royaume-Uni et États-Unis |

Un point d'attention : les boutiques qui ont activé la diffusion vers d'autres plateformes dans Shop Campaigns sont peut-être déjà diffusées via la Catalog API. Pour le vérifier, ouvrez « Paramètres » dans l'administration Shopify, puis « Facturation », et consultez les frais de Shop Campaigns dans « Afficher les frais » de la facture.

## Que cela signifie-t-il pour les entreprises japonaises ?

La conclusion est qu'il ne s'agit pas d'une fonction publicitaire que les entreprises japonaises peuvent utiliser dès maintenant. Il y a trois raisons.

1. **C'est un aperçu développeur sur invitation** : seuls peuvent y participer les développeurs d'agents IA contactés depuis la liste d'attente. Dans les documents officiels que nous avons pu confirmer, il n'existe pas d'écran où le marchand s'inscrirait lui-même
2. **Le supplément est réservé aux États-Unis** : le supplément payé par le marchand ne concerne que les produits d'une campagne active aux États-Unis, tarifés en dollars. Dans la diffusion vers d'autres plateformes de Shop Campaigns, la Catalog API est elle aussi réservée aux États-Unis
3. **Les documents confirmés n'indiquent pas si les entreprises japonaises peuvent l'utiliser** : le Centre d'aide ne précise ni les devises ni les formules avec lesquelles Shop Campaigns est utilisable. Il faut vérifier la possibilité dans l'administration Shopify et dans le Centre d'aide

En revanche, avec ou sans emplacements payants, les voies par lesquelles les agents IA trouvent des produits s'élargissent déjà. Dans son annonce du 1er décembre 2026, Shopify a indiqué que les commandes passées via l'IA ont atteint 6,6 fois le niveau de l'année précédente ([article sur le BFCM 2026](/fr/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)). Les Agentic storefronts de Shopify (mécanisme de vente dans les canaux IA) sont activées par défaut dans les boutiques éligibles et couvrent notamment ChatGPT, le mode IA de Google et Gemini, Microsoft Copilot et les interfaces de Meta. Les pays concernés dépendent des conditions de chaque canal. Une vue d'ensemble des canaux IA figure dans l'[article sur Shopify Editions Fall '26](/fr/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/).

### Peut-on acheter un classement avec les emplacements payants ?

Les documents de Shopify n'indiquent pas si un taux de commission plus élevé améliore la position dans les résultats de recherche. Shopify explique seulement qu'il insère des produits payants dans les résultats classés. Officiellement, on ne sait pas si l'on peut acheter un classement.

## Exemple de calcul : la commission de 0,3 % et la lecture du coût d'acquisition client

Nous utilisons ici les conditions des documents officiels avec des chiffres fictifs. Ce ne sont pas des montants réels, mais un exemple pour comprendre le mécanisme.

### Commission perçue par le développeur

Supposons qu'un achat d'un montant de commande de 200 dollars aboutisse via un agent IA.

| Cas | Taux de commission | Commission du développeur |
|---|---|---|
| Taux de base uniquement | 0,3 % | 0,60 dollar |
| Le marchand verse un supplément et l'achat a lieu dans Shop (total de l'exemple des documents officiels) | 1,5 % | 3,00 dollars |

L'écart de taux est de 1,2 point, soit 2,40 dollars en valeur. Le marchand qui verse le supplément en supporte le coût, via les paramètres de Shop Campaigns, pour créer cet écart.

### Coût d'acquisition client et remboursement côté marchand

Supposons que le marchand fixe le coût d'acquisition client moyen à 20 dollars. Il reçoit 10 commandes dans les 7 jours suivant le clic, dont une est remboursée.

- Le coût des 10 commandes est d'environ 200 dollars en moyenne (le montant de chaque cas varie)
- Le coût de la commande remboursée n'est pas restitué
- Comme 9 commandes conservent réellement leur chiffre d'affaires, le coût par commande est d'environ 22,2 dollars (200 dollars ÷ 9 commandes)

Plus un produit génère de retours et de remboursements, plus la charge réelle dépasse le coût d'acquisition client fixé. Par ailleurs, ce calcul n'inclut pas la commission de 0,3 % du développeur, car les documents de Shopify n'indiquent pas que le marchand paie la commission de base de 0,3 %.

## Préparation des boutiques

Même les boutiques qui ne peuvent pas utiliser les emplacements payants se préparent de la même manière pour que les agents IA trouvent leurs produits. Mettez en ordre les cinq points suivants.

1. **Rédiger les informations produit de façon concrète, dans la langue de l'acheteur** : nom du produit, matière, taille, usage, pays de livraison et conditions de retour, dans la langue du pays visé. Les agents IA lisent et comparent le texte des informations produit, pas les bannières
2. **Mettre en place les politiques de la boutique** : l'aide sur les Agentic storefronts cite comme conditions les « Conditions d'utilisation », la « Politique de confidentialité » et la « Politique de retour et de remboursement »
3. **Suivre la situation des retours et remboursements** : l'aide indique que la portée des annonces de Shop Campaigns dépend de l'évaluation de la boutique (fondée sur la rapidité de livraison, le suivi, le délai de livraison, les remboursements, les annulations, les notes d'avis, etc.) et qu'elle se réduit en cas de niveau « Critical ». Les boutiques concernées consultent régulièrement cet indicateur
4. **Enregistrer l'origine du trafic** : les documents de Shopify indiquent que les URL passant par le Global Catalog portent `utm_source=shopify` et `utm_medium=catalog`. Vérifiez dans l'analyse d'audience si ce trafic existe, et enregistrez séparément la voie payante et la voie naturelle. Toutefois, les achats réalisés sur shop.com n'apparaissent pas dans l'analyse de votre propre boutique
5. **Tester à petite échelle les actions payantes destinées aux agents IA** : lorsqu'elles seront disponibles, restreignez les produits et mesurez le coût réel, retours et remboursements compris

## Ce que Leap peut faire

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Lorsque vous choisissez la langue et le pays cible, l'IA propose une localisation que vous pouvez corriger directement. Des articles de blog multilingues (SEO/AIO) peuvent aussi être créés par chat. L'analyse d'audience affiche le nombre de visites par pays, ce qui permet de vérifier de quels pays proviennent les visiteurs.

![Écran d'analyse d'audience de Leap](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## FAQ

**Q. Que sont les Promoted Placements de Shopify ?**

A. C'est un mécanisme qui insère des emplacements payants dans le catalogue de produits de Shopify (Global Catalog) que consultent les agents IA. Le développeur qui a créé l'agent IA perçoit une commission de base de 0,3 % sur les achats, et le taux augmente si le marchand prend en charge un supplément. Au 8 décembre 2026, il s'agit d'un aperçu développeur sur invitation.

**Q. Les entreprises japonaises peuvent-elles diffuser leurs produits dans les emplacements payants ?**

A. D'après les documents officiels confirmés, on ne peut pas dire que ce soit possible. Le moyen par lequel le marchand verse un supplément est Shop Campaigns, dont la diffusion via la Catalog API est réservée aux États-Unis, et le supplément ne concerne que les produits d'une campagne active aux États-Unis, tarifés en dollars. Les documents officiels n'indiquent pas si les entreprises japonaises peuvent l'utiliser.

**Q. Le marchand doit-il payer des frais d'utilisation pour les Promoted Placements ?**

A. Dans les documents officiels confirmés, il n'existe pas de frais d'utilisation portant le nom de Promoted Placements. Le coût du marchand est le coût d'acquisition client qu'il paie dans Shop Campaigns lorsqu'une commande aboutit. Les documents de Shopify n'indiquent pas non plus que le marchand paie la commission de base de 0,3 %.

**Q. Augmenter le taux de commission améliore-t-il la position dans les résultats de recherche ?**

A. Les documents de Shopify n'indiquent pas que la position s'améliore. Ils expliquent seulement que des produits payants sont insérés dans les résultats classés. L'effet sur le classement n'a pas été clarifié officiellement.

**Q. Les agents IA peuvent-ils trouver mes produits même sans emplacements payants ?**

A. C'est possible. Dans les boutiques Shopify éligibles, les Agentic storefronts sont activées par défaut et les produits peuvent apparaître dans ChatGPT ou dans le mode IA de Google, entre autres. Cependant, Shopify ne garantit ni la présence ni le classement.

## Synthèse et enseignements

L'annonce des Promoted Placements montre que la recherche de produits par les agents IA commence à passer d'une porte d'entrée gratuite à un lieu comprenant des emplacements payants. Toutefois, il s'agit pour l'instant d'un aperçu développeur sur invitation, et le moyen pour le marchand de verser un supplément se limite à Shop Campaigns aux États-Unis. Pour les entreprises japonaises, ce n'est pas le moment de prévoir un budget, mais de se tenir informées de l'évolution.

Un point mérite l'attention : le supplément n'est versé que si l'achat est finalisé dans Shop. Sur la voie des emplacements payants, l'achat se termine sur shop.com et non dans la boutique du marchand, il faut donc réfléchir à la manière d'entretenir la relation avec le client. Sur ce point, les documents de Shopify ne mentionnent pas le traitement des données clients. C'est à vérifier quand la fonction sera disponible.

Ce que l'on peut faire dès maintenant est identique avec ou sans emplacements payants : mettre en forme de façon concrète les informations produit dans la langue du pays cible, paramétrer les politiques, suivre la situation des retours et remboursements et enregistrer l'origine du trafic.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns (27 octobre 2026) - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search (5 décembre 2026) - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
