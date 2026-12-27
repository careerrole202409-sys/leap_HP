---
layout: ec-guide-post.njk
title: "Qu'est-ce que ChatGPT Wallet ? Comment un agent IA paie sur la page de paiement d'une boutique, et ce que cela change pour les e-commerçants japonais (décembre 2026)"
description: "OpenAI a lancé ChatGPT Wallet le 13 novembre 2026. À partir de l'annonce officielle et de l'aide d'OpenAI, nous expliquons son fonctionnement, ses bénéficiaires et ce que doivent faire les boutiques. Pour le Japon, nous ne mentionnons que ce qui est officiellement indiqué, et détaillons les points à vérifier pour les e-commerçants japonais qui vendent aux États-Unis."
thumbnail: https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: fr
tags:
  - ec-guide
  - ChatGPT
  - ChatGPT Wallet
  - Agents IA
  - Paiement
  - E-commerce transfrontalier
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en e-commerce
---

## En bref : ChatGPT Wallet

ChatGPT Wallet est une fonction de paiement qui permet à « dots », l'agent IA de ChatGPT, de payer sur le site web d'une boutique à la place de l'utilisateur. OpenAI l'a annoncée le 13 novembre 2026 et l'a conçue avec American Express, Chase, Mastercard et Visa.

Voici les trois points à retenir pour les e-commerçants transfrontaliers (en décembre 2026).

1. **Fonctionnement** : l'utilisateur enregistre sa carte une seule fois, vérifie chaque achat et l'approuve par reconnaissance faciale ou d'empreinte digitale. La boutique et l'agent ne reçoivent pas le numéro réel de la carte, mais un jeton (token) émis par le réseau de paiement (un numéro qui remplace les données de la carte)
2. **Bénéficiaires** : selon l'aide d'OpenAI, la fonction s'adresse aux utilisateurs de 18 ans ou plus résidant aux États-Unis, qui possèdent une carte éligible émise aux États-Unis et une adresse de facturation américaine. Ni l'annonce officielle ni l'aide d'OpenAI ne mentionnent une disponibilité au Japon
3. **Ce que doit faire la boutique** : aucune intégration de paiement propre à Wallet n'est nécessaire, et le processus de paiement existant (la page de finalisation de l'achat) est utilisé tel quel. Toutefois, la protection contre les robots et la détection de fraude peuvent bloquer les achats des agents, et il est recommandé de revoir ces paramètres

Cet article fait le point, à partir des informations officielles d'OpenAI, sur ce que les e-commerçants japonais qui vendent aux États-Unis ou ailleurs à l'étranger doivent vérifier dès maintenant.

## Qu'est-ce que ChatGPT Wallet ?

ChatGPT Wallet est un dispositif qui permet à un agent de payer sans détenir les données de la carte. OpenAI le présente comme le premier portefeuille permettant aux agents de payer sans accéder aux données réelles de la carte de l'utilisateur, et explique qu'un contrôle de sécurité est demandé à chaque achat.

### Qu'est-ce que dots ?

dots est un agent IA toujours actif qu'OpenAI a présenté le 29 septembre 2026. Chaque agent dispose de son propre ordinateur dans le cloud et de son propre navigateur, et manipule des sites web et des applications pour le compte de l'utilisateur. Wallet est une fonction utilisée dans la conversation avec dots, et n'est pas disponible dans le chat ordinaire.

### Chronologie depuis l'annonce

| Date | Contenu |
|---|---|
| 13 novembre 2026 | OpenAI annonce ChatGPT Wallet. Déploiement progressif via dots, d'abord pour les utilisateurs de ChatGPT Pro (18 ans ou plus) aux États-Unis |
| 2 décembre 2026 | Les notes de version de ChatGPT indiquent que les utilisateurs éligibles de Plus et de Pro aux États-Unis peuvent utiliser Wallet dès qu'ils peuvent utiliser dots |

Au moment de l'annonce, seuls les utilisateurs de Pro étaient concernés ; en décembre, la fonction s'est étendue aux utilisateurs éligibles de Plus aux États-Unis.

### Différence avec l'ancien « Instant Checkout »

OpenAI a lancé en septembre 2025 Instant Checkout, qui permettait de finaliser l'achat dans ChatGPT, puis a changé d'orientation en mars 2026 en faveur des transactions passant par les applications des boutiques (d'après Digital Commerce 360). Wallet laisse la transaction dans le processus de paiement propre à la boutique.

## Fonctionnement de ChatGPT Wallet

Un achat avec ChatGPT Wallet se déroule dans cet ordre : enregistrement de la carte, vérification de l'achat, approbation biométrique, paiement par jeton. Voici le déroulement indiqué dans l'annonce et dans l'aide d'OpenAI.

1. **Enregistrer la carte une fois** : on le demande à dots, ou on ajoute la carte depuis Wallet dans les paramètres de l'application. Le numéro de carte n'est pas saisi dans la conversation, mais dans un formulaire de saisie dédié
2. **dots fait les achats** : dots choisit les produits sur le site de la boutique et avance jusqu'au paiement
3. **L'utilisateur vérifie** : il contrôle la boutique, les produits, le montant total et la carte utilisée (y compris les conditions de livraison et de paiement récurrent)
4. **Approbation biométrique** : l'approbation se fait avec Face ID, Touch ID ou équivalent. À chaque approbation, une trace de ce qui a été autorisé est conservée
5. **Paiement par jeton** : le réseau de paiement émet un jeton à la place des données de la carte, et la carte choisie est débitée. Ni la boutique ni l'agent ne reçoivent les données réelles de la carte

OpenAI explique que les avantages de la carte et la protection en cas de litige éligible, par exemple pour un produit défectueux, continuent de s'appliquer. Le prix, la livraison, les retours et le service client restent du ressort de la boutique.

Par ailleurs, le numéro saisi au moment du paiement est un numéro de carte virtuelle associé à la carte choisie, qui peut différer du numéro de la carte physique (aide). Les cartes enregistrées dans Wallet sont gérées séparément du moyen de paiement de l'abonnement mensuel à ChatGPT, ainsi que des cartes cadeaux et des soldes prépayés.

### Ce qui n'est pas encore possible

Un dispositif permettant de fixer un plafond de dépenses, des catégories d'achat et une période, puis de laisser l'agent acheter entièrement, est présenté par OpenAI comme une « vision pour l'avenir ». Pour l'instant, chaque achat suppose une approbation.

Le message « Ready to check out » qui apparaît après l'approbation signifie que l'approbation est terminée, et non que la boutique a accepté la commande. L'aide indique qu'il faut vérifier si la commande est bien passée grâce à l'e-mail de confirmation de la boutique ou à l'historique d'achats.

L'aide précise aussi que Wallet ne peut pas toujours finaliser le paiement dans toutes les boutiques. Dans la presse, on cite l'exemple d'Amazon, qui a bloqué en septembre 2026 les achats de l'agent IA « Muse » de Meta (Digital Commerce 360).

## Qui peut utiliser ChatGPT Wallet, et qu'en est-il au Japon

ChatGPT Wallet s'adresse aux utilisateurs éligibles résidant aux États-Unis. Une disponibilité au Japon n'est mentionnée ni dans l'annonce officielle, ni dans l'aide, ni dans les notes de version d'OpenAI.

### Conditions d'éligibilité

| Point | Contenu (aide et notes de version d'OpenAI, décembre 2026) |
|---|---|
| Offre | ChatGPT Plus ou Pro éligible, avec dots utilisable |
| Âge et résidence | 18 ans ou plus, résidant aux États-Unis. L'adresse de facturation de la carte doit aussi être aux États-Unis |
| Carte | Cartes American Express, Chase, Mastercard ou Visa émises aux États-Unis. Certaines cartes de débit sont éligibles, mais pas les cartes de débit Chase. Les cartes virtuelles ne sont pas prises en charge au lancement |
| Carte Chase | Titulaire principal uniquement. Les cartes additionnelles (utilisateurs autorisés) ne sont pas éligibles |
| Appareil | Appareil compatible avec la reconnaissance faciale ou d'empreinte digitale |

Aucune indication officielle n'existe concernant les utilisateurs au Japon ou les cartes émises au Japon.

## En quoi cela concerne-t-il les e-commerçants japonais ?

Les e-commerçants japonais sont concernés lorsqu'un acheteur américain utilise Wallet pour acheter sur la boutique en ligne propre d'un vendeur japonais. Comme les utilisateurs de Wallet se limitent aux États-Unis, les vendeurs concernés sont ceux qui vendent déjà aux États-Unis ou qui comptent le faire.

Le guide « Accept payments » (accepter les paiements) d'OpenAI explique ce qui suit.

- L'acheteur paie avec Wallet ou avec un moyen de paiement enregistré, l'approbation se fait côté ChatGPT, et le paiement est traité par le processus de paiement existant du vendeur
- Le traitement de la commande, la livraison, le support et la décision de savoir s'il y a fraude incombent au vendeur
- Aucune intégration propre à Wallet n'est nécessaire ; le processus de paiement et les formulaires de paiement existants peuvent être utilisés tels quels
- La page d'annonce d'OpenAI ne mentionne aucuns frais pour les utilisateurs ou les vendeurs (décembre 2026)

### Ce que reçoit la boutique

Dans un achat Wallet, le vendeur reçoit non pas un numéro de carte, mais un jeton de réseau (network token). Le guide d'OpenAI recommande d'utiliser le PAR (Payment Account Reference), qui relie le jeton au compte d'origine.

L'utilisateur n'a consenti qu'à une seule transaction ; le guide précise donc de ne pas réutiliser ces informations de paiement pour un autre achat. Les achats récurrents sont autorisés si le processus de paiement prend en charge la facturation récurrente et que le consentement de l'utilisateur a été obtenu.

### À qui s'adresser pour les retours, les remboursements et les questions

L'aide de Wallet répartit les interlocuteurs selon le type de problème.

| Problème | Interlocuteur |
|---|---|
| État de la commande, annulation, retour, remboursement | La boutique (sa politique s'applique) |
| Paiement refusé, suspendu, litige, débit non reconnu | L'émetteur de la carte |
| Erreur de Wallet, achat différent de ce qui a été approuvé | Support OpenAI |


## Trois mesures que la boutique doit vérifier

OpenAI explique que les achats des agents échouent principalement parce que la sécurité du site bloque par erreur, ou parce que la détection de fraude refuse un achat légitime. Le « Commerce Partner Playbook », publié en même temps que l'annonce, recommande aux entreprises les mesures suivantes.

### 1. Ne pas bloquer l'accès de l'agent (Web Bot Auth)

Si l'accès du navigateur cloud de dots est arrêté par le pare-feu ou la protection anti-robots du site, l'achat ne peut pas aboutir. D'après le guide « Agent Access » d'OpenAI, l'accès de dots comporte une signature Web Bot Auth (un mécanisme qui vérifie l'identité d'un robot par signature, fondé sur la norme HTTP Message Signatures, RFC 9421).

Les requêtes signées comportent trois en-têtes, `Signature`, `Signature-Input` et `Signature-Agent`, et `Signature-Agent` contient « https://chatgpt.com ». Les clés publiques sont publiées à l'adresse `chatgpt.com/.well-known/http-message-signatures-directory`.

La configuration du CDN (réseau de diffusion de contenu) varie selon le service.

| Service | Indication du guide |
|---|---|
| Cloudflare | Définir « dots, OpenAI » sur Autoriser, ou l'autoriser avec une règle WAF sur la balise de robot `chatgpt-agent`. La signature est vérifiée automatiquement |
| Akamai, HUMAN | Définir l'entrée « ChatGPT Agent » sur Autoriser |
| Vercel | Aucune modification nécessaire si les règles de sécurité ne bloquent pas l'accès |
| Autres | Vérifier la signature avec la valeur de `Signature-Agent` et la clé publique, puis définir une exception d'autorisation |

L'autorisation s'applique à l'ensemble du site ; le guide recommande donc de conserver séparément les restrictions d'accès par page. D'après ce guide, ni flux de produits ni plugin ne sont nécessaires.

### 2. Revoir les paramètres de détection de fraude avec le prestataire de paiement

Les opérations du navigateur cloud de ChatGPT peuvent déclencher la détection de robots. OpenAI explique qu'elle étend progressivement la transmission d'informations sur l'utilisateur (pays de l'adresse IP, langue, fuseau horaire, etc.) par l'en-tête HTTP `Forwarded`. Si vous exploitez votre propre détection de fraude, le guide recommande de commencer à observer cet en-tête.

OpenAI annonce collaborer avec les spécialistes de la lutte contre la fraude Forter, Riskified, Sardine et Signifyd, ainsi qu'avec les prestataires de paiement Adyen, Checkout.com et Stripe, afin de pouvoir distinguer les achats légitimes des agents.

### 3. Soigner les informations produits (facultatif)

Le Playbook recommande également de revendiquer son entreprise dans ChatGPT, de la faire vérifier et de fournir un flux de produits à jour avec les prix et les stocks. Les étapes de la demande et les champs du flux de produits sont expliqués dans « [Qu'est-ce que ChatGPT Business Hub ?](/fr/ec-guide/ec-marketing/chatgpt-business-hub-cross-border-ec/) ». Les plugins et les outils WebMCP, par exemple pour vérifier les stocks, sont aussi des options, mais ne sont pas obligatoires.

## Ce que les vendeurs japonais peuvent faire dès maintenant

Ce que les vendeurs japonais doivent faire maintenant, ce n'est pas adopter Wallet, mais vérifier que leur site ne refuse pas par erreur les achats des agents IA. Comme les utilisateurs de Wallet se limitent aux États-Unis, il n'y a pas lieu de se précipiter.

1. **Décider si vous vendez ou comptez vendre aux États-Unis** : si ce n'est pas le cas, l'impact à court terme devrait être faible
2. **Interroger le fournisseur du CDN et du pare-feu ainsi que le prestataire de paiement sur la détection de fraude** : demandez comment sont traités les accès signés des agents et l'en-tête `Forwarded`
3. **Préparer des pages produits en anglais, des prix en dollars et des politiques de livraison et de retour** : ce que lit un agent pour chercher et comparer des produits, ce sont les informations de votre propre site
4. **Décider comment traiter les demandes de retour et de remboursement** : même pour les commandes passées via un agent, l'interlocuteur reste la boutique

## Ce que permet Leap, l'outil de e-commerce transfrontalier

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Voici ses spécifications en matière de paiement, de devises et de pays de vente pour une boutique transfrontalière (novembre 2026). La prise en charge des achats effectués via un agent n'est pas abordée.

| Point | Spécifications de Leap |
|---|---|
| Moyens de paiement | Carte de crédit (Visa et Mastercard). Pour les boutiques réservées au B2B, le virement bancaire et le paiement sur facture sont également pris en charge |
| Frais | 6 % du chiffre d'affaires (frais de paiement par carte de crédit inclus) |
| Devises | Dollar américain, euro et yen japonais. En choisissant une devise de référence par produit, la conversion et l'affichage se font automatiquement au taux de change de la veille |
| Pays de vente | Paramétrables par produit ; dans les pays non définis, le produit n'est pas affiché |

Les tarifs sont consultables sur la [page des tarifs](https://www.leap.site/fr/pricing/).

## FAQ

**Q. ChatGPT Wallet est-il utilisable au Japon ?**

A. L'annonce officielle, l'aide et les notes de version d'OpenAI ne mentionnent aucune disponibilité au Japon. Selon l'aide, la fonction s'adresse aux utilisateurs résidant aux États-Unis, avec une adresse de facturation américaine et une carte éligible émise aux États-Unis.

**Q. Avec quelles offres peut-on utiliser ChatGPT Wallet ?**

A. Au moment de l'annonce, seuls les utilisateurs de Pro étaient concernés. Les notes de version du 2 décembre 2026 indiquent que les utilisateurs éligibles de Plus et de Pro aux États-Unis peuvent utiliser Wallet dès qu'ils peuvent utiliser dots.

**Q. La boutique a-t-elle besoin d'une nouvelle intégration de paiement pour Wallet ?**

A. Non. Selon le guide d'OpenAI, aucune intégration propre à Wallet n'est nécessaire, et le processus de paiement et les formulaires de paiement existants peuvent être utilisés tels quels. Il est toutefois recommandé de vérifier que la protection anti-robots et la détection de fraude ne bloquent pas les achats des agents.

**Q. L'IA peut-elle faire des achats de sa propre initiative ?**

A. Pas pour le moment : à chaque achat, l'utilisateur vérifie le contenu et l'approuve par authentification biométrique. La fonction qui permettrait de confier entièrement les achats à l'agent avec un plafond et une période est présentée par OpenAI comme une vision pour l'avenir et n'est pas encore disponible.

**Q. À qui demander un retour ou un remboursement ?**

A. À la boutique. L'aide indique de contacter l'émetteur de la carte en cas de paiement refusé ou de débit non reconnu, et le support OpenAI en cas d'erreur de Wallet.

## Synthèse et enseignements

ChatGPT Wallet montre qu'une époque a commencé où l'IA ne se contente plus de choisir des produits, mais va jusqu'aux portes du paiement. Pour l'instant, la fonction se limite aux utilisateurs américains, et sa disponibilité au Japon n'a pas été annoncée officiellement. Le fait que l'utilisateur approuve chaque achat la distingue aussi d'un achat entièrement automatique.

On en retient que, même lorsqu'un agent fait les achats, c'est le processus de paiement propre à la boutique qui encaisse. Dans la pratique, ne pas bloquer l'accès des agents, revoir la détection de fraude et mettre en place un interlocuteur pour les retours et les remboursements portent leurs fruits avant la création d'une nouvelle intégration de paiement.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Introducing ChatGPT Wallet - OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)
- [Making purchases with ChatGPT Wallet - OpenAI Help Center](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)
- [ChatGPT release notes - OpenAI Help Center](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Introducing dots - OpenAI](https://openai.com/index/introducing-dots/)
- [Accept payments - OpenAI Developers](https://developers.openai.com/commerce/guides/accept-payments.md)
- [Agent Access - OpenAI Developers](https://developers.openai.com/commerce/agent-access.md)
- [Commerce - OpenAI Developers](https://developers.openai.com/commerce)
- [OpenAI launches ChatGPT Wallet for AI purchases through retailer checkouts - Digital Commerce 360](https://www.digitalcommerce360.com/2026/11/16/openai-chatgpt-wallet-for-ai-purchases-through-retailer-checkouts/)
- [OpenAI launches ChatGPT Wallet for agentic payments in the US - The Paypers](https://thepaypers.com/payments/news/openai-launches-chatgpt-wallet-for-agentic-payments-in-the-us)
- [ChatGPT Wallet démarre aux États-Unis : l'agent achète à votre place (en japonais) - Impress Watch](https://www.watch.impress.co.jp/docs/news/2156473.html)
- [Tarifs - Leap](https://www.leap.site/fr/pricing/)
