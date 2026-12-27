---
layout: ec-guide-post.njk
title: "Search Console ya muestra los clics del Modo IA y de AI Overviews: cómo leer la cuota de impresiones de IA y qué hacer en una tienda online transfronteriza (diciembre de 2026)"
description: "El 1 de diciembre de 2026, Google añadió clics y CTR del Modo IA y de AI Overviews al informe de IA generativa de Search Console. Dónde verlos, qué no muestran, cómo leer la cuota de impresiones y qué revisar si no aparecen datos, con la vista por país y por página para tiendas online transfronterizas."
thumbnail: https://images.unsplash.com/photo-1562577309-4932fdd64cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: ec-marketing
locale: es
tags:
  - ec-guide
  - Search Console
  - AI Overviews
  - Modo IA
  - AIO
  - comercio electrónico transfronterizo
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios de comercio electrónico
---

## Resumen rápido: cómo ver los clics del Modo IA y de AI Overviews en Search Console

En el informe «Rendimiento de la IA generativa» de Search Console ya puede ver los clics y el CTR (porcentaje de clics) que AI Overviews y el Modo IA dirigen a su sitio. Google anunció el 1 de diciembre de 2026 que había añadido clics y CTR medio a un informe que antes solo mostraba impresiones.

Conviene tener claros estos 4 puntos:

1. **Dónde verlo**: en Search Console, dentro de «Rendimiento de búsqueda», la sección «IA generativa». Puede desglosarse por página, país, dispositivo y fecha
2. **Qué no se ve**: no aparecen las consultas individuales ni la posición media. La ayuda oficial tampoco describe ninguna forma de separar AI Overviews y Modo IA
3. **Cómo se cuenta**: los clics de la IA también forman parte de los datos habituales del tipo de búsqueda «Web»; si los suma a los clics normales, los cuenta dos veces
4. **Vista por temas**: en lugar de consultas, se están lanzando de forma gradual los «grupos de consultas» (búsquedas similares agrupadas) y la «cuota de impresiones» (cuota de impresiones de IA), empezando por algunas propiedades

Este artículo resume, a partir de la información oficial de Google, cómo leer los datos, qué precauciones tomar y cómo aprovecharlos en una tienda online transfronteriza (a diciembre de 2026).

## ¿Qué cambió en Search Console el 1 de diciembre de 2026?

Google presentó cuatro novedades el 1 de diciembre de 2026, y la mayor es que los informes de IA generativa ahora incluyen clics y CTR medio. Según Google, el 50 % de los sitios con impresiones diarias en funciones de IA tiene en ellas un CTR más alto que en la búsqueda en conjunto.

| Novedad | Contenido | Disponibilidad |
|---|---|---|
| Clics y CTR de la IA | Añadidos a los informes de IA generativa de Búsqueda (AI Overviews, Modo IA) y Discover | Desde el 1 de diciembre |
| Grupos de consultas de IA y cuota de impresiones | Agrupa por similitud las búsquedas en las que apareció su sitio | De forma gradual, empezando por algunas propiedades en todo el mundo |
| Informe de IA generativa para propiedades de plataformas | También disponible para cuentas verificadas de YouTube, Instagram, TikTok y X | Desde el 1 de diciembre |
| Grupos de propiedades | Reúne en un solo resumen las cifras del sitio web y de las propiedades de plataformas | De forma gradual, empezando por algunos usuarios |

El propio informe de rendimiento de la IA generativa se lanzó el 31 de agosto de 2026 para todas las propiedades del mundo.

## ¿Dónde se ven los clics del Modo IA y de AI Overviews?

Los clics del Modo IA y de AI Overviews se ven en Search Console, en «IA generativa», dentro de «Rendimiento de búsqueda». Su nombre oficial en la ayuda es «Informe de rendimiento de la IA generativa (Búsqueda)».

### Cómo abrirlo y qué métricas ofrece

1. En Search Console, elija la propiedad del sitio que quiere revisar
2. En el menú de la izquierda, abra «IA generativa», bajo «Rendimiento de búsqueda»
3. Cambie entre «Total de clics», «Total de impresiones» y «CTR medio» sobre el gráfico
4. Consulte el desglose en las pestañas situadas bajo el gráfico (páginas, países, dispositivos, fechas)

| Métrica | Significado |
|---|---|
| Clics | Número de veces que un usuario hizo clic en el sitio desde una función de IA generativa de la Búsqueda de Google |
| Impresiones | Número de veces que se mostró a un usuario un enlace al sitio en una función de IA generativa |
| CTR | Clics divididos entre impresiones |
| País | País desde el que se hizo la búsqueda |
| Tipo de búsqueda | Web (basada en texto) y web con imágenes, por ejemplo con Google Lens (multimodal) |

Las funciones incluidas son AI Overviews (resúmenes de IA) y el Modo IA. No se incluyen los experimentos de Search Labs ni los datos de servicios de Google ajenos a la Búsqueda, como la aplicación Gemini.

### Reglas de recuento

- **El gráfico cuenta por propiedad**: si una misma respuesta de IA muestra dos enlaces al mismo sitio, el gráfico lo cuenta como una impresión. Las «páginas» de la tabla cuentan por página, así que los totales pueden no coincidir
- **Los datos más recientes son provisionales**: pueden cambiar en pocas horas
- **Las fechas siguen la hora del Pacífico**: pueden diferir en un día de la hora peninsular española. Si mira semanas o meses, es menos probable que los lea mal
- **Al exportar, se convierte en «0»**: los símbolos «~» y «-» de la pantalla aparecen como «0» en los datos exportados

## Lo que Search Console no muestra

El informe de IA generativa no muestra consultas individuales, posiciones ni el contenido de las respuestas de la IA. Google explica que las búsquedas con IA suelen ser largas, conversacionales y únicas, y que, para cumplir normas de privacidad estrictas, no se publican consultas individuales.

- Consultas individuales: en su lugar se ofrecen grupos de consultas
- Posición: el anuncio de Google indica que no se incluye la posición media
- Desglose entre AI Overviews y Modo IA: la ayuda no describe una vista que los separe
- Visitas desde IA de otras empresas, como ChatGPT o Perplexity: no están incluidas; compruébelas en las fuentes de referencia de su propia analítica web
- Menciones sin enlace: las impresiones se definen como «veces que se mostró un enlace a su sitio», por lo que no se puede saber si su nombre aparece en una respuesta de IA

## Diferencia con el rendimiento de búsqueda habitual: sumar cuenta dos veces

Las cifras del informe de IA generativa forman parte de los datos del tipo de búsqueda «Web» del «Rendimiento de búsqueda» habitual. La ayuda indica que el informe de rendimiento de la IA generativa incluye datos del tipo de búsqueda «Web» del informe de rendimiento en los resultados de búsqueda. Por eso, no sume los clics de la IA a los clics normales para obtener un total.

### Ejemplo de cálculo: obtener su propio «porcentaje de IA»

Las cifras siguientes son un ejemplo inventado para mostrar el procedimiento de cálculo. Abra los dos informes con el mismo período y el mismo tipo de búsqueda (web, texto), anote los totales y divida.

| Métrica | Búsqueda habitual (web) | IA generativa | Proporción de la IA generativa |
|---|---|---|---|
| Impresiones | 20.000 | 4.000 | 4.000 ÷ 20.000 = 20 % |
| Clics | 500 | 60 | 60 ÷ 500 = 12 % |
| CTR | 500 ÷ 20.000 = 2,5 % | 60 ÷ 4.000 = 1,5 % | 1,5 ÷ 2,5 = 0,6 veces |

En este ejemplo, los clics suman 500 (no 560). De ellos, 60, es decir, el 12 %, se interpretan como clics procedentes de funciones de IA.

## ¿Es menor el CTR de la IA? Lo que dice Google y lo que informan otras empresas

Que el CTR de la IA sea mayor o menor que el de la búsqueda habitual depende del sitio. El «más alto en el 50 % de los sitios» de Google cuenta el número de sitios. En cambio, en los análisis publicados por otras empresas destacan los casos en que el CTR de la IA es más bajo en los sitios con muchas impresiones.

| Fuente | Muestra y período | Resultado comunicado |
|---|---|---|
| Pivote | 15 sitios, del 2 al 29 de noviembre de 2026 | CTR medio de las funciones de IA: 1,59 %; búsqueda en conjunto: 2,80 % (unas 0,6 veces). Solo en 1 sitio fue más alto el de la IA |
| Gladcube | 4 sitios propios, del 12 de noviembre al 1 de diciembre de 2026 | CTR de la búsqueda con IA entre 0,7 y 1,5 veces el CTR global. Entre el 8 y el 22 % de los clics procedían de la búsqueda con IA |
| StudioHawk | Mediana de 30 sitios, del 30 de agosto al 29 de noviembre de 2026 | CTR de la IA: 1,7 %. Proporción de la IA en los clics de Google en tiendas online: 8,1 % |

StudioHawk también informa de que el CTR de la IA fue de aproximadamente el 2 % en páginas de producto, categoría y tienda, y de aproximadamente el 1 % en artículos de blog. La interpretación es que los artículos cuyo tema ya cubre la respuesta de la IA reciben menos clics, mientras que las páginas a las que apunta la respuesta, como las de producto, reciben más. Como se trata de análisis de pocos sitios, el punto de partida es comprobarlo en su propio informe, no en la media de otros.

## Cómo leer los clics de la IA en una tienda online transfronteriza

En una tienda online transfronteriza, las dos vistas «País» y «Página» permiten saber dónde se generan las visitas desde la IA.

### Por país

La pestaña «Países» agrupa los datos por el país desde el que se buscó. Si pone lado a lado las impresiones, los clics y el CTR de cada país en el que quiere vender, podrá ver las diferencias entre mercados. Las cifras siguientes también son un ejemplo inventado para mostrar cómo leerlas.

| País | Impresiones | Clics | CTR |
|---|---|---|---|
| Estados Unidos | 3.000 | 45 | 1,5 % |
| Reino Unido | 800 | 8 | 1,0 % |
| Alemania | 200 | 5 | 2,5 % |

El CTR de Alemania parece el más alto, pero son solo 5 clics, y con un clic más o menos la proporción cambia mucho. En los países con pocas impresiones, conviene ampliar el período y mirar por meses para evitar interpretaciones erróneas.

### Por página

En la pestaña «Páginas» se ven las cifras de cada URL a la que enlazó la IA. En un sitio multilingüe, comparar las URL por idioma permite saber qué versión se muestra y recibe clics en las funciones de IA.

1. Revise las páginas con más clics y compruebe si predominan las de producto, las de categoría o el blog
2. En las páginas con muchas impresiones y pocos clics, añada información que la respuesta de la IA por sí sola no ofrece: condiciones de precio, gastos de envío, tablas de tallas o estudios propios
3. Contraste la misma página con el rendimiento de búsqueda habitual y calcule qué parte de los clics procede de la IA

### Una vez al mes, con las mismas condiciones

El informe puede descargarse con el botón de exportar. Si una vez al mes guarda la tabla por páginas con el mismo período y el mismo tipo de búsqueda, podrá comparar, por ejemplo, el antes y el después de reescribir una página. Desde el 9 de diciembre, la API de Search Analytics también permite obtener clics, impresiones y CTR indicando `generativeAi` en `scope`. Los datos históricos llegan hasta el 18 de mayo de 2026.

## Cómo leer la cuota de impresiones de IA

La cuota de impresiones es el porcentaje de respuestas de IA, para un grupo de consultas, que incluyeron al menos un enlace a su sitio.

- Se encuentra en el informe Search Console Insights, en la sección «Queries leading to your site», dentro de la nueva tarjeta «Generative AI features»
- Agrupa las búsquedas similares en los grupos «Principales», «En alza» y «A la baja», y muestra las impresiones y la cuota de cada grupo
- La cuota se muestra en cinco rangos, de 0–20 % a 80–100 %. Se incluyen los grupos de consultas con más de 100 impresiones
- Se despliega de forma gradual, empezando por algunas propiedades en todo el mundo, por lo que es posible que aún no la vea en su pantalla

La guía de Google recomienda usar los grupos en alza como pista para el siguiente contenido y plantearse revisar el contenido si la cuota es baja en los temas centrales de su negocio.

## Qué revisar si no aparecen datos

1. **No se muestra el informe**: según la ayuda, suele ocurrir cuando el sitio aún no ha obtenido suficientes impresiones en funciones de IA generativa
2. **Ajuste de inclusión**: compruebe que, en «Configuración», «IA generativa en Búsqueda» esté en «Incluir enlaces y contenido del sitio en las funciones de IA generativa de Búsqueda». Si elige «Excluir», no se generan impresiones ni tráfico en funciones de IA
3. **Indexación y condiciones de visualización**: Google indica que, para aparecer en funciones de IA generativa, la página debe estar indexada, poder mostrar un fragmento en los resultados de búsqueda y cumplir los requisitos técnicos
4. **No aparecen grupos de consultas**: al desplegarse de forma gradual, puede ver el informe de clics y que la tarjeta aún no aparezca
5. **Del 9 al 11 de noviembre de 2026**: según la página de anomalías de datos de Google, un error de registro hizo que en ese período se contabilizaran menos impresiones. Si incluye esos días en una comparación, el CTR puede parecer más alto de lo real

## Lo que Google recomienda para la búsqueda con IA

Google explica en su guía oficial que el SEO básico sigue siendo válido también para las funciones de IA generativa. Lo central es crear contenido original y de gran valor y mantener la información importante correcta y actualizada; Google indica expresamente que archivos o marcado especiales como llms.txt, fragmentar el contenido o reescribirlo para la IA no son necesarios para aparecer en la Búsqueda de Google.

## Ver el tráfico de un sitio para el extranjero con Leap

Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, incluye una analítica de accesos que muestra las visitas por país y sirve para hacer pruebas de marketing por país (estudio de mercado).

![Pantalla de analítica de accesos de Leap](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## Preguntas frecuentes

**Q. ¿Puedo ver los clics de AI Overviews y del Modo IA también en la Search Console de España?**

A. Sí. Google anunció que, desde el 1 de diciembre de 2026, los sitios de todo el mundo pueden consultar los clics y el CTR de las funciones de IA, incluidos AI Overviews y el Modo IA, junto a las impresiones.

**Q. ¿Se pueden ver por separado los clics de AI Overviews y del Modo IA?**

A. No. La ayuda oficial no describe una vista que los separe, así que se consultan como una cifra conjunta.

**Q. ¿Puedo sumar los clics del informe de IA generativa a los de la búsqueda habitual?**

A. No los sume. El informe de IA generativa incluye datos del tipo de búsqueda «Web» del informe de rendimiento en los resultados de búsqueda, así que sumarlos supone contar dos veces.

**Q. ¿Puedo saber qué palabras buscó el usuario en el Modo IA?**

A. No, no se pueden ver las consultas individuales. Google alega normas de privacidad para no mostrarlas y, en su lugar, ofrece grupos de consultas y la cuota de impresiones, empezando por algunas propiedades.

**Q. ¿Es el CTR de la IA más bajo que el de la búsqueda habitual?**

A. Depende del sitio. Google afirma que en el 50 % de los sitios con impresiones diarias en funciones de IA el CTR es más alto allí. En cambio, un análisis de 15 sitios informa de una media de unas 0,6 veces el CTR global. Compruébelo en su propio informe, con el mismo período y el mismo tipo de búsqueda.

## Resumen y conclusiones

El informe de IA generativa de Search Console ahora incluye los clics y el CTR del Modo IA y de AI Overviews. Se ha pasado de la sensación de que «parece que aparecemos en la IA» a poder comprobar con cifras cuántas veces se mostró el sitio y cuántas se hizo clic.

Lo que se desprende es que saber leer las cifras es fundamental. Los clics de la IA forman parte de la búsqueda web habitual y no deben sumarse. Solo se ven las funciones de IA de la Búsqueda de Google; ni las consultas individuales ni las IA de otras empresas están incluidas. En una tienda online transfronteriza, el desglose por país y por página de cada idioma muestra en qué mercados se generan visitas desde la IA.

Empiece este mes abriendo los dos informes con el mismo período, calculando el porcentaje de la IA y exportando una vez los clics por página para registrarlos.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Deeper insights into your Search generative AI and property group performance in Search Console - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Generative AI performance data and platform properties in the Search Console API - Google Search Central Blog](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Build your audience and measure performance with new Search updates - Google The Keyword](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)
- [Informe de rendimiento de la IA generativa (Búsqueda) - Ayuda de Search Console](https://support.google.com/webmasters/answer/16984139?hl=es)
- [Ajuste de IA generativa en la Búsqueda - Ayuda de Search Console](https://support.google.com/webmasters/answer/16908024?hl=es)
- [Anomalías en los datos de Search Console - Ayuda de Search Console](https://support.google.com/webmasters/answer/6211453?hl=es)
- [Optimizar tu sitio web para las funciones de IA generativa de la Búsqueda de Google - Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=es)
- [Search Console generative AI report clicks: 15 sites of real data - Pivote](https://pivo-te.co.jp/article/1062)
- [Search Console AI click-through rate: a test on four of our own sites - INSIGHT CUBE (Gladcube)](https://www.glad-cube.com/insightcube/archives/4325)
- [AI Overview and AI Mode clicks are now in Search Console - StudioHawk](https://studiohawk.com.au/blog/google-search-console-ai-click-data)
