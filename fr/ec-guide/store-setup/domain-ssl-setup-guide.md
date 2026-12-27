---
layout: ec-guide-post.njk
title: Nom de domaine personnalisé et configuration SSL｜Les réglages de départ pour publier votre boutique en ligne en toute sécurité
description: De la question de débutant « qu'est-ce qu'un nom de domaine et le SSL ? » au choix entre Xserver Domain et Muumuu Domain, en passant par les étapes de la configuration des serveurs de noms à l'activation du SSL, les niveaux de validation SSL et la correction des erreurs de contenu mixte, voici en bref les réglages initiaux nécessaires pour publier une boutique en ligne.
thumbnail: https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-08-12
topic: store-setup
locale: fr
tags:
  - ec-guide
  - création de boutique en ligne
  - configuration du domaine
  - configuration SSL
  - Xserver
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : ce que vous allez apprendre dans cet article

Lors de l'ouverture d'une boutique en ligne, beaucoup de responsables butent d'abord sur la configuration du « nom de domaine » et du « SSL ». Cet article explique de façon accessible aux débutants l'intérêt d'un nom de domaine personnalisé, les différences entre les services d'enregistrement comme Xserver Domain et Muumuu Domain, les étapes concrètes de la configuration des serveurs de noms jusqu'à l'activation du SSL, ainsi que la manière de corriger l'erreur de « contenu mixte », fréquente après le passage au SSL. Il aborde aussi les différences de configuration entre les principales plateformes e-commerce, comme Shopify, BASE et STORES, afin que vous puissiez adopter la démarche adaptée à votre entreprise, quel que soit le service utilisé. Des réglages techniques qui paraissent complexes n'ont rien de compliqué lorsqu'on les comprend dans l'ordre.

## Pourquoi une boutique en ligne a besoin d'un nom de domaine personnalisé

### Qu'est-ce qu'un « nom de domaine » et le « SSL » ?

Un nom de domaine est en quelque sorte l'adresse d'un site sur internet. Il s'agit d'une chaîne de caractères comme « example.co.jp » ; sans lui, les internautes ne peuvent pas accéder à votre boutique en ligne. Le SSL, lui, est un mécanisme qui chiffre les données échangées entre le site et l'internaute. Pour une boutique en ligne qui traite des données personnelles comme le nom, l'adresse et les informations de carte bancaire, le SSL n'est pas une option mais un prérequis. De fait, Google a annoncé officiellement en août 2014 que les sites sécurisés par SSL (HTTPS) entraient dans les critères d'évaluation du classement dans les résultats de recherche : du point de vue du SEO aussi, le nom de domaine personnalisé et le SSL sont incontournables.

### Trois avantages d'un nom de domaine personnalisé (confiance, SEO, image de marque)

Il est possible d'ouvrir une boutique avec le domaine partagé d'un service gratuit de création de boutiques (par exemple shopname.service.com), mais un nom de domaine personnalisé présente des avantages nets. Le premier est la confiance : un domaine en « .co.jp » ou contenant le nom de l'entreprise rassure les internautes qui viennent pour la première fois. Le deuxième est le SEO : si vous accumulez du contenu sur le long terme, l'évaluation s'accumule plus facilement sur votre propre domaine, et vous gardez davantage de liberté pour changer de service plus tard. Le troisième est l'image de marque : vous pouvez indiquer le même domaine sur vos cartes de visite, vos prospectus et vos publicités, ce qui uniformise l'impression donnée par l'entreprise.

## Choisir et comparer les services d'enregistrement de noms de domaine

### Différences entre Xserver Domain, Muumuu Domain et l'enregistrement dans Shopify

Il existe deux grandes façons d'enregistrer un nom de domaine. L'une consiste à passer par le service d'un hébergeur, comme Xserver Domain ; l'autre, à passer par une entreprise spécialisée dans la gestion de domaines, comme Muumuu Domain. En pratique, on recommande souvent de gérer volontairement le serveur et le domaine auprès de deux sociétés différentes. La raison est que, si vous souhaitez plus tard passer à un autre panier d'achat comme Shopify ou BASE, le transfert du domaine se fait plus facilement. Les frais annuels de maintien vont de quelques centaines à quelques milliers de yens, ce qui reste modeste, et opter pour une gestion indépendante vous laissera plus de choix par la suite. Certains services, comme Shopify et STORES, permettent aussi d'enregistrer un domaine directement dans la plateforme ; si vous vous lancez dans l'e-commerce pour la première fois, cette simplicité mérite d'être sérieusement envisagée.

### Points à vérifier pour ne pas se tromper lors de l'enregistrement d'un domaine

Au moment de choisir le nom de domaine, il est rassurant de vérifier les trois points suivants. Premièrement, choisir une chaîne la plus courte et la plus facile à retenir possible. Deuxièmement, en prévision de l'expansion future de l'activité, le fonder sur le nom de l'entreprise ou de la marque plutôt que sur un nom de produit. Troisièmement, rechercher au préalable, pour plusieurs extensions comme « .com », « .jp » et « .co.jp », s'il existe un chevauchement avec des marques déposées ou des services existants. Si vous envisagez l'e-commerce transfrontalier, vérifier aussi la situation des dépôts de marque à l'étranger vous évitera des litiges ultérieurs.

## De la configuration des serveurs de noms à l'activation du SSL

### Les étapes de base de la configuration des serveurs de noms

Une fois le domaine enregistré, il faut configurer les serveurs de noms. Prenons l'exemple d'un domaine enregistré chez Muumuu Domain et d'un site exploité chez Xserver. Les étapes sont les suivantes :

1. Dans l'interface de gestion de Muumuu Domain, ouvrir les paramètres des serveurs de noms du domaine
2. Saisir les serveurs de noms indiqués par Xserver (de ns1.xserver.jp à ns5.xserver.jp)
3. Enregistrer les paramètres et attendre leur prise en compte (cela peut prendre de quelques heures à environ 24 heures au maximum)
4. Dans le panneau serveur de Xserver, ajouter le domaine

Le point essentiel est le suivant : si vous poursuivez la configuration du SSL avant que la modification des serveurs de noms ne soit effective, le certificat ne sera pas émis correctement. Si le message « Échec de la configuration du SSL personnalisé gratuit » s'affiche, la cause est presque toujours l'attente de la prise en compte, et un nouvel essai après un certain temps règle le problème.

### Les étapes pour activer le certificat SSL

Chez Xserver, le certificat SSL utilisé est Let's Encrypt, gratuit. Il suffit de sélectionner le domaine dans « Paramètres SSL » du panneau serveur et de passer le réglage sur « ON » ; le certificat est émis en une heure environ au maximum. Il est valable 90 jours et se renouvelle automatiquement 30, 25 et 20 jours avant son expiration : une fois configuré, vous n'avez pas à vous soucier du renouvellement. Attention toutefois : l'activation du SSL seule ne redirige pas automatiquement de « http:// » vers « https:// ». Pour un SSL permanent sur tout le site, il faut configurer séparément une redirection 301.

## Les niveaux de validation SSL et comment choisir

### Validation de domaine, validation d'organisation et validation EV

Les certificats SSL existent en trois types selon le niveau de validation. La validation de domaine (DV) vérifie uniquement la propriété du domaine ; c'est la méthode la plus simple, elle est disponible gratuitement et de nombreuses boutiques en ligne de petite et moyenne taille l'adoptent. La validation d'organisation (OV) vérifie l'existence réelle de l'entreprise en tant que personne morale, pour un coût indicatif de 50 000 à 100 000 yens par an. La validation EV est la plus stricte : l'existence de l'entreprise est contrôlée jusque sur des documents physiques, pour un coût d'au moins 100 000 yens par an. Elle est souvent adoptée par les grandes boutiques en ligne et les services financiers. Par ailleurs, depuis Chrome 77, l'affichage du certificat EV est passé de la barre d'adresse aux informations de la page (en novembre 2026).

### Repères pour les entrepreneurs individuels et les sociétés

Si le chiffre d'affaires annuel n'est pas encore élevé, ou si vous exploitez votre boutique en tant qu'entrepreneur individuel, la validation de domaine suffit dans la plupart des cas. La robustesse du chiffrement ne change pas selon le niveau de validation ; il est donc réaliste de publier d'abord avec une validation de domaine, puis d'envisager la validation d'organisation ou EV lorsque vous souhaiterez afficher plus fortement la fiabilité de l'entreprise. Lorsque le chiffre d'affaires annuel atteint plusieurs milliards de yens et que de grandes quantités de données de paiement sont traitées, nombre d'entreprises envisagent de passer à la validation d'organisation ou à un niveau supérieur.

## Problèmes fréquents après le passage au SSL et solutions

### Qu'est-ce que l'erreur de « contenu mixte » ?

Une fois le SSL configuré, une erreur fréquente est le « contenu mixte » (Mixed Content). Il s'agit d'une situation où l'ensemble du site est passé en https, mais où certains fichiers, comme des images ou des scripts, sont encore chargés en http. Le navigateur affiche alors un avertissement, ce qui inquiète aussi les internautes. La marche à suivre de base consiste à uniformiser en https tous les liens et URL de médias du site, à modifier aussi les paramètres du CMS (pour WordPress, l'URL du site dans les réglages généraux), puis à configurer des redirections 301 des pages non SSL vers les nouvelles URL.

### Différences de configuration entre Shopify, BASE et STORES

Contrairement aux sites exploités sur un serveur propre comme Xserver, les plateformes e-commerce dans le cloud comme Shopify, BASE et STORES émettent en standard le SSL automatiquement dès qu'on connecte un domaine personnalisé. Sur Shopify, une fois le domaine personnalisé ajouté dans les paramètres « Domaines » de l'interface de gestion, le SSL est activé automatiquement en 48 heures environ au maximum. Sur BASE, cela passe par l'« application Domaine personnalisé », gratuite (en novembre 2026 ; l'enregistrement du domaine est à faire séparément), et sur STORES, par la connexion d'un domaine personnalisé dans une formule payante ; dans les deux cas, l'utilisateur n'a ni à obtenir ni à renouveler de certificat. Chez Color Me Shop, exploité par GMO Pepabo, le SSL permanent est lui aussi pris en charge en standard pour toutes les boutiques, et la tendance à décharger les responsables e-commerce de la gestion technique du SSL progresse dans tout le secteur. Quelle que soit la plateforme choisie, une fois le domaine personnalisé connecté, vous n'avez plus besoin de consacrer beaucoup de temps à la gestion du SSL elle-même.

## La configuration du domaine et du SSL n'est pas un « but », mais un « point de départ »

Nous avons détaillé jusqu'ici le parcours de l'enregistrement du domaine à la configuration du SSL, mais il ne s'agit que des réglages initiaux pour publier la boutique en ligne en toute sécurité. Pour obtenir de vrais résultats en e-commerce, des tâches d'exploitation continues suivent : référencement des produits, actions SEO, publicité, service client, élargissement des canaux de vente. Depuis quelque temps, il devient aussi courant de mener ces tâches en dialoguant avec une IA : au-delà des réglages techniques comme le domaine et le SSL, l'IA peut épauler le responsable e-commerce pour rédiger les descriptions de produits ou choisir les mots-clés SEO, et cela devient une option réaliste. La manière dont vous exploiterez la boutique une fois les réglages techniques terminés fera la différence sur les résultats.

## Domaine personnalisé et SSL pour vendre aussi à l'étranger

Pour vendre aussi à l'étranger, le plus simple est d'enregistrer un seul gTLD comme « .com » (un domaine non rattaché à une région précise) et de séparer les pays et les langues par des sous-répertoires. Parmi les structures d'URL présentées par Google, voici les trois qui restent une fois écartés les paramètres d'URL, déconseillés (toutes les données ci-dessous datent de novembre 2026).

| Structure d'URL | Exemple | Avantage | Inconvénient |
|---|---|---|---|
| Domaine spécifique à un pays (ccTLD) | example.de | Pays cible clair | Coûteux et limité à un seul pays |
| Sous-domaine | de.example.com | Simple à mettre en place | L'URL seule n'indique pas toujours le pays cible |
| Sous-répertoire | example.com/de/ | Simple à mettre en place et à gérer | Difficile de scinder le site |

Un sous-répertoire profite de l'évaluation de recherche du domaine existant, alors que les domaines spécifiques à un pays construisent chacun leur propre évaluation. La préparation se fait dans cet ordre :

1. **Choisir le domaine** : « .jp » est le domaine du Japon. Les conditions des domaines nationaux varient selon les pays : « .de » peut aussi être enregistré depuis l'extérieur de l'Allemagne, mais pour qu'une organisation étrangère enregistre un « .us », il faut un intérêt légitime ou une implantation aux États-Unis.
2. **Vérifier la prise en charge par l'outil e-commerce** : les domaines internationaux de Shopify sont disponibles à partir de la formule Basic, et les sous-répertoires sont également possibles. Sur BASE, seuls les sous-domaines sont utilisables ; le domaine racine et les sous-répertoires ne sont pas pris en charge.
3. **Activer le SSL** : Shopify émet gratuitement un certificat SSL pour tous les domaines ajoutés (le coût du domaine est en sus). Avec Let's Encrypt, un seul certificat peut inclure plusieurs noms de domaine.
4. **Configurer hreflang** : la correspondance entre les pages des différentes langues est indiquée dans chacune d'elles. Shopify la génère automatiquement. Évitez les redirections automatiques fondées sur une langue supposée, et placez plutôt des liens vers les autres langues.

Si vous souhaitez confier en une seule fois le site multilingue et l'acquisition de clients à l'étranger, vous pouvez aussi utiliser Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA.

## FAQ

**Q. Dois-je configurer moi-même le domaine et le SSL ? Est-ce possible sans connaissances techniques ?**

A. Oui, c'est possible sans connaissances techniques, car avec de nombreux services comme Xserver et Shopify, la configuration se termine par de simples manipulations dans l'interface de gestion. Sur les plateformes dans le cloud comme Shopify et BASE en particulier, le SSL est émis automatiquement dès que vous connectez un domaine personnalisé ; vous pouvez donc démarrer sans maîtriser en profondeur les types de certificats ni le fonctionnement des serveurs de noms.

**Q. Le classement dans les moteurs de recherche monte-t-il tout de suite après le passage au SSL ?**

A. Non, le SSL seul ne fait pas monter nettement le classement. Le SSL est certes l'un des critères d'évaluation du classement annoncés par Google, mais ce n'est qu'une base : le classement réel est évalué avec la qualité du contenu, la structure du site et la stratégie de mots-clés. Il est plus juste de le voir comme un réglage indispensable pour éviter une évaluation négative due à l'absence de SSL.

**Q. Y a-t-il des précautions à prendre pour choisir son domaine si j'envisage l'e-commerce transfrontalier ?**

A. Oui : si vous prévoyez de vendre à l'étranger, nous vous conseillons de vérifier au préalable la situation des dépôts de marque dans les pays où vous comptez vous implanter. Choisir un domaine reconnu à l'international comme « .com » facilite aussi l'adaptation lorsque vous déploierez plus tard un site pour l'étranger. Beaucoup d'entreprises n'envisagent des sous-domaines ou un domaine distinct qu'au stade du multilinguisme et de la localisation.

**Q. Pour une boutique en ligne destinée à l'étranger, vaut-il mieux un « .com » ou un domaine spécifique à un pays ?**

A. Lorsque vous commencez à vendre dans plusieurs pays, un gTLD comme « .com », qui permet de séparer pays et langues avec un seul domaine, est le plus adapté. Les domaines spécifiques à un pays indiquent clairement le pays cible, mais ne couvrent qu'un seul pays, et certains, comme « .us », imposent des conditions d'enregistrement (novembre 2026). Vous pouvez aussi ajouter des domaines nationaux plus tard, une fois décidés les pays sur lesquels vous concentrez vos ventes.

## Synthèse et enseignements

La configuration du domaine et du SSL est le premier obstacle de la création d'une boutique en ligne, et beaucoup de responsables la repoussent parce qu'elle semble « difficile ». Pourtant, en décomposant les étapes, on constate qu'il s'agit d'une succession d'opérations simples : aligner les serveurs de noms et activer le SSL. Il ne faut surtout pas oublier qu'à l'issue de cette configuration, la boutique n'est pas « terminée » : elle est simplement « prête à être publiée ». Le domaine et le SSL ne sont que la base ; ce sont la manière de présenter les produits, d'attirer des clients et de communiquer avec eux qui détermineront les résultats de l'activité e-commerce. Comprendre que créer une boutique en ligne et faire croître une activité e-commerce sont deux tâches qui se ressemblent mais qui sont totalement différentes, voilà ce qui orientera la suite de votre exploitation.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Manuel de configuration du SSL personnalisé gratuit (japonais) - Xserver](https://www.xserver.ne.jp/manual/man_server_ssl.php)
- [Comment créer un site web : serveur, domaine et SSL (japonais) - Imagine Pocket](https://imaginepocket.com/create/construction/server/server01/)
- [Importance et configuration du SSL pour les boutiques en ligne (japonais) - Epsilon](https://www.epsilon.jp/uriagekoujoiinkai/sellfield/ssl.html)
- [À propos des certificats SSL de WordPress (japonais) - Kinsta](https://kinsta.com/jp/docs/wordpress-hosting/wordpress-domains/wordpress-ssl-certificates/)
- [Notions de base sur le domaine et le SSL (japonais) - myajo](https://myajo.net/tips/2798/)
- [À propos du domaine et du SSL (japonais) - CommunityServer](https://communityserver.org/contents/4612/)
- [Gérer des sites multirégionaux et multilingues (japonais) - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Versions localisées d'une page (japonais) - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Glossaire (japonais) - JPRS](https://jprs.jp/glossary/index.php?ID=0084)
- [Domaines .de (anglais) - DENIC](https://www.denic.de/en/domains/de-domains)
- [FAQs (anglais) - About.US](https://about.us/faqs)
- [Domaines internationaux (japonais) - Centre d'aide Shopify](https://help.shopify.com/ja/manual/markets/international-domains)
- [SEO international pour Markets (japonais) - Centre d'aide Shopify](https://help.shopify.com/ja/manual/markets/seo)
- [Activer la connexion sécurisée à votre boutique Shopify (japonais) - Centre d'aide Shopify](https://help.shopify.com/ja/manual/domains/ssl)
- [Questions fréquentes (japonais) - Let's Encrypt](https://letsencrypt.org/ja/docs/faq/)
- [Domaine personnalisé (japonais) - BASE Apps](https://apps.thebase.com/detail/6)
- [【Application Domaine personnalisé】Comment changer l'URL de la boutique BASE pour un domaine obtenu séparément (japonais) - Aide | BASE](https://help.thebase.in/hc/ja/articles/206341002)
- [Liste des fonctions (japonais) - STORES Boutique en ligne](https://stores.fun/ec/functions)
- [EV UI Moving to Page Info (anglais) - Chromium](https://chromium.googlesource.com/chromium/src/+/HEAD/docs/security/ev-to-page-info.md)
