---
layout: ec-guide-post.njk
title: "Configurer la connexion Shopify : compte client et accès à l'administration"
description: "Tout sur la connexion Shopify : accès à l'interface d'administration, activation de l'espace client, récupération du mot de passe et gestion des droits du personnel, expliqués simplement."
thumbnail: https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80
date: 2026-06-15
topic: store-setup
locale: fr
tags:
  - ec-guide
  - Shopify
  - Paramètres de connexion
  - Création de boutique
  - Service client
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en développement à l'international
---

## En bref : la connexion Shopify en un coup d'œil – penser ensemble l'expérience client et la gestion de la boutique

Beaucoup de personnes qui cherchent « Shopify connexion » veulent savoir non seulement comment accéder à l'interface d'administration, mais aussi comment paramétrer la connexion à l'espace client (« Mon compte »). Cet article couvre les deux.

Concrètement, il présente pas à pas quatre thèmes : (1) la procédure d'activation et de désactivation de l'espace client, (2) la façon d'accompagner les clients qui n'arrivent pas à se connecter et la récupération du mot de passe, (3) la connexion de l'administrateur et l'attribution de droits au personnel.

La plupart des articles concurrents s'arrêtent à la connexion de l'administrateur. Celui-ci va plus loin et détaille aussi le paramétrage de l'espace client, du point de vue de l'expérience client (UX), indispensable pour maximiser les ventes avec Shopify. Il est conçu pour que les responsables e-commerce et les dirigeants de boutiques réalisant plusieurs milliards de yens de chiffre d'affaires annuel puissent saisir d'un coup l'ensemble des réglages. Nous vous invitons à le lire jusqu'au bout.


## Connexion administrateur Shopify : les bases

### Comment accéder à l'interface d'administration

Pour vous connecter à l'administration Shopify, ouvrez la page de connexion officielle (https://accounts.shopify.com/store-login) dans le navigateur d'un ordinateur et saisissez l'adresse e-mail enregistrée. Saisissez ensuite le mot de passe, ou authentifiez-vous via un service externe comme un compte Google ou Apple : vous accédez alors au tableau de bord. Si plusieurs boutiques sont associées à la même adresse e-mail, il faut choisir la boutique concernée avant la connexion.

Pour gérer la boutique depuis un smartphone ou une tablette, l'« application mobile Shopify » (iOS et Android) est pratique. Les principales fonctions, comme la gestion des commandes et des produits ou l'analyse des ventes, sont utilisables sur mobile, mais certains réglages avancés (comme la modification du thème) exigent un navigateur sur ordinateur. Dans la pratique, il est courant de gérer le quotidien sur mobile et d'utiliser l'ordinateur pour modifier les réglages.

L'URL de l'administration est également accessible directement via « (domaine de la boutique)/admin ». Ajoutez-la à vos favoris pour y accéder plus facilement.

### Renforcer la sécurité avec l'authentification à deux facteurs

Shopify recommande vivement d'activer l'authentification à deux facteurs (2FA) pour la connexion à l'administration. La plateforme gère des informations sensibles – données personnelles des clients, informations de paiement, stocks – et un double verrou est indispensable en cas de fuite du mot de passe.

Voici comment configurer l'authentification à deux facteurs : cliquez sur le nom du compte en haut à droite de l'administration, choisissez « Gérer le compte », puis allez dans « Sécurité » et cliquez sur « Activer l'authentification à deux facteurs ». Vous pouvez choisir entre l'authentification par SMS et une application d'authentification comme Google Authenticator ou Authy. Du point de vue de la sécurité, une application d'authentification est préférable au SMS.

Une fois le réglage effectué, un code d'authentification est demandé en plus du mot de passe à chaque connexion. Si la boutique est gérée en équipe, il est important de fixer en interne la règle que tous les membres du personnel activent l'authentification à deux facteurs.


## Ajouter des comptes du personnel et attribuer des droits

### Types de comptes du personnel et usages

Shopify propose trois types de comptes pour gérer la boutique. Le « propriétaire de la boutique » est l'administrateur suprême, doté de tous les droits : changer d'abonnement, gérer les informations financières, ajouter et supprimer des membres du personnel. Le « compte du personnel » permet de déléguer des tâches de gestion dans les limites fixées par le propriétaire ; les droits peuvent être restreints finement selon le périmètre (gestion des commandes, des produits, des clients, consultation des rapports, etc.). Le « compte collaborateur » sert à donner un accès temporaire à une agence web externe ou à un designer indépendant, et il n'est pas compté dans le nombre maximal de comptes du personnel.

Le nombre de comptes du personnel disponibles dépend de l'abonnement. Avec les formules Basic et Starter, il est impossible d'ajouter des comptes du personnel ; cela devient possible à partir de la formule Shopify. Partager le compte du propriétaire au sein de l'équipe présente un risque de sécurité élevé : veillez à créer un compte individuel pour chaque membre du personnel.

### Procédure pour ajouter un compte du personnel

Voici comment ajouter un compte du personnel : allez dans « Paramètres », tout en bas de la navigation de gauche de l'administration, puis choisissez « Utilisateurs et autorisations ». Dans la section « Personnel », cliquez sur « Ajouter du personnel » et saisissez le nom et l'adresse e-mail de la personne à inviter. Sélectionnez ensuite les autorisations à accorder et cliquez sur « Envoyer l'invitation » : un e-mail d'invitation est envoyé à l'adresse indiquée.

Une fois que la personne invitée a créé et validé son compte via le lien de l'e-mail, la configuration est terminée. Elle pourra ensuite se connecter à l'administration de la boutique avec sa propre adresse e-mail et son mot de passe.

Pour les autorisations, appliquez rigoureusement le principe de n'accorder que le strict nécessaire. Par exemple, une personne chargée du traitement des commandes ne reçoit que l'autorisation de gérer les commandes, sans droit de modification sur les produits ou les données clients : cela réduit le risque de fuite d'informations tout en préservant l'efficacité du travail.


## Paramétrer l'espace client (compte client)

### Pourquoi activer l'espace client

L'espace client d'un site e-commerce n'est pas qu'un écran de consultation de l'historique des commandes. Les clients y consultent leurs achats passés, enregistrent et mettent à jour leurs adresses de livraison, et demandent un retour ou un échange. La qualité de cet espace influe directement sur le taux de réachat et la satisfaction client.

Dans le cadre du e-commerce transfrontalier et de la vente à l'international en particulier, il est important de proposer un espace client en libre-service pour limiter les coûts de support. Si les clients peuvent régler eux-mêmes dans leur espace des demandes comme « je veux vérifier l'état de ma commande » ou « je veux changer mon adresse », la charge du service client diminue considérablement.

Shopify propose actuellement deux types de comptes clients : le compte client classique (adresse e-mail et mot de passe) et le nouveau compte client (clé d'accès et code à usage unique). Il est important de choisir selon la politique de la boutique et le profil de la clientèle.

### Activer le compte client classique

Voici la procédure de paramétrage du compte client classique : dans l'administration, allez dans « Paramètres » > « Comptes clients ». Dans la section « Comptes de la boutique en ligne et du paiement », cliquez sur « Modifier » et sélectionnez « Afficher les liens de connexion dans l'en-tête de la boutique en ligne et lors du paiement ». Puis, dans la section « Sélectionner la version des comptes clients à utiliser », choisissez « Comptes clients classiques » et cliquez sur « Enregistrer ».

Ensuite, un lien de connexion s'affiche dans l'en-tête de la boutique, et les clients peuvent accéder à leur espace avec leur adresse e-mail et leur mot de passe. Ils peuvent créer eux-mêmes leur compte, ou l'administrateur peut leur envoyer un e-mail d'invitation.

Pour désactiver les comptes, il suffit de décocher « Afficher les liens de connexion dans l'en-tête de la boutique en ligne et lors du paiement » dans le même écran de réglages, puis d'enregistrer. Pour désactiver le compte d'un client en particulier, sélectionnez-le dans « Clients » et cliquez sur « Désactiver le compte ». Même si le compte est désactivé, le profil du client (nom, historique d'achats, etc.) n'est pas supprimé.

### Qu'est-ce que la connexion Shop ?

La « connexion avec Shop » proposée par Shopify permet aux clients de se connecter sans mot de passe grâce à une clé d'accès (authentification biométrique) ou à un compte Shop enregistré. Comme l'adresse et les informations de paiement sont renseignées automatiquement lors du paiement, le parcours jusqu'à l'achat est nettement raccourci. Pour l'activer, il suffit d'activer l'interrupteur de la section « Se connecter avec Shop » dans « Paramètres » > « Comptes clients ». Si vous visez une hausse du taux de conversion, elle mérite d'être utilisée activement.


## Quand un client ne peut pas se connecter : solutions et récupération du mot de passe

### Causes fréquentes des problèmes de connexion

Parmi les demandes les plus fréquentes au service client figure « je n'arrive pas à me connecter à mon espace client ». La plupart du temps, les causes se résument à trois cas : (1) une erreur de saisie de l'adresse e-mail (espace pleine chasse, majuscules/minuscules), (2) un mot de passe oublié, (3) un compte resté à l'état d'invitation, sans avoir été activé.

En particulier, lorsque les données clients ont été migrées depuis un autre service e-commerce, les comptes importés ont le statut incomplet « invited » (invité). Dans cet état, le client n'a pas défini de mot de passe et ne peut donc pas se connecter. Après une migration de données, l'envoi d'un e-mail d'activation du compte est indispensable.

### Réinitialiser le mot de passe (par le client lui-même)

Voici comment le client réinitialise lui-même son mot de passe : sur la page de connexion de la boutique, il clique sur le lien « Mot de passe oublié ? ». Après avoir saisi son adresse e-mail enregistrée et validé, il reçoit un e-mail contenant un lien de réinitialisation. Il clique sur ce lien, définit un nouveau mot de passe et peut alors se connecter. Le mot de passe peut comporter de 5 à 40 caractères, caractères spéciaux compris.

Le lien de l'e-mail de réinitialisation a une durée de validité ; il est important d'inviter les clients à l'ouvrir dès réception. Si le lien a expiré, il faut recommencer la procédure « Mot de passe oublié ? ».

### Envoyer l'e-mail de réinitialisation depuis l'administration

L'administrateur peut aussi envoyer à un client un e-mail de réinitialisation du mot de passe. Dans l'administration, allez dans « Clients » et cliquez sur le nom du client concerné. Cliquez sur « Plus d'actions » et choisissez « Réinitialiser le mot de passe » : un lien de réinitialisation est alors envoyé automatiquement à l'adresse e-mail du client.

Pour que le service client puisse envoyer rapidement un e-mail de réinitialisation en réponse aux demandes, nous recommandons de rédiger un mode d'emploi de cette procédure. Pour envoyer en masse des e-mails d'invitation à l'activation du compte aux nouveaux clients ou aux clients issus d'une migration de données, les applications externes de la boutique d'applications Shopify, comme « Bulk Account Invite Sender », sont un moyen efficace.


## Exemples concrets : réussir grâce à la gestion des comptes sur Shopify

### L'utilisation des comptes clients par la marque de mode « BFULL FCRB »

La marque streetwear BRISTOL STUDIO, appréciée de footballeurs et d'artistes, améliore la précision de sa gestion client grâce à son exploitation e-commerce sur Shopify. L'entreprise centralise dans l'espace client l'historique des commandes, la gestion des points et l'affichage du niveau de membre, et renforce ainsi sa relation avec les clients fidèles. En enrichissant l'espace client, le taux de résolution en libre-service augmente, le nombre de demandes au service client reste contenu, et la valeur vie client (LTV) progresse.

Dans le secteur du e-commerce, on sait que les boutiques au taux d'inscription des clients plus élevé ont aussi un meilleur taux de réachat. Deux leviers soutiennent la croissance continue d'une activité e-commerce : une conception qui encourage la connexion à l'espace client et une exploitation qui supprime les obstacles à la connexion, comme la réinitialisation du mot de passe.

### Exemple réussi de gestion des droits du personnel

Quand le nombre de commandes augmente, la question de « qui peut toucher à quoi dans l'administration » devient un enjeu : c'est la mise en ordre des droits du personnel. Dans le cas de AO Co., Ltd., la logistique, le service client et le marketing reçoivent chacun uniquement les droits dont ils ont besoin, et l'accès aux informations financières et aux données clients est réservé au propriétaire, ce qui réduit fortement les erreurs humaines et les risques de fuite d'informations. Plus le chiffre d'affaires annuel est élevé, plus il est essentiel d'appliquer rigoureusement le « principe du moindre privilège » pour protéger les actifs de la boutique.


## Paramètres de connexion Shopify pour vendre aussi à l'étranger

Si vous vendez aussi à des clients étrangers avec votre boutique Shopify, la base est d'aligner la connexion au compte client sur la « connexion sans mot de passe » et la « connexion via les réseaux sociaux », et de publier dans la boutique les langues de vos marchés cibles. Cela réduit les demandes liées à la réinitialisation des mots de passe et permet aux clients qui ne lisent pas le japonais de se connecter et d'acheter sans hésiter.

Voici trois points de paramétrage vérifiables dans le centre d'aide de Shopify (à novembre 2026) :

1. **Utiliser la connexion sans mot de passe** : avec la méthode de connexion standard des nouveaux comptes clients, le client saisit son adresse e-mail, reçoit un code de vérification à 6 chiffres et peut se connecter sans mot de passe. Cela réduit les demandes venues de l'étranger à cause de mots de passe oubliés.
2. **Activer la connexion via les réseaux sociaux** : la connexion avec des comptes Google, Facebook, Apple et Shop peut être utilisée en plus de la méthode standard. Plusieurs services peuvent être activés en même temps. Notez que connecter son propre fournisseur d'identité (service d'authentification compatible OpenID Connect) n'est possible qu'avec la formule Shopify Plus.
3. **Publier les langues des marchés cibles** : lorsque vous publiez une langue dans la boutique, le paiement et les notifications par e-mail s'affichent dans la langue du client. Les parties non traduites s'affichent dans la langue par défaut de la boutique ; ajoutez donc des traductions, par exemple avec l'application Translate & Adapt (qui prend en charge la traduction manuelle et la traduction par IA de Shopify).

Les paramètres de connexion ne sont qu'une partie de la préparation à la vente à l'étranger, celle qui touche à l'expérience client. Pour avancer de front, de la création d'un site multilingue et multidevise jusqu'à l'acquisition de clients à l'international, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est aussi une option.


## FAQ

**Q. Un client dit qu'il ne peut pas se connecter à son espace client Shopify. Que puis-je faire en tant qu'administrateur ?**

A. Vérifiez d'abord le statut du compte du client dans « Clients ». S'il est à l'état « invited », le compte n'a pas encore été activé : renvoyez l'e-mail d'invitation avec le bouton « Renvoyer l'invitation au compte ». Si le statut est « enabled » (activé), vous pouvez envoyer un e-mail de réinitialisation depuis « Plus d'actions » > « Réinitialiser le mot de passe ». Si le client possède plusieurs adresses e-mail, demandez-lui aussi de vérifier avec quelle adresse il a créé son compte.

**Q. Combien de comptes du personnel peut-on ajouter sur Shopify ?**

A. Le nombre dépend de l'abonnement. Avec les formules Basic et Starter, il est impossible d'ajouter des comptes du personnel. C'est possible à partir de la formule Shopify, et la limite augmente avec les formules supérieures. Pour donner accès à l'administration à une agence web externe ou à un freelance, le « compte collaborateur », qui n'est pas compté dans le nombre de membres du personnel, est pratique. Nous vous recommandons de vérifier le contenu de votre formule et le nombre de comptes nécessaires avant de choisir.

**Q. Peut-on rendre la connexion à l'espace client obligatoire ? Je veux que les clients se connectent toujours avant le paiement.**

A. Pour les comptes clients classiques, l'option qui imposait la connexion avant le paiement a été supprimée des paramètres Shopify (le paiement en tant qu'invité est désormais la norme). Toutefois, pour proposer des prix ou des produits réservés aux membres, une application (par exemple Locksmith) permet de réserver certaines pages ou collections aux clients connectés. Par ailleurs, avec les nouveaux comptes clients de Shop, une connexion fluide par code à usage unique est possible : elle abaisse la barrière à l'inscription et à la connexion et encourage l'utilisation du compte.

**Q. Comment réduire les demandes de clients étrangers qui disent « j'ai oublié mon mot de passe et je ne peux pas me connecter » ?**

A. Il est efficace d'utiliser, dans les nouveaux comptes clients, la méthode de connexion par adresse e-mail et code de vérification à 6 chiffres. Comme aucun mot de passe n'est nécessaire, les réinitialisations deviennent rares. Activez aussi la connexion via les réseaux sociaux avec des comptes Google, Facebook, Apple et Shop, et publiez dans la boutique les langues des marchés cibles : les clients étrangers pourront ainsi lire le paiement et les notifications par e-mail dans leur langue.


## Synthèse et enseignements

Cet article a présenté les paramètres de connexion Shopify du côté de l'administrateur et du côté du client. Voici les points essentiels.

Pour la connexion administrateur, outre la saisie de l'adresse e-mail et du mot de passe sur la page de connexion officielle, l'activation de l'authentification à deux facteurs est une mesure de sécurité indispensable. Pour l'attribution des droits au personnel, respectez le « principe du moindre privilège » et définissez un périmètre d'accès adapté à chaque rôle afin de protéger les actifs de la boutique.

Pour l'espace client, il est important de maîtriser la procédure d'activation et celle de réinitialisation du mot de passe lorsqu'un client ne peut pas se connecter. L'activation des comptes après une migration de données et un mode d'emploi permettant au service client de réagir immédiatement améliorent la satisfaction client et le taux de réachat.

Bien paramétrer tout cela est la première étape d'une exploitation stable de la boutique et d'une meilleure expérience client (UX). Si vous envisagez aussi le e-commerce transfrontalier et la vente à l'international, penser en même temps au multilinguisme et à la localisation pour les marchés cibles est l'étape suivante pour faire croître les ventes.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.


## Sources et références

- [Centre d'aide Shopify : se connecter à l'administration Shopify](https://help.shopify.com/ja/manual/shopify-admin/logging-in)
- [Centre d'aide Shopify : comptes clients classiques](https://help.shopify.com/ja/manual/customers/customer-accounts/classic-customer-accounts)
- [Centre d'aide Shopify : ajouter des comptes du personnel](https://help.shopify.com/ja/manual/your-account/staff-accounts/create-staff-accounts)
- [Centre d'aide Shopify : réinitialiser le mot de passe](https://help.shopify.com/ja/manual/your-account/logging-in/reset-password)
- [Connexion Shopify : méthodes, causes des échecs de connexion et réglages – Growth Cat](https://growth-cat.com/blog/shopify-login/)
- [Méthodes de connexion Shopify : procédures pour l'administration et les clients, et solutions en cas d'échec – fbl.jp](https://fbl.jp/column/shopify-login/)
- [Rendre la connexion Shopify fluide : personnalisation de l'administration, connexion sociale, comptes multiples et sécurité – Profuture](https://www.profuture.co.jp/mk/column/how-to-shopify-login)
- [Réinitialiser le mot de passe (administrateurs et personnel) – Flagship](https://support.flagship.cc/hc/ja/articles/900000516026)
- [Les droits des comptes Shopify : ajouter, supprimer et modifier, expliqué avec des images – Playbit](https://playbit.co.jp/magazine/article/4190/)
- [Shopify : récapitulatif des méthodes de connexion et solutions en cas d'échec – aoco](https://aoco.jp/ec-shopify-102/)
- [Centre d'aide Shopify : options de connexion aux comptes clients](https://help.shopify.com/ja/manual/customers/customer-accounts/sign-in-options)
- [Centre d'aide Shopify : localisation et traduction](https://help.shopify.com/ja/manual/international/localization-and-translation)
