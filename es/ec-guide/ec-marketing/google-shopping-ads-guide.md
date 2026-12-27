---
layout: ec-guide-post.njk
title: "Configuración y optimización de Google Shopping | Estrategia de pujas y feed de productos para maximizar el ROAS"
description: "Cómo funciona Google Shopping, cómo configurar Merchant Center, crear el feed de productos y elegir entre Performance Max y Shopping estándar. Incluye estrategia de pujas y etiquetas personalizadas para maximizar el ROAS."
thumbnail: https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-06-23
topic: marketing
locale: es
tags:
  - ec-guide
  - Google Ads
  - captación de clientes y publicidad
  - ROAS
  - P-MAX
  - marketing
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Un equipo de expertos en negocios internacionales
---

## Resumen rápido: lo que debe saber para maximizar el ROAS con Google Shopping

Al gestionar una tienda online, tarde o temprano aparecen problemas como «no consigo tráfico» o «invierto en publicidad, pero el ROAS no es estable». Una de las herramientas más útiles en esos casos es Google Shopping.

Google Shopping es un formato publicitario que muestra la imagen del producto, el precio y el nombre de la tienda en la parte superior de los resultados de búsqueda de Google. A diferencia de los anuncios de texto, el usuario ve el aspecto y el precio del producto antes de hacer clic, por lo que resulta más fácil dirigir a su sitio solo a quienes tienen una intención de compra alta.

Para la publicación hay que registrar un feed de productos en Google Merchant Center (GMC) y vincularlo con una cuenta de Google Ads. Hay tres formas principales de crear el feed: introducción manual en una hoja de cálculo, archivo XML y sincronización automática con plataformas de comercio electrónico como Shopify. Cada una tiene ventajas y aspectos que vigilar.

Hay dos tipos de campaña: «Shopping estándar» y «P-MAX». P-MAX, donde la IA optimiza automáticamente todos los lugares de publicación, es adecuada para principiantes. Shopping estándar encaja con usuarios de nivel intermedio o superior que quieren controlar el ROAS por grupo de productos.

Este artículo explica paso a paso, desde el nivel principiante hasta el intermedio, la apertura de GMC, la creación del feed, la configuración de campañas y el control del ROAS por grupo de productos con etiquetas personalizadas. También presenta casos en los que mejorar el feed de productos elevó mucho el ROAS. Le invitamos a leerlo hasta el final.

## ¿Qué es Google Shopping? Cómo funciona y tres ventajas

### Una visibilidad superior a la de los anuncios de búsqueda

Google Shopping muestra anuncios en formato de carrusel en la parte superior de los resultados de búsqueda de Google, según la palabra clave que escribe el usuario. Con frecuencia aparecen por encima de los anuncios de búsqueda de texto y ocupan mucho espacio en la pantalla del móvil. Cuando se introduce una búsqueda con el nombre de un producto, como «zapatillas hombre», se muestran en lista la imagen, el precio y el nombre de la tienda, y el usuario puede comparar varios productos a la vez.

La publicación no se limita a los resultados de búsqueda: también llega a la pestaña Shopping, Google Imágenes, YouTube y Google Maps. Con las campañas P-MAX, los anuncios se publican además en Gmail, la Red de Display de Google y las ubicaciones de Demand Gen, de modo que una sola campaña cubre numerosos puntos de contacto.

### Mostrar la información antes del clic para aumentar la probabilidad de compra

Una gran ventaja de Google Shopping es que el usuario puede ver el nombre del producto, el precio y el nombre de la tienda antes de hacer clic. Solo llegan al sitio quienes ya conocen el producto, lo que reduce el riesgo de que abandonen porque «no era lo que esperaban».

Además, el cobro es por clic (en las campañas de Shopping estándar), así que, si el anuncio se muestra pero nadie hace clic, no se genera ningún coste. Como permite captar a usuarios con alta intención de compra, es un formato cuya rentabilidad resulta fácil de controlar para los negocios de comercio electrónico.

### El coste por clic suele ser menor que en la búsqueda

En igualdad de condiciones, el coste por clic (CPC) de Google Shopping tiende a ser menor que el de los anuncios de búsqueda. Hay dos razones principales: muchos competidores aún no han entrado por la complejidad de la configuración y existen varias ubicaciones disponibles. En el caso de un anunciante, cambiar a Shopping redujo el CPA a aproximadamente una quinta parte respecto a la búsqueda. Si el CPC se mantiene bajo, con el mismo presupuesto se consiguen más sesiones y resulta más fácil pasar a acciones posteriores como el remarketing.

## Apertura y configuración inicial de Google Merchant Center, paso a paso

### Crear la cuenta y registrar los datos de la empresa

Para empezar con Google Shopping, primero se crea una cuenta de Google Merchant Center (GMC). Acceda a la página de registro, inicie sesión con la cuenta de Google que desee usar e introduzca el nombre de la tienda, el país y la zona horaria.

Una vez en el panel de administración, registre por orden los siguientes datos:

- Nombre oficial de la empresa (el nombre de tienda que verán los usuarios)
- Dirección y número de teléfono (necesarios para demostrar que el negocio existe realmente)
- Configuración de gastos de envío (se usa para calcular el «precio total» que se muestra en el anuncio)
- Configuración de impuestos (en Japón, lo habitual es registrar los precios con impuestos incluidos)

### Verificar la propiedad del sitio web (verificar y reclamar)

Muchos responsables se atascan primero en la «verificación de la propiedad del sitio web» al registrarse en GMC. Google ofrece varios métodos para comprobar que el anunciante administra realmente el sitio.

Si usa una plataforma de comercio electrónico como Shopify, BASE o STORES, lo más sencillo es pegar una etiqueta HTML en la sección head del sitio. En el panel de la plataforma suele haber un campo específico para el «código de verificación de Google»; basta con pegar el código para completar la verificación. Si ya tiene instalado Google Analytics o Google Tag Manager, también puede verificar mediante ellos.

### Vincular con la cuenta de Google Ads

Cuando termine la configuración de GMC, vincúlelo con su cuenta de Google Ads. En los ajustes de GMC, abra «Cuentas vinculadas», introduzca el ID de la cuenta de Google Ads que quiere vincular y envíe la solicitud. La vinculación se completa cuando aprueba la solicitud en Google Ads. Después, los datos de producto registrados en GMC se reflejan en Google Ads y ya puede crear campañas de Shopping.

## Cómo crear el feed de productos: tres opciones (hoja de cálculo, XML y sincronización con Shopify)

### Opción 1: creación manual en Hojas de cálculo de Google

Para crear el feed a mano, descargue la plantilla de Hojas de cálculo de Google desde «Productos > Feeds» en el panel de GMC. Tras completar los atributos necesarios, configure la «programación de recuperación» en «diaria»: al actualizar la hoja, el cambio llegará a GMC al día siguiente.

Los principales atributos obligatorios del feed son el identificador único del producto (id), el nombre (title), la descripción (description), la URL de la página del producto (link), la URL de la imagen (image_link), la disponibilidad (availability), el precio (price) y la marca (brand). El color (color), la talla (size) y el ID del grupo de productos (item_group_id) son opcionales, pero rellenarlos facilita llegar a usuarios que buscan con criterios detallados.

Es un método adecuado cuando hay pocos productos, las actualizaciones son poco frecuentes o se quiere empezar con una prueba.

### Opción 2: feed XML con integración de sistemas

Cuando el catálogo llega a cientos o miles de productos, la gestión manual en hojas de cálculo tiene sus límites. Entonces se recurre al feed en formato XML: su sistema de gestión de la tienda o su base de datos genera automáticamente un XML conforme a las especificaciones de Google y lo envía periódicamente a una URL indicada.

Este método exige una inversión inicial en desarrollo, pero, al cambiar los datos del producto, se reflejan automáticamente en GMC, de modo que las variaciones de precio y las roturas de stock se actualizan casi en tiempo real. Para los negocios con muchas referencias, lo realista es plantearse a la larga la integración XML para mantener una publicación estable.

### Opción 3: aplicación de una plataforma como Shopify (recomendada)

Con Shopify, basta con instalar el canal «Google y YouTube» desde la tienda de aplicaciones y conectarlo a la cuenta de GMC para que la sincronización del feed quede lista. Los datos de producto registrados en Shopify se convierten automáticamente al formato de Google y se envían a GMC. Al actualizar el stock o el precio, el cambio también se refleja en GMC, lo que reduce mucho el trabajo de gestión del feed.

En BASE, STORES y otras plataformas también hay aplicaciones con una función de sincronización similar, y es el camino más sencillo para quien empieza. Lo realista es empezar considerando la sincronización de la plataforma y pasar a XML cuando haga falta un control más fino del feed.

## P-MAX o Shopping estándar: guía para elegir

### Características de la campaña de Shopping estándar y casos en que conviene

La campaña de Shopping estándar es el formato tradicional: la publicación se limita a la Red de Búsqueda de Google y otras ubicaciones, y las pujas pueden ajustarse manualmente y al detalle por grupo de productos. Permite, por ejemplo, reforzar la puja en una categoría de margen alto o reducirla en una marca con mucha competencia.

Al crear la campaña, se elige «Ventas» como objetivo, «Shopping» como tipo de campaña y «Campaña de Shopping estándar» como subtipo. En la estrategia de puja se puede elegir entre «ROAS objetivo», «Maximizar clics» y «CPC manual».

Es un tipo de campaña adecuado para anunciantes de nivel intermedio o superior que ya han acumulado datos de conversión y quieren gestionar el ROAS por grupo de productos.

### Características de la campaña P-MAX y casos en que conviene

P-MAX (Performance Max) es un formato de campaña en el que la IA optimiza automáticamente la publicación en todas las ubicaciones a partir del feed de productos y de los recursos de imagen y texto registrados. Con una sola campaña se publica en Búsqueda, la pestaña Shopping, YouTube, Gmail, Display, Demand Gen y Google Maps, y la IA decide por sí misma las ubicaciones y las pujas con más probabilidades de dar resultado.

En la estrategia de puja se elige entre «Maximizar el valor de conversión» (con ROAS objetivo opcional) o «Maximizar conversiones» (con CPA objetivo opcional). Como el aprendizaje automático de Google se encarga de la optimización, no hacen falta ajustes detallados por ubicación. A cambio, hay menos transparencia sobre dónde se publican los anuncios que en Shopping estándar.

Es un formato adecuado para quienes se inician en la publicidad, para los negocios que quieren probar primero Shopping y para quienes buscan un alcance amplio en varias ubicaciones.

## Estrategia de pujas y optimización del feed para maximizar el ROAS

### Fijar un ROAS objetivo para controlar la rentabilidad

Uno de los indicadores más importantes para evaluar los resultados de Shopping es el ROAS (Return on Advertising Spend, retorno de la inversión publicitaria). Se calcula como «ventas generadas por la publicidad ÷ gasto publicitario × 100 %». Por ejemplo, si 10.000 yenes de publicidad generan 100.000 yenes de ventas, el ROAS es del 1.000 %.

Para fijar el ROAS objetivo, lo básico es partir del margen bruto del producto. Con un margen bruto del 40 %, el ROAS mínimo necesario para recuperar la inversión es del 250 %, y a partir de ahí se fija un objetivo que incluya beneficio. Con la estrategia de puja «ROAS objetivo» en una campaña de Shopping estándar, el aprendizaje automático de Google ajusta las pujas para alcanzar ese objetivo.

Como requisito previo, el valor de conversión (importe de compra) debe transmitirse correctamente a Google Ads mediante el etiquetado, así que lo primero es comprobar que la medición de conversiones funciona bien.

### Optimizar el ROAS por grupo de productos con etiquetas personalizadas

A medida que se avanza con Shopping estándar, surgen situaciones en las que se quiere cambiar el objetivo de ROAS según el estado del producto: productos de alto margen, productos de temporada, productos con exceso de stock, etc. Para eso resulta útil la función de «etiquetas personalizadas» de GMC.

Se pueden añadir hasta cinco etiquetas personalizadas al feed, atributos opcionales a los que se puede dar el nombre que se quiera, como «high_margin», «sale_item» o «low_stock». Si en Google Ads se subdividen los grupos de productos con esas etiquetas y se asigna a cada grupo una estrategia de puja o un ROAS objetivo distinto, el presupuesto puede repartirse según la rentabilidad de los productos.

Para ello, se introducen las etiquetas en la columna de etiquetas personalizadas del feed y, en la configuración de la campaña de Google Ads, se subdividen los «grupos de productos» según esas etiquetas. La configuración inicial lleva trabajo, pero contribuye mucho a estabilizar el ROAS y a optimizar la inversión publicitaria.

### La calidad del feed: el camino más corto para mejorar el ROAS

Tanto como la estrategia de pujas, o incluso más, influye en el ROAS la calidad del feed de productos. Si la información del feed es insuficiente o los títulos son vagos, como «Producto A», Google no puede mostrar el anuncio con las palabras clave adecuadas y aumentan las impresiones entre usuarios con baja intención de compra.

La mejora más eficaz es optimizar los títulos de producto. Con un formato como «marca + nombre del producto + color + talla + material», que coloca al principio las palabras clave que probablemente buscará el usuario, mejoran con más facilidad tanto el porcentaje de clics como la tasa de conversión. La calidad de las imágenes también importa: use imágenes de alta resolución sobre fondo blanco y evite superponer texto o marcos.

## Casos reales: mejoras del feed de productos que elevaron mucho el ROAS

### Caso de Keyword Marketing Inc. (Keymarke): al pasar a Shopping, el CPA baja a una quinta parte respecto a la búsqueda

Según un caso publicado por la agencia de publicidad Keyword Marketing Inc. (Keymarke), al añadir Shopping a una cuenta que publicaba anuncios de búsqueda y de display se obtuvo un coste por clic de aproximadamente una cuarta parte del de la búsqueda, un CPA de aproximadamente una quinta parte y un ROAS cerca del doble.

Como Shopping destaca la imagen y los detalles del producto, los usuarios se filtran antes de hacer clic; disminuyen los clics inútiles y mejoran mucho tanto el CPA como el ROAS. Este caso muestra que un anunciante que solo usa búsqueda puede conseguir grandes resultados simplemente añadiendo Shopping.

### Caso en que la optimización del feed de datos duplicó las conversiones y redujo el CPA a la mitad

En un informe de seminario publicado por dfplus.io, una plataforma de gestión de feeds de datos, se presenta un caso en el que la optimización del feed de datos de Google Shopping duplicó las conversiones y redujo el CPA a la mitad. Entre los puntos de mejora concretos figuran añadir a los títulos palabras clave que reflejen la intención de búsqueda, sustituir las imágenes por otras de alta calidad, introducir con exactitud los códigos GTIN (códigos JAN) y actualizar el estado del stock en tiempo real.

Mejorar el feed es un trabajo de «cimientos» cuyo efecto continúa una vez realizado. En ocasiones, elevar primero la calidad del feed en lugar de cambiar la estrategia de pujas ofrece el mayor efecto con el mínimo esfuerzo.

## Cómo vender también en el extranjero con Google Shopping

Para vender también en el extranjero con Google Shopping, hay que añadir en Google Merchant Center los países de venta a los datos de producto, alinear el idioma, la moneda y los gastos de envío de esos países, e incluir también esos países como objetivo de publicación en Google Ads. Añadir un país en Merchant Center no lo incluye automáticamente en la campaña publicitaria, por lo que hay que configurar ambos paneles (según la ayuda de Google Merchant Center, noviembre de 2026).

### Alinear el idioma y la moneda del país de venta

La ayuda de Merchant Center indica que, con una fuente de datos existente, se pueden añadir como países de destino aquellos que usan el mismo idioma. Para publicar en países con otro idioma, hay que preparar los datos de producto traducidos a ese idioma. La página de destino del producto debe usar el mismo idioma que los datos de producto, y cambiar automáticamente el idioma o la moneda de la página según la ubicación del usuario se considera un incumplimiento de los requisitos.

En cuanto a la moneda, lo básico es registrar los precios en una moneda admitida en el país de destino. Si no se pueden preparar precios en moneda extranjera, se puede usar la conversión automática de moneda, pero la ayuda también advierte de que, con la conversión, es posible que los consumidores piensen que el anunciante no es de su país.

### Configurar por país los gastos de envío, los impuestos y la campaña

Los gastos de envío deben configurarse para todos los países elegidos en la fuente de datos, en la misma moneda que los productos. Si se usa la moneda del país de destino, hay que cumplir los requisitos de precios e impuestos de ese país. En los anuncios de Shopping y las fichas gratuitas, los únicos impuestos relevantes son los de valor añadido, como el IVA o el GST. Por último, cree en Google Ads una campaña que incluya esos productos e incorpore a la segmentación geográfica todos los países añadidos.

Para preparar páginas de producto multilingües que sirvan de destino de los anuncios, existen herramientas como Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, con la que se puede avanzar por chat hasta la localización adaptada a los países de destino.

## Preguntas frecuentes

**Q. ¿Con qué presupuesto conviene empezar en Google Shopping?**

A. No hay una respuesta única, pero, con el fin de recopilar datos suficientes al principio, muchas veces se toma como referencia entre 3.000 y 5.000 yenes diarios. Sin embargo, cuando el precio unitario es alto, el número de conversiones suele ser bajo y el aprendizaje de la IA lleva tiempo. Considere los primeros uno o dos meses como un periodo de recopilación de datos y observe la evolución de los clics y las conversiones más que el ROAS. Cuando se hayan acumulado datos suficientes, pasar a una estrategia de pujas con ROAS objetivo ayuda a estabilizar la gestión.

**Q. ¿Qué debo revisar si el feed de productos no supera la revisión?**

A. La causa más frecuente del rechazo es la «discrepancia de precio». Si el precio registrado en el feed difiere del que aparece en la página del producto a la que enlaza el anuncio, se rechaza. Compruebe que los precios con impuestos incluidos coinciden. La segunda causa más habitual es el «incumplimiento de los requisitos de imagen»: se rechazan las imágenes con texto o marcos superpuestos o de baja resolución. También hay que comprobar que el enlace del producto en el feed lleva a la página correcta. Un enlace a una página con error 404 provoca el rechazo inmediato.

**Q. ¿Se pueden usar a la vez campañas P-MAX y de Shopping estándar?**

A. Técnicamente sí, pero, con la misma cuenta de GMC y los mismos productos, según las especificaciones de Google la campaña P-MAX suele publicarse con prioridad. Para operar ambas en paralelo hay que ajustar la configuración: por ejemplo, asignar todos los productos a P-MAX y solo ciertos grupos a Shopping estándar, o ajustar la prioridad de la campaña P-MAX. Resulta más fácil comprobar los resultados si se prueba primero un tipo, se acumulan datos y se prueba el otro cuando ya se domina la gestión.

**Q. Al publicar Google Shopping para el extranjero, ¿debe la página de producto estar en el mismo idioma que los datos de producto?**

A. Sí. La ayuda de Google Merchant Center indica que la página de destino del producto debe usar el mismo idioma que los datos de producto (noviembre de 2026). Si publica con datos de producto en inglés, prepare una página de producto que se muestre en inglés y configúrela para que el idioma no cambie automáticamente según la ubicación del usuario.

## Resumen y conclusiones: en Google Shopping, la clave está en la calidad del feed y en la combinación de estrategias de puja

Google Shopping es un formato publicitario muy directamente ligado a la captación de tráfico para una tienda online. Desde abrir Google Merchant Center hasta crear el feed y lanzar las campañas, no es difícil si se siguen los pasos uno a uno.

Lo más importante para mejorar los resultados es la «calidad del feed de productos». Un feed preciso y detallado es el combustible para que la IA muestre el anuncio al usuario adecuado en el momento adecuado. Si además se combina el control del ROAS por grupo de productos con etiquetas personalizadas y el uso diferenciado de P-MAX y Shopping estándar, el ROAS puede llegar a un nivel aún más alto.

Si también piensa en la publicidad multilingüe o en lanzar Google Shopping para el extranjero, es imprescindible optimizar páginas de destino adaptadas a cada mercado.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Ayuda de Google Ads | Acerca de los anuncios de Shopping](https://support.google.com/google-ads/answer/6309035?hl=ja)
- [Ayuda de Google Ads | Acerca de las campañas Performance Max](https://support.google.com/google-ads/answer/6309029?hl=ja)
- [Nifty Lifestyle | ¿Qué es Google Shopping?](https://dm.niftylifestyle.co.jp/library/5250/)
- [dfplus.io | Informe del seminario sobre optimización de feeds de datos (2024)](https://dfplus.io/blog/google-20240306)
- [Prime Numbers | Cómo funciona Google Shopping](https://primenumbers.co.jp/blog/listingads/google-shopping-ads/)
- [Itsumo. | Ventajas de Google Shopping](https://itsumo365.co.jp/blog/post-20174/)
- [MakeShop | Cómo empezar con Google Shopping](https://www.makeshop.jp/main/knowhow/service/google-shopping-advertising.html)
- [Keyword Marketing | Casos de adopción de anuncios de Shopping](https://www.kwm.co.jp/blog/shopping-ads/)
- [Configurar anuncios de Shopping y fichas gratuitas en varios países - Ayuda de Google Merchant Center](https://support.google.com/merchants/answer/15404838?hl=ja)
- [Idiomas y monedas admitidos - Ayuda de Google Merchant Center](https://support.google.com/merchants/answer/160637?hl=ja)
