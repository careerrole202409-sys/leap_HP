---
layout: hp-guide-post.njk
title: "Créer un site web en allemand : le guide complet (Impressum, RGPD, SEO)"
description: "Les points clés pour réussir en Allemagne, première économie de l'UE : obligation d'Impressum, RGPD, SEO propre à l'allemand et choix de design, expliqués en détail."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/de.svg
date: 2026-06-09
topic: multilingual
topic_label: Multilinguisme
locale: fr
tags: ['hp-guide']
author: Rédaction Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Équipe d'experts en développement international
---

## 0. Introduction

### Pourquoi l'absence de mentions légales fait perdre la confiance du marché allemand

« Nous avons créé un site en allemand, mais nous ne recevons aucune demande d'Allemagne », « Des entreprises allemandes ont pris le site en défiance » : ces cas ont une cause bien précise.

L'Allemagne est la première économie de l'UE et l'un des pays dont la réglementation sur la protection des données personnelles et des consommateurs est la plus stricte au monde. Il suffit qu'il manque les pages légalement obligatoires pour qu'une entreprise soit jugée **« peu fiable » et que des affaires soient refusées**, ce qui n'a rien d'exceptionnel.

Ce guide présente, avec des contenus concrets, les points clés juridiques, techniques, graphiques et culturels indispensables pour réussir sur le marché germanophone.

---

## 1. Comprendre l'environnement internet et les règles locales

### 1-1. Choisir l'orthographe : les différences de l'allemand dans la région DACH

Les principales régions où l'allemand est langue officielle sont **l'Allemagne, l'Autriche et la Suisse alémanique (la région dite DACH)**. Même au sein d'une seule langue, le vocabulaire, les expressions et l'orthographe varient selon la région.

- **Allemand standard (Hochdeutsch) :** La langue standard utilisée en Allemagne. C'est la forme de référence pour les documents professionnels et les sites web.
- **Allemand d'Autriche :** Le vocabulaire comporte de nombreuses expressions propres ; par exemple, « janvier » s'écrit « Januar » en Allemagne et « Jänner » en Autriche.
- **Allemand de Suisse :** La langue écrite est proche de celle de l'Allemagne, mais elle se caractérise par l'absence du « ß (Eszett) », remplacé par « ss » (par exemple « Straße » → « Strasse »).

**À noter :** L'allemand comporte des caractères spéciaux comme les trémas (ä, ö, ü) et l'Eszett (ß). Les remplacer par « ae, oe, ue, ss » est une habitude ancienne ; sur le web actuel, l'encodage UTF-8 permet de les afficher correctement. Vérifiez toujours le paramètre `<meta charset="UTF-8">` du HTML.

### 1-2. Mentions légales obligatoires : l'obligation de publier un Impressum

Lorsqu'un site web est publié à des fins commerciales en Allemagne, la loi (loi sur les services numériques : article 5 de la DDG ; état en novembre 2026) impose d'installer une page d'informations sur l'exploitant appelée **« Impressum »**. Les entreprises japonaises qui publient un site à destination de l'Allemagne doivent elles aussi satisfaire à cette exigence.

Ce qu'il ne faut pas faire

- Ne pas mettre en place de page Impressum (en Allemagne, elle doit être accessible en un clic depuis chaque page)
- Omettre les coordonnées, qui comprennent le nom de l'entreprise, le nom du représentant, l'adresse et l'adresse e-mail (ce sont des mentions obligatoires ; état en novembre 2026)
- La rédiger uniquement en japonais (l'Impressum doit être rédigé dans la même langue que le site, c'est-à-dire en allemand)

Les mentions obligatoires de l'Impressum sont les suivantes : la dénomination officielle de l'entreprise, le nom et l'adresse du représentant (numéro de rue compris), les coordonnées dont l'adresse e-mail et, pour une personne morale, le numéro d'immatriculation et les informations sur l'autorité compétente. Une entreprise japonaise peut indiquer son adresse et ses coordonnées au Japon, mais la rédaction en allemand reste le principe.

### 1-3. Droit et licences : RGPD, TDDDG et traitement strict des cookies

En vertu du RGPD (Règlement général sur la protection des données) et du TDDDG (loi allemande sur la protection des données dans les télécommunications et les services numériques), l'Allemagne applique l'une des réglementations les plus strictes au monde en matière de **consentement aux cookies (Cookie Consent)**.

Les cookies non essentiels (y compris les cookies de suivi comme Google Analytics) **ne peuvent pas être déposés avant que l'utilisateur ait donné son consentement actif (opt-in)**. Les méthodes du type « poursuivre la navigation vaut consentement » ou cases cochées à l'avance sont invalides.

**Mesure à prendre :** Mettez en place un outil de gestion du consentement aux cookies conforme au RGPD et au TDDDG, tel que Cookiebot, Usercentrics ou Borlabs Cookie. La bannière doit comporter, à côté du bouton « Tout accepter », un bouton « Tout refuser » aussi visible. En cas d'infraction, l'amende peut atteindre 300 000 euros pour une violation du TDDDG et, dans certains cas, 20 millions d'euros pour une violation du RGPD.

---

## 2. Contenus et SEO appréciés sur le marché local

### 2-1. Produire des contenus localisés : compétence et fiabilité sont au cœur de l'évaluation

Les utilisateurs professionnels allemands attendent beaucoup d'un site web en matière de Kompetenz (compétence) et de Seriosität (sérieux). Des contenus fondés sur des faits, des chiffres et des qualifications concrets sont mieux appréciés qu'un discours émotionnel.

- **Détailler les spécifications techniques :** Les spécifications des produits et services doivent être présentées de façon concrète, avec des valeurs chiffrées et des noms de normes, en évitant les formulations vagues.
- **Indiquer les certifications et qualifications :** Affichez à un endroit visible les certifications que vous détenez, comme la certification ISO, le marquage CE ou la conformité aux normes DIN. Les entreprises allemandes y accordent de l'importance.
- **Présenter des réalisations et des cas d'usage :** Montrer des réalisations objectives, avec des chiffres et des noms d'entreprises (« adopté par l'entreprise X », « X installations réalisées »), renforce directement la confiance.

### 2-2. Optimisation pour les moteurs de recherche (SEO) : gérer les mots composés propres à l'allemand

Dans l'espace germanophone aussi, la part de marché de Google est écrasante, d'environ 90 %, mais une optimisation SEO propre à l'allemand est nécessaire.

- **Tenir compte des mots composés (Komposita) :** En allemand, les mots composés, qui soudent plusieurs mots en un seul, sont courants (par exemple « Qualitätsmanagementsystem » = système de management de la qualité). Si vous séparez les mots selon la logique d'autres langues, vous ne serez pas trouvé dans les recherches. Il faut étudier à l'avance les mots-clés que les locuteurs natifs recherchent réellement.
- **Configurer les balises hreflang :** Si vous déployez des versions distinctes pour l'Allemagne (de-DE ; état en novembre 2026), l'Autriche (de-AT) et la Suisse (de-CH), configurez correctement les balises hreflang afin que Google reconnaisse la page appropriée.
- **Privilégier les contenus longs et détaillés :** Les utilisateurs allemands ont tendance à apprécier les articles comparatifs et les contenus d'explication détaillés. Un contenu spécialisé et riche est aussi plus favorable au SEO que de courtes pages peu fournies.

### 2-3. Mots longs et domaine : largeur des boutons et choix du domaine .de

L'allemand a la particularité d'avoir **des mots qui s'allongent facilement** par rapport aux autres langues. Cela influe directement sur la compatibilité avec le design web.

Par exemple, l'anglais « Contact Us » (10 caractères) devient en allemand « Kontaktieren Sie uns » (20 caractères). La largeur des menus de navigation, des boutons et des champs de texte doit être conçue avec une mise en page laissant de la marge pour le nombre de caractères de l'allemand. En CSS, ne vous contentez pas de `overflow: hidden` ; envisagez d'utiliser les propriétés `word-break` et `hyphens: auto`.

Quant au domaine, l'obtention d'un `.de` (domaine national de l'Allemagne) est avantageuse à la fois pour le SEO et pour la confiance, mais un `.com` convient aussi. Les domaines `.de` sont gérés par le DENIC (l'organisme de gestion des domaines en Allemagne) et peuvent aussi être obtenus par des particuliers.

---

## 3. Design et polices d'un site en allemand : les bons choix

### 3-1. L'impression que donnent les couleurs et leur sens culturel : les bonnes couleurs en Allemagne

Pour le design web allemand, on apprécie un style qui privilégie la beauté fonctionnelle, la clarté et la densité d'information. Pour les couleurs aussi, il faut en comprendre le sens culturel.

- **Bleu (Blue) :** Couleur symbolisant la confiance, la stabilité et la compétence, c'est la plus utilisée sur les sites professionnels. Des entreprises emblématiques de l'Allemagne comme BMW et Bosch adoptent elles aussi des couleurs de marque dans les tons bleus.
- **Noir et blanc (Black & White) :** Ils donnent une impression minimaliste et haut de gamme. C'est une combinaison fréquente sur les sites de marque de produits de luxe et d'instruments de précision.
- **Vert (Green) :** En Allemagne, où la conscience de la « Nachhaltigkeit » (durabilité) est forte, le vert est apprécié des marques liées à l'environnement, à l'écologie et à l'agriculture biologique. Il est efficace pour affirmer un souci de l'environnement.
- **Rouge (Red) :** Il est efficace pour attirer l'attention, par exemple pour les soldes ou les avertissements, mais n'a pas un sens aussi positif qu'au Japon ou en Chine. Évitez d'en abuser.

### 3-2. Polices et tailles de caractères recommandées : caractères spéciaux et problème de Google Fonts

Pour choisir une police web, il faut retenir une police qui affiche correctement les caractères spéciaux propres à l'allemand (ä, ö, ü, ß). La plupart des polices web modernes les prennent en charge, mais **avec des polices personnalisées maison ou d'anciens fichiers de polices, des caractères illisibles peuvent apparaître.**

Voici un exemple de déclaration de polices fiable pour un site web en allemand.

```
font-family: "Arial", "Helvetica Neue", "Roboto", sans-serif;
```

Par ailleurs, Google Fonts **demande de la prudence** du point de vue du RGPD. Si les polices sont chargées directement depuis les serveurs de Google, l'adresse IP de l'utilisateur est transmise à Google ; il existe donc en Allemagne une décision de justice y voyant une atteinte à la vie privée (jugement du tribunal régional de Munich de 2022). Comme mesure, il est recommandé de télécharger les fichiers de Google Fonts sur votre propre serveur et de les servir à partir de là (auto-hébergement), ou d'utiliser des polices système équivalentes.

### 3-3. Mise en page et densité d'information : le style allemand centré sur l'information

Les internautes allemands apprécient **les mises en page riches en information et bien organisées**. Ils ont tendance à valoriser la qualité et l'exhaustivité du contenu plus que le design.

Plutôt qu'un design qui privilégie l'impact visuel, une structure centrée sur le texte, qui permet de bien lire l'information, est de rigueur. De plus, l'usage du mobile est élevé en Allemagne (en 2024, le taux d'équipement en smartphones était d'environ 85 %), et le design adaptatif (responsive) est donc indispensable. La vitesse d'affichage des pages influe aussi fortement sur le SEO et le taux de rebond ; optimisez donc rigoureusement les images et réduisez les scripts inutiles. Ajouter `overflow-wrap: break-word` dans le CSS, afin que les mots longs de l'allemand ne débordent pas sans retour à la ligne sur mobile, est aussi un point important en pratique.

---

## 4. Contact et utilisation des réseaux sociaux

### 4-1. Canaux qui mènent à la conversion : e-mail, téléphone et Xing

Les utilisateurs professionnels allemands ont tendance à **préférer le formulaire e-mail ou le téléphone** comme moyen de contact. Les messageries comme LINE ou WeChat ne sont pas répandues, et les échanges professionnels se font surtout par e-mail.

- **Formulaire e-mail :** Il est indispensable. Placez près du formulaire un lien vers une politique de confidentialité (Datenschutzerklärung) conforme au RGPD, qui explique le traitement des données personnelles collectées. Il est recommandé de prévoir, près du bouton d'envoi, une case à cocher « J'accepte la politique de protection des données ».
- **Afficher le numéro de téléphone :** Les entreprises allemandes préfèrent parfois vérifier les choses par téléphone. Indiquer un numéro qui mène directement à la personne responsable fait monter le taux de conversion.
- **Utiliser Xing :** Dans l'espace germanophone, Xing est un réseau social professionnel répandu ; placer un lien vers la page entreprise renforce la fiabilité en B2B (LinkedIn est également répandu).

### 4-2. Protection des données : politique de confidentialité permanente et demandes de suppression

En Allemagne, la conscience du « Datenschutz » (protection des données) est extrêmement élevée, et les utilisateurs sont sensibles à la manière dont les entreprises traitent leurs données. Placez dans le pied de page un lien permanent vers la politique de confidentialité (Datenschutzerklärung), afin qu'elle soit accessible depuis toutes les pages du site.

En outre, en vertu du RGPD, les utilisateurs ont **le droit d'exiger la suppression de leurs données (droit à l'oubli)**. Il faut mettre en place un dispositif permettant de recevoir cette demande par le formulaire de contact ou par e-mail, et l'indiquer expressément dans la politique de confidentialité. Lorsque la protection des données est insuffisante, il arrive que des concurrents allemands ou des associations de consommateurs adressent un avertissement (Abmahnung) ; il est donc recommandé de s'y préparer dès le départ.

---

## Comment adapter un site en allemand à la vente à l'étranger et au multilinguisme

Pour vendre à l'étranger avec un site en allemand, adaptez les pages et l'écran de commande aux règles de chaque pays (état en novembre 2026).

1. **Séparez les pages communes et les pages par pays** : en hreflang, utilisez `de` pour la page commune en allemand, et `de-DE`, `de-AT` et `de-CH` pour les pages par pays.
2. **Choisissez le mode d'expédition vers l'Allemagne** : depuis le 9 novembre 2026, Japan Post n'accepte plus les envois postaux B2C (vente en ligne) à destination de l'Allemagne. Envisagez le service de messagerie internationale UGX, par exemple. Pour les achats à distance de 150 euros ou moins, 3 euros de droits de douane sont perçus par type de contenu et, depuis novembre, 2 euros de frais de traitement (UHF) s'y ajoutent.
3. **Affichez les prix en montant total** : l'ordonnance sur l'indication des prix exige d'afficher le montant total, TVA (taux normal de 19 %) et autres éléments inclus, ainsi que les frais d'expédition qui s'y ajoutent (lorsqu'ils peuvent être calculés à l'avance). Pour 150 euros ou moins, la TVA peut aussi être perçue à la vente puis reversée via le régime IOSS.
4. **Enregistrez les emballages** : une entreprise sans établissement en Allemagne qui vend directement aux utilisateurs finaux doit s'enregistrer elle-même dans le registre « LUCID » et désigner un mandataire (obligatoire depuis le 12 août 2026). Selon l'emballage, l'adhésion à un système de reprise est aussi nécessaire.
5. **Choisissez les moyens de paiement** : selon l'enquête 2026 de l'EHI, 28,7 % des ventes en ligne ont été réglées par PayPal, 26,1 % par achat sur facture et 13,7 % par carte.
6. **Indiquez les conditions de retour** : en cas de rétractation, le remboursement, frais d'expédition standard compris, a lieu en principe dans un délai de 14 jours. Les frais de retour sont à la charge de l'acheteur s'il en a été informé à l'avance.
7. **Traitez la Suisse à part** : les droits de douane, la TVA et les frais de dédouanement du transporteur sont facturés ensemble au destinataire.

Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, prend en charge l'Allemagne dans son e-commerce transfrontalier, mais l'Autriche et la Suisse ne figurent pas parmi les pays pris en charge. Le paiement se fait par carte de crédit (Visa et Mastercard).

---

## FAQ

**Q. Un site qui vend à des consommateurs allemands doit-il comporter un bouton de rétractation du contrat ?**

A. Oui, pour un site qui conclut sur son interface en ligne des contrats à distance assortis d'un droit de rétractation. L'article 356a du Code civil allemand prévoit qu'une fonction de rétractation clairement intitulée « Vertrag widerrufen » (se rétracter du contrat) ou de manière similaire soit placée à un endroit bien visible et utilisable à tout moment pendant le délai de rétractation. Le délai de rétractation est en principe de 14 jours. Lorsque le consommateur appuie sur un bouton de confirmation tel que « Widerruf bestätigen » (confirmer la rétractation), vous devez lui envoyer sans délai, par e-mail ou sous une autre forme qu'il peut conserver, une confirmation indiquant le contenu de sa demande ainsi que la date et l'heure de réception. Certains contrats, comme ceux portant sur des produits sur mesure ou périssables, ne comportent pas de droit de rétractation ; faites donc vérifier par un spécialiste si vos produits sont concernés (état en novembre 2026).

---

## 5. Synthèse et enseignements

### Liste de contrôle pour réussir un site web en allemand

- Avez-vous rédigé l'Impressum (page d'informations sur l'exploitant) en allemand et l'avez-vous placé de façon à ce qu'il soit accessible en un clic depuis toutes les pages ?
- Avez-vous mis en place une bannière de consentement aux cookies conforme au RGPD et au TDDDG, avec un bouton « Refuser » aussi visible que le bouton « Accepter » ?
- Avez-vous basculé Google Fonts en auto-hébergement ou opté pour des polices système ?
- Avez-vous réglé l'encodage du HTML sur UTF-8 afin que les caractères spéciaux de l'allemand (ä, ö, ü, ß) s'affichent correctement ?
- Avez-vous vérifié les réglages de retour à la ligne du CSS afin que les mots longs de l'allemand ne cassent pas la mise en page sur mobile ?

Pour tout gérer en interne, il faut des connaissances spécialisées à la fois juridiques et techniques.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Versions localisées de vos pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Modification du tableau des conditions du courrier international (4 novembre 2026) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/information/2026/1104_01.html)
- [Informations par pays et région (tableau des conditions du courrier international) : Allemagne - Japan Post](https://www.post.japanpost.jp/cgi-kokusai/country.php?cid=6)
- [(Complément 5) Avis sur la suppression de l'exonération de l'UE pour les envois de 150 euros ou moins, etc. (30 octobre 2026) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/information/2026/1030_01.html)
- [Ordonnance sur l'indication des prix (PAngV), § 2 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__2.html)
- [Ordonnance sur l'indication des prix (PAngV), § 3 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__3.html)
- [Ordonnance sur l'indication des prix (PAngV), § 6 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/pangv_2022/__6.html)
- [Régime douanier | Allemagne - JETRO (Organisation japonaise du commerce extérieur)](https://www.jetro.go.jp/world/europe/de/trade_03.html)
- [Loi d'application de la loi sur les emballages (VerpackDG), § 5 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__5.html)
- [Loi d'application de la loi sur les emballages (VerpackDG), § 6 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__6.html)
- [Loi d'application de la loi sur les emballages (VerpackDG), § 7 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/verpackdg/__7.html)
- [At a glance: appointing an authorised representative - Zentrale Stelle Verpackungsregister](https://www.verpackungsregister.org/en/ppwr/authorised-representative)
- [Smartphone statt Portemonnaie: Mobile Payment boomt (en allemand) - EHI Retail Institute](https://www.ehi.org/presse/smartphone-statt-portemonnaie-mobile-payment-boomt/)
- [General information on online shopping, mail and courier consignments - Office fédéral suisse de la douane et de la sécurité des frontières](https://www.bazg.admin.ch/en/online-purchases-mail-consignement-informations)
- [Code civil allemand (BGB), § 312g (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__312g.html)
- [Code civil allemand (BGB), § 355 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__355.html)
- [Code civil allemand (BGB), § 356a (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__356a.html)
- [Code civil allemand (BGB), § 357 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/bgb/__357.html)
- [Loi sur les services numériques (DDG), § 5 (en allemand) - Gesetze im Internet](https://www.gesetze-im-internet.de/ddg/__5.html)
