---
layout: ec-guide-post.njk
title: "Dropshipping avec Shopify : comment faire | Les étapes de l'expédition directe via une application"
description: "Étapes de configuration et fonctionnement concrets du dropshipping avec Shopify et DSers. Connexion à AliExpress, automatisation des commandes et des achats, délais de livraison et frais de port : un manuel pratique pour réussir une vente sans stock."
thumbnail: https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-22
topic: logistics
locale: fr
tags:
  - ec-guide
  - Shopify
  - dropshipping
  - DSers
  - AliExpress
  - logistique et livraison
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en affaires internationales
---

## En bref : le fonctionnement du dropshipping avec Shopify et le schéma complet de l'expédition directe

Le dropshipping avec Shopify est un modèle économique dans lequel vous ne détenez aucun stock : dès qu'un client passe commande, le fabricant ou un fournisseur étranger expédie directement le produit au client. Cet article s'adresse aux responsables e-commerce et aux responsables du développement à l'international qui cherchent « comment faire du dropshipping avec Shopify ». Plutôt qu'une explication conceptuelle, il se concentre sur la configuration concrète des applications et sur le déroulement des opérations.

Il aborde quatre grands thèmes. D'abord, l'installation des applications qui connectent votre boutique à des fournisseurs étrangers comme AliExpress (DSers, etc.). Ensuite, le flux automatisé qui va de la commande du client à la commande passée au fournisseur, puis à l'expédition directe. Puis les mesures de communication avec les clients face aux longs délais de livraison propres au dropshipping. Enfin, la configuration des frais de port et la façon de concevoir les prix. Alors que la plupart des articles concurrents se contentent d'expliquer le principe, celui-ci est conçu comme un manuel que les responsables opérationnels peuvent appliquer immédiatement.

## Qu'est-ce que le dropshipping ? Pourquoi on peut expédier directement sans stock

Le dropshipping est un modèle logistique qui permet au propriétaire d'une boutique de vendre sans détenir de stock. Lorsque le client valide sa commande dans la boutique Shopify, l'information est automatiquement transmise au fournisseur, qui expédie directement au client. La boutique n'a plus à acheter, stocker, emballer ni expédier la marchandise : elle peut ainsi réduire fortement l'investissement initial tout en proposant un large catalogue.

Il existe trois grandes formes de dropshipping. La première est le « type DSP (fournisseur de dropshipping) » : un grossiste appelé DSP prend en charge l'ensemble, de l'achat à l'expédition. C'est facile à démarrer, mais des frais s'appliquent et la marge est donc plus faible. La deuxième est le « type contrat direct » : vous concluez des contrats individuels avec des fabricants ou des grossistes. Sans marge d'intermédiaire, la rentabilité est plus élevée, mais la négociation des contrats et l'ajustement des stocks restent à votre charge. La troisième est le « type connexion à des fournisseurs étrangers » : vous vous connectez, via une application, à des fournisseurs de places de marché internationales comme AliExpress ou Alibaba. Cet article se concentre sur ce troisième type, en particulier sur la configuration de la connexion entre Shopify et DSers.

## Installer DSers : guide des écrans de configuration pour connecter Shopify et AliExpress

### Qu'est-ce que DSers et pourquoi est-il choisi ?

DSers est une application de dropshipping pour Shopify, officiellement connectée à AliExpress, du groupe Alibaba. Sa note sur le Shopify App Store est de 4,9 sur 5 (plus de 5 000 avis), et elle est largement reconnue comme l'un des outils de dropshipping les plus fiables. L'offre gratuite permet d'enregistrer jusqu'à 3 boutiques et 3 000 produits, et l'offre Advanced est disponible à partir de 19,90 dollars par mois.

Le principal atout de DSers est sa « fonction Bulk Order (commande groupée) ». Elle permet de passer en une seule fois plusieurs commandes à AliExpress, si bien que le travail manuel n'augmente presque pas, même quand le nombre de commandes grimpe. De plus, la fonction d'optimisation des fournisseurs propose automatiquement des fournisseurs moins chers pour le même produit, ce qui améliore directement la marge.

### Installer DSers sur Shopify

Commencez par aller, depuis le menu « Applications » de l'interface d'administration Shopify, sur le « Shopify App Store » et saisissez « DSers » dans le champ de recherche. Sur la page de l'application officielle DSers, cliquez sur le bouton « Ajouter » pour terminer l'installation. Une fois l'installation faite, configurez dans le tableau de bord DSers la connexion avec votre compte AliExpress. Cliquez sur le bouton « Link to AliExpress », puis authentifiez votre compte sur la page de connexion d'AliExpress : les deux plateformes sont alors connectées.

### Importation des produits et association des fournisseurs (mapping)

Une fois la connexion établie, ouvrez la page du produit que vous souhaitez vendre sur AliExpress et importez-le d'un clic dans votre boutique Shopify grâce à l'extension Chrome dédiée de DSers. Les informations produit, les prix, les variantes et les images sont récupérés automatiquement, ce qui évite presque toute saisie manuelle. Après l'importation, réalisez l'association des fournisseurs dans l'écran « Gestion des produits » de DSers. En enregistrant plusieurs fournisseurs candidats pour un même produit, vous pouvez changer immédiatement de fournisseur en cas de rupture de stock ou de hausse de prix.

## Flux automatisé des commandes et achats, de la commande à l'expédition directe par le fabricant

### Configurer l'exécution automatique des commandes

Après avoir installé DSers, il faut absolument configurer la fonction d'« exécution automatique » (fulfillment). Lorsque la commande d'un client est validée dans la boutique Shopify, l'information est automatiquement transmise à DSers. L'écran « Gestion des commandes » de DSers affiche la liste des commandes non traitées, et un simple clic sur le bouton « Passer commande » suffit pour commander auprès du fournisseur sur AliExpress. Après la commande, le numéro de suivi d'AliExpress est automatiquement synchronisé avec les informations de commande de Shopify : il n'est donc pas non plus nécessaire d'envoyer manuellement l'e-mail de confirmation d'expédition au client.

Pour résumer ce flux d'exécution automatique : le client passe commande → Shopify valide la commande → DSers détecte la commande → DSers commande auprès d'AliExpress → le fournisseur d'AliExpress expédie directement au client → le numéro de suivi est automatiquement synchronisé avec Shopify → l'e-mail de confirmation d'expédition est envoyé au client. Ces 7 étapes se déroulent presque automatiquement. La tâche principale du responsable se limite à une seule action : vérifier la commande dans DSers et cliquer sur le bouton « Passer commande ».

### Aller plus loin dans l'automatisation avec AutoDS

Si vous souhaitez une automatisation encore plus poussée, AutoDS mérite aussi d'être envisagé. En plus d'AliExpress, AutoDS prend en charge plusieurs fournisseurs comme Amazon et Alibaba, et dispose de fonctions qui détectent les variations de prix et les ruptures de stock pour les mettre à jour automatiquement. Le traitement des commandes et la mise à jour des numéros de suivi sont eux aussi automatiques, ce qui réduit encore le risque d'erreur humaine.

## Le problème des longs délais de livraison : mesures envers les clients et clés pour instaurer la confiance

### Pourquoi la livraison est plus lente en dropshipping

Dans le dropshipping avec des fournisseurs chinois comme AliExpress, il faut généralement compter en moyenne de 10 à 30 jours environ entre l'expédition du produit et son arrivée chez le client. Comme la livraison le lendemain ou le surlendemain est devenue la norme dans la vente à distance au Japon, la longueur de ce délai de livraison est un enjeu qui pèse directement sur la satisfaction des clients.

La première étape est une « information préalable transparente ». Indiquez clairement le délai de livraison estimé (par exemple : « Livraison environ 14 à 21 jours ouvrables après la commande ») sur la fiche produit, dans le panier et sur l'écran de paiement. Lorsque le délai est annoncé avant l'achat, le client commande en connaissance de cause et les réclamations diminuent nettement.

### Mesures concrètes pour éviter les problèmes de livraison

Pour apaiser l'inquiétude pendant l'acheminement, le « partage du numéro de suivi » est efficace. Indiquez dans l'e-mail de confirmation d'expédition le numéro de suivi synchronisé par DSers dans Shopify. Il suffit d'ajouter un lien de suivi à l'e-mail de notification d'expédition standard de Shopify pour que le client puisse consulter lui-même l'état de la livraison. En installant en outre l'application Shopify « AfterShip », vous pouvez offrir aux clients une page de suivi plus visuelle.

Pour éviter de perdre des clients malgré un long délai, il est efficace de leur envoyer un message intermédiaire indiquant que « le fournisseur a déjà expédié le produit quelques jours après la commande ». Si vous configurez, dans Shopify Flow ou dans un outil d'automatisation marketing comme Klaviyo, l'envoi automatique d'un e-mail du type « Votre commande a quitté son site d'expédition et est en cours d'acheminement. Son numéro de suivi est 〇〇 », vous rassurez vos clients.

## Configurer les frais de port du dropshipping avec Shopify

### Principes de base de la configuration des frais de port

Dans l'interface d'administration Shopify, les frais de port se configurent via « Paramètres » → « Expédition et livraison » → « Profils d'expédition ». En dropshipping, la livraison se fait directement du fournisseur étranger au client ; le coût d'expédition réel varie donc selon le fournisseur et le produit. Il existe par conséquent trois grandes approches pour configurer les frais de port.

La première est la « livraison gratuite » : on ajoute les frais de port au prix du produit et on les affiche au client comme « livraison gratuite ». Cette approche améliore le taux de conversion (CVR) et constitue une stratégie efficace, surtout pour les produits courants difficiles à différencier de la concurrence. La deuxième est le « tarif forfaitaire », par exemple un tarif fixe de « 500 yens pour tout le pays ». Le calcul est simple et le client le comprend aisément, mais il peut sembler cher pour les produits légers et de petite taille. La troisième est la configuration « par poids et par zone », où les frais varient selon le poids du produit et la zone de destination. Elle se rapproche le plus du coût réel, mais sa configuration est plus complexe.

### Conception des prix et maintien de la marge

La marge du dropshipping est ce qui reste du prix de vente une fois déduits le prix d'achat auprès du fournisseur, l'abonnement mensuel Shopify, les frais de paiement, le coût des applications et la publicité. Lorsque le fournisseur est AliExpress, beaucoup de vendeurs appliquent en général un écart (markup) correspondant à 2 à 3 fois le prix d'achat. DSers propose une fonction de règles de prix : en enregistrant à l'avance une règle telle que « fixer automatiquement le prix de vente à prix d'achat × 2,5 », on évite de fixer le prix de chaque produit à la main.

## Exemple d'entreprise japonaise : vendre sans aucun stock grâce au dropshipping

### La stratégie e-commerce transfrontalière de BULK HOMME

La marque japonaise de soins de la peau BULK HOMME est un exemple représentatif d'accélération de l'expansion mondiale grâce à Shopify. En étudiant un modèle logistique centré sur l'efficacité des stocks, l'entreprise a apprécié les fonctions souples d'intégration du fulfillment de Shopify et a intégré ses flux de commandes et d'achats nationaux et internationaux à l'écosystème Shopify. La démarche de l'entreprise, qui allie optimisation de la gestion des stocks et automatisation de l'exploitation e-commerce, est largement présentée comme un exemple montrant que les fonctions d'intégration logistique de Shopify fonctionnent dans la pratique.

Au-delà du modèle du dropshipping, les fonctions d'automatisation logistique de Shopify servent d'infrastructure de base aux PME réalisant un chiffre d'affaires annuel de plusieurs milliards de yens lorsqu'elles développent leur e-commerce transfrontalier. Parmi les entreprises utilisatrices de Shopify, les exemples s'accumulent de manière régulière d'entreprises qui, en bâtissant un réseau d'expédition directe avec des fournisseurs étrangers sans détenir de stock, ont réduit à la fois leurs coûts logistiques et leurs pertes d'opportunités.

## Comment vendre aussi à l'étranger avec le dropshipping Shopify

Pour vendre aussi à l'étranger avec le dropshipping Shopify, il faut ajouter et activer dans les « Marchés » de Shopify les pays où l'on souhaite vendre, puis configurer la zone d'expédition qui inclut ces pays ainsi que les frais de port. Le centre d'aide Shopify explique que, même si un pays figure dans une zone d'expédition pour laquelle des tarifs sont définis, les clients ne peuvent pas commander si le marché de ce pays n'est pas actif (en novembre 2026).

### Configurer les marchés et les zones d'expédition

Une zone d'expédition est un groupe qui rassemble des pays et des régions, comme l'Europe ou l'Amérique du Nord. Ouvrez le profil d'expédition depuis [Paramètres] > [Expédition et livraison], sélectionnez les pays et régions avec [Créer une zone], puis créez les tarifs par zone. Outre un tarif fixe, on peut aussi définir des tarifs en fonction du montant de la commande ou du poids.

Un client qui saisit une adresse située dans une région non incluse dans les zones d'expédition voit s'afficher un message indiquant qu'aucun tarif de livraison n'est disponible pour cette région. En n'ajoutant pas aux zones d'expédition les pays où le fournisseur ne peut pas expédier, vous évitez d'accepter des commandes impossibles à livrer.

### Indiquer au paiement les délais de transport par pays

Dans le dropshipping avec expédition directe à des clients étrangers, le nombre de jours avant l'arrivée varie selon le pays de destination. Les options d'expédition de Shopify permettent de définir un délai de transport, qui s'affiche au client lors du paiement. On peut aussi saisir des plages personnalisées comme « 3 à 5 jours » : en renseignant les jours pour chaque zone d'expédition d'après les délais réellement constatés chez le fournisseur, vous pouvez annoncer le délai avant l'achat. Notez par ailleurs que la fonction qui permet de créer, par région, un tarif forfaitaire dans la devise locale n'est disponible que pour les boutiques qui utilisent Shopify Payments.

Si vous souhaitez non pas faire du dropshipping, mais vendre vos propres produits à l'étranger en plusieurs langues et plusieurs devises, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est aussi une option.

## FAQ

**Q. Puis-je commencer avec l'offre gratuite de DSers, puis passer à une offre payante quand mon activité grandit ?**

A. Oui, c'est possible. L'offre gratuite de DSers prend en charge jusqu'à 3 boutiques et 3 000 produits, et propose des fonctions suffisantes pour démarrer le dropshipping à titre d'essai. Lorsque le nombre de commandes ou de produits augmente, envisagez de passer à l'offre Advanced (19,90 dollars par mois) ou à l'offre Pro (49,90 dollars par mois). Le changement d'offre peut se faire à tout moment depuis le tableau de bord DSers, et le transfert des données se fait sans problème.

**Q. Que faire si un fournisseur d'AliExpress ferme brusquement ou tombe en rupture de stock ?**

A. La meilleure parade est d'enregistrer à l'avance plusieurs fournisseurs pour un même produit grâce à la fonction de mapping des fournisseurs de DSers. Lorsque le fournisseur principal est en rupture de stock ou cesse son activité, il suffit de changer de fournisseur dans DSers pour continuer à vendre sans modifier l'URL de la fiche produit ni le flux de commande. Il est également important de vérifier régulièrement l'état des stocks et la note des fournisseurs afin de réduire la dépendance envers les fournisseurs les plus risqués.

**Q. Si je fais du dropshipping en e-commerce transfrontalier, comment sont traités la taxe sur la consommation et les droits de douane du Japon ?**

A. Dans le dropshipping transfrontalier, où un fournisseur étranger expédie directement à des clients étrangers, le produit ne transite pas par le Japon : la taxe sur la consommation japonaise n'est donc en principe pas applicable. Cependant, selon le pays de destination (le pays du client), des droits de douane à l'importation ou une taxe sur la valeur ajoutée (TVA, etc.) peuvent s'appliquer. La fonction « Duties and Import Taxes » de Shopify permet d'afficher au client, lors du paiement, une estimation des droits d'importation. Pour le traitement fiscal, nous vous recommandons vivement de consulter un expert-comptable ou un conseiller fiscal avant que le volume d'activité ne devienne important.

**Q. Peut-on faire varier les frais de port selon le pays à l'étranger dans Shopify ?**

A. Oui. Shopify permet de définir les frais de port par « zone d'expédition », qui regroupe des pays et des régions : on peut ainsi appliquer des frais différents à l'Amérique du Nord et à l'Europe. En revanche, au sein d'un même profil d'expédition, un même pays ne peut pas figurer dans plusieurs zones d'expédition. De plus, le pays de destination doit faire partie des marchés actifs (d'après le centre d'aide Shopify, en novembre 2026).

## Synthèse et enseignements : en dropshipping avec Shopify, c'est la « précision de la configuration » qui fait la différence

Ce qui fait la différence dans l'exploitation du dropshipping avec Shopify, ce n'est pas d'avoir installé ou non une application, mais la « précision de la configuration » et le « soin apporté à la communication avec les clients ». Avec DSers, n'importe qui peut configurer la connexion à AliExpress, la commande groupée et la synchronisation automatique des numéros de suivi. Mais selon que l'on ajoute ou non quelques efforts supplémentaires, comme indiquer le délai de livraison, automatiser les e-mails de suivi intermédiaire et enregistrer deux fournisseurs, le taux de réclamations et le taux de réachat changent fortement.

Nous vous recommandons de mettre en œuvre les quatre éléments abordés dans cet article, à savoir l'installation de l'application, l'automatisation des commandes et des achats, la gestion des livraisons et la conception des frais de port, et de commencer par un test à petite échelle avec un catalogue réduit. À mesure que les données d'exploitation s'accumulent, on voit clairement quels fournisseurs sont stables et dans quelles catégories de produits la marge est au rendez-vous, ce qui permet de décider du développement de l'activité sur des bases solides.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Shopify (officiel) | Guide du dropshipping](https://www.shopify.com/jp/blog/dropshipping-guide)
- [TSUN | Comment démarrer le dropshipping avec Shopify](https://tsun.ec/blogs/articles/shopify-dropshipping)
- [Shopify (officiel) | Le fonctionnement du dropshipping automatisé](https://www.shopify.com/jp/blog/automated-dropshipping)
- [Shopify (officiel) | Guide du dropshipping avec AliExpress](https://www.shopify.com/jp/blog/guide-to-dropshipping-with-aliexpress)
- [Shopify (officiel) | À propos des sites de dropshipping](https://www.shopify.com/jp/blog/dropshipping-websites)
- [Shopify App Store | DSers](https://apps.shopify.com/dsers?locale=ja)
- [Simple Global | Les 12 meilleures applications de dropshipping pour les marchands Shopify en 2025](https://www.simpleglobal.com/ja/blog/12-best-dropshipping-apps-for-shopify-merchants-in-2025/)
- [Configuration des zones et des tarifs d'expédition - Centre d'aide Shopify](https://help.shopify.com/ja/manual/fulfillment/setup/shipping-rates/shipping-zones)
