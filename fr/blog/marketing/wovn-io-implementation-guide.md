---
layout: blog-post.njk
title: "Mettre en place WOVN.io : comparatif des méthodes script, bibliothèque et proxy"
description: Comparatif des trois méthodes de mise en place de WOVN.io (script, bibliothèque, proxy), conseils pour choisir selon votre environnement et finitions à prévoir après l'installation pour garantir la qualité des traductions.
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80
date: 2026-05-15
topic: marketing
locale: fr
tags:
  - blog
  - Marketing
  - Sites web multilingues
  - SaaS
  - Expansion à l'international
  - Développement web
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en développement international
---

## En bref : WOVN.io se met en place de trois façons, à choisir selon l'objectif et l'environnement serveur

Lorsqu'on veut rendre un site web multilingue avec WOVN.io, la première question est de savoir quelle méthode de mise en place utiliser. WOVN.io en propose trois : la « méthode script », la « méthode bibliothèque » (la méthode par extension pour WordPress) et la « méthode proxy ». Chacune convient à des environnements et à des objectifs différents, avec des avantages et des inconvénients bien distincts. Un mauvais choix peut obliger à refaire une grande partie du travail plus tard. Cet article présente les trois méthodes côte à côte et détaille aussi les finitions après la mise en place : exclusions de traduction, enregistrement d'un glossaire et vérification dans un environnement de test. Il s'adresse aussi bien aux ingénieurs qu'aux responsables web en interne et aux personnes qui pilotent l'expansion à l'international.

## À vérifier avant la mise en place de WOVN : les prérequis pour choisir entre les trois méthodes

Avant de lancer la mise en place de WOVN.io, il faut clarifier trois points concernant votre site.

Premier point : l'environnement serveur et le langage de développement. La méthode bibliothèque fonctionne en installant la bibliothèque WOVN sur le serveur ; votre site doit donc utiliser un langage pris en charge (PHP, Java, Ruby, C#, etc.). Si vous n'avez pas le droit d'installer quoi que ce soit sur le serveur, ou si vous utilisez un langage non pris en charge, la méthode bibliothèque n'est pas envisageable.

Deuxième point : avez-vous besoin de SEO à l'international ? Si vous voulez que les pages traduites soient indexées par les moteurs de recherche, c'est-à-dire que les internautes qui cherchent en anglais ou en chinois voient vos pages multilingues, la méthode script ne convient pas. Il faut choisir la méthode bibliothèque ou la méthode proxy.

Troisième point : le CMS. Si votre site tourne sous WordPress, une méthode par extension dédiée existe. Il suffit d'installer l'extension WOVN depuis l'interface d'administration pour bénéficier du même support SEO que la méthode bibliothèque, avec un effort de mise en place bien moindre.

Une fois ces trois points clarifiés, consultez le détail de chaque méthode ci-dessous.

## Méthode script : la mise en place la plus rapide, avec une seule ligne de HTML

### Principe et déroulement

La méthode script consiste à insérer une ligne de JavaScript fournie par WOVN.io dans la balise \<head\> du site pour le rendre multilingue. Le code se présente ainsi :

`<script src="//j.wovn.io/1" data-wovnio="key=YOUR_TOKEN" async></script>`

Le déroulement est le suivant : lorsqu'un internaute ouvre la page, le navigateur charge ce script et demande les données de traduction au serveur de WOVN.io. Le serveur récupère le texte de la page, le traduit, et le résultat s'affiche dans le navigateur selon la langue de l'internaute. Comme la traduction est exécutée dynamiquement par JavaScript après le chargement de la page, la page dans la langue d'origine peut apparaître brièvement (effet de « scintillement »).

### Avantages

Le principal avantage est la simplicité de mise en place. Il suffit d'ajouter une ligne de balise au HTML, ce qui demande très peu de temps d'ingénierie. Tout site où l'on peut insérer une balise est généralement compatible, quel que soit le CMS. Le blog officiel de WOVN.io évoque une mise en place en environ cinq minutes : c'est le premier choix lorsque la rapidité prime.

### Inconvénients

Le gros inconvénient est l'absence de prise en charge du SEO à l'international. Avec la méthode script, l'URL est la même avant et après la traduction ; les moteurs de recherche ne perçoivent donc pas l'existence des pages traduites. De plus, comme la traduction est effectuée dynamiquement par JavaScript, certains robots d'exploration risquent de ne pas indexer correctement le contenu traduit. Elle ne convient pas si l'objectif est de faire apparaître votre site auprès des internautes qui cherchent en anglais.

**La méthode script convient dans les cas suivants :**
tester rapidement le multilinguisme, sites qui n'ont pas besoin de trafic de recherche comme les intranets ou les services réservés aux membres, et cas où le but est simplement de changer la langue d'affichage pour les visiteurs, par exemple pour accueillir des touristes étrangers.

## Méthode bibliothèque : SEO à l'international et affichage de traductions de qualité

### Principe et déroulement

La méthode bibliothèque consiste à installer sur le serveur web la bibliothèque que WOVN.io fournit pour chaque langage de développement. Les langages pris en charge sont au nombre de cinq : PHP, Java, Ruby, C# et l'extension WordPress.

Le fonctionnement est le suivant. Lorsqu'un internaute accède à l'URL traduite, la bibliothèque WOVN s'exécute d'abord sur le serveur et récupère le HTML de la page correspondante. Elle envoie ensuite ce HTML au serveur de WOVN.io pour obtenir les données de traduction, puis renvoie le HTML traduit au navigateur. Contrairement à la méthode script, la page traduite est traitée côté serveur : il n'y a donc pas de scintillement.

Pour les URL des pages traduites, trois formats sont proposés. Le « format par chemin » place le code de langue dans le chemin, par exemple https://example.com/en/page. Le « format par sous-domaine » utilise un sous-domaine par langue, par exemple https://en.example.com/page. Le « format par paramètre » indique la langue au moyen d'un paramètre, par exemple https://example.com/page?wovn=en.

### Comment fonctionne le support SEO

Avec la méthode bibliothèque, les attributs hreflang et lang sont ajoutés automatiquement au HTML. L'attribut hreflang indique aux moteurs de recherche qu'une page est, par exemple, la version anglaise, afin que des moteurs comme Google affichent la page dans la langue appropriée. Les internautes qui cherchent en anglais, en chinois, en coréen ou dans d'autres langues arrivent ainsi directement sur la page dans leur langue. Lorsque l'entreprise TAM a adopté la méthode bibliothèque de WOVN.io (PHP, format par chemin), elle a cité comme critère décisif la possibilité de faire du SEO avec des pages traduites référencées par les moteurs de recherche.

### Inconvénients

La limite de la méthode bibliothèque est sa dépendance à l'environnement serveur. Si le site utilise un langage ou un framework que la bibliothèque WOVN.io ne prend pas en charge, la mise en place est tout simplement impossible. Une installation sur le serveur étant nécessaire, le coût de mise en place est aussi plus élevé qu'avec la méthode script.

**La méthode bibliothèque convient dans les cas suivants :**
sites d'entreprise, boutiques en ligne et pages produits qui ont besoin de SEO à l'international, sites utilisant des langages pris en charge comme PHP, Java ou Ruby, et cas où la qualité d'affichage des traductions compte.

## Méthode par extension (pour WordPress) : le choix évident pour les utilisateurs de CMS

Si votre site tourne sous WordPress, WOVN propose une extension WordPress dédiée. La méthode par extension fonctionne comme la méthode bibliothèque, mais l'installation se fait depuis l'interface d'administration de WordPress ; il n'est donc pas nécessaire d'installer quoi que ce soit directement sur le serveur.

La procédure est simple. Dans l'interface d'administration de WordPress, recherchez « WOVN.io » dans « Ajouter une extension », puis installez-la et activez-la. Dans l'écran de réglages de l'extension, saisissez ensuite le jeton émis depuis l'interface d'administration de WOVN et indiquez les langues à traduire. La méthode par extension ajoute elle aussi automatiquement les attributs hreflang ; le SEO à l'international est donc possible.

Un point d'attention : avec la méthode par extension WordPress, seuls les « articles et pages fixes gérés dans WordPress » peuvent être traduits. Pour traduire des pages situées en dehors de WordPress (pages spéciales ou contenus gérés dans un autre CMS), il faut recourir en parallèle à la méthode bibliothèque avec WOVN.php.

## Méthode proxy : une troisième option compatible SEO quel que soit l'environnement

### Principe et contexte

La méthode proxy est une méthode relativement récente, lancée par Wovn Technologies en avril 2022. En plaçant le « WOVN Proxy » sur le chemin de communication des requêtes HTTP que les internautes envoient à votre site, elle permet de le rendre multilingue sans installer de bibliothèque sur le serveur web.

Elle a été ajoutée pour les entreprises qui souhaitaient utiliser la méthode bibliothèque mais dont l'environnement serveur n'était pas compatible. La méthode script n'est pas compatible SEO et la méthode bibliothèque dépend de l'environnement ; la méthode proxy a été conçue comme troisième option pour combler ces deux lacunes.

### Avantages et inconvénients

Le principal avantage de la méthode proxy est de permettre un multilinguisme compatible SEO quel que soit l'environnement serveur. Comme rien ne doit être installé sur le serveur web, elle peut être adoptée même par les sites qui ne remplissent pas les conditions de la méthode bibliothèque. Elle est aussi facilement réversible : il suffit de supprimer le réglage du proxy pour revenir à l'état initial.

Côté inconvénients, si la plateforme de WOVN rencontre une panne, l'affichage du site peut être affecté. Le trafic passant par le proxy, il faut également tenir compte de l'effet sur la vitesse de réponse.

**La méthode proxy convient dans les cas suivants :**
environnements serveur qui ne remplissent pas les conditions de la méthode bibliothèque, cas où le SEO est nécessaire mais où l'installation directe sur le serveur est difficile, et cas où la facilité de retour en arrière après la mise en place est importante.

## Réglages indispensables après la mise en place : exclusions, glossaire et environnement de test

Une fois la méthode choisie et intégrée au site, il reste des finitions pour garantir la qualité.

### Réglage des exclusions de traduction (réglage d'ignorance de l'extraction des traductions)

Les textes qui ne doivent pas être traduits, comme les noms de marque, de personnes, de produits et d'entreprises, sont définis comme « exclusions de traduction ». Lors de la mise en place de WOVN.io, TAM a elle aussi indiqué que sa toute première action avait été de paramétrer les noms de personnes et de marques ainsi que les noms de produits pour qu'ils ne soient pas traduits (avec le réglage d'ignorance de l'extraction des traductions). Si cette étape est négligée, le nom d'une entreprise peut être transformé en une suite de caractères incompréhensible. Dans l'interface d'administration, on peut définir l'exclusion en indiquant le texte ou la classe HTML concernée.

### Enregistrement d'un glossaire

Enregistrer dans le « glossaire » les traductions des termes techniques, des termes du secteur et des noms de produits fréquemment utilisés améliore la précision de la traduction automatique. Les expressions du glossaire sont appliquées en priorité avant le traitement par le moteur de traduction automatique, ce qui aide à maintenir une qualité de traduction cohérente.

### Vérification dans un environnement de test

Avant d'appliquer les changements en production, il est important de vérifier l'apparence des pages dans un environnement de préproduction à l'aide de la fonction d'éditeur en direct. Repérez et corrigez à l'avance les endroits où la mise en page se dégrade parce que le texte traduit est plus long, le texte contenu dans des images qui reste non traduit (il faut alors remplacer l'image) et les contenus dynamiques qui ne sont pas traduits. Vous éviterez ainsi les problèmes après le lancement.

## FAQ

**Q. J'ai installé la méthode script, mais je souhaite finalement faire du SEO. Le changement est-il compliqué ?**

A. Le passage de la méthode script à la méthode bibliothèque ou proxy est possible, mais il demande un certain travail. Pour passer à la méthode bibliothèque, il faut installer sur le serveur la bibliothèque WOVN correspondant à votre langage de développement et ajouter la configuration du routage des URL. La méthode proxy n'exige pas d'installation directe sur le serveur, mais il faut configurer la communication via le proxy. Si, dès le choix initial, vous pensez que le SEO pourrait devenir nécessaire plus tard, il est recommandé d'adopter dès le départ la méthode bibliothèque ou la méthode proxy.

**Q. Peut-on utiliser WOVN.io avec un CMS autre que WordPress ?**

A. Oui. WordPress dispose d'une voie dédiée, la méthode par extension, et avec les autres CMS la méthode script fonctionne sur la plupart des sites. Tout CMS qui permet d'insérer une balise peut l'utiliser, quel que soit son type. En revanche, pour utiliser la méthode bibliothèque compatible SEO, le CMS doit fonctionner avec PHP, Java, Ruby ou C#. Le plus sûr est de communiquer l'environnement serveur de votre CMS à l'interlocuteur WOVN et de lui demander la méthode la plus adaptée.

**Q. Combien de temps et de travail la mise en place de WOVN.io demande-t-elle ?**

A. Avec la méthode script, le travail technique ne prend que quelques minutes, puisqu'il suffit d'ajouter une ligne de balise au HTML. En incluant les finitions comme les exclusions de traduction, l'enregistrement du glossaire et la vérification de l'affichage, un site d'entreprise classique demande de quelques jours à environ une semaine. La méthode bibliothèque ajoute l'installation et la configuration sur le serveur ; selon la taille et l'environnement du site, cela peut prendre de deux semaines à un mois environ. WOVN.io met à disposition un interlocuteur dédié de la planification au lancement et, selon l'entreprise, de nombreux projets sont lancés en trois mois environ. Il est important de prévoir un calendrier réaliste en fonction des ressources d'ingénierie internes et des priorités.

## Synthèse et enseignements

Les trois méthodes de WOVN.io se résument ainsi : « méthode script = la plus rapide, sans SEO », « méthode bibliothèque = compatible SEO, dépendante de l'environnement » et « méthode proxy = compatible SEO, indépendante de l'environnement ». Les utilisateurs de WordPress disposent en plus de la méthode par extension, efficace.

Quelle que soit la méthode retenue, les exclusions de traduction, l'enregistrement du glossaire et la vérification de l'affichage après la mise en place déterminent la qualité du résultat. WOVN.io soutient ces finitions grâce à son éditeur en direct, son interface d'administration et son support dédié, et il est conçu pour que la mise en place et l'exploitation puissent avancer même sans ingénieur en interne.

À noter que WOVN.io est un outil qui ajoute la traduction à un site existant. Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, adopte pour sa part une approche de localisation qui crée de nouvelles pages pour le marché local au lieu de traduire ; les deux approches vont donc dans des directions différentes. Si vous souhaitez concevoir votre présence web en partant des objectifs de marketing international et des arguments propres à chaque marché, vous pouvez jeter un œil à Leap.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Enquête sur le service de traduction multilingue WOVN - PLAY DEVELOPERS BLOG](https://developers.play.jp/entry/2024/04/12/172605)
- [Caractéristiques et fonctionnement de WOVN.io, l'outil qui génère automatiquement des sites multilingues - TAM UX/UI note](https://note.com/tamuxui/n/neae45b168310)
- [Qu'est-ce que WOVN.io ? Tarifs, fonctions et utilisation - IT Trend](https://it-trend.jp/website_translation_tool/13761)
- [Le fonctionnement de base du service de multilinguisation de sites web « WOVN.io » - Blog officiel de WOVN.io](https://wovn.io/ja/blog/web%E3%82%B5%E3%82%A4%E3%83%88%E5%A4%9A%E8%A8%80%E8%AA%9E%E5%8C%96%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%80%8Cwovn-io%E3%80%8D%E3%81%AE%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E4%BB%95%E7%B5%84%E3%81%BF/)
- [Aperçu du fonctionnement de la méthode script - Centre d'aide WOVN.io](https://support.wovn.io/hc/ja/articles/360038783252)
- [Méthode par extension WordPress - Centre d'aide WOVN.io](https://support.wovn.io/hc/ja/articles/360007899191)
- [WOVN lance sa nouvelle fonction « méthode Proxy » - PR TIMES](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Retour d'expérience : rendre un site WordPress multilingue avec le SaaS WOVN - Qiita](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Site officiel de WOVN.io (Centre d'aide)](https://support.wovn.io/hc/ja)
