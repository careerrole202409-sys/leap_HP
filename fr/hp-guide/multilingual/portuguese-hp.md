---
layout: hp-guide-post.njk
title: "Créer un site web en portugais : le guide complet des points d'attention"
description: "Comprendre les différences entre le Brésil (PT-BR) et le Portugal (PT-PT) et réussir sur le marché lusophone grâce à WhatsApp, à la LGPD et au paiement Pix : les points clés expliqués."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pt.svg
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

### L'échec dû à la confusion entre le portugais du Brésil et le portugais d'Europe

« Nous avons créé un site en portugais, mais il ne parle pas du tout aux utilisateurs locaux » : le cas est loin d'être rare.

La raison principale tient à la **confusion entre le portugais du Brésil (PT-BR) et le portugais d'Europe (PT-PT)** et, surtout sur le marché brésilien, à une **mauvaise compréhension de la culture des réseaux sociaux et du style de communication**. Même s'il s'agit du même « portugais », le Brésil et le Portugal diffèrent largement par le vocabulaire, l'orthographe, la grammaire et le comportement des utilisateurs, et un site mal adapté perd en un instant la confiance des internautes.

Ce guide présente de façon exhaustive les points techniques, de design et culturels indispensables pour réussir sur le marché lusophone.

---

## 1. Comprendre l'environnement internet et les règles locales

### 1-1. Choix de la variante : portugais du Brésil (PT-BR) ou portugais d'Europe (PT-PT)

Le portugais est parlé par environ 260 millions de personnes dans le monde. Selon les principales zones où il est parlé, on distingue le **« portugais du Brésil (Português do Brasil / PT-BR) »** et le **« portugais d'Europe (Português Europeu / PT-PT) »**. L'écart n'est pas aussi grand qu'entre le japonais et le chinois, mais si l'on vise mal sa cible, le texte donne l'impression d'une langue étrangère.

- **Portugais du Brésil (PT-BR) :** de loin le plus de locuteurs (environ 220 millions), avec une préférence pour des expressions décontractées et chaleureuses. Pour la deuxième personne, « você » est d'usage courant, et l'orthographe diffère aussi en partie de celle du Portugal (par exemple « fato », qui s'écrit « facto » en PT-PT).
- **Portugais d'Europe (PT-PT) :** utilisé non seulement au Portugal, mais aussi dans des pays africains comme le Mozambique, l'Angola et le Cap-Vert. Le style formel est apprécié, et « tu » est aussi largement employé. Il faut en outre se conformer à la réglementation numérique de l'UE (RGPD).

**À noter :** les outils de traduction automatique produisent souvent du portugais du Brésil, ce qui paraît particulièrement peu naturel sur un site destiné au Portugal. De plus, même pour le Brésil, le style attendu diffère fortement entre les secteurs formels (droit, finance, santé) et décontractés (e-commerce, restauration, divertissement). Faites toujours relire le texte par un locuteur natif.

### 1-2. Éviter les caractères illisibles : bien afficher les lettres accentuées

Le portugais utilise l'alphabet latin : il n'y a donc pas de problème de polices spéciales comme avec le japonais ou le chinois. En revanche, les **caractères accentués (caractères spéciaux)** propres au portugais ne s'affichent souvent pas correctement.

Voici les caractères spéciaux fréquents en portugais.

```
ã / õ (voyelles nasales), á / é / í / ó / ú (accent aigu), â / ê / ô (accent circonflexe), à (accent grave), ç (cédille)
```

La principale cause de caractères illisibles est l'**oubli de la déclaration de l'encodage** dans le fichier HTML. Veillez à écrire `<meta charset="UTF-8">` dans le `<head>` du HTML.

Réglez aussi correctement l'attribut `lang` selon la cible : `lang="pt-BR"` pour le Brésil et `lang="pt-PT"` pour le Portugal.

### 1-3. Droit et conformité : le RGPD pour le Portugal et la LGPD pour le Brésil

Le Portugal étant membre de l'UE, les sites destinés aux utilisateurs du Portugal (et de l'espace UE) sont légalement tenus de respecter le **« RGPD (Règlement général sur la protection des données) »**.

En cas d'infraction au RGPD, une amende pouvant atteindre 4 % du chiffre d'affaires annuel mondial ou 20 millions d'euros, le montant le plus élevé étant retenu, peut être infligée.

- **Bannière de consentement aux cookies :** il est obligatoire d'installer une bannière qui recueille explicitement le consentement des visiteurs à l'utilisation de cookies.
- **Politique de confidentialité :** il faut prévoir une page de politique de confidentialité indiquant le type de données collectées, leur finalité, leur durée de conservation et leur éventuelle transmission à des tiers.
- **Paramétrage de Google Analytics, etc. :** les outils d'analyse comme GA doivent être configurés conformément au RGPD (anonymisation de l'adresse IP, par exemple).

**À noter pour le Brésil :** le Brésil dispose lui aussi d'une loi équivalente au RGPD, la **« LGPD (Lei Geral de Proteção de Dados) »**. Si vous ciblez des utilisateurs brésiliens, une protection des données du même ordre est exigée.

---

## 2. Contenus et SEO appréciés sur le marché local

### 2-1. Créer des contenus localisés : de la convivialité au Brésil, du formalisme au Portugal

Les utilisateurs brésiliens attendent d'un site de la **convivialité, de la chaleur et une touche humaine**. Ils préfèrent un ton amical, comme si on leur parlait, à un site d'entreprise guindé. Les utilisateurs portugais, eux, tendent à préférer une expression plus sobre et formelle.

- **Pour le Brésil :** employez volontiers la première et la deuxième personne et mettez en avant le ton du « fait pour vous ». Des photos de l'équipe et des messages vidéo renforcent la confiance.
- **Pour le Portugal et l'UE :** privilégiez les indicateurs de confiance objectifs : références, certifications, récompenses. Indiquer clairement la politique de confidentialité et la sécurité est particulièrement efficace.
- **Dans les deux cas :** présenter clairement la « garantie », la « gestion des retours » et le « service d'assistance » abaisse le frein à l'achat ou à la souscription.

### 2-2. Optimisation pour les moteurs de recherche (SEO) : configurer hreflang pour pt-BR et pt-PT

Au Brésil comme au Portugal, **Google** détient une part de marché écrasante (plus de 95 % dans les deux cas). Les méthodes de SEO standard de Google sont donc efficaces, mais le portugais présente quelques particularités.

- **Différences régionales des mots-clés :** pour un même produit ou service, les mots-clés recherchés peuvent différer entre le Brésil et le Portugal (par exemple « celular » (Brésil) et « telemóvel » (Portugal), qui signifient « smartphone »). Il est important d'optimiser avec les mots-clés de la région visée.
- **Configurer l'attribut hreflang :** si vous séparez les pages pour le Brésil et pour le Portugal, `hreflang="pt-BR"` et `hreflang="pt-PT"` doivent être correctement définis, faute de quoi Google risque d'afficher les mauvaises pages dans chaque région.
- **SEO local :** pour les commerces physiques et les services locaux au Brésil, l'inscription au profil d'établissement Google est particulièrement efficace.

### 2-3. Réseaux sociaux : faire d'Instagram, WhatsApp et YouTube des points d'entrée

Le Brésil figure parmi les pays où l'usage des réseaux sociaux est le plus élevé au monde. **Instagram, WhatsApp et YouTube** en particulier y sont extrêmement répandus, et de nombreux utilisateurs entrent en contact par ces plateformes plutôt que par un site.

- **Instagram :** le Brésil est l'une des grandes puissances mondiales d'Instagram. Intégrer le fil Instagram au site ou relier Instagram et le site renforce la cohérence de la marque et l'engagement.
- **WhatsApp :** il est très utilisé dans le monde professionnel, et un bouton « Contactez-nous maintenant sur WhatsApp » améliore directement la conversion. La mise en place de réponses automatiques via l'API WhatsApp Business est également utile.
- **YouTube :** le Brésil affiche l'un des taux d'utilisation de YouTube les plus élevés au monde. Intégrer au site des vidéos de présentation de produits et des tutoriels permet d'espérer une baisse du taux de rebond et un temps de visite plus long.

---

## 3. Design et polices d'un site en portugais : les bons choix

### 3-1. L'impression que donnent les couleurs et leur sens culturel : les bonnes couleurs au Brésil et au Portugal

Les couleurs portent des messages culturels. Le Brésil et le Portugal les perçoivent de façon légèrement différente.

- **Vert et jaune (Green / Yellow) :** couleurs du drapeau brésilien, elles portent une forte identité nationale pour les Brésiliens. Elles sont efficaces pour les campagnes et fêtes destinées au Brésil (carnaval, fêtes de juin, etc.).
- **Bleu (Blue) :** apprécié au Brésil comme au Portugal en tant que symbole de confiance et de sincérité. Il convient particulièrement aux sites de la finance, de la santé et de la technologie.
- **Rouge (Red) :** symbole de passion et d'énergie, il est efficace pour les soldes et les boutons d'appel à l'action. Au Brésil, il peut toutefois évoquer des associations politiques (la couleur de certains partis) ; soyez attentif au contexte.
- **Violet (Purple) :** au Brésil, cette couleur est associée à la « tristesse et au deuil » ; mieux vaut éviter de l'utiliser abondamment hors du contexte funéraire.

### 3-2. Polices et tailles de caractères recommandées : réglages compatibles Latin Extended

Le portugais utilisant l'alphabet latin, il n'y a en principe pas de problème de polices spéciales comme avec le japonais ou le chinois. En revanche, comme il comporte des caractères accentués (ã, ç, ê, etc.), il faut vérifier que la police choisie prend bien en charge ces glyphes (formes des caractères).

La plupart des principales polices web prennent en charge les caractères spéciaux du portugais, mais, par précaution, il est plus sûr de choisir une police incluant le sous-ensemble **Latin Extended**.

```
font-family: "Inter", "Lato", "Open Sans", "Roboto", sans-serif;
```

Prenez comme référence la taille de **16px**, standard des écritures alphabétiques, et réglez l'interligne (line-height) du corps de texte entre 1,6 et 1,8 pour une mise en page agréable à lire.

### 3-3. Mise en page et densité d'information : l'éclat du Brésil et la sobriété du Portugal

Les tendances du design web brésilien favorisent les couleurs vives et les visuels audacieux. Ces dernières années, toutefois, elles subissent fortement l'influence des tendances mondiales, et un design moderne et épuré est lui aussi largement accepté.

- **Photos de personnes chaleureuses :** on apprécie les visuels inclusifs montrant des personnes d'origines et d'âges variés. Le Brésil est un pays multiethnique, et des photos favorisant un groupe en particulier peuvent nuire à l'image de la marque.
- **Boutons d'appel à l'action clairs :** les utilisateurs brésiliens sont très orientés vers l'action et réagissent plutôt bien aux boutons qui invitent à une action concrète, comme « Acheter maintenant », « Essayer gratuitement » ou « Demander conseil sur WhatsApp ».
- **Pour le Portugal :** on préfère un ton et un style plus sobres (un design simple et raffiné). Évitez les animations excessives et les couleurs criardes, et inspirez-vous du minimalisme européen.

---

## 4. Contact et utilisation des réseaux sociaux

### 4-1. Canaux qui mènent à la conversion : un parcours centré sur WhatsApp et les messages privés Instagram

Les utilisateurs brésiliens préfèrent nettement les **moyens de communication immédiats** au formulaire par e-mail. Avec un taux d'adoption proche de 100 %, WhatsApp est en particulier le canal le plus fiable pour les demandes professionnelles.

- **Bouton WhatsApp :** sur les sites brésiliens, un bouton flottant (affiché en permanence en bas à droite de l'écran) « Demander conseil sur WhatsApp » est presque la norme. Concevez-le pour que la discussion s'ouvre en un seul clic.
- **Lien avec les messages privés Instagram :** les utilisateurs brésiliens font aussi leurs demandes professionnelles par message privé Instagram. Relier le site au compte Instagram et prévoir un lien vers les messages privés est également efficace.
- **Pour le Portugal et l'UE :** le formulaire par e-mail et le formulaire de contact restent la norme. Il faut en revanche installer une case de consentement au traitement des données personnelles conforme au RGPD.

### 4-2. Optimiser pour les utilisateurs mobiles : réponse aux connexions lentes et moyens de paiement propres au Brésil

Au Brésil, l'usage d'internet sur mobile est très élevé et le smartphone est le principal appareil pour naviguer. Parmi les revenus faibles et moyens notamment, beaucoup d'utilisateurs n'ont pas d'ordinateur et n'utilisent internet que sur smartphone ; une conception « mobile first » est donc une condition absolue.

Par ailleurs, la qualité des connexions varie fortement d'une région à l'autre, et dans les zones rurales ainsi qu'au nord et au nord-est, de nombreux utilisateurs ont une connexion lente. Faites de la vitesse d'affichage votre priorité et tenez compte des points suivants.

- **Optimiser les Core Web Vitals :** maintenir de bons résultats sur les indicateurs CWV de Google (en novembre 2026 : LCP, INP et CLS) a aussi un effet direct sur le classement Google sur le marché brésilien.
- **Optimiser les images :** adoptez systématiquement le format WebP, le chargement différé (lazy loading) et des résolutions adaptées.
- **Prendre en charge les moyens de paiement (pour un site e-commerce) :** au Brésil, le système de paiement instantané « Pix » et le bordereau bancaire « Boleto » sont très répandus. Proposer des moyens de paiement autres que la carte bancaire a un effet direct sur le taux de conversion.

---

## Comment adapter un site en portugais à la vente à l'étranger et au multilinguisme

Pour adapter un site en portugais à la vente à l'étranger et au multilinguisme, séparez les pages pour le Brésil et pour le Portugal, et adaptez la rédaction, le paiement et la fiscalité à chaque pays (état en novembre 2026).

1. **Page générique** : Google recommande de prévoir aussi une URL générique pour les utilisateurs dont la région ne peut pas être déterminée (en hreflang, `pt`).
2. **Changement de langue** : écrivez-le en toutes lettres, par exemple « Português (Brasil) ». Le W3C indique que les drapeaux ne représentent pas une langue.
3. **Prix et largeur d'affichage** : affichez les prix en reais et en euros. Selon la CLDR (données de formats régionaux d'Unicode), ils s'écrivent « R$ 1.234,56 » et « 1234,56 € ». Les textes traduits sont souvent plus longs qu'en anglais ; prévoyez donc des boutons plus larges.
4. **Moyens de paiement** : avec un compte Stripe japonais, MB WAY du Portugal est utilisable, mais pas Pix ni Multibanco. Au Brésil, le paiement échelonné est aussi courant.
5. **Champs de saisie et conditions d'importation** : dans le champ d'adresse brésilien, prévoyez le CEP (code postal) et le bairro (quartier). Le CPF du destinataire (numéro de contribuable ; pour les étrangers qui n'en ont pas, le numéro de passeport) est obligatoire sur le bordereau d'expédition, et certains produits nécessitent une autorisation préalable.
6. **Fiscalité du Brésil** : l'impôt à l'importation jusqu'à 3 000 dollars américains correspond à 60 % de la somme du produit, de l'expédition et de l'assurance. Pour les sites certifiés par le programme Remessa Conforme de l'administration fiscale fédérale, il est de 0 % jusqu'à 50 dollars et, au-delà de 50 dollars, de 60 % moins 30 dollars. L'ICMS (taxe sur la circulation des marchandises et des services) s'applique également.
7. **Fiscalité du Portugal** : dans l'UE, pour les colis de 150 euros ou moins issus de la vente à distance aux particuliers, un droit de douane de 3 euros s'applique en principe par type d'article (produits relevant de la même classification tarifaire, par exemple), jusqu'au 1er juillet 2028. Depuis le 1er novembre, des frais de traitement de 2 euros par type d'article s'ajoutent aussi, quel que soit le montant. La taxe sur la valeur ajoutée s'applique également.

Leap, l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA, compte le Brésil parmi les principaux pays pris en charge, mais pas le Portugal. Les devises sont le dollar américain, l'euro et le yen japonais.

---

## FAQ

**Q. Un seul site en portugais permet-il de vendre à la fois au Brésil et au Portugal ?**

A. On peut vendre, mais nous recommandons de séparer les pages. Outre la formulation, la devise (reais et euros), les moyens de paiement et les informations fiscales diffèrent. Créez d'abord la page du pays principal, puis ajoutez pour l'autre pays une page adaptée en langue, en prix, en frais d'expédition et en informations fiscales.

---

## 5. Synthèse et enseignements

### Liste de contrôle pour réussir un site web en portugais

- Avez-vous distingué clairement si la cible est le « Brésil (PT-BR) » ou le « Portugal et l'UE (PT-PT) », et adapté le vocabulaire, le style et les expressions ?
- Avez-vous défini `charset="UTF-8"` dans le HTML, de sorte que les caractères spéciaux comme ã, ç et ê s'affichent correctement ?
- Avez-vous défini correctement l'attribut `hreflang` pour que Google distingue bien les pages destinées au Brésil et au Portugal ?
- Pour le site destiné au Portugal et à l'UE, avez-vous mis en place une bannière de consentement aux cookies et une politique de confidentialité conformes au RGPD (à la LGPD pour le Brésil) ?
- Pour le Brésil, avez-vous installé un bouton flottant WhatsApp et créé un parcours permettant une demande immédiate ?
- Le site est-il conçu en « mobile first » et assez léger pour s'afficher confortablement même avec une connexion lente ?

Pour tout gérer en interne, il faut de vastes connaissances spécialisées en langue, en culture et en réglementation.

Leap est l'outil de e-commerce transfrontalier qui confie l'acquisition de clients à l'IA. Il suffit de discuter avec lui pour créer une boutique en ligne multilingue et multidevise, puis piloter votre acquisition de clients à l'international, du SEO aux newsletters.

## Sources et références

- [Versions localisées de vos pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Indicating the language of a link destination - W3C (en anglais)](https://www.w3.org/International/questions/qa-link-lang)
- [CLDR numbers (portugais, Brésil) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt/numbers.json)
- [CLDR numbers (portugais, Portugal) - Unicode](https://github.com/unicode-org/cldr-json/blob/main/cldr-json/cldr-numbers-full/main/pt-PT/numbers.json)
- [Paiements par PIX - Documentation Stripe](https://docs.stripe.com/payments/pix?locale=ja-JP)
- [Paiements par Multibanco - Documentation Stripe](https://docs.stripe.com/payments/multibanco?locale=ja-JP)
- [Paiements par MB WAY - Documentation Stripe](https://docs.stripe.com/payments/mb-way?locale=ja-JP)
- [Aperçu et points d'attention du e-commerce transfrontalier au Brésil : exportation vers le Brésil - JETRO (en japonais)](https://www.jetro.go.jp/world/qa/SP-241201.html)
- [Quanto vou pagar de impostos? - Receita Federal (administration fiscale fédérale du Brésil, en portugais)](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/remessas-postal-e-expressa/preciso-pagar-impostos-nas-compras-internacionais/quanto-pagarei-de-imposto)
- [Fim da 'taxa das blusinhas' para compras até US$ 50 agora é lei - Câmara dos Deputados (Chambre des députés du Brésil, en portugais)](https://camara.leg.br/noticias/1304183-fim-da-taxa-das-blusinhas-para-compras-ate-us-50-agora-e-lei)
- [EU Customs Reform - European Commission (en anglais)](https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en)
- [Ensuring fairness and safety: €3 customs duty for low-value parcels - European Commission (en anglais)](https://commission.europa.eu/news-and-media/news/ensuring-fairness-and-safety-eur3-customs-duty-low-value-parcels-2026-06-29_en)
- [The temporary EUR 3 customs duty and the Union handling fee: Guidance for Member States and Trade - European Commission (PDF) (en anglais)](https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Customs%20Guidance%20on%20EUR%203%20customs%20duty.pdf)
- [Interaction to Next Paint becomes a Core Web Vital on March 12 - web.dev (en anglais)](https://web.dev/blog/inp-cwv-march-12)
