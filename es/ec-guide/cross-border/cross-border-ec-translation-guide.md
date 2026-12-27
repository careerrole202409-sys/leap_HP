---
layout: ec-guide-post.njk
title: "Cómo traducir una tienda de comercio electrónico transfronterizo: fichas de producto, pago y correos"
description: "Qué traducir en el comercio electrónico transfronterizo y cómo combinar la traducción automática con la revisión humana, según fuentes oficiales. Incluye cómo traducir fichas de producto, pantallas de pago y correos de pedido, precauciones con la traducción automática, la diferencia entre traducción y localización y una estimación de costes."
thumbnail: https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: es
tags:
  - ec-guide
  - comercio electrónico transfronterizo
  - traducción
  - traducción automática
  - localización
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Un equipo de expertos en comercio electrónico
---

## Resumen rápido: cómo traducir una tienda de comercio electrónico transfronterizo

Traducir una tienda de comercio electrónico transfronterizo consiste en pasar los textos de una tienda online japonesa al idioma del país de destino. No se limita a las fichas de producto: abarca todos los textos del proceso de compra, desde el carrito y las pantallas de pago hasta los correos de confirmación del pedido y la información sobre envíos y devoluciones.

- **Qué traducir**: empiece por las fichas de producto y siga con todo el proceso de compra (carrito, pago, correos, información de envíos y devoluciones). Si queda texto en japonés en mitad del proceso, es más probable que el cliente abandone en ese punto
- **Cómo traducir**: un método realista es crear un borrador con traducción automática y que un hablante nativo revise las partes donde un error cuesta más: nombres de producto, ingredientes, tallas, advertencias y condiciones de devolución
- **Qué vigilar**: definir en un glosario cómo se tratan las marcas y los números de modelo, adaptar tallas y unidades al mercado local y probar el proceso de compra completo antes de publicar
- **Traducción y localización**: la traducción sustituye el texto por otro idioma; la localización adapta además la moneda, las unidades, los medios de pago y los envíos. Entre los motivos para abandonar una compra, los envíos y el pago se citan más que el idioma
- **Orientación de costes**: la API de Google Cloud Translation cuesta 20 dólares por millón de caracteres (a diciembre de 2026). Traducir 300 productos a 3 idiomas supone entre unos pocos dólares y unas decenas de dólares en traducción automática

## Qué traducir en una tienda de comercio electrónico transfronterizo

Traduzca los textos que ayudan a decidir la compra y los que aparecen durante el proceso de compra. El blog y los banners pueden esperar.

Como guía, siga este orden.

| Prioridad | Qué traducir | Motivo |
|---|---|---|
| 1 | Fichas de producto (nombre, descripción, tabla de tallas, materiales, advertencias) | Son lo que el comprador usa para decidirse |
| 2 | Botones y mensajes de error del carrito y del pago | Para que el comprador no se quede atascado a mitad del proceso |
| 3 | Correos de confirmación del pedido y de envío | Reducen la inquietud tras hacer el pedido |
| 4 | Información de envío, devolución y pago, y preguntas frecuentes | Responden a las dudas previas a la compra |
| 5 | Condiciones de uso, política de privacidad y condiciones de venta | Tienen implicaciones legales, así que hay que evitar que los contenidos se contradigan |
| 6 | Blog, banners y boletines | Se amplían a medida que se observa el efecto en las ventas |

Según una encuesta de BEENOS de julio de 2026, el 68,6 % de los 838 usuarios extranjeros de Buyee había intentado comprar directamente en una tienda online japonesa y desistió. El tercer motivo es «El sitio solo estaba en japonés y no pude entender cómo hacer el pedido ni la descripción del producto» (30,3 %).

### Qué elementos traducir en las fichas de producto

En las fichas de producto se traducen los siguientes elementos.

- Nombre del producto, eslogan y descripción
- Tamaño, peso, capacidad, material e ingredientes
- Modo de empleo, precauciones de uso e instrucciones de cuidado
- Texto dentro de las imágenes (el texto incrustado en una imagen no cambia al traducir el texto de la página, por lo que se sustituye la imagen)
- El título y la descripción que aparecen en los resultados de búsqueda

Las marcas y los números de modelo se dejan sin traducir o se unifican con una grafía fija. Esta decisión se incluye en el glosario que se explica más abajo.

### Traduzca también el pago y los correos

Según el Centro de ayuda de Shopify, el pago se muestra en el idioma en que el cliente navega por la tienda. Las notificaciones por correo, como la confirmación del pedido, se envían automáticamente en el idioma en que el cliente hizo el pedido, siempre que haya una traducción disponible. Las traducciones de las notificaciones por correo se añaden con la aplicación de traducción de Shopify, «Translate & Adapt».

En cualquier servicio puede ocurrir que cambie el idioma de la pantalla y el correo siga en japonés. Antes de publicar, haga un pedido real como comprador extranjero y revise el texto hasta el correo de confirmación que recibe.

## Cuatro métodos de traducción: combine traducción automática y revisión humana

Un método realista es crear un borrador con traducción automática y que una persona revise las partes importantes. Los cuatro métodos se diferencian así.

| Método | Coste | Cuándo conviene |
|---|---|---|
| Solo traducción automática | Bajo | Revisión interna del contenido o ventas de prueba con pocos productos. Si se publica tal cual, quedan expresiones poco naturales y errores de traducción |
| Traducción automática más revisión de un nativo | Medio | Adecuado para muchos negocios de comercio electrónico. Una persona corrige solo las partes importantes, como nombres de producto y advertencias |
| Traducción humana desde cero | Alto | Productos de precio elevado o presentaciones de marca, donde el propio texto influye en las ventas |
| Aplicaciones de traducción y herramientas de multilingüismo | Según el producto | Cuando hay que traducir cada vez que se añade o actualiza un producto. Reducen el trabajo de actualización |

Tanto Shopify como Stripe recomiendan la revisión de un hablante nativo, porque la traducción automática por sí sola produce traducciones literales y errores.

### Qué revisa una persona y qué se deja a la máquina

Si una persona revisa todo, aumentan el coste y el tiempo. Aplique la revisión humana en orden de mayor a menor impacto de los errores.

- **Lo revisa una persona**: nombres de producto y de marca, ingredientes y materiales, tallas, capacidades y unidades, precauciones de uso, condiciones de devolución y garantía, y expresiones que apelan a las emociones, como los eslóganes
- **Se puede dejar en traducción automática**: tablas de especificaciones estandarizadas y descripciones con muchas repeticiones

## Cómo traducir una tienda transfronteriza: 7 pasos

La traducción se realiza en estos 7 pasos.

1. Decida los países y los idiomas de venta (cómo hacerlo se explica en [¿Basta con el inglés en el comercio electrónico transfronterizo? Cómo elegir los idiomas y cuánto inglés necesitas](/es/ec-guide/cross-border/cross-border-ec-language-selection/))
2. Decida el alcance y la prioridad de la traducción (siga el orden de la tabla anterior)
3. Cree un glosario (marcas, números de modelo, nombres de categorías y reglas de escritura de las tallas)
4. Cree el borrador con traducción automática
5. Que un hablante nativo del idioma revise y corrija las partes importantes
6. Compruebe el proceso de compra completo, desde la página de inicio hasta la finalización del pago y el correo
7. Tras la publicación, traslade también los cambios a cada idioma, empezando por la información relacionada con la compra, como precios, gastos de envío y condiciones de devolución

No amplíe a muchos idiomas desde el principio: compruebe primero 1 o 2 idiomas y luego añada más. Stripe también explica que, al principio, centrarse en 1 o 2 idiomas y trabajarlos a fondo da mejores resultados.

## Precauciones al usar la traducción automática

Al usar traducción automática, tenga en cuenta lo siguiente.

### 1. Unifique marcas, números de modelo y términos

Los nombres propios son una parte en la que la traducción automática confunde fácilmente el significado. Algunos servicios de traducción, como DeepL, tienen una función de glosario en la que se registran las traducciones de los términos. La cantidad que se puede registrar depende del plan. Incluya en el glosario marcas, números de modelo y denominaciones de tallas, y entregue el mismo glosario tanto a la herramienta de traducción como a los traductores externos.

### 2. Reformule las expresiones que apelan a las emociones

Las expresiones onomatopéyicas japonesas que describen texturas, como la sensación hidratante o esponjosa, pueden no entenderse si se traducen literalmente. Vuelva a explicar las características del producto con las palabras que usan los compradores locales.

### 3. Adapte tallas, unidades y fechas al mercado local

Los centímetros y las pulgadas, los kilogramos y las libras, y el orden de las fechas varían según el país. Indique las tallas en centímetros y pulgadas, y escriba el mes con letras en las fechas para evitar malentendidos.

### 4. Compruebe el cambio de longitud y el diseño

La longitud de los textos cambia según el idioma. Según Shopify, si «Envío gratuito» pasa a ser «Free Shipping» en inglés, en un botón diseñado para el japonés el texto se desborda o salta de línea. En los idiomas que se leen de derecha a izquierda, el diseño se invierte horizontalmente.

### 5. Revise los campos de los formularios

Si la lectura del nombre en katakana (furigana) es obligatoria, un comprador extranjero no puede completarla. En el campo de dirección, el formato del código postal y del estado o provincia también varía según el país. Compruebe que el formulario pueda completarlo un comprador del extranjero.

### 6. Mantenga toda la página en el mismo idioma

Google Search Central advierte de que, si solo se traducen las partes comunes, como el menú y los botones, y el texto principal se deja en el idioma original, los idiomas se mezclan y se perjudica la experiencia del usuario. También recomienda usar una URL distinta para cada idioma y no redirigir automáticamente a otra versión de idioma basándose en una suposición sobre el idioma del usuario. Las páginas sin traducir se publican cuando la traducción esté terminada.

## Diferencia entre traducción y localización

La traducción es el trabajo de pasar el texto a otro idioma. La localización es el trabajo de adaptar, además del texto, la moneda, los medios de pago, las unidades, las fechas, el diseño y las condiciones de envío y devolución al comprador local (definición de Shopify).

No conviene quedarse solo en la traducción porque el idioma no es el único motivo para abandonar una compra. En la encuesta de BEENOS, los motivos para desistir de comprar en tiendas online japonesas fueron los siguientes.

| Motivo para desistir de la compra | Porcentaje |
|---|---|
| No se admitían envíos al extranjero | 69,9 % |
| No se podía usar la tarjeta de crédito ni el medio de pago del propio país | 43,4 % |
| El sitio solo estaba en japonés y no pude entender cómo hacer el pedido ni la descripción del producto | 30,3 % |

La encuesta se hizo a usuarios extranjeros de Buyee y no refleja la tendencia de los consumidores extranjeros en general. Aun así, muestra que, después de traducir, hay que preparar el envío y el pago. Estos temas se tratan en [Comparativa de servicios de pago para el comercio electrónico transfronterizo: comisiones y divisas admitidas](/es/ec-guide/cross-border/cross-border-ec-payment-service-comparison/) y en [Páginas legales del comercio electrónico transfronterizo: aviso de la ley japonesa Tokushoho y política de privacidad para tiendas en el extranjero](/es/ec-guide/cross-border/cross-border-ec-legal-pages-tokushoho-privacy-policy/).

## Estimación del coste de traducción: la traducción automática cuesta unos pocos dólares

El coste de la traducción automática depende del número de caracteres traducidos. La tarifa de Google Cloud Translation incluye gratis los primeros 500.000 caracteres de cada mes (aplicados como un crédito mensual de 10 dólares) y cobra 20 dólares por millón de caracteres por encima de esa cantidad (a diciembre de 2026; el crédito no se acumula para el mes siguiente).

Suponiendo una descripción de 800 caracteres por producto (hipótesis para la estimación) y una traducción a 3 idiomas, el resultado es el siguiente.

| Número de productos | Caracteres traducidos (total de 3 idiomas) | Coste de la traducción automática |
|---|---|---|
| 300 productos | 720.000 caracteres | Unos 4,4 dólares (720.000 caracteres × 20 dólares ÷ 1.000.000 de caracteres − 10 dólares) |
| 1.000 productos | 2.400.000 caracteres | Unos 38 dólares (2.400.000 caracteres × 20 dólares ÷ 1.000.000 de caracteres − 10 dólares) |

Estas cifras corresponden solo al borrador hecho con la API de traducción automática y no incluyen el coste de la revisión humana. El coste de encargarlo a personas se calcula multiplicando el número de caracteres por la tarifa del proveedor. Por ejemplo, si personas tradujeran 720.000 caracteres, bastaría una diferencia de 1 yen por carácter para que la diferencia fuera de 720.000 yenes. La forma de contener el coste no es que las personas lo traduzcan todo, sino reducir las partes que revisan. Confirme la tarifa del proveedor con un presupuesto.

## Si traduce y localiza con Leap

Con Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, al elegir un idioma y un país de destino la IA propone cambios de localización que se pueden aplicar directamente. Se puede definir el país de venta de cada producto, y los precios se convierten automáticamente desde la divisa base de cada producto a dólares estadounidenses, euros y yenes japoneses (a noviembre de 2026). El número de idiomas depende del plan: Free incluye 1 idioma, Starter 3, Basic 5 y Standard 10.

## Preguntas frecuentes

**Q. ¿Puedo publicar las fichas de producto de una tienda transfronteriza solo con traducción automática?**

A. No se recomienda. Use la traducción automática como borrador y haga que un hablante nativo del idioma revise nombres de producto, ingredientes, tallas, advertencias y condiciones de devolución antes de publicar. Tanto Shopify como Stripe señalan que la traducción automática por sí sola deja errores de traducción y expresiones poco naturales.

**Q. ¿Hasta dónde hay que traducir en una tienda transfronteriza?**

A. Empiece por las fichas de producto y traduzca después el carrito, las pantallas de pago, los correos de confirmación del pedido y la información de envíos y devoluciones. Si queda texto en japonés en el proceso de compra, es más probable que el cliente abandone. El blog y los banners se amplían después.

**Q. ¿Qué diferencia hay entre traducción y localización?**

A. La traducción sustituye el texto por otro idioma; la localización adapta además la moneda, el pago, las unidades y el diseño al comprador local. Los compradores extranjeros que desistieron de comprar en tiendas online japonesas citan la falta de envíos y de medios de pago más que el idioma.

**Q. ¿Cuánto cuesta la traducción automática?**

A. En Google Cloud Translation, los primeros 500.000 caracteres de cada mes son gratuitos y el resto cuesta 20 dólares por millón de caracteres (a diciembre de 2026). Traducir descripciones de 800 caracteres de 300 productos a 3 idiomas cuesta unos 4,4 dólares. El coste de la revisión humana se suma aparte.

**Q. ¿Cómo se traducen las fichas de producto en Shopify?**

A. Añada un idioma en el panel de administración e introduzca las traducciones. Con la aplicación «Translate & Adapt» que ofrece Shopify, se pueden importar traducciones en CSV y usar la traducción automática. Al publicar el idioma, el pago y las notificaciones por correo también se muestran en el idioma del cliente.

## Resumen y conclusiones

Al traducir una tienda transfronteriza, lo primero no es cuán exactamente traducir, sino qué traducir y en qué orden. Traduzca siguiendo el proceso de compra: desde las fichas de producto que influyen en la decisión, pasando por el pago y los correos, hasta la información de envíos y devoluciones.

La traducción automática es barata, así que puede usarla con soltura para los borradores. Si destina el presupuesto ahorrado a la revisión por nativos de las partes donde un error pesa más, como nombres de producto, ingredientes y advertencias, equilibrará calidad y coste. Aun así, la traducción por sí sola no garantiza que se complete la compra: también hay que preparar el envío y el pago para el mercado local.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [¿Qué es la localización de un sitio web? 7 claves para lograrla (en japonés) - Shopify Japón](https://www.shopify.com/jp/blog/website-localization)
- [Gestión de idiomas (en japonés) - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/markets/languages/manage-languages)
- [Checkout and notifications - Shopify Help Center](https://help.shopify.com/en/manual/international/languages/checkout-and-notifications)
- [Shopify Translate & Adapt - Shopify App Store](https://apps.shopify.com/translate-and-adapt)
- [Estrategia de localización para triunfar en el comercio electrónico transfronterizo desde Japón (en japonés) - Stripe](https://stripe.com/jp/resources/more/localization-cross-border-ecommerce-japan)
- [BEENOS publica su encuesta sobre el uso del comercio electrónico transfronterizo (en japonés) - BEENOS](https://beenos.com/news-center/detail/20260903_bns_pr/)
- [Gestión de sitios multirregionales y multilingües (en japonés) - Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=ja)
- [Cloud Translation pricing - Google Cloud](https://cloud.google.com/translate/pricing)
- [DeepL Pro - DeepL](https://www.deepl.com/en/pro)
- [Precios - Leap](https://www.leap.site/es/pricing/)
