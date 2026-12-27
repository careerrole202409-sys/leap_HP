---
layout: ec-guide-post.njk
title: "Migrer de BASE vers Shopify : se lancer dans le e-commerce transfrontalier et transférer ses données"
description: Quand migrer de BASE vers Shopify, quelles fonctions Shopify sont indispensables pour vendre à l'étranger, comment transférer produits et clients par CSV, conserver son référencement grâce aux redirections d'URL et soigner langues et expédition.
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: fr
tags:
  - ec-guide
  - BASE
  - Shopify
  - migration
  - e-commerce transfrontalier
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en développement international
---

## En bref : migrer n'est pas un simple déménagement de système, c'est le début de la construction de votre e-commerce transfrontalier

Ceux qui recherchent « migration BASE Shopify » veulent rarement une simple procédure de changement de plateforme : ils cherchent un chemin concret pour passer de la vente sur le marché national à l'expansion à l'étranger. Cet article présente, comme feuille de route vers le e-commerce transfrontalier, le bon moment pour envisager la migration de BASE vers Shopify, les fonctions de Shopify indispensables à la vente à l'étranger, la procédure de transfert des produits et des clients par CSV, le maintien du référencement grâce aux redirections d'URL, ainsi que les points d'attention sur les langues et l'expédition lors de la migration.

## Quand migrer de BASE vers Shopify

Depuis mars 2026, BASE propose la fonction « Vente internationale simplifiée » (Kantan Kaigai Hanbai) comme fonction standard de toutes les boutiques : elle permet de recevoir des commandes de clients étrangers sans frais de base. Pour les commandes vendues à l'étranger, des frais d'utilisation de 5 % du montant total de la commande (prix des produits et frais d'expédition au Japon) s'appliquent, ainsi que les mêmes frais que le paiement par carte de crédit du forfait utilisé (état en novembre 2026). Autrement dit, si vous souhaitez simplement commencer à vendre à l'étranger, BASE suffit déjà.

Le moment de la migration arrive lorsque vous dépassez le stade de « l'essai de la vente à l'étranger » et que vous voulez soigner, marché par marché, l'affichage des prix, la langue et l'expérience de livraison. La fonction standard de BASE confie l'expédition à l'étranger et la prise en charge des acheteurs étrangers à un prestataire : c'est pratique pour démarrer, mais limité si vous voulez affiner les prix et les détails des fiches produits pour les clients locaux. Shopify intègre le multilingue et le multidevise comme fonctions standard de la plateforme. Un repère réaliste pour migrer est donc le moment où les ventes à l'étranger atteignent une certaine taille et où il devient rentable d'investir dans l'optimisation région par région.

## La fonction clé de Shopify pour vendre à l'étranger : Shopify Markets

La fonction centrale de Shopify pour le e-commerce transfrontalier s'appelle « Shopify Markets ». D'après le site officiel de Shopify, il suffit de choisir les régions et les produits pour créer un marché, et vous pouvez prévisualiser ce que verront les clients de chaque marché pour vérifier l'affichage des produits et des prix. La boutique peut être localisée selon la langue de chaque région et, avec Shopify Payments, les clients peuvent payer dans leur devise locale. Vous pouvez aussi choisir, pour chaque marché, entre un domaine dédié et des sous-répertoires, ce qui permet de limiter l'impact sur le référencement. Pour les droits de douane et la fiscalité, des paramètres fiscaux par marché existent, et il est possible de percevoir au moment du paiement une estimation des droits de douane et des taxes à l'importation (état en novembre 2026). Comme il s'agit d'un montant estimé, il est recommandé, selon les produits et le pays de destination, de consulter en plus un spécialiste.

## Transférer produits et clients par CSV

### Transfert des données produits

Le blog officiel de Shopify (publié en septembre 2020) présentait une application dédiée nommée « Application de migration des informations de boutique BASE », mais elle n'est plus proposée aujourd'hui dans le Shopify App Store (état en novembre 2026). Pour migrer maintenant, vous pouvez adapter vos données produits au format du CSV d'exemple de Shopify et les importer manuellement, ou envisager une application de migration ou faire appel à un partenaire Shopify. À titre indicatif, le déroulement de base de l'application dédiée était le suivant :

1. Télécharger les données de la boutique au format CSV avec la fonction d'application côté BASE
2. Téléverser ce fichier CSV, tel quel, dans l'« Application de migration des informations de boutique BASE »
3. Cliquer sur le bouton d'importation pour enregistrer les données dans Shopify

Avec l'application dédiée, la même procédure permettait de migrer aussi les informations de commande et les catégories de produits. Il était possible de migrer uniquement les informations produits, mais certains champs, comme les quantités en stock ou l'état de livraison, ne pouvaient pas être transférés. Par ailleurs, l'historique des commandes passées ne peut pas être importé directement depuis l'interface d'administration avec le CSV standard de Shopify. Pour le migrer, il faut utiliser une application de migration ou l'API, ou faire appel à un partenaire Shopify (état en novembre 2026).

### Transfert des données clients

D'après le Centre d'aide de Shopify, les données clients se migrent depuis « Customers (Clients) » dans l'interface d'administration de Shopify, en choisissant « Import » et en téléversant un fichier CSV. Outre le nom, l'adresse e-mail, le numéro de téléphone et l'adresse, il est possible d'indiquer en colonnes l'acceptation du marketing par e-mail et par SMS, les tags, etc. La colonne de l'adresse e-mail est obligatoire, mais sa valeur peut être vide. En revanche, les champs récapitulatifs de l'historique d'achat, comme « Total Spent » et « Total Orders », ne sont pas importés comme informations client depuis le CSV, et les commandes elles-mêmes ne peuvent pas être migrées avec ce CSV de clients. Surtout, les mots de passe des clients ne peuvent pas être migrés par CSV. Après la migration, il faut inviter les clients existants à définir un nouveau mot de passe.

## Conserver son référencement grâce aux redirections d'URL

Les URL de votre boutique sur BASE et celles de Shopify après la migration ont généralement une structure différente. Si l'URL d'une page bien classée par les moteurs de recherche change, cette valorisation n'est pas transmise et le trafic risque de baisser.

D'après le Centre d'aide de Shopify, vous configurez une redirection 301 en ouvrant « URL redirects » dans « Contenu » depuis l'interface d'administration, puis en indiquant « Redirect from (URL d'origine) » et « Redirect to (URL de destination) ». Les redirections enregistrées prennent effet immédiatement. Attention toutefois : il est impossible de configurer une redirection depuis une URL valide qui affiche déjà une vraie page, et seules les URL cassées qui renvoient une erreur peuvent être redirigées. Les chemins fixes comme `/products` et `/collections` ne peuvent pas non plus être redirigés. Le nombre de redirections est limité (généralement 100 000) ; si vous avez beaucoup de pages produits, l'usage d'une application tierce peut valoir la peine.

## Langues et expédition : les points d'attention lors de la migration

Le multilingue et l'expédition sont souvent oubliés lors d'une migration. Le dispositif d'expédition internationale de la « Vente internationale simplifiée » de BASE n'est pas repris tel quel par Shopify. Il faut reconfigurer, dans Shopify Markets, les marchés et les URL de la boutique localisée. Pour l'expédition aussi, les modes de livraison et les frais, nationaux comme internationaux, doivent être reparamétrés dans l'interface d'administration de Shopify. Avant de publier la boutique après la migration, il est conseillé de vérifier l'affichage du point de vue d'un visiteur étranger et d'effectuer des commandes de test.

Lorsqu'une boutique lancée en petit sur le marché national franchit le cap de l'expansion internationale, ce qui détermine les résultats à long terme n'est pas tant la migration elle-même que la façon dont vous développerez ensuite le multilingue et le multidevise. Il existe aussi des outils comme Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, qui permettent de déléguer à l'IA les propositions et corrections de localisation selon la langue et le pays cible.

## Vendre aussi à l'étranger après la migration vers Shopify

Pour vendre aussi à l'étranger après être passé de BASE à Shopify, vous devez configurer vous-même les pays de vente, les langues, les devises, les droits de douane et l'expédition, et organiser vous-même l'envoi à l'étranger et la réponse aux demandes (les informations suivantes sont à l'état de novembre 2026). En effet, dans la « Vente internationale simplifiée » de BASE, le prestataire want.jp Co., Ltd. prenait en charge l'expédition à l'étranger, les demandes relatives à la livraison, ainsi que les retours et remboursements.

1. **Pays de vente** : dans les commandes de la « Vente internationale simplifiée », vous pouvez voir le « pays » et l'« État ou région » des acheteurs étrangers. Ajoutez aux marchés de Shopify les pays qui comptent le plus de commandes. L'adresse de livraison étant celle de want.jp Co., Ltd., les coordonnées des acheteurs ne peuvent pas être migrées.
2. **Langues** : même si vous ajoutez une langue, seuls le thème compatible et le paiement sont traduits. Les produits et autres contenus se traduisent avec l'application Translate & Adapt ou une application de traduction externe.
3. **Devises et paiement** : si vous encaissez des paiements en devise locale avec Shopify Payments, les boutiques situées au Japon paient 2 % de frais de conversion de devise, inclus dans le prix affiché à l'acheteur. Vérifiez aussi les moyens de paiement locaux utilisés dans vos pays de destination.
4. **Droits de douane et taxes à l'importation** : vous pouvez percevoir un montant estimé au paiement. Dans ce cas, enregistrez sur les produits le code SH (numéro de nomenclature du commerce international) et le pays d'origine, et expédiez avec des étiquettes DDP (livraison droits acquittés). Les commandes pour lesquelles des droits de douane sont calculés donnent lieu à des frais de transaction (temporairement 0,5 %).
5. **Expédition** : configurez les zones de livraison et les tarifs par groupes de pays ou de régions, puis vérifiez-les avec des commandes de test.
6. **Taxes et réglementation** : vérifiez les produits dont l'importation est interdite dans chaque pays. Si vous n'avez pas d'établissement au Royaume-Uni et vendez directement à des consommateurs britanniques, vous devez déclarer et payer la TVA (VAT) lorsque la valeur imposable est de 135 livres sterling ou moins.

Si vous souhaitez tout confier à l'IA, de la création du site à l'acquisition de clients à l'étranger, vous pouvez aussi utiliser Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA.

## FAQ

**Q. Combien de temps faut-il prévoir pour migrer de BASE vers Shopify ?**

A. Cela varie beaucoup selon le nombre de produits et de clients, et selon le degré de finition du multilingue et du multidevise après la migration. L'« Application de migration des informations de boutique BASE » n'étant plus proposée (état en novembre 2026), il faut adapter les données produits au format CSV de Shopify. En ajoutant à ce travail la configuration des redirections d'URL, le reparamétrage de l'expédition et la localisation dans Shopify Markets, il est conseillé de prévoir une période de vérification suffisante et d'avancer de façon planifiée.

**Q. Après la migration, les clients de l'époque BASE peuvent-ils se connecter tels quels à Shopify ?**

A. Non. Les données clients peuvent être migrées par CSV, mais pas les mots de passe. Après la migration, il faut envoyer un message aux clients existants pour qu'ils définissent un nouveau mot de passe.

**Q. Que se passe-t-il si je ne configure pas de redirections d'URL ?**

A. Les URL des pages qui étaient bien classées par les moteurs de recherche deviennent, après la migration, des pages inexistantes (erreur), et la valorisation de ces pages dans les recherches risque de ne pas être transmise. Configurez en priorité les redirections des pages produits et des articles de blog qui recevaient le plus de trafic de recherche.

**Q. Après la migration de BASE vers Shopify, quels paramètres faut-il pour expédier à l'étranger ?**

A. Il faut inclure les pays de vente dans un marché actif et configurer des zones de livraison et des tarifs qui comprennent ces pays. Cela se fait dans « Paramètres », puis « Expédition et livraison », dans l'interface d'administration de Shopify (état en novembre 2026). Les acheteurs d'un pays qui ne fait pas partie d'un marché actif ne peuvent pas commander, même si une zone de livraison et des tarifs existent. Par ailleurs, la « Vente internationale simplifiée » de BASE ne demandait pas de configurer les modes de livraison à l'étranger : après la migration, c'est donc une nouvelle tâche.

## Synthèse et enseignements

« Migrer de BASE vers Shopify » n'est pas seulement un changement de système : c'est la décision de changer de phase pour l'activité, en passant d'une exploitation centrée sur la vente nationale à une exploitation construite marché par marché à l'étranger. Le transfert des données par CSV et la configuration des redirections d'URL sont la partie de la migration dont les étapes sont relativement claires ; ce qui compte vraiment, c'est la phase qui suit : jusqu'où vous développerez, avec Shopify Markets, l'expérience destinée aux clients étrangers. Voir la migration non comme une fin, mais comme le point de départ de la construction de votre e-commerce transfrontalier, est la clé de sa réussite.

Pour aller plus loin, consultez aussi l'article qui compare BASE, STORES, Color Me Shop et Shopify selon leur aptitude au e-commerce transfrontalier.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Comment migrer de BASE vers Shopify - Blog officiel de Shopify](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify (officiel)](https://www.shopify.com/jp/markets)
- [Importer des clients - Centre d'aide Shopify](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [Gérer les redirections d'URL - Centre d'aide Shopify](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [Exigences et points à considérer pour vendre en plusieurs langues - Centre d'aide Shopify](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Ajouter des traductions avec l'application Translate & Adapt - Centre d'aide Shopify](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [Frais et coûts de la vente en devise locale - Centre d'aide Shopify](https://help.shopify.com/ja/manual/international/pricing/fees)
- [Droits de douane et taxes à l'importation - Centre d'aide Shopify](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [À propos de la « Vente internationale simplifiée » - Aide | BASE](https://help.thebase.in/hc/ja/articles/52804478331929)
- [Comment changer d'hébergeur web : les étapes de la migration vers Shopify - Blog officiel de Shopify](https://www.shopify.com/jp/blog/migrate)
- [Application de migration des informations de boutique BASE - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [Percevoir les droits de douane et taxes à l'importation internationaux au paiement (en anglais) - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Points à considérer pour la perception des droits de douane et taxes à l'importation au paiement (en anglais) - Centre d'aide Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Configurer les zones de livraison et les tarifs d'expédition (en anglais) - Centre d'aide Shopify](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Commandes de test (en anglais) - Centre d'aide Shopify](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- [Comment vérifier et expédier les commandes de la « Vente internationale simplifiée » - Aide | BASE](https://help.thebase.in/hc/ja/articles/52804505173657)
- [« BASE » fait de la « Vente internationale simplifiée » une fonction standard à partir du 18 mars - Forum des responsables de boutiques en ligne (PR TIMES)](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [Comment expédier à l'étranger avec Shopify et applications recommandées - Blog officiel de Shopify](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [Comment démarrer le e-commerce transfrontalier et vendre à l'étranger avec Shopify - Blog officiel de Shopify](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [La TVA dans la vente transfrontalière : exportations vers l'UE et le Royaume-Uni - JETRO](https://www.jetro.go.jp/world/qa/F-220812.html)
