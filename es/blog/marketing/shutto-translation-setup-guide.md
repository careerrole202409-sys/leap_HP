---
layout: blog-post.njk
title: "Cómo implantar Shutto Translation, paso a paso: de la etiqueta JavaScript a la publicación"
description: Guía detallada para implantar Shutto Translation, la herramienta que permite traducir un sitio web a varios idiomas en tan solo 3 minutos. Cubre desde el registro de la cuenta y la colocación de la etiqueta JavaScript hasta los pasos según la plataforma (WordPress, Shopify y otras), las exclusiones de traducción y los puntos de revisión antes de publicar, con todo lo que necesitan ingenieros y responsables web.
thumbnail: https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-11
topic: marketing
locale: es
tags:
  - blog
  - multilingüe
  - Shutto Translation
  - creación de sitios web
  - localización
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios internacionales
---

## Resumen rápido: visión general de la implantación de Shutto Translation y cómo usar este artículo
Quiere que su sitio web esté disponible en varios idiomas, pero crear páginas traducidas desde cero cuesta demasiado tiempo y dinero. Para los responsables con este problema existe «Shutto Translation». Esta herramienta SaaS de traducción multilingüe, ofrecida por e-365 Inc. (antes e-Agency), permite que todo el sitio admita varios idiomas en unos 3 minutos con solo añadir una línea de JavaScript en la etiqueta head.
Este artículo está planteado como una guía de implementación que reúne en un solo lugar la información que necesitan ingenieros y responsables web para llevar a cabo la implantación. En concreto, explica por orden cinco puntos: 1. los tres pasos básicos, desde el registro de la cuenta hasta el registro de URL en el panel y la colocación de la etiqueta de implantación; 2. los pasos según el entorno: sitios estáticos, WordPress, Shopify, ColorMe Shop y futureshop; 3. cómo colocarla mediante Google Tag Manager y qué tener en cuenta; 4. las exclusiones de traducción para proteger datos personales y confidenciales; 5. los puntos de comprobación del funcionamiento antes de la publicación definitiva.
Tanto si está valorando implantar Shutto Translation como si ya ha contratado el servicio y se ha atascado al colocar la etiqueta, la guía está pensada para que llegue hasta la publicación siguiendo los pasos tal cual. Le invitamos a leerla hasta el final.

## Qué es Shutto Translation: conocimientos básicos antes de implantarlo
Shutto Translation es una herramienta que traduce todo el sitio web mediante traducción automática con IA con solo insertar una línea de JavaScript (la etiqueta de implantación) en la etiqueta head del HTML. Admite más de 100 idiomas, entre ellos inglés, chino (simplificado y tradicional), coreano, tailandés, vietnamita e indonesio, por lo que cubre casi todos los idiomas necesarios para el Sudeste Asiático, Asia Oriental y Estados Unidos.
La clave de su funcionamiento es el «método de etiqueta». Como solo requiere modificar mínimamente el código fuente del sitio existente, se puede aplicar de forma amplia, sin importar el tipo de CMS ni si el sitio es estático o dinámico. Blogs, tiendas online, sitios corporativos, sitios para socios, formularios: cualquier página que genere HTML puede traducirse.
Además de la traducción automática, ofrece la edición propia de las traducciones desde el panel, un diccionario para evitar errores de traducción en nombres propios y la personalización del diseño de la barra de cambio de idioma. Con la función de compatibilidad con buscadores del extranjero también se pueden generar automáticamente páginas estáticas para que las páginas traducidas se indexen en Google y otros buscadores fuera de Japón.
Los precios siguen la estructura de planes vigente desde la revisión de marzo de 2026: el plan de entrada cuesta desde 8.800 yenes al mes (impuestos incluidos; 100 páginas y 500.000 caracteres al mes). No hay cuota inicial y se ofrece una prueba gratuita de 30 días.

### Un ejemplo de implantación: NTT DATA Intramart
NTT DATA Intramart, proveedor de plataformas de TI para empresas, tradujo con Shutto Translation páginas de gran volumen, de más de un millón de caracteres, y redujo sus costes de traducción anteriores a aproximadamente una décima parte. Entre los motivos que citó para la decisión figuran «la alta precisión de la traducción», «un panel intuitivo», «un manejo que permite traducir por cuenta propia incluso a responsables con poca experiencia en TI» y «una buena relación calidad-precio». Se valora como una solución realista para traducir sitios de gran tamaño.

## Los tres pasos básicos: del registro de la cuenta a la etiqueta y la publicación
El proceso de implantación de Shutto Translation se resume en tres pasos. Si los sigue en este orden, evitará repetir trabajo innecesariamente.

### STEP 1: Registrar la cuenta y dar de alta las URL en el panel
Primero, regístrese para la prueba gratuita en el sitio oficial de Shutto Translation (https://www.submit.ne.jp/shutto-translation). Al crear la cuenta con su correo electrónico y los datos básicos, podrá acceder al panel.
Una vez dentro del panel, registre las URL de las páginas que desea traducir. Las URL también se pueden registrar en bloque mediante CSV, de modo que incluso una tienda online con muchas páginas de producto se configura de forma eficiente. Al registrar las URL, las páginas se cargan automáticamente y se extraen los textos que se traducirán. En esta fase también se eligen los idiomas de traducción y se activa o desactiva la publicación automática de las traducciones.

### STEP 2: Obtener la etiqueta de implantación (etiqueta JavaScript) y colocarla en la etiqueta head
En el menú «Configuración del sitio» del panel, copie la «etiqueta de implantación». Es un código exclusivo de cada cuenta, con el siguiente formato.
`<script src="https://xxxxxxxx.shutto-translation.com/st.js"></script>`
Inserte esta etiqueta dentro de la etiqueta head de todas las páginas del sitio. Al colocarla, tenga en cuenta lo siguiente.

- Coloque la etiqueta después (más abajo) de la etiqueta title y de la etiqueta canonical
- Aunque tenga varias cuentas, use siempre una sola etiqueta de implantación por sitio (colocar varias etiquetas duplicadas puede provocar fallos inesperados)
- Si no puede colocarla dentro de la etiqueta head, colóquela justo después de la apertura de la etiqueta body (arriba)
- En los sitios cuya URL o código fuente varía según el dispositivo (por ejemplo, con HTML separado para PC y smartphone), colóquela en el código fuente de todos los dispositivos

Si no gestiona usted mismo el sitio, transmita el código anterior y estas indicaciones a la agencia o al proveedor de desarrollo y encárgueles el trabajo.

### STEP 3: Publicar las traducciones y comprobar la barra de cambio de idioma
Si la «publicación automática» está en «desactivada», debe publicar desde el panel. Seleccione las páginas deseadas en la lista de páginas del panel y haga clic en «Publicar traducción» para publicarlas todas a la vez.
Tras la publicación, revise la configuración de la barra de cambio de idioma. Si está en «No mostrar», marque «Mostrar la barra de cambio de idioma» y configure la posición y los idiomas que se muestran. También es importante comprobar el «idioma de la primera visita», que controla en qué idioma ven el sitio los visitantes la primera vez que entran.
Por último, acceda al sitio real y compruebe que la barra de cambio de idioma se muestra correctamente y que la visualización traducida no presenta problemas. Con eso, la publicación queda completada.

## Pasos según el entorno: WordPress, Shopify, ColorMe Shop y futureshop
El modo de colocar la etiqueta de implantación varía según el CMS o la plataforma de comercio electrónico que utilice. Repasemos los pasos en los entornos más representativos.

### Sitios estáticos y sitios HTML
En entornos donde se puede editar el HTML directamente, añada la etiqueta de implantación dentro de la etiqueta `<head>` de todas las páginas. Si existe un archivo de cabecera común, basta con editar ese único archivo para que el cambio se aplique a todas las páginas.

### WordPress
En WordPress, el método habitual es editar el archivo header.php del tema e insertar la etiqueta de implantación justo antes de la etiqueta `</head>`. Si edita el tema directamente, existe el riesgo de que la configuración desaparezca al actualizar el tema, por lo que se recomienda usar un tema hijo. Con complementos como «Insert Headers and Footers» se puede añadir el script a la etiqueta head sin editar código.

### ColorMe Shop
En ColorMe Shop, desde febrero de 2026 se puede implantar Shutto Translation simplemente añadiendo la aplicación desde la tienda de aplicaciones. Busque «shutto翻訳» en la tienda de aplicaciones, añada la aplicación y pasará al registro de la cuenta de Shutto Translation. Ya no es necesario colocar la etiqueta directamente en el HTML, lo que facilita aún más empezar a traducir el sitio. Si desea contratar el servicio tras la prueba gratuita de 30 días, haga los trámites desde el panel de administración de Shutto Translation.
También es posible el método tradicional de editar el HTML directamente en el panel de administración de ColorMe Shop. En ese caso, abra el HTML común desde «Diseño» → «Edición de plantilla» en el panel de administración e inserte la etiqueta de implantación dentro de la etiqueta `<head>`.

### futureshop
futureshop mantiene una alianza oficial con Shutto Translation: al solicitarlo mediante el formulario específico, se emite una cuenta de prueba gratuita en un plazo de 3 días hábiles. Edite la plantilla HTML en el panel de administración de futureshop e inserte la etiqueta de implantación dentro de la etiqueta head. El lugar de colocación es distinto si utiliza «Commerce Creator» o el futureshop estándar, por lo que se recomienda consultar la página del manual oficial (https://www.submit.ne.jp/shutto-translation/hc/manual/futureshop).

### Shopify
En Shopify, abra el archivo theme.liquid desde el editor de temas y añada la etiqueta de implantación justo antes de la etiqueta `</head>`. Dado que, por la estructura de temas de Shopify, theme.liquid es la plantilla común de todas las páginas, editarlo en un solo lugar lo aplica a todo el sitio.

## Colocación mediante Google Tag Manager (GTM) y aspectos a tener en cuenta
También es posible gestionar la etiqueta de implantación de Shutto Translation con Google Tag Manager. Si ya utiliza GTM, puede gestionar etiquetas sin editar el HTML directamente, con la ventaja de que el responsable puede configurarlas y modificarlas de forma autónoma, sin dedicar recursos de desarrollo.
Los pasos para colocarla con GTM son los siguientes.

1. Acceder al contenedor de GTM y seleccionar «Etiquetas» → «Nueva»
2. Elegir «HTML personalizado» como tipo de etiqueta y pegar el código de la etiqueta de implantación de Shutto Translation
3. Establecer «All Pages (todas las páginas)» como activador
4. Guardar la etiqueta, comprobar su funcionamiento en el modo de vista previa y publicarla

Sin embargo, la colocación mediante GTM tiene una advertencia importante. El Adblock (bloqueador de anuncios) que usan algunos usuarios puede bloquear el propio GTM. Si la etiqueta se coloca únicamente mediante GTM, Shutto Translation no funcionará en el entorno de los usuarios que tengan Adblock activado. Si quiere minimizar el efecto de Adblock, considere combinar GTM con la colocación directa en la etiqueta head, o priorizar la colocación directa.
Además, si el activador de GTM se configura mal, puede ocurrir que la etiqueta solo se dispare en determinadas páginas. Si quiere aplicarla a todas las páginas, compruebe siempre que el activador sea «All Pages». El manual oficial (https://www.submit.ne.jp/shutto-translation/hc/manual/googletagmanager) también explica la configuración con detalle.

## Exclusión de traducción: lo que debe hacer sí o sí para proteger datos personales y confidenciales
Al implantar Shutto Translation, un ajuste que se pasa por alto con facilidad y que es muy importante es la «exclusión de traducción». Entre la información que maneja un sitio puede haber datos que no deberían pasar por una herramienta de traducción.
Los lugares típicos donde se necesita la exclusión de traducción son los siguientes:

- Páginas o secciones donde se muestran datos personales como nombre, dirección, número de teléfono o correo electrónico
- Formularios en los que los usuarios introducen datos personales, como los de registro de socios o de pedidos
- Documentos comerciales de alta confidencialidad, como contratos, presupuestos y facturas
- Información numérica como números de modelo, precios y existencias de productos, donde la conversión de idioma conlleva riesgo de errores de traducción

Hay dos formas de configurar la exclusión. La primera consiste en asignar un atributo específico al HTML de la parte que se desea excluir. Si añade el atributo translate="no" o la clase específica de Shutto Translation al elemento HTML que quiere excluir, el texto de ese elemento no se traducirá. La segunda consiste en cambiar desde el panel la configuración de las páginas que se traducen y excluir de la traducción una página concreta.
El manual oficial de Shutto Translation también indica expresamente que, para las partes con datos personales, «se recomienda configurar la exclusión de traducción o retirarlas de las páginas que se traducen». Desde el punto de vista del RGPD (GDPR) y de las leyes de protección de datos personales de cada país, los ingenieros y responsables web no deben descuidar esta comprobación.
Para ver con detalle cómo configurarla, consulte la página del manual oficial (https://www.submit.ne.jp/shutto-translation/hc/manual/exclusion_setting).

## Lista de comprobación de funcionamiento antes de la publicación definitiva
Cuando haya terminado de colocar la etiqueta y de configurar la traducción, revise sin falta los siguientes puntos antes de la publicación definitiva. Si publica sin hacer esta comprobación, los usuarios podrían ver información errónea en las páginas traducidas.

### Comprobación de la visualización
- ¿Se muestra correctamente la barra de cambio de idioma en todas las páginas?
- ¿Funciona con normalidad el cambio a todos los idiomas objetivo (inglés, chino, coreano, etc.)?
- ¿Se ve bien la traducción en PC, tableta y smartphone? (use la función de vista previa por dispositivo)

### Comprobación de la calidad de la traducción
- ¿Hay textos cuya traducción automática sea claramente errónea? (en especial descripciones de producto, botones de CTA y navegación)
- ¿Se muestran correctamente los nombres propios, como nombres de empresas, productos y lugares? (compruebe que se aplica el diccionario)
- ¿Hay páginas cuyo diseño se haya descuadrado por la traducción? (puede ajustar el CSS con la función de edición de contenido)

### Comprobación de las exclusiones
- ¿Están excluidos de la traducción los formularios con datos personales?
- ¿Las partes con exclusión de traducción realmente no se traducen?

### Comprobación de las funciones
- ¿El estado de la publicación automática (activada o desactivada) es el que pretendía?
- ¿El idioma de la primera visita es el que pretendía?
- Si la colocó mediante Google Tag Manager, ¿se dispara la etiqueta en todas las páginas? (compruébelo en el modo de vista previa de GTM)

Si detecta problemas con la lista de comprobación, corrija los textos con la función de traducción propia del panel y vuelva a publicar. Puede consultar los detalles de las funciones por categorías desde la portada del manual oficial (https://www.submit.ne.jp/shutto-translation/hc/manual).

## Preguntas frecuentes

**Q. No sé si puedo colocarla en la etiqueta head. ¿Funciona también colocándola en la etiqueta body?**

A. Se recomienda colocarla dentro de la etiqueta head, pero si por algún motivo no es posible, funciona colocándola justo después de la apertura de la etiqueta body (en la parte más alta). La condición es que la etiqueta se cargue al cargarse la página, así que evite colocarla al final de la etiqueta body. Además, si la coloca dentro de la etiqueta head, debe ir después de la etiqueta title y de la etiqueta canonical.

**Q. Tras colocarla en WordPress, la etiqueta desapareció al actualizar el tema. ¿Qué debo hacer?**

A. Si editó directamente el tema de WordPress, la actualización del tema puede sobrescribirlo y hacer que desaparezca la configuración. Para evitarlo, cree un tema hijo y coloque la etiqueta allí, o utilice un complemento como «Insert Headers and Footers». Si la coloca mediante un complemento, las actualizaciones del tema no le afectan. Gestionarla de forma centralizada con Google Tag Manager también es una opción válida, pero elíjala teniendo en cuenta el efecto de Adblock.

**Q. Mi tienda online tiene miles de páginas de producto. ¿Debo registrar todas las páginas en el panel?**

A. Shutto Translation cuenta con una «función de registro automático de páginas». Si activa el registro automático de páginas con la etiqueta de implantación ya colocada en el sitio, las páginas a las que accedan los visitantes se registran automáticamente en el panel. También dispone de una función de registro en bloque por CSV: si prepara la lista de URL de las páginas de producto en formato CSV, puede registrarlas todas de una vez. Incluso en una tienda con miles de páginas no es necesario registrarlas una a una manualmente.

## Resumen y conclusiones: abrir con seguridad la puerta al exterior con Shutto Translation
La implantación de Shutto Translation empieza colocando una sola línea de etiqueta JavaScript. Si tiene presente el flujo básico de tres pasos (registro de la cuenta, registro de URL, colocación de la etiqueta y publicación), elige el método de colocación adecuado a su entorno y realiza las exclusiones de traducción y la comprobación previa a la publicación, podrá convertir su sitio web existente en uno multilingüe en el menor tiempo posible.
Mientras que NTT DATA Intramart consiguió traducir un volumen de un millón de caracteres a una décima parte del coste, hay también casos como el del ayuntamiento de la ciudad de Midori, en la prefectura de Gunma, donde el sitio turístico de un gobierno local automatizó el trabajo de traducción y redujo notablemente la carga de trabajo. Los beneficios de la traducción multilingüe no dependen del sector ni del tamaño.
Sin embargo, no basta con hacer llegar el sitio a clientes de todo el mundo: la siguiente cuestión que surge es si, una vez allí, el contenido logra ser digno de confianza. Aunque las páginas estén traducidas, si no se ajustan a los intereses y valores de los usuarios locales, no se traducirán en consultas ni en compras.
Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, ofrece, además del uso de herramientas de traducción como Shutto Translation, lo siguiente: al elegir el idioma y el país de destino, la IA propone mejoras de localización que se pueden aplicar tal cual. Si le interesa el enfoque de «no traducir, sino rehacer para el mercado local», le invitamos a tenerlo también en cuenta.

## Referencias
- [shutto Translation: manual del método de publicación (STEP 3)](https://www.submit.ne.jp/shutto-translation/hc/manual/publishing)
- [shutto Translation: lista de manuales de uso](https://www.submit.ne.jp/shutto-translation/hc/manual)
- [Explicación a fondo del servicio de traducción multilingüe de sitios web «shutto Translation» (bizly)](https://bizly.jp/shuttohonyaku-explanation/)
- [¡Fácil! La herramienta de traducción de sitios web «shutto Translation» (CMS Technodoor)](https://techno-door.net/function/shutto-translation/)
- [shutto Translation: información del servicio asociado (futureshop)](https://www.future-shop.jp/tieup/problem/sales/shuttotranslation/)
- [¡Traduzca su tienda en solo 3 minutos! «shutto Translation» llega a la tienda de aplicaciones (ColorMe Shop)](https://shop-pro.jp/news/20260216-shutto-translation/)
- [IT trend: shutto Translation, información del producto](https://it-trend.jp/ai_translation_tool/13717)

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.
