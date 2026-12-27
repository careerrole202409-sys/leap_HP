---
layout: hp-guide-post.njk
title: "Cómo crear un sitio web en urdu: puntos clave y guía completa"
description: "Diseño RTL (de derecha a izquierda), configuración de la escritura nastaliq, normativa de la PTA y uso de WhatsApp Business: los puntos clave de un sitio en urdu para el mercado pakistaní."
thumbnail: https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/pk.svg
date: 2026-06-09
topic: multilingual
topic_label: Sitios multilingües
locale: es
tags: ['hp-guide']
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: "Equipo experto en negocios internacionales"
---

## 0. Introducción

### Diseño RTL y cultura islámica: las dos grandes trampas de un sitio en urdu

Cuando una página web en urdu no es utilizada en absoluto por los usuarios pakistaníes, suele haber una causa de fondo que pasa inadvertida.

La mayor trampa es **la dirección de la escritura**. El urdu se basa en el alfabeto árabe y se lee y escribe **de derecha a izquierda (RTL: Right to Left)**. Si se traduce al urdu, sin más, un sitio web japonés o inglés corriente, el flujo del texto se invierte y todo el diseño se desmorona.

Además, en Pakistán, donde se usa sobre todo el urdu, WhatsApp y YouTube tienen una influencia abrumadora, y la atención a la cultura móvil y la cultura islámica del país afecta directamente a la credibilidad del sitio.

Esta guía explica de forma exhaustiva los puntos técnicos, de diseño y culturales imprescindibles para que un sitio en urdu funcione correctamente.

---

## 1. Conocer el entorno de internet y las normas locales

### 1-1. Escritura nastaliq, UTF-8 y dir="rtl": el trío de ajustes imprescindibles

El urdu se escribe con la **escritura nastaliq (Nastaliq)**, una ampliación del alfabeto árabe. Comparte letras con el árabe y el persa, pero incorpora letras propias del urdu (ٹ, ڈ, ڑ, ں, ہ, etc.), por lo que una fuente árabe normal no lo muestra con exactitud.

- **Especificar siempre la codificación UTF-8:** sin `<meta charset="UTF-8">`, los caracteres urdu se muestran como símbolos ilegibles.
- **Definir los atributos lang y dir:** con `<html lang="ur" dir="rtl">`, el navegador reconoce correctamente la visualización RTL del urdu.
- **No confundirlo con el árabe:** el árabe (`lang="ar"`) y el urdu (`lang="ur"`) son lenguas distintas. Use el atributo lang adecuado según el contenido.

**Atención:** las herramientas de traducción automática al urdu cometen con frecuencia errores de flexión gramatical y de fórmulas de cortesía. En las expresiones corteses para el ámbito empresarial, en particular, es indispensable la revisión de un hablante nativo.

### 1-2. Invertir todo el diseño RTL: cambiar solo el texto no basta

El problema técnico que más se pasa por alto en un sitio en urdu es la implementación del **diseño RTL (de derecha a izquierda)**. No basta con cambiar la dirección del texto: hay que invertir la estructura de toda la página.

**Errores de implementación habituales:**

- se aplica `direction: rtl;` solo al texto y la navegación y los márgenes (padding/margin) no se invierten de izquierda a derecha
- se mantienen iconos o flechas (→) pensados para LTR, y en RTL su sentido queda invertido
- los campos de los formularios siguen alineados a la izquierda, y al escribir en urdu el texto se desborda por el extremo derecho

La dirección del texto se define no con CSS sino con `dir="rtl"` en el elemento `html`, y también se intercambian el padding y el margin de izquierda y derecha (situación en noviembre de 2026). Como método más eficiente, también se recomiendan las propiedades lógicas de CSS (como `margin-inline-start`) y la **biblioteca RTLCSS**, que cambia automáticamente entre LTR y RTL. Además, las cadenas que se leen de izquierda a derecha, como los números de teléfono, pueden desordenarse dentro de un texto RTL, así que enciérrelas en un elemento con `dir="ltr"` (situación en noviembre de 2026).

### 1-3. Normativa de la PTA y velocidad de conexión: un mercado con un 46 % de penetración de internet

En Pakistán, la **PTA (Pakistan Telecommunication Authority)**, el organismo que regula las telecomunicaciones y los contenidos, supervisa los contenidos web. Los contenidos que afecten a los valores del islam o que critiquen al Estado pueden quedar sujetos a regulación.

Además, la penetración de internet en Pakistán era de aproximadamente el 46 % en 2025, un país aún en desarrollo en este aspecto, y **en muchas regiones la velocidad de conexión es inestable**, por lo que la velocidad de carga de las páginas influye directamente en la tasa de abandono.

**Medidas recomendadas:** lo básico es comprimir las imágenes en formato WebP y cargar de forma diferida (Lazy Load) el JavaScript innecesario. Un servidor en Japón o en el Sudeste Asiático no supone problema, pero apóyese en una CDN rápida para los accesos desde Pakistán y optimice la página para que la parte visible sin desplazarse aparezca enseguida. Es obligatorio instalar SSL (HTTPS).

---

## 2. Contenidos y estrategias de SEO valorados localmente

### 2-1. «Fiabilidad» y «sinceridad»: ampliar la información de la empresa según los valores islámicos

Los usuarios pakistaníes exigen mucho a un sitio web «fiabilidad» y «sinceridad». Por el contexto religioso y cultural, los siguientes puntos son especialmente importantes.

- **Información detallada de la empresa:** indique la dirección, el teléfono, el nombre del responsable, etc., para demostrar que es una «empresa real».
- **Respeto al islam:** cuide la certificación halal (en alimentos y productos farmacéuticos) y utilice expresiones e imágenes que no vayan en contra de los valores islámicos. Deben evitarse las fotos con mucha piel descubierta y los contenidos religiosamente sensibles.
- **Presentar resultados:** mostrar con cifras el número de usuarios o las operaciones realizadas aumenta la confianza. Además, las reseñas y los testimonios de usuarios son muy eficaces entre los usuarios pakistaníes.

### 2-2. Las búsquedas de cola larga en urdu aumentan con rapidez: hreflang y uso de Google

En Pakistán, Google es el buscador principal y **el SEO para Google** es la base. En los últimos años las búsquedas de cola larga en urdu han crecido con rapidez, y ampliar los contenidos en urdu es la clave para atraer visitas.

- **Investigación de palabras clave en urdu:** traducir sin más las palabras clave en inglés no es suficiente. Compruebe junto con un hablante nativo con qué palabras se busca realmente en Pakistán.
- **Configuración de la etiqueta hreflang:** en las páginas en urdu, indique `<link rel="alternate" hreflang="ur">` para comunicar correctamente a Google el idioma y la región de destino.
- **Uso del Perfil de Empresa de Google:** las búsquedas del tipo «near me» (cerca de mí) están aumentando con rapidez en Pakistán. Al registrar en el perfil información en urdu, mejora notablemente la visibilidad en las búsquedas locales.

### 2-3. El LCP antes que el dominio pk: optimización de las Core Web Vitals

En Pakistán, un dominio `.pk` aumenta la cercanía y la confianza entre los usuarios locales. Sin embargo, un dominio global `.com` se puede utilizar sin problemas.

Lo importante es la velocidad de la página más que el dominio. La velocidad media de las conexiones móviles en Pakistán es con frecuencia inferior a la de Japón, y una optimización centrada en las **Core Web Vitals (en especial el LCP: Largest Contentful Paint)** está directamente relacionada con la posición en las búsquedas. Se recomienda registrar el sitio en Google Search Console y comprobar periódicamente el estado de indexación del sitio en urdu.

---

## 3. Diseño y tipografías correctos para sitios en urdu

### 3-1. Verde, blanco y dorado como colores principales: diseño de color según la cultura pakistaní e islámica

Los colores transmiten mensajes importantes también en la cultura pakistaní e islámica. En el diseño de un sitio en urdu conviene conocer el significado de los siguientes colores.

- **Verde (Green):** es el color más importante. Es el color simbólico del islam y aparece también en la bandera de Pakistán. Simboliza la «fe», la «prosperidad» y la «paz», y es muy apreciado como color principal. Utilícelo con decisión como color de acento en un sitio de empresa.
- **Blanco (White):** el blanco de la bandera de Pakistán representa «la convivencia con las minorías» y es símbolo de limpieza y sinceridad. Se usa mucho como color de fondo y no tiene ningún significado negativo.
- **Dorado y amarillo (Gold):** apreciados como símbolo de nobleza y riqueza. Combinados con el verde, transmiten una impresión de calidad.
- **Rojo y negro (Red / Black):** pueden usarse como colores de énfasis o advertencia, pero si se emplean mucho en toda la página pueden dar una impresión de mal augurio. Limite su uso a elementos puntuales, como los botones de llamada a la acción (CTA).

### 3-2. Alojar Noto Nastaliq Urdu en su propio servidor: un line-height de 2,0 a 2,5 es imprescindible

Para mostrar el urdu es indispensable especificar una tipografía específica. Con las fuentes predeterminadas para japonés o inglés, las ligaduras de los caracteres urdu no se dibujan correctamente y las letras aparecen desordenadas y rotas.

Declaración de fuente CSS recomendada:
```
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Mehr Nastaliq Web", serif;
```

«Noto Nastaliq Urdu» es una fuente de código abierto desarrollada por Google que puede alojarse en su propio servidor como fuente web. Las fuentes urdu tienden a ocupar mucho, así que haga un **subconjunto (subsetting)** que recorte solo los glifos utilizados y reduzca al mínimo el efecto sobre la velocidad de carga. Además, como el texto en urdu necesita mucho espacio vertical, conviene fijar un **line-height amplio, de aproximadamente 2,0 a 2,5**, para facilitar la lectura.

### 3-3. Diseño móvil RTL: el menú hamburguesa también va en el extremo derecho

En Pakistán, el acceso a internet se hace sobre todo desde el smartphone, y **el diseño mobile first** es una condición absoluta. La visualización móvil en RTL se diferencia en los detalles de un sitio LTR, como la posición del menú hamburguesa (lo natural es el extremo derecho) o la dirección del desplazamiento, así que compruebe siempre el funcionamiento en el smartphone.

En cuanto al diseño, se prefieren los diseños simples y fáciles de ver. En los contenidos en urdu, que tienden a tener mucho texto, es importante dejar márgenes adecuados (en RTL, sobre todo a la derecha) y aumentar la legibilidad. Además, desde el punto de vista de la cultura islámica, sea muy prudente en **la elección de fotografías de personas** y evite en especial las imágenes en las que las mujeres aparezcan con mucha piel descubierta.

---

## 4. Contacto y uso de las redes sociales

### 4-1. WhatsApp Business, YouTube y Facebook: las tres grandes herramientas de Pakistán

En Pakistán, la mayoría de las consultas y negociaciones comerciales se realizan por **WhatsApp**. Dirigir directamente a WhatsApp consigue una tasa de conversión muy superior a la de un formulario de correo electrónico.

- **WhatsApp Business:** es una herramienta imprescindible. En la página de contacto, coloque en un lugar bien visible un botón con enlace directo a WhatsApp Business (`https://wa.me/prefijo-del-país+número-de-teléfono`). El prefijo de Pakistán es el **+92**.
- **YouTube:** es la plataforma de vídeo con mayor alcance en Pakistán (más de 55,9 millones de usuarios). Resulta eficaz publicar en YouTube vídeos de presentación de productos y de la marca e incrustarlos en el sitio.
- **Facebook:** es la segunda red social de Pakistán (más de 49,4 millones de usuarios). Colocar un enlace a la página oficial de Facebook de la empresa aumenta la confianza de los usuarios locales.

### 4-2. Mobile first y subconjunto de fuentes: adaptarse a la situación de las telecomunicaciones en Pakistán

Pakistán es una sociedad mobile first, y la mayoría de los usuarios accede a internet solo con el smartphone, sin ordenador. El diseño adaptable (responsive) es una condición obligatoria.

Como la velocidad de conexión es inestable en muchas regiones, aligerar las páginas es especialmente importante. Comprima las imágenes en formato WebP y cargue de forma diferida (Lazy Load) todas las que no sean necesarias en la parte visible sin desplazarse. Si aloja una fuente urdu en su propio servidor, combinar el subconjunto del archivo de fuente con la configuración `font-display: swap;` evita que el diseño se desplace mientras se carga la fuente.

---

## Cómo hacer que una página web en urdu sea internacional y multilingüe

Para que una página web en urdu sea internacional y multilingüe, separe las URL de las de la versión en inglés y adapte al país la dirección del texto, la escritura de las cifras y la información aduanera (situación en noviembre de 2026).

1. **Separe la URL de la versión en inglés**: la Constitución de Pakistán establece el urdu como lengua nacional y admite también el uso oficial del inglés hasta que esté preparado el cambio. Google recomienda separar las URL por idioma e indicarlas con hreflang (atributo que designa las páginas por idioma). Escriba también el título en el mismo idioma y con la misma escritura que el texto.
2. **Decida las páginas por país**: el urdu figura también en el anexo octavo de la Constitución de la India. Si el contenido cambia según el país, use `ur-PK` para Pakistán y `ur-IN` para la India, y prepare además `ur` para quienes no puedan identificarse por región.
3. **Indique la dirección en el HTML**: el W3C (organismo de estándares web) recomienda indicar la dirección con el atributo `dir` en lugar de con CSS, y escribir los márgenes y la alineación del texto con `start` y `end`. Los nombres de producto en inglés y los números de teléfono se encierran en un elemento con `dir="ltr"`, y no se invierten los logotipos ni las fotos. Compruebe también la compatibilidad con RTL (de derecha a izquierda) de los temas y los complementos.
4. **Compruebe las cifras según el país**: al mostrar 1234567 rupias indias con Node.js 24 para este artículo, `ur-PK` dio «₹1,234,567.00» y `ur-IN` «₹ ۱۲٬۳۴٬۵۶۷٫۰۰»: cambian tanto la forma de las cifras como el separador de miles. También cambian las cifras de las fechas.
5. **Informe al comprador sobre el despacho de aduanas**: según DHL Pakistán, los destinatarios particulares necesitan, entre otros documentos, una copia de su documento de identidad (CNIC), y el nombre debe coincidir con el de la carta de porte. Según JETRO, además de los aranceles se aplican el impuesto sobre las ventas y otros, y existen artículos de importación prohibida o restringida.

Para unir la creación del sitio y la captación de clientes en el extranjero, existe Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Sin embargo, Pakistán no es un país compatible para la venta.

---

## Preguntas frecuentes

**Q. Para vender en Pakistán, ¿conviene preparar un sitio en urdu o en inglés?**

A. Si busca clientes empresariales, le recomendamos empezar por el inglés; si vende a consumidores particulares, lo aconsejable es preparar tanto el urdu como el inglés. Si prepara ambos, no ponga el original y la traducción juntos en una misma página: separe las URL y traduzca hasta el cuerpo del texto. Esto se debe a que Google determina el idioma por el contenido que se muestra en la página, no por el atributo lang ni por la URL. Antes de empezar a vender, compruebe también que la herramienta de comercio electrónico que utiliza admite la venta a Pakistán.

---

## 5. Resumen y conclusiones

### Lista de comprobación para tener éxito con un sitio web en urdu

- ¿Está definido `<html lang="ur" dir="rtl">` y aplicado el diseño RTL a toda la página?
- ¿Se ha indicado una fuente compatible con el urdu (Noto Nastaliq Urdu, etc.) alojada en su propio servidor, con un line-height amplio?
- ¿Se ha invertido para RTL todo el diseño de la página, incluidos la navegación, los márgenes y los iconos?
- ¿Se ha tenido en cuenta la cultura islámica (elección de imágenes, expresiones)?
- ¿Se han configurado la etiqueta hreflang (`hreflang="ur"`) y Google Search Console?
- ¿Hay un botón de enlace directo a WhatsApp Business colocado en un lugar bien visible?

La implementación de un diseño RTL exige un planteamiento radicalmente distinto del de un sitio LTR y requiere conocimientos técnicos avanzados.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Constitution of Pakistan (Article 251) - Constitute](https://www.constituteproject.org/constitution/Pakistan_2018?lang=en)
- [Constitution of India (Eighth Schedule) - Constitute](https://www.constituteproject.org/constitution/India_2016?lang=en)
- [Localized versions of your pages - Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=ja)
- [Managing multi-regional and multilingual sites - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Influencing your title links in Google Search - Google Search Central](https://developers.google.com/search/docs/appearance/title-link?hl=ja)
- [Structural markup and right-to-left text in HTML - W3C](https://www.w3.org/International/questions/qa-html-dir)
- [Inline markup and bidirectional text in HTML - W3C](https://www.w3.org/International/articles/inline-bidi-markup/)
- [RTL Guidelines - Firefox Source Docs (Mozilla)](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [Bidirectionality - Codex (Wikimedia)](https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html)
- [cldr-json: Urdu (India) numbers, version 47 - Unicode CLDR (GitHub)](https://github.com/unicode-org/cldr-json/tree/47.0.0/cldr-json/cldr-numbers-full/main/ur-IN)
- [Importing a Parcel in Pakistan? - DHL Pakistan](https://www.dhl.com/discover/en-pk/logistics-advice/import-export-advice/importing-a-parcel-in-pakistan-)
- [Sistema de control comercial | Pakistán - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_02.html)
- [Sistema arancelario | Pakistán - JETRO](https://www.jetro.go.jp/world/asia/pk/trade_03.html)
