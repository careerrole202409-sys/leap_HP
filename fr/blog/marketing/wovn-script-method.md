---
layout: blog-post.njk
title: "La méthode script de WOVN : insertion dans le HTML, fonctionnement et différences avec les autres méthodes"
description: "WOVN est un service SaaS qui rend un site existant multilingue par simple ajout de code. Cet article présente la méthode script, la plus simple : son fonctionnement, les étapes d'installation, l'insertion via GTM et les différences avec les autres méthodes."
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-22
topic: marketing
locale: fr
tags:
  - blog
  - Site multilingue
  - Développement web
  - Expansion internationale
  - SEO
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Une équipe d'experts du business à l'international
---

## En bref : la méthode script de WOVN en un coup d'œil

WOVN est un service SaaS qui rend un site existant multilingue par simple ajout de code. Ses méthodes de mise en place se répartissent en trois types, et la plus simple est la « méthode script ».

Le principe de la méthode script est simple : il suffit de coller dans la balise `<head>` du HTML un extrait de code d'une seule ligne délivré par WOVN pour que tout le site devienne multilingue. Aucun serveur dédié à configurer, aucune modification du code back-end : même sans ingénieur, la mise en place prend quelques minutes, et c'est sa principale caractéristique.

Mais si c'est la méthode « la plus rapide et la plus simple », elle comporte une limite importante. La traduction s'exécutant dans le navigateur (côté client), les moteurs de recherche comme Google n'indexent pas correctement le contenu traduit. Autrement dit, elle ne fonctionne pas comme mesure de SEO international, ce qu'il faut bien comprendre avant de l'adopter.

Cet article réunit le fonctionnement de la méthode script de WOVN, les étapes pour récupérer le code dans l'interface d'administration, l'insertion via Google Tag Manager (GTM) et les critères de choix entre cette méthode et les méthodes bibliothèque et proxy. Il vise à donner des critères de décision concrets aux responsables web et aux ingénieurs qui étudient WOVN sans savoir quelle méthode choisir.

## Qu'est-ce que WOVN ? Les informations de base sur ce service de multilinguisme

WOVN est un SaaS de multilinguisme pour sites web proposé par Wovn Technologies Inc. (siège à Minato, Tokyo). Son atout : avec un minimum de modifications de configuration sur un site existant, on peut ajouter la traduction vers 79 langues, dont l'anglais, le chinois (simplifié et traditionnel), le coréen et le thaï.

Il prend en charge plusieurs moteurs de traduction, dont Google Translate, Microsoft Translator, DeepL et Mirai Translator, que l'on peut combiner selon l'usage et la paire de langues. Il propose aussi des fonctions de contrôle qualité : correction manuelle des traductions dans l'interface d'administration et enregistrement d'un glossaire qui uniformise le traitement des noms propres.

Côté navigateurs, il couvre tous les principaux : Google Chrome, Firefox, Safari et Edge (basé sur Chromium comme en mode IE), ainsi que les navigateurs mobiles. L'utilisation est encadrée par des plafonds sur le nombre de caractères traduits, de pages traduites et de pages vues (PV), qui varient selon la formule.

Ce qui distingue WOVN des autres outils de traduction, c'est qu'il ne se contente pas de coller de la traduction automatique : il propose aussi la personnalisation du design du widget de changement de langue, la gestion des mises en page cassées après traduction et des méthodes de mise en place conçues pour le SEO (les méthodes bibliothèque et proxy décrites plus loin). Au Japon, il compte de nombreuses références, des grandes entreprises aux PME, et s'affirme comme une option pour les sociétés qui envisagent de se développer à l'étranger.

## Comprendre le fonctionnement de la méthode script

### Où la traduction est-elle exécutée ?

Pour comprendre les méthodes de mise en place de WOVN, il faut d'abord savoir où la traduction est exécutée. Les méthodes script, bibliothèque et proxy se distinguent précisément par cet emplacement.

Avec la méthode script, la traduction s'exécute dans le navigateur de l'utilisateur. Lorsqu'un visiteur arrive sur le site, la page d'origine en japonais se charge d'abord. Le script WOVN se met ensuite en route et demande le texte traduit aux serveurs de WOVN (CDN). Les chaînes du HTML sont remplacées par le texte traduit reçu, et le navigateur affiche finalement la page traduite.

Tout ce processus est pris en charge automatiquement par le script de WOVN : l'exploitant du site n'a donc pas à appeler lui-même une API de traduction ni à enregistrer les traductions dans une base de données.

### Collecte et stockage des textes traduits

Il est aussi utile de connaître le déroulement de la toute première traduction des textes du site. Le script intégré extrait automatiquement du HTML les textes à traduire ; lorsque vous lancez la traduction vers une langue depuis l'interface d'administration, le résultat est enregistré sur les serveurs et le CDN de WOVN. Lors des accès suivants, ce sont les données de traduction stockées sur ce CDN qui sont appelées.

Grâce à cette conception, le deuxième accès et les suivants à un même contenu sont traités rapidement. En revanche, côté exploitation, il faut traduire et enregistrer les nouveaux textes à chaque mise à jour du contenu du site.

## Récupérer le code du script (opérations dans l'interface d'administration)

### Obtenir l'extrait de code depuis l'interface d'administration de WOVN

La mise en place de la méthode script se déroule en deux étapes. D'abord, on se connecte à l'interface d'administration de WOVN pour récupérer le jeton du projet (l'extrait de code). Ensuite, on intègre ce code dans le HTML du site.

Voici les étapes précises pour récupérer le jeton du projet. Après vous être connecté à l'interface d'administration de WOVN, ouvrez la page « Paramètres du projet » ou « Installation », puis copiez l'extrait de code qui s'y affiche. Il se présente sous cette forme :

```html
<script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
```

La partie XXXXXXXX est le jeton propre à votre projet. Ce jeton permet d'identifier les données de traduction de quel projet WOVN doivent être utilisées.

### Comment l'insérer dans la balise head du HTML

L'extrait de code obtenu se colle dans la balise `<head>` du modèle HTML commun à toutes les pages du site. Cela donne, par exemple :

```html
<head>
  <meta charset="UTF-8">
  <title>Titre du site</title>
  <!-- Script WOVN -->
  <script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
</head>
```

WOVN recommande de le placer le plus tôt possible dans `<head>` (avant les autres scripts). Le script WOVN démarre ainsi à un stade aussi précoce que possible du chargement de la page, ce qui réduit au minimum le retard de traduction. Dans un environnement WordPress, la pratique courante consiste à mettre le script en file d'attente (enqueue) dans wp_head depuis functions.php. Dans un environnement Next.js (App Router), on l'ajoute comme composant Script à l'endroit de layout.tsx qui correspond à `<head>`.

Comme exemple de mise en œuvre avec microCMS et Next.js, microCMS a publié un retour d'expérience sur son propre blog. Il confirme qu'il suffit d'ajouter la balise script de WOVN dans app/layout.tsx pour que l'ensemble de la page, y compris le contenu géré dans le CMS, devienne multilingue. Le volume de modifications du code étant réduit au minimum, on apprécie de pouvoir l'adopter sans bouleverser le flux de développement existant.

## Mise en place via Google Tag Manager (GTM) : étapes et points d'attention

### Étapes pour insérer le script avec GTM

La diffusion du script WOVN via Google Tag Manager (GTM) est également prise en charge officiellement. Dans un environnement qui utilise déjà GTM, on peut ajouter WOVN sans modifier directement le HTML, ce qui en fait une option accessible même à un responsable web sans profil d'ingénieur.

Les étapes de configuration dans GTM sont les suivantes. Connectez-vous d'abord à GTM et ouvrez le conteneur concerné. Dans le menu « Tags », choisissez « Nouveau » et sélectionnez « HTML personnalisé » comme type de tag. Collez tel quel l'extrait de code WOVN dans le champ HTML personnalisé et réglez le déclencheur sur « All Pages » (toutes les pages). Une fois la configuration faite, vérifiez le fonctionnement en mode Aperçu, puis publiez si tout est en ordre.

### Points d'attention en passant par GTM

L'insertion via GTM appelle quelques précautions. D'abord, GTM est conçu pour charger les scripts de manière asynchrone : le script WOVN peut donc s'exécuter plus tard que s'il était écrit directement dans la balise head. Le « flash de contenu d'origine » (FOOC, Flash of Original Content), où la langue d'origine (le japonais) s'affiche un instant juste après le chargement de la page, devient ainsi plus probable.

De plus, WOVN ne fonctionne pas tant que le conteneur GTM lui-même n'a pas fini de se charger ; sur une connexion lente, le retard d'affichage de la traduction peut donc être plus marqué. Si l'expérience utilisateur est une priorité, il est recommandé d'insérer le code directement dans la balise head du HTML chaque fois que c'est possible. L'insertion via GTM convient lorsque les droits d'administration du site ne permettent pas de modifier directement le HTML, ou lorsque l'on souhaite gérer le script avec d'autres tags marketing.

## Avantages et inconvénients de la méthode script

### Avantage : la mise en place la plus rapide et la plus simple

Le principal avantage de la méthode script est sa facilité de mise en place. Il suffit d'ajouter une ligne au HTML, ce qui permet d'obtenir un site multilingue avec un effort de développement quasi nul.

Voici les avantages concrets. D'abord, aucune modification de la configuration côté serveur n'est nécessaire, donc pas de coordination avec l'équipe d'infrastructure ni avec les administrateurs système. Ensuite, quel que soit le type de CMS ou de framework, on peut en principe l'installer sur toute page qui produit du HTML. Elle fonctionne non seulement sous WordPress, mais aussi sur des sites créés avec Wix ou divers outils no-code. Enfin, la vérification et la correction des traductions dans l'interface d'administration après la mise en place sont relativement simples, si bien que l'exploitation reste réaliste même sans ingénieur dédié.

Dans un cas où le groupe D2C a installé WOVN avec la méthode script sur un site WordPress, la mise en œuvre elle-même aurait été bouclée en quelques heures, l'essentiel du temps étant consacré à la vérification des traductions et aux ajustements de mise en page dans l'interface d'administration. C'est un exemple de plus qui confirme la faiblesse de la barrière technique.

### Inconvénient : pas de prise en charge du SEO international

En revanche, la méthode script a une limite inévitable, liée à sa structure. Son principal inconvénient est de ne pas prendre en charge le SEO international.

Comme la méthode script traduit côté navigateur, la traduction n'a pas encore eu lieu au moment où un robot d'exploration comme celui de Google récupère le HTML de la page. Le robot ne reconnaît que le contenu d'origine en japonais, et le contenu traduit en anglais, en chinois ou dans d'autres langues n'est pas indexé par les moteurs de recherche.

La méthode script ne répond donc pas à l'objectif d'afficher des pages traduites dans les résultats de recherche pour des internautes étrangers qui cherchent en anglais. Si vous voulez attirer des visiteurs étrangers via la recherche, il faut choisir la méthode bibliothèque ou la méthode proxy décrites plus loin.

En outre, comme le script s'exécute après l'affichage de la page pour remplacer la traduction, le problème visuel (FOOC) d'un bref affichage de la langue d'origine (le japonais) peut aussi se produire. Pour ne pas dérouter les visiteurs, il importe de tenir compte de ce point dans le choix de la méthode.

## Critères de choix entre les méthodes script, bibliothèque et proxy

### Comparer les caractéristiques des trois méthodes

WOVN propose trois méthodes de mise en place : script, bibliothèque et proxy. Il faut en comprendre les caractéristiques avant de choisir.

La méthode script, comme on l'a vu, fonctionne en ajoutant simplement une ligne au HTML. Elle ne prend pas en charge le SEO, mais c'est celle qui se met en place le plus vite.

La méthode bibliothèque consiste à intégrer une bibliothèque WOVN (PHP, Java, Ruby, C#, plugin WordPress, etc.) sur votre propre serveur web. La traduction étant effectuée côté serveur, le HTML traduit est reconnu par les robots d'exploration. Des mesures de SEO sont possibles grâce à des URL propres à chaque langue (format chemin, sous-domaine ou paramètre de requête) et à l'ajout automatique d'attributs hreflang, mais les langages de programmation et les frameworks pris en charge sont limités, et l'effort de mise en place est plus important.

La méthode proxy, lancée en avril 2022, est relativement récente. Elle permet un multilinguisme compatible avec le SEO sans installer de bibliothèque sur le serveur. En modifiant la configuration du DNS ou du proxy inverse pour faire passer le trafic par le serveur proxy de WOVN, le HTML traduit est généré sur les serveurs de WOVN puis renvoyé à l'utilisateur. Sa force est sa faible dépendance à l'environnement serveur, qui permet de l'utiliser même avec des langages et des environnements non pris en charge par la bibliothèque. En contrepartie, il faut garder à l'esprit le risque d'être affecté par une panne de la plateforme WOVN.

### Quelle méthode choisir ?

Les critères de choix selon l'usage peuvent s'ordonner ainsi.

Pour les usages sans besoin de SEO, comme les systèmes internes, les intranets ou la traduction de l'interface d'un outil, la méthode script est la plus adaptée. Elle permet de passer rapidement au multilingue en réduisant au minimum le coût de développement.

Si vous voulez attirer du trafic de recherche venu de l'étranger ou mener des actions de SEO mondial, il faut choisir la méthode bibliothèque ou la méthode proxy. La démarche réaliste consiste à retenir la méthode bibliothèque si les langages et frameworks de votre serveur sont pris en charge, et à envisager la méthode proxy dans le cas contraire.

Il existe aussi une stratégie par étapes : déployer rapidement en interne dans un premier temps, puis renforcer plus tard le SEO international. En pratique, certains installent d'abord la méthode script avant de passer à la méthode proxy ou bibliothèque.

## Exemples concrets de mise en place

### Méthode script avec microCMS et Next.js

microCMS Inc., qui propose le CMS headless microCMS, a publié sur son propre blog, de façon détaillée, la procédure d'installation de WOVN sur un site créé avec Next.js (App Router).

Dans l'exemple de l'entreprise, les étapes présentées sont les suivantes : créer un projet dans l'interface d'administration de WOVN, récupérer le script (jeton du projet) et l'intégrer comme composant Script dans app/layout.tsx. Elle a confirmé que la traduction s'applique à toute la page, y compris au contenu géré dans le CMS, et que l'on peut installer WOVN sans bouleverser le flux de développement existant. Le fonctionnement a aussi été vérifié dans un environnement déployé sur Vercel : ce cas montre que la méthode script est valable dans des environnements d'hébergement cloud.

### Le cas WordPress de D2C Inc.

L'équipe d'ingénieurs de D2C Inc. partage dans un blog technique son expérience de l'installation de WOVN sur un site WordPress qu'elle exploite. Elle justifie le choix de la méthode script par la possibilité de rendre le site multilingue au plus vite tout en limitant l'impact sur l'environnement serveur. Elle partage aussi la démarche par laquelle elle a étudié et mis en ordre elle-même le fonctionnement des méthodes script, bibliothèque et proxy de WOVN, avant de juger la méthode script adaptée à l'usage du site (ajout d'une fonction de traduction à un outil d'administration n'ayant pas besoin de SEO). C'est une référence utile pour choisir une méthode en pratique.

### Le rapport d'étude sur WOVN de PLAY Inc.

L'équipe de développement de PLAY Inc., qui soutient de grands services de vidéo en streaming comme Hulu et TVer, a publié un rapport analysant WOVN en détail dans le cadre du choix d'un service de traduction multilingue. Sa comparaison technique, qui met en ordre le fonctionnement, les avantages et les inconvénients des trois méthodes, est une ressource utile pour les ingénieurs qui étudient WOVN. On apprécie notamment qu'il structure de façon systématique le fonctionnement de WOVN selon la couche (navigateur, serveur ou proxy) où s'effectue la traduction.

## FAQ

**Q. J'ai installé la méthode script, mais aucune traduction ne s'affiche. Que dois-je vérifier ?**

A. Vérifiez d'abord le jeton du projet dans l'interface d'administration et assurez-vous qu'il correspond à celui du code intégré au HTML. Contrôlez ensuite dans le code source que le script est bien placé dans la balise `<head>` de toutes les pages. Sous WordPress en particulier, un plugin de cache peut mettre le HTML en cache et empêcher la prise en compte du script : vider le cache peut alors aider. Vérifiez aussi, dans l'interface d'administration de WOVN, que la page concernée est enregistrée comme « cible de traduction » et que la langue de traduction est activée.

**Q. Un site utilisant la méthode script apparaît-il dans les résultats de Google ou de Bing à l'étranger ?**

A. Non. La méthode script est un rendu côté client qui traduit en exécutant du JavaScript dans le navigateur ; le HTML récupéré par les robots des moteurs de recherche ne contient donc que le contenu d'avant la traduction. Pour que des pages traduites s'affichent dans les résultats des moteurs de recherche étrangers, il faut passer à la méthode bibliothèque ou à la méthode proxy. Si l'obtention de trafic de recherche venu de l'étranger compte pour vous, nous vous conseillons de choisir la méthode en tenant compte de ce point dès la mise en place.

**Q. J'utilise actuellement la méthode script. Puis-je passer plus tard à la méthode proxy ?**

A. Oui, la migration est possible. Pour passer à la méthode proxy, configurez d'abord la méthode proxy dans l'interface d'administration de WOVN, puis modifiez le DNS ou le proxy inverse pour rediriger les requêtes vers le serveur proxy de WOVN. Supprimez ensuite du HTML la balise script existante. Les changements de configuration de la méthode proxy étant complexes, nous vous conseillons de procéder avec l'aide du support officiel de WOVN. Les données de traduction étant déjà stockées dans l'interface d'administration de WOVN, il n'est pas nécessaire de retraduire.

## Synthèse et enseignements : tirer parti de la méthode script de WOVN et passer à l'étape suivante

La méthode script de WOVN abaisse nettement la barrière technique du multilinguisme grâce à sa simplicité déconcertante : « une seule ligne à ajouter au HTML ». Pour des usages qui ne visent pas le trafic de recherche, comme les outils internes, les intranets ou les pages d'atterrissage sans besoin de SEO, on peut dire que c'est aujourd'hui la solution de multilinguisme la plus rapide et la moins coûteuse.

En revanche, pour une véritable expansion internationale, il est essentiel que les internautes étrangers trouvent votre site lorsqu'ils cherchent dans leur langue locale. La méthode script ne répond pas à ce besoin : selon la phase de croissance de l'activité, il faudra donc envisager de passer à la méthode bibliothèque ou à la méthode proxy.

Il y a ici un autre point de vue important. Les outils de traduction et de multilinguisme de sites existants, WOVN compris, relèvent d'une approche qui consiste à traduire un site japonais existant. Pour obtenir de vrais résultats à l'étranger, il faut au contraire disposer de pages localisées, adaptées à la langue, à la culture et aux besoins de recherche locaux.

Si vous souhaitez aller au-delà de la traduction et localiser pour vos pays cibles, Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, est aussi une option. On peut imaginer de démarrer vite le multilinguisme avec la méthode script de WOVN, puis de passer, dans une phase suivante, à une véritable stratégie de localisation.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Rendre facilement multilingue un site microCMS ✕ Next.js avec WOVN.io (blog de microCMS, en japonais)](https://blog.microcms.io/multiiingualization-wovn/)
- [Mon retour sur la traduction d'un site WordPress avec le SaaS WOVN (Qiita, en japonais)](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [À la découverte du service de traduction multilingue WOVN (PLAY DEVELOPERS BLOG, en japonais)](https://developers.play.jp/entry/2024/04/12/172605)
- [WOVN lance sa nouvelle fonction « méthode Proxy » (PR TIMES, en japonais)](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Site de support de WOVN.io (en japonais)](https://support.wovn.io/hc/ja)
