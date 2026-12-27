---
layout: ec-guide-post.njk
title: "Migrar de BASE a Shopify: el salto al comercio electrónico transfronterizo y cómo traspasar tus datos"
description: Cuándo conviene migrar de BASE a Shopify, qué funciones de Shopify son clave para vender en el extranjero, cómo traspasar productos y clientes por CSV, cómo mantener el posicionamiento SEO con redirecciones de URL y qué cuidar en idiomas y envíos.
thumbnail: https://images.unsplash.com/photo-1557838923-2985c318be48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-10-21
topic: cross-border
locale: es
tags:
  - ec-guide
  - BASE
  - Shopify
  - migración
  - comercio electrónico transfronterizo
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios internacionales
---

## Resumen rápido: migrar no es una mudanza de sistema, sino el comienzo de la construcción de tu comercio electrónico transfronterizo

Quienes buscan «migrar de BASE a Shopify» suelen querer algo más que los pasos para cambiar de plataforma: buscan un camino concreto para pasar de vender en el mercado nacional a expandirse al extranjero. Este artículo explica, como hoja de ruta hacia el comercio electrónico transfronterizo, cuándo conviene plantearse la migración de BASE a Shopify, qué funciones de Shopify son imprescindibles para vender en el extranjero, cómo traspasar por CSV los datos de productos y clientes, cómo mantener la valoración de los buscadores con redirecciones de URL y qué cuidar en la configuración de idiomas y envíos durante la migración.

## Cuándo conviene migrar de BASE a Shopify

Desde marzo de 2026, BASE ofrece la función «Venta internacional sencilla» (Kantan Kaigai Hanbai) como función estándar para todas las tiendas, y permite recibir pedidos de clientes del extranjero sin cuota base. Por los pedidos vendidos al extranjero se cobra una tarifa de uso del 5 % del importe total del pedido (precio de los productos más el envío dentro de Japón), además de la misma comisión que el pago con tarjeta de crédito del plan contratado (a noviembre de 2026). Es decir, si solo quieres empezar a vender en el extranjero, BASE ya te lo permite.

El momento concreto para plantearse la migración llega cuando vas más allá de «probar la venta internacional» y empiezas a querer cuidar, mercado por mercado, la presentación de precios, el idioma y la experiencia de envío. La función estándar de BASE delega en un proveedor el envío al extranjero y la atención a los compradores internacionales; es una forma sencilla de empezar, pero tiene límites si quieres pulir los precios y los detalles de las fichas de producto para el cliente local. Shopify incluye el soporte multilingüe y multidivisa como función estándar de la plataforma, así que un criterio realista para migrar es el momento en que las ventas en el extranjero alcanzan cierto volumen y compensa invertir en optimizar cada región.

## La función clave de Shopify para vender en el extranjero: Shopify Markets

La función central de Shopify para el comercio electrónico transfronterizo es «Shopify Markets». Según el sitio oficial de Shopify, basta con elegir las regiones y los productos para crear un mercado, y se puede previsualizar lo que verán los clientes de cada mercado para comprobar la presentación de productos y precios. La tienda puede localizarse según el idioma de cada región y, si usas Shopify Payments, los clientes pueden pagar en su moneda local. También puedes elegir si cada mercado tiene su propio dominio o se gestiona con subcarpetas, lo que permite reducir el impacto en el SEO. Para aranceles e impuestos existen ajustes fiscales por mercado, y puedes configurar el cobro de los aranceles y derechos de importación estimados en el pago (a noviembre de 2026). Como lo que se cobra es un importe estimado, según el producto y el país de destino conviene consultar además con un especialista.

## Cómo traspasar productos y clientes por CSV

### Traspaso de los datos de productos

El blog oficial de Shopify (publicado en septiembre de 2020) presentaba una aplicación específica llamada «Aplicación de migración de datos de tienda de BASE», pero hoy no está disponible en la Shopify App Store (a noviembre de 2026). Si migras ahora, puedes adaptar los datos de productos al formato del CSV de ejemplo de Shopify e importarlos manualmente, o bien valorar una aplicación de migración o encargar el trabajo a un partner de Shopify. A modo de referencia, el flujo básico de la aplicación específica era el siguiente:

1. Descargar los datos de la tienda como archivo CSV con la función de aplicaciones de BASE
2. Subir ese archivo CSV, sin cambiar su formato, a la «Aplicación de migración de datos de tienda de BASE»
3. Hacer clic en el botón de importar para registrar los datos en Shopify

Con la aplicación específica, el mismo procedimiento permitía migrar también la información de pedidos y las categorías de productos. Era posible migrar solo la información de productos, pero algunos campos, como las existencias y el estado de envío, no se podían traspasar. Además, el historial de pedidos anteriores no puede importarse directamente desde el panel de administración con el CSV estándar de Shopify. Para migrarlo, hay que usar una aplicación de migración o la API, o encargarlo a un partner de Shopify (a noviembre de 2026).

### Traspaso de los datos de clientes

Según el Centro de ayuda de Shopify, los datos de clientes se migran desde «Customers (Clientes)» en el panel de administración de Shopify, eligiendo «Import» y subiendo un archivo CSV. Además de nombre, correo electrónico, teléfono y dirección, también se pueden indicar como columnas la aceptación de marketing por correo y por SMS, las etiquetas y otros datos. La columna del correo electrónico es obligatoria, aunque el valor puede quedar vacío. En cambio, los campos agregados del historial de compras, como «Total Spent» y «Total Orders», no se importan como datos de cliente desde el CSV, y tampoco se pueden migrar los pedidos con este CSV de clientes. Lo más importante: las contraseñas de los clientes no se pueden migrar por CSV. Tras la migración, hay que avisar a los clientes existentes para que establezcan una contraseña nueva.

## Mantener la valoración SEO con redirecciones de URL

Las URL de tu tienda en BASE y las que tendrá en Shopify suelen tener estructuras distintas. Si cambian las URL de las páginas que los buscadores ya valoraban, esa valoración no se hereda y el tráfico puede caer.

Según el Centro de ayuda de Shopify, puedes configurar redirecciones 301 abriendo «URL redirects» en «Contenido» dentro del panel de administración e indicando «Redirect from (URL de origen)» y «Redirect to (URL de destino)». Las redirecciones guardadas entran en vigor de inmediato. Eso sí, no se pueden configurar redirecciones desde URL válidas que ya muestran una página real: solo se pueden redirigir las URL rotas que dan error. Tampoco se pueden redirigir rutas fijas como `/products` y `/collections`. El número de redirecciones que se pueden crear tiene un límite (normalmente 100 000), así que, si tienes muchas páginas de producto, puede valer la pena usar una aplicación de terceros.

## Qué cuidar en idiomas y envíos durante la migración

Los idiomas y los envíos son lo que más se suele pasar por alto al migrar. El sistema de envío internacional que usabas con la «Venta internacional sencilla» de BASE no se traslada tal cual a Shopify. Hay que volver a configurar en Shopify Markets los mercados y las URL de la tienda localizada. Con los envíos ocurre lo mismo: los métodos y las tarifas de envío nacional e internacional deben configurarse de nuevo en el panel de administración de Shopify. Antes de publicar la tienda tras la migración, conviene comprobar cómo se ve el sitio desde el extranjero y hacer pedidos de prueba.

Cuando una tienda que empezó en pequeño para el mercado nacional da el paso a la expansión internacional, lo que condiciona los resultados a largo plazo no es tanto el trabajo de migrar de plataforma como la forma de construir después el soporte multilingüe y multidivisa. También existen herramientas como Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, que permiten delegar en la IA las propuestas y correcciones de localización según el idioma y el país de destino.

## Cómo vender también en el extranjero después de migrar a Shopify

Para vender también en el extranjero después de migrar de BASE a Shopify, debes configurar tú mismo los países de venta, los idiomas, las monedas, los aranceles y los envíos, y encargarte también del envío internacional y de la atención de consultas (los datos que siguen, a noviembre de 2026). Esto se debe a que, en la «Venta internacional sencilla» de BASE, el proveedor want.jp Co., Ltd. se encargaba del envío al extranjero, de las consultas sobre la entrega y de las devoluciones y reembolsos.

1. **Países de venta**: en los pedidos de la «Venta internacional sencilla» puedes ver el «país» y el «estado o región» de los compradores del extranjero. Empieza añadiendo a los mercados de Shopify los países con más pedidos. Como la dirección de entrega es la de want.jp Co., Ltd., los datos de contacto de los compradores no se pueden migrar.
2. **Idiomas**: aunque añadas un idioma, solo se traducen el tema compatible y el pago. Los productos y demás contenidos se traducen con la aplicación Translate & Adapt o con una aplicación de traducción externa.
3. **Moneda y pagos**: si recibes pagos en moneda local con Shopify Payments, las tiendas de Japón pagan una comisión del 2 % por conversión de divisas, que va incluida en el precio mostrado al comprador. Comprueba también los métodos de pago locales que se usan en tus mercados de destino.
4. **Aranceles y derechos de importación**: puedes cobrar un importe estimado en el pago. Para ello, registra en los productos el código HS (número de clasificación de mercancías del comercio internacional) y el país de origen, y envía con etiquetas de envío DDP (entrega con derechos pagados). A los pedidos en los que se calculan aranceles se les aplica una comisión por transacción (de forma temporal, el 0,5 %).
5. **Envíos**: configura las zonas de envío y las tarifas por grupos de países o regiones, y compruébalas con pedidos de prueba.
6. **Impuestos y normativa**: comprueba los productos cuya importación está prohibida en cada país. Si no tienes sede en el Reino Unido y vendes directamente a consumidores británicos, cuando el valor imponible sea de 135 libras o menos debes declarar y pagar el IVA (VAT).

Si quieres delegar desde la creación del sitio hasta la captación de clientes en el extranjero, también puedes usar Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes.

## Preguntas frecuentes

**Q. ¿Cuánto tiempo conviene reservar para migrar de BASE a Shopify?**

A. Depende mucho del número de productos y de clientes, y de hasta dónde quieras llevar el soporte multilingüe y multidivisa tras la migración. Como la «Aplicación de migración de datos de tienda de BASE» ya no está disponible (a noviembre de 2026), hay que adaptar los datos de productos al formato CSV de Shopify. Si a esa tarea sumas la configuración de las redirecciones de URL, la reconfiguración de los envíos y el trabajo de localización en Shopify Markets, conviene reservar un periodo de pruebas suficiente y avanzar con un plan.

**Q. Tras la migración, ¿pueden los clientes de la época de BASE iniciar sesión en Shopify sin más?**

A. No. Los datos de clientes se pueden migrar por CSV, pero las contraseñas no. Tras la migración, hay que enviar un aviso a los clientes existentes para que establezcan una contraseña nueva.

**Q. ¿Qué pasa si no configuro las redirecciones de URL?**

A. Las URL de las páginas que los buscadores valoraban pasan a ser, tras la migración, páginas inexistentes (error), y es posible que la valoración de esas páginas en las búsquedas no se herede. Conviene configurar primero las redirecciones de las páginas de producto y los artículos de blog que recibían más tráfico de búsqueda.

**Q. Después de migrar de BASE a Shopify, ¿qué ajustes necesito para enviar al extranjero?**

A. Debes incluir los países de venta en un mercado activo y configurar zonas de envío y tarifas que incluyan esos países. Se hace desde «Configuración» y «Envío y entrega» en el panel de administración de Shopify (a noviembre de 2026). Los compradores de países que no están en un mercado activo no pueden hacer pedidos, aunque existan zonas de envío y tarifas. Además, en la «Venta internacional sencilla» de BASE no hacía falta configurar los métodos de envío internacional, así que tras la migración es una tarea nueva.

## Resumen y conclusiones

«Migrar de BASE a Shopify» no es solo cambiar de sistema: es la decisión de cambiar de fase como negocio, pasando de una operación centrada en las ventas nacionales a otra que se construye mercado por mercado en el extranjero. El traspaso de datos por CSV y la configuración de las redirecciones de URL son la parte de la migración con pasos relativamente claros; lo realmente importante es la fase posterior: hasta dónde llevarás con Shopify Markets la experiencia para los clientes del extranjero. Entender la migración no como la meta, sino como el punto de partida de la construcción de tu comercio electrónico transfronterizo, es la clave para que salga bien.

Si quieres saber más, consulta también el artículo que compara BASE, STORES, Color Me Shop y Shopify según su capacidad para el comercio electrónico transfronterizo.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Cómo migrar de BASE a Shopify - Blog oficial de Shopify](https://www.shopify.com/jp/blog/migrate-base-to-shopify)
- [Shopify Markets - Shopify (oficial)](https://www.shopify.com/jp/markets)
- [Importar clientes - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/customers/import-export-customers)
- [Gestionar redirecciones de URL - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/online-store/menus-and-links/url-redirect)
- [Requisitos y consideraciones para vender en varios idiomas - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/international/languages/requirements)
- [Añadir traducciones con la aplicación Translate & Adapt - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/international/languages/translate-adapt-app)
- [Comisiones y costes de vender en moneda local - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/international/pricing/fees)
- [Aranceles y derechos de importación - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/international/duties-and-import-taxes)
- [Información sobre la «Venta internacional sencilla» - Ayuda | BASE](https://help.thebase.in/hc/ja/articles/52804478331929)
- [Cómo migrar de proveedor de alojamiento web: pasos para migrar a Shopify - Blog oficial de Shopify](https://www.shopify.com/jp/blog/migrate)
- [Aplicación de migración de datos de tienda de BASE - Shopify App Store](https://apps.shopify.com/base?locale=ja)
- [Cobrar aranceles y derechos de importación internacionales en el pago (en inglés) - Centro de ayuda de Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Consideraciones sobre el cobro de aranceles y derechos de importación en el pago (en inglés) - Centro de ayuda de Shopify](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Configurar zonas y tarifas de envío (en inglés) - Centro de ayuda de Shopify](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Pedidos de prueba (en inglés) - Centro de ayuda de Shopify](https://help.shopify.com/en/manual/checkout-settings/test-orders)
- [Cómo revisar y enviar los pedidos de la «Venta internacional sencilla» - Ayuda | BASE](https://help.thebase.in/hc/ja/articles/52804505173657)
- [«BASE» convierte la «Venta internacional sencilla» en función estándar desde el 18 de marzo - Foro de responsables de tiendas online (PR TIMES)](https://netshop.impress.co.jp/r/prtimes/items/000000288.000030814)
- [Cómo hacer envíos internacionales con Shopify y aplicaciones recomendadas - Blog oficial de Shopify](https://www.shopify.com/jp/blog/apps-for-crossborder-ec)
- [Cómo empezar en el comercio electrónico transfronterizo y a vender en el extranjero con Shopify - Blog oficial de Shopify](https://www.shopify.com/jp/blog/how-to-start-ekkyoec)
- [IVA en las ventas transfronterizas: exportaciones a la UE y al Reino Unido - JETRO](https://www.jetro.go.jp/world/qa/F-220812.html)
