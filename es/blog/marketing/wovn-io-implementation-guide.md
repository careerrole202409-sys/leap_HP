---
layout: blog-post.njk
title: "Cómo implementar WOVN.io: comparación de los métodos de script, biblioteca y proxy"
description: Comparación de los tres métodos de implementación de WOVN.io (script, biblioteca y proxy), cómo elegir según su entorno y los ajustes finales tras la implementación para cuidar la calidad de la traducción.
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80
date: 2026-05-15
topic: marketing
locale: es
tags:
  - blog
  - Marketing
  - Sitios web multilingües
  - SaaS
  - Expansión internacional
  - Desarrollo web
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios internacionales
---

## Resumen rápido: WOVN.io se implementa de tres maneras, y la elección depende del objetivo y del entorno del servidor

Cuando se quiere traducir un sitio web con WOVN.io, lo primero que hay que decidir es con qué método implementarlo. WOVN.io ofrece tres: el «método de script», el «método de biblioteca» (en WordPress, método de plugin) y el «método proxy». Cada uno encaja con entornos y objetivos distintos, y sus ventajas e inconvenientes son claramente diferentes. Elegir mal puede obligar a rehacer mucho trabajo más adelante. Este artículo ordena los tres métodos de forma clara y explica también los ajustes finales tras la implementación: exclusiones de traducción, registro de un glosario y comprobación en un entorno de pruebas. Está pensado no solo para ingenieros, sino también para los responsables web de la empresa y para quienes impulsan la expansión internacional.

## Qué comprobar antes de implementar WOVN: requisitos para elegir entre los tres métodos

Antes de empezar con WOVN.io, conviene aclarar tres aspectos de su sitio web.

El primero es el entorno del servidor y el lenguaje de desarrollo. El método de biblioteca funciona instalando la biblioteca de WOVN en el servidor, por lo que el sitio debe usar un lenguaje compatible (PHP, Java, Ruby, C#, etc.). Si no tiene permisos para instalar en el servidor o usa un lenguaje no compatible, no podrá usar el método de biblioteca.

El segundo es si necesita SEO internacional. Si quiere que las páginas traducidas se indexen en los buscadores, es decir, que los usuarios que buscan en inglés o en chino vean sus páginas multilingües, el método de script no sirve. Debe elegir el método de biblioteca o el de proxy.

El tercero es el CMS. Si su sitio funciona con WordPress, existe un método de plugin específico. Basta con instalar el plugin de WOVN desde el panel de administración para obtener el mismo soporte SEO que con el método de biblioteca, con mucho menos esfuerzo de implementación.

Con estos tres puntos claros, consulte los detalles de cada método a continuación.

## Método de script: la implementación más rápida, con una sola línea de HTML

### Cómo funciona

El método de script consiste en insertar una línea de JavaScript proporcionada por WOVN.io dentro de la etiqueta \<head\> del sitio para que quede traducido. El código tiene este aspecto:

`<script src="//j.wovn.io/1" data-wovnio="key=YOUR_TOKEN" async></script>`

El flujo es el siguiente: cuando un usuario abre la página, el navegador carga este script y solicita datos de traducción al servidor de WOVN.io. El servidor obtiene el texto de la página, lo traduce y el resultado se muestra en el navegador según el idioma del usuario. Como la traducción la ejecuta JavaScript de forma dinámica tras cargar la página, puede aparecer brevemente el idioma original antes de la traducción (el «parpadeo»).

### Ventajas

La mayor ventaja es la facilidad de implementación. Solo hay que añadir una línea de etiqueta al HTML, por lo que casi no requiere horas de ingeniería. En los sitios donde se puede insertar una etiqueta funciona, por lo general, con cualquier CMS. El blog oficial de WOVN.io lo describe como algo que se completa en unos cinco minutos, por lo que es la primera opción cuando prima la rapidez.

### Inconvenientes

El gran inconveniente es que no admite SEO internacional. Con el método de script, la URL es la misma antes y después de la traducción, por lo que los buscadores no detectan la existencia de páginas traducidas. Además, como la traducción se hace de forma dinámica con JavaScript, algunos rastreadores podrían no indexar correctamente el contenido traducido. No es adecuado si el objetivo es que su sitio aparezca para quienes buscan en inglés.

**Cuándo conviene el método de script:**
Cuando se quiere probar rápidamente la versión multilingüe, en sitios que no necesitan tráfico de búsqueda (como intranets o servicios para miembros) y cuando el objetivo es cambiar el idioma de visualización para los visitantes, por ejemplo con turismo receptivo.

## Método de biblioteca: SEO internacional y traducciones de alta calidad

### Cómo funciona

El método de biblioteca consiste en instalar en el servidor web la biblioteca que WOVN.io ofrece para cada lenguaje de desarrollo. Los lenguajes compatibles son cinco: PHP, Java, Ruby, C# y el plugin de WordPress.

El funcionamiento es el siguiente. Cuando un usuario accede a la URL traducida, primero actúa en el servidor la biblioteca de WOVN y obtiene el HTML de la página correspondiente. Después envía ese HTML al servidor de WOVN.io para obtener los datos de traducción y devuelve el HTML ya traducido al navegador del usuario. A diferencia del método de script, la página traducida se procesa en el servidor, por lo que no hay parpadeo.

Para la URL de las páginas traducidas se puede elegir entre tres formatos. El «formato de ruta» incluye el código de idioma en la ruta, como https://example.com/en/page. El «formato de subdominio» usa un subdominio por idioma, como https://en.example.com/page. El «formato de consulta» indica el idioma mediante un parámetro, como https://example.com/page?wovn=en.

### Cómo funciona el soporte SEO

Con el método de biblioteca, los atributos hreflang y lang se añaden automáticamente al HTML. El atributo hreflang informa a los buscadores de que, por ejemplo, una página es la versión en inglés, para que buscadores como Google muestren en los resultados la página del idioma adecuado. Así, los usuarios que buscan en inglés, chino, coreano u otros idiomas llegan directamente a la página en su idioma. Cuando la empresa TAM adoptó el método de biblioteca de WOVN.io (PHP, formato de ruta), citó como factor decisivo poder hacer SEO con páginas traducidas que aparecen en los buscadores.

### Inconvenientes

La limitación del método de biblioteca es su dependencia del entorno del servidor. Si el sitio usa un lenguaje o framework que la biblioteca de WOVN.io no admite, no se puede implementar. Además, requiere instalación en el servidor, por lo que el coste de implementación es mayor que con el método de script.

**Cuándo conviene el método de biblioteca:**
Sitios corporativos, tiendas online y páginas de producto que necesitan SEO internacional, sitios que usan lenguajes compatibles como PHP, Java o Ruby, y casos en los que importa la calidad de la visualización de las traducciones.

## Método de plugin (para WordPress): la opción natural para usuarios de CMS

Si su sitio funciona con WordPress, WOVN ofrece un plugin específico. El método de plugin funciona igual que el de biblioteca, pero se instala desde el panel de administración de WordPress, por lo que no hace falta instalar nada directamente en el servidor.

El procedimiento es sencillo. En el panel de WordPress, busque «WOVN.io» en «Añadir plugin», instálelo y actívelo. Después, en la pantalla de ajustes del plugin, introduzca el token emitido en el panel de administración de WOVN y especifique los idiomas de traducción. El método de plugin también añade automáticamente los atributos hreflang, por lo que permite SEO internacional.

Una advertencia: con el método de plugin de WordPress solo se pueden traducir «las entradas y páginas fijas gestionadas en WordPress». Para traducir páginas ajenas a WordPress (páginas especiales o contenido gestionado en otro CMS), hay que recurrir además al método de biblioteca con WOVN.php.

## Método proxy: una tercera opción con soporte SEO en cualquier entorno

### Cómo funciona y por qué existe

El método proxy es un método relativamente nuevo que Wovn Technologies lanzó en abril de 2022. Al colocar el «WOVN Proxy» en la ruta de comunicación de las solicitudes HTTP que los usuarios envían al sitio, se consigue la traducción sin instalar ninguna biblioteca en el servidor web.

Surgió para las empresas que querían usar el método de biblioteca pero cuyo entorno de servidor no era compatible. El método de script no admite SEO y el de biblioteca depende del entorno; el método proxy se desarrolló como tercera opción para cubrir ambas carencias.

### Ventajas e inconvenientes

La mayor ventaja del método proxy es que permite una traducción compatible con SEO sea cual sea el entorno del servidor. Como no hay que instalar nada en el servidor web, puede adoptarse incluso en sitios que no cumplen los requisitos del método de biblioteca. También es fácil de revertir: basta con desactivar la configuración del proxy para volver al estado original.

Como inconveniente, si la plataforma de WOVN sufre una incidencia, puede afectar a la visualización del sitio. Al pasar el tráfico por el proxy, también hay que tener en cuenta el efecto sobre la velocidad de respuesta.

**Cuándo conviene el método proxy:**
Entornos de servidor que no cumplen los requisitos del método de biblioteca, casos en que se necesita SEO pero es difícil instalar algo directamente en el servidor, y casos en que se valora poder recuperar fácilmente el estado anterior tras la implementación.

## Ajustes imprescindibles tras la implementación: exclusiones, glosario y entorno de pruebas

Aunque ya haya elegido un método e integrado WOVN en el sitio, quedan tareas de acabado para garantizar la calidad.

### Ajustes de exclusión de traducción (ignorar en la extracción de traducciones)

Los textos que no deben traducirse, como nombres de marca, de personas, de productos y de empresas, se configuran como «exclusión de traducción». Al implementar WOVN.io, TAM también informó de que lo primero que hizo fue configurar que no se tradujeran los nombres de personas y marcas ni los nombres de productos (con el ajuste de ignorar en la extracción de traducciones). Si se omite este paso, el nombre de una empresa puede convertirse en una cadena sin sentido. Desde el panel de administración se puede configurar la exclusión indicando el texto o la clase HTML correspondiente.

### Registro de un glosario

Registrar en el «glosario» las traducciones de términos técnicos, términos del sector y nombres de producto de uso frecuente mejora la precisión de la traducción automática. Las expresiones del glosario se aplican con prioridad antes de que las procese el motor de traducción automática, lo que ayuda a mantener una calidad de traducción coherente.

### Comprobación en un entorno de pruebas

Antes de aplicarlo en producción, es importante revisar el aspecto de las páginas en un entorno de preproducción con la función de editor en vivo. Compruebe y corrija de antemano los puntos donde el diseño se rompe porque el texto traducido es más largo, el texto dentro de imágenes que queda sin traducir (hay que sustituir la imagen) y el contenido dinámico que no se traduce. Así evitará problemas tras el lanzamiento.

## Preguntas frecuentes

**Q. Implementé el método de script, pero ahora quiero SEO. ¿Es difícil cambiar?**

A. Es posible pasar del método de script al de biblioteca o al de proxy, pero requiere cierto esfuerzo. Para cambiar al método de biblioteca hay que instalar en el servidor la biblioteca de WOVN para su lenguaje de desarrollo y añadir la configuración de enrutamiento de URL. El método proxy no exige instalar nada en el servidor, pero sí configurar la comunicación a través del proxy. Si al elegir el método ya cree que en el futuro podría necesitar SEO, se recomienda adoptar desde el principio el método de biblioteca o el de proxy.

**Q. ¿Se puede usar WOVN.io con CMS distintos de WordPress?**

A. Sí. WordPress tiene una vía específica, el método de plugin, y en los demás CMS el método de script funciona en la mayoría de los sitios. Cualquier CMS que permita insertar una etiqueta puede usarlo, sea cual sea su tipo. Sin embargo, para usar el método de biblioteca compatible con SEO, el CMS debe funcionar con PHP, Java, Ruby o C#. Lo más seguro es compartir el entorno de servidor de su CMS con el responsable de WOVN y consultarle cuál es el método más adecuado.

**Q. ¿Cuánto tiempo y esfuerzo lleva implementar WOVN.io?**

A. Con el método de script, el trabajo técnico se completa en unos minutos, ya que solo se añade una línea de etiqueta al HTML. Incluyendo los ajustes finales (exclusiones de traducción, glosario y revisión de la visualización), un sitio corporativo típico necesita de varios días a una semana aproximadamente. El método de biblioteca añade instalación y configuración en el servidor, por lo que puede llevar de dos semanas a un mes según el tamaño y el entorno del sitio. WOVN.io ofrece un responsable dedicado desde la planificación hasta el lanzamiento y, según la empresa, muchos proyectos se lanzan en unos tres meses. Es importante diseñar un calendario realista en función de los recursos de ingeniería internos y de las prioridades.

## Resumen y conclusiones

Los tres métodos de WOVN.io se resumen así: «método de script = el más rápido, sin SEO», «método de biblioteca = compatible con SEO, depende del entorno» y «método proxy = compatible con SEO, sin depender del entorno». Los usuarios de WordPress cuentan además con la eficiente opción del método de plugin.

Elija el método que elija, las exclusiones de traducción, el registro del glosario y la revisión de la visualización tras la implementación determinan la calidad. WOVN.io respalda estas tareas con su editor en vivo, su panel de administración y un soporte dedicado, y está diseñado para que la implementación y la operación avancen incluso sin ingenieros en la empresa.

Conviene recordar que WOVN.io es una herramienta que añade la traducción a un sitio existente. Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, adopta en cambio un enfoque de localización que crea páginas nuevas para el mercado local en lugar de traducir, por lo que ambos enfoques van en direcciones distintas. Si quiere plantear su presencia web partiendo de los objetivos de marketing internacional y del mensaje de cada mercado, puede echar un vistazo a Leap.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Qué es el servicio de traducción multilingüe WOVN: una investigación - PLAY DEVELOPERS BLOG](https://developers.play.jp/entry/2024/04/12/172605)
- [Características y funcionamiento de WOVN.io, la herramienta que genera sitios multilingües automáticamente - TAM UX/UI note](https://note.com/tamuxui/n/neae45b168310)
- [¿Qué es WOVN.io? Precios, funciones y uso explicados - IT Trend](https://it-trend.jp/website_translation_tool/13761)
- [El funcionamiento básico del servicio de multilingüización web «WOVN.io» - Blog oficial de WOVN.io](https://wovn.io/ja/blog/web%E3%82%B5%E3%82%A4%E3%83%88%E5%A4%9A%E8%A8%80%E8%AA%9E%E5%8C%96%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%80%8Cwovn-io%E3%80%8D%E3%81%AE%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E4%BB%95%E7%B5%84%E3%81%BF/)
- [Descripción del funcionamiento del método de script - Centro de ayuda de WOVN.io](https://support.wovn.io/hc/ja/articles/360038783252)
- [Método de plugin de WordPress - Centro de ayuda de WOVN.io](https://support.wovn.io/hc/ja/articles/360007899191)
- [WOVN lanza la nueva función «método Proxy» - PR TIMES](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Impresiones de traducir un sitio WordPress con el SaaS WOVN - Qiita](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Sitio oficial de WOVN.io (Centro de ayuda)](https://support.wovn.io/hc/ja)
