---
layout: ec-guide-post.njk
title: "EC-CUBE multilingüe y comercio electrónico transfronterizo: plugins, formas de implantarlo y costes"
description: "¿Puede EC-CUBE sostener una tienda multilingüe y multidivisa? Qué permite el cambio de idioma y moneda, qué falta, cómo elegir entre plugins, desarrollo y herramientas externas, costes orientativos y diferencias con Leap, según la documentación oficial."
thumbnail: https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: es
tags:
  - ec-guide
  - EC-CUBE
  - comercio electrónico transfronterizo
  - multilingüe
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en comercio electrónico
---

## Resumen rápido: EC-CUBE incluye de serie el cambio de idioma y moneda en pantalla, y el resto hay que desarrollarlo

Si empieza a vender al extranjero con EC-CUBE, las funciones integradas llegan hasta el cambio del idioma y la moneda que se muestran. Según la documentación oficial, el idioma de visualización puede ser japonés o inglés, y el símbolo y el formato de la moneda se cambian mediante una variable de entorno. Sin embargo, el cambio de moneda no calcula tipos de cambio, y los datos guardados en la base de datos, como los nombres de producto, no se traducen.

Por eso, para gestionar una tienda dirigida a clientes del extranjero hace falta una de estas tres cosas: instalar un plugin multilingüe, encargar el trabajo a una empresa de desarrollo o combinarlo con servicios externos. El software de EC-CUBE es gratuito bajo la licencia GPL, pero el servidor, el desarrollo y el mantenimiento se pagan aparte.

Este artículo comprueba el estado del soporte multilingüe y multidivisa de EC-CUBE con la documentación oficial a diciembre de 2026 y ordena después cuatro formas de proceder, los costes orientativos y las diferencias con Leap.

## ¿Puede EC-CUBE usarse para comercio electrónico multilingüe y transfronterizo?

EC-CUBE puede usarse para tiendas multilingües y transfronterizas, pero las funciones integradas por sí solas no bastan. EC-CUBE 4 incorpora un mecanismo para cambiar la visualización del idioma y la moneda, y sobre él se añaden desarrollo o plugins hasta conseguir una tienda transfronteriza.

EC-CUBE es un sistema japonés de código abierto para crear tiendas online, desarrollado y ofrecido por Lockon Inc. El código fuente es público y GitHub muestra la licencia GPL-2.0. La documentación oficial para desarrolladores indica que la última versión es la 4.3 (documentación actualizada el 16 de diciembre de 2026).

### Funciones integradas que confirma la documentación oficial

La documentación oficial para desarrolladores de EC-CUBE 4 confirma las siguientes funciones integradas relacionadas con el soporte multilingüe y multidivisa.

| Aspecto | Contenido de la documentación oficial |
|---|---|
| Idioma de visualización | Por defecto, japonés. Se cambia con la variable de entorno ECCUBE_LOCALE; por ahora solo están disponibles japonés o inglés |
| Archivos de traducción | Se cargan messages.xxx.yaml y validators.xxx.yaml de la carpeta src/Eccube/Resource/locale |
| Contenido de la base de datos | Por ahora, los datos guardados en la base de datos no se traducen |
| Alcance del cambio | Cambia el idioma tanto de la tienda como del panel de administración |
| Moneda mostrada | Por defecto, el yen japonés. El símbolo y el formato se cambian con la variable de entorno ECCUBE_CURRENCY |
| Tipo de cambio | Solo cambia el símbolo y el formato de la moneda; no calcula tipos de cambio |
| Zona horaria | Por defecto, Asia/Tokyo. Se puede cambiar con la variable de entorno ECCUBE_TIMEZONE, y las fechas y horas se guardan en la base de datos en UTC |

Estos ajustes no se hacen en el panel de administración, sino modificando el archivo .env del servidor. Por ejemplo, para mostrar la tienda en inglés y en dólares estadounidenses se indican ECCUBE_LOCALE=en y ECCUBE_CURRENCY=USD.

### Lo que las funciones integradas no cubren

El cambio integrado se queda corto para gestionar una tienda dirigida al extranjero. A partir de lo que dice la documentación oficial y de un artículo de verificación de una empresa de desarrollo que probó EC-CUBE 4 (2019, verificado con la 4.0.2), las principales carencias son estas.

1. **Al cambiar de idioma, el panel de administración cambia también**: con la configuración de serie no se puede usar un panel en japonés para el equipo de Japón y mostrar al mismo tiempo una tienda en inglés al extranjero
2. **Los nombres de producto, los nombres de categoría y los precios no pueden guardarse por idioma**: hay que registrar por separado los productos para japonés y para inglés
3. **No hay conversión automática de tipos de cambio**: los precios en yenes y en dólares se gestionan a mano
4. **Envíos y pagos hay que prepararlos aparte**: el cálculo del envío según país y peso, y los pagos con tarjetas extranjeras, se resuelven con plugins o con un servicio de pago contratado

Sobre los envíos, otro desarrollador señaló en 2018 (con EC-CUBE 4.0.1) que el cálculo del envío según país y peso no es una función integrada y que hay que revisar los campos del formulario de dirección (como el segundo nombre y el campo japonés de lectura fonética, el «furigana»). Las especificaciones de la versión actual pueden haber cambiado, así que consulte las especificaciones oficiales de funciones antes de implantarlo.

## Cuatro formas de vender al extranjero con EC-CUBE

Las formas de empezar con el comercio electrónico transfronterizo en EC-CUBE se dividen, a grandes rasgos, en las cuatro siguientes.

| Forma de proceder | En qué consiste | Cuándo encaja |
|---|---|---|
| 1. Usar el cambio de idioma y moneda integrado | Cambiar a inglés y moneda extranjera desde .env | Tiendas pequeñas para el extranjero cuyo gestor pueda usar el panel en inglés |
| 2. Usar un plugin multilingüe | Mostrar solo la parte pública (frontend) en varios idiomas | Mantener el panel en japonés y añadir páginas en inglés u otros idiomas |
| 3. Combinar con servicios externos | Complementar desde fuera de EC-CUBE con servicios de traducción, compra por encargo, etc. | Recibir pedidos del extranjero cambiando lo menos posible el EC-CUBE existente |
| 4. Encargarlo a una empresa de desarrollo | Desarrollar de forma conjunta multilingüe, multidivisa, envíos y pagos | Vender en serio a varios países |

### Forma 1: usar el cambio de idioma y moneda integrado

Usar el cambio integrado es lo que menos coste adicional supone, pero no permite tener a la vez una tienda en japonés y otra en inglés.

El artículo de verificación de Bit Hive (EC-CUBE 4.0.2) concluye que no es adecuado para una tienda transfronteriza gestionada desde Japón para Japón y Estados Unidos. La razón es que no se puede separar un panel en japonés, un frontend en japonés para Japón y un frontend en inglés para el extranjero. El mismo artículo describe como solución alternativa instalar dos EC-CUBE, uno en japonés y otro en inglés, pero entonces el panel de administración y la gestión del inventario quedan duplicados.

### Forma 2: usar un plugin multilingüe

Un plugin multilingüe es una extensión que permite mostrar el frontend de EC-CUBE en otros idiomas además del japonés.

Entre los disponibles públicamente hay un plugin experimental de código abierto en GitHub (licencia LGPL-2.1). Deja intactos el panel de administración y el frontend en japonés, y permite añadir frontends en inglés y chino mediante URL como /en/ o /cn/. Los nombres de producto, las descripciones y los nombres de categoría también pueden introducirse por idioma desde el panel de administración.

Ahora bien, el propio autor del plugin explica que solo sirve para cambiar la visualización de cara a extranjeros residentes en Japón y que no puede considerarse comercio electrónico transfronterizo. Según la información pública, está pensado para la serie 4.0 y exige reescribir algunos archivos del núcleo de EC-CUBE. El cambio de visualización de moneda, la configuración de envíos y los pagos requieren soluciones aparte.

Además, la tienda oficial de EC-CUBE vende plugins multilingües de pago. Las versiones compatibles, los idiomas y los precios varían según el plugin, así que compruébelos en la página del producto en la tienda oficial. Muchos de los plugins multilingües que aparecen en artículos antiguos son para la serie 3 de EC-CUBE y no se pueden usar con la serie 4 actual.

### Forma 3: combinar con servicios externos

Combinar con servicios externos consiste en no modificar mucho EC-CUBE y complementar la traducción, la compra por encargo o el envío internacional con servicios de terceros.

Por ejemplo, existen servicios SaaS que traducen las pantallas de una tienda online ya existente, y servicios de compra por encargo que adquieren productos en Japón en nombre de compradores extranjeros y los envían al exterior. En nuestros artículos explicativos presentamos [la multilingüización de tiendas online con WOVN.io](/es/ec-guide/cross-border/wovn-multilingual-ec/) y [cómo funciona ZenLink](/es/ec-guide/cross-border/what-is-zenlink/). Los carritos y versiones compatibles varían según el servicio, así que compruebe en la página oficial de cada empresa si admite EC-CUBE 4.3.

En los servicios de compra por encargo, los productos se envían a un almacén en Japón, por lo que no hace falta montar por su cuenta el envío internacional ni los pagos desde el extranjero. A cambio, hay que plantear aparte el aspecto de la tienda y la captación de clientes para los compradores del extranjero.

### Forma 4: encargarlo a una empresa de desarrollo

Encargarlo a una empresa de desarrollo permite construir multilingüe, multidivisa, envíos y pagos según sus propios requisitos, pero es la opción con mayor coste y plazo.

Como el código fuente de EC-CUBE puede modificarse libremente, se pueden desarrollar tablas de productos por idioma, el cálculo de envíos por país e incluso la integración con servicios de pago locales. Al encargarlo, confirme los siguientes puntos ya en la fase de presupuesto.

- Los países y los idiomas de destino (decídalos primero y pida presupuestos después)
- Si el panel de administración puede seguir en japonés
- Cómo se guardarán los precios de los productos por idioma y por moneda
- El cálculo del envío internacional y los países admitidos por el servicio de pago que se vaya a usar
- Quién se encargará del mantenimiento tras la publicación (actualizaciones de versión y corrección de vulnerabilidades)

## ¿Cuánto cuesta vender al extranjero con EC-CUBE?

El coste de vender al extranjero con EC-CUBE varía mucho según el desarrollo, el servidor y el mantenimiento, aunque el software sea gratuito.

La licencia del software es GPL-2.0 y la versión descargable puede usarse gratis. Sin embargo, el servidor, el dominio y las medidas de seguridad corren por su cuenta. La documentación oficial para desarrolladores de EC-CUBE también incluye un aviso: las versiones de EC-CUBE 4.0.6 y anteriores contienen vulnerabilidades de gravedad «alta» y es necesario actualizar a la 4.0.6-p1 o posterior.

Estos son los costes orientativos publicados por empresas de desarrollo (artículo de GXO Inc., edición 2026; no son precios oficiales, sino orientaciones de cada empresa).

| Contenido | Coste orientativo |
|---|---|
| Desarrollo a medida basado en Magento o EC-CUBE con cinco idiomas e integración de pagos de los principales países | De 8 a 12 millones de yenes |
| Lo anterior más integración con sistemas de almacén, cálculo automático de aranceles, etc. | De 12 a 20 millones de yenes |
| Añadir funciones multilingües a un EC-CUBE existente | Alrededor de 2 a 6 millones de yenes |

El mismo artículo señala que, según la estructura del sitio actual, rehacerlo desde cero puede salir más barato en total.

### Ejemplo de cálculo: comparar el coste de desarrollo con una comisión porcentual

El coste de desarrollo adicional y una comisión sobre las ventas se comportan de forma distinta. A continuación se hace un cálculo sencillo con cifras publicadas.

- EC-CUBE: si se toma como coste de desarrollo para añadir funciones multilingües a un sitio existente el mínimo de la tabla, 2 millones de yenes, y se reparte a partes iguales en 3 años (36 meses), resultan unos 56.000 yenes al mes (sin incluir servidor, mantenimiento ni comisiones de pago)
- Leap: la comisión del comercio electrónico transfronterizo es del 6 % de las ventas (incluidas las comisiones de pago con tarjeta de crédito). Con 500.000 yenes de ventas mensuales en el extranjero, la comisión es de 30.000 yenes al mes (la cuota mensual del plan se paga aparte)

Ambos son solo un ejemplo. Si aumentan las ventas en el extranjero, el importe de la comisión de Leap crece en proporción a las ventas, mientras que el coste de desarrollo de EC-CUBE no cambia. Cuál sale más barato depende del volumen de ventas, así que vuelva a calcularlo con sus propias previsiones.

## Comparación entre EC-CUBE y Leap

EC-CUBE y Leap son herramientas con enfoques distintos: «construir con total libertad» frente a «encargarlo por chat». La comparación basada en la información oficial a diciembre de 2026 es la siguiente.

| Aspecto | EC-CUBE | Leap |
|---|---|---|
| Coste | Software gratuito (GPL-2.0). Servidor, desarrollo y mantenimiento aparte | Plan mensual más el 6 % de las ventas como comisión del comercio electrónico transfronterizo (incluye comisiones de tarjeta) |
| Comisiones de pago | Dependen del servicio de pago contratado | Incluidas en el 6 % (tarjeta de crédito: Visa y Mastercard. En tiendas exclusivas B2B, también transferencia bancaria y pago contra factura) |
| Multilingüe | De serie, cambio de visualización entre japonés e inglés; el panel de administración cambia también. La gestión de datos de producto por idioma se resuelve con desarrollo o plugins | De 1 a 10 idiomas según el plan (ilimitados en Enterprise). Propuestas de localización y corrección automática |
| Multidivisa | Solo cambia el símbolo y el formato de la moneda mostrada; no calcula tipos de cambio | Dólar estadounidense, euro y yen. Conversión automática con el tipo de cambio del día anterior |
| Países admitidos | Depende del desarrollo y de los contratos de pago | 22 países principales. El país de venta se configura por producto |
| Captación de clientes | No se confirma como función estándar en la documentación oficial | Creación automática de blog multilingüe (SEO/AIO), boletines multilingües, CRM y análisis de accesos |
| Soporte B2B | No se confirma como función estándar en la documentación oficial | Carrito exclusivo B2B (precios por empresa, solicitud de presupuesto) |
| Personalización | El código fuente se puede modificar y la libertad es alta | Se centra en plantillas y edición con el chat de IA; el desarrollo a medida es más limitado que en EC-CUBE |
| Carga de operación | Servidor, actualizaciones de versión y seguridad corren a cargo de su empresa o de la empresa de desarrollo | Al ser una solución en la nube, no hace falta preparar ni actualizar servidores |

### ¿Cuál elegir?

Para elegir, piense según las siguientes condiciones.

- Si ya gestiona una tienda nacional con EC-CUBE, cuenta con una empresa de desarrollo y una estructura de mantenimiento, y quiere adaptarlo a sistemas centrales o a procesos propios, encaja desarrollar sobre EC-CUBE
- Si quiere afinar el diseño y las funciones, EC-CUBE, con su código fuente modificable, es más adecuado. Si también valora la libertad, Shopify y otras plataformas son opciones
- Si tiene poco personal de desarrollo y operación y quiere dejar en manos de la IA todo, desde crear un sitio multilingüe y multidivisa hasta la captación de clientes en el extranjero con SEO y boletines, encaja Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Se maneja simplemente chateando y admite mostrar productos por país y varias monedas

## Preguntas frecuentes

**Q. ¿EC-CUBE admite varios idiomas?**

A. Sí, pero de serie solo permite cambiar la visualización entre japonés e inglés. Según la documentación oficial, el idioma de visualización se cambia con la variable de entorno ECCUBE_LOCALE y por ahora solo están disponibles japonés o inglés. Los nombres de producto y otros datos registrados en la base de datos no se traducen.

**Q. ¿Se puede crear una tienda en chino con EC-CUBE?**

A. No solo con la configuración estándar. La documentación oficial menciona únicamente japonés e inglés. Añadiendo archivos de traducción (messages.xxx.yaml) los textos de la interfaz pueden pasar a otros idiomas, pero la traducción de la información de producto y la visualización por idioma deben resolverse con plugins o desarrollo.

**Q. ¿Se puede dejar el panel de administración en japonés y poner solo la tienda en inglés?**

A. Con el cambio integrado no, porque la tienda y el panel de administración cambian a la vez. Para mostrar solo el frontend en varios idiomas hace falta un plugin multilingüe o una modificación por parte de una empresa de desarrollo.

**Q. ¿EC-CUBE convierte los precios automáticamente según el tipo de cambio?**

A. No. Según la documentación oficial, el cambio de moneda solo modifica el símbolo y el formato, y no calcula tipos de cambio. Los precios en moneda extranjera deben fijarse a mano o resolverse con plugins o desarrollo.

## Resumen y conclusiones

Antes de empezar con el comercio electrónico transfronterizo en EC-CUBE conviene tener claro que «soporte multilingüe» y «soporte transfronterizo» son cosas distintas. El cambio de idioma y moneda integrado solo modifica los textos de la pantalla y el símbolo de la moneda; lo que da contenido a una tienda transfronteriza, como la información de producto por idioma, el cálculo de tipos de cambio, el envío por país y los pagos desde el extranjero, hay que añadirlo con plugins o desarrollo.

Al elegir la forma de proceder, decida primero «qué se va a vender y a qué países». Una vez fijados los países y los idiomas, las funciones necesarias se reducen y resulta más fácil comparar los presupuestos de las empresas de desarrollo. Además, una vez creado el sitio, no está garantizado que lleguen visitantes del extranjero. Es importante estimar el coste y el esfuerzo totales, incluido cómo se irán ampliando las páginas y los artículos multilingües.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Multilingüización - Documentación para desarrolladores de EC-CUBE 4](https://doc4.ec-cube.net/i18n_multilingualization)
- [Moneda - Documentación para desarrolladores de EC-CUBE 4](https://doc4.ec-cube.net/i18n_currency)
- [Zona horaria - Documentación para desarrolladores de EC-CUBE 4](https://doc4.ec-cube.net/i18n_timezone)
- [Última versión - Documentación para desarrolladores de EC-CUBE 4](https://doc4.ec-cube.net/quickstart/latest_version)
- [Documentación para desarrolladores de EC-CUBE 4 (portada)](https://doc4.ec-cube.net/)
- [EC-CUBE/ec-cube - GitHub](https://github.com/EC-CUBE/ec-cube)
- [kztomita/eccube4-multilingual-plugin - GitHub](https://github.com/kztomita/eccube4-multilingual-plugin)
- [Funciones multilingües de EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20190412)
- [Plugin de multilingüización de EC-CUBE 4 - Bit Hive](https://www.bit-hive.com/articles/20220730)
- [Sobre el soporte multilingüe de EC-CUBE 4 Ver. 4.0.1 - Blog de personalización de EC-CUBE](https://eccube.hatenablog.com/entry/ec-cube4_for_multilanguage)
- [Costes de desarrollo de sitios de comercio electrónico multilingües: requisitos funcionales y cómo elegir empresa de desarrollo (edición 2026) - GXO](https://gxo.co.jp/column/multilingual-ec-site-development-cost-2026)
- [Precios - Leap](https://www.leap.site/es/pricing/)
