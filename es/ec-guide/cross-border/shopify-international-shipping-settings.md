---
layout: ec-guide-post.njk
title: "Envíos internacionales en Shopify: zonas, tarifas de envío y puntos a tener en cuenta"
description: "Cómo configurar los envíos internacionales en Shopify, de las zonas de envío a los tipos de tarifas, según el Centro de ayuda de Shopify. Incluye un ejemplo de cálculo de tarifas por peso a partir de la tabla EMS de Japan Post y consejos sobre aranceles, artículos prohibidos y pedidos de prueba."
thumbnail: https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-11
topic: cross-border
locale: es
tags:
  - ec-guide
  - Shopify
  - envíos internacionales
  - tarifas de envío
  - comercio electrónico transfronterizo
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Un equipo de expertos en comercio electrónico
---

## Resumen rápido: los envíos internacionales en Shopify se resuelven con zonas de envío y tarifas

Para empezar a enviar al extranjero con Shopify, basta con incluir los países de destino en un mercado, añadirlos a una zona de envío y fijar las tarifas. La configuración se hace en el panel de administración, en «Configuración» > «Envíos y entrega». Las tarifas pueden ser fijas, según el importe del pedido, según el peso, etc.

El importe de la tarifa se calcula, por lo general, a partir de la tabla de precios del servicio de envío que se utilice. Este artículo muestra, con la tabla del EMS de Japan Post (el correo japonés), cómo construir tarifas por peso en Shopify. También reúne los puntos a tener en cuenta en el envío internacional: quién asume los aranceles, los artículos que el correo internacional no admite y la comprobación mediante un pedido de prueba.

Si lo que busca es elegir la empresa de transporte (comparación de DHL, FedEx y EMS), consulte la [comparativa de transportistas internacionales para el comercio electrónico transfronterizo](https://www.leap.site/es/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/). Este artículo se centra en la configuración dentro de Shopify y en cómo decidir las tarifas de envío.

Nota: los nombres de los menús del panel siguen la interfaz de Shopify en inglés. Entre paréntesis se da la explicación en español.

## Configuración necesaria para enviar al extranjero con Shopify

Para enviar al extranjero con Shopify se necesitan tres cosas: incluir el país de venta en un mercado, configurar la zona de envío y las tarifas, y registrar el peso de los productos. Si falta alguna de las dos primeras, el comprador del extranjero no puede elegir envío en el pago (checkout) y no puede hacer el pedido.

1. **Incluir el país en un mercado**: según el Centro de ayuda de Shopify, para vender a un país este debe formar parte de un mercado activo (un conjunto de países y regiones donde se vende)
2. **Configurar la zona de envío y las tarifas**: una zona de envío es un conjunto de países y regiones a los que se aplica la misma tarifa. Las tarifas se definen por zona
3. **Registrar el peso de los productos**: si se usan tarifas por peso, un producto sin peso se trata como si pesara 0 y se aplica una tarifa más barata de la prevista

### Dos formas de configurar el envío (noviembre de 2026)

Shopify está migrando de forma gradual de los «perfiles de envío» tradicionales a las «opciones de envío por mercado». Según el Centro de ayuda, la mayoría de las tiendas siguen usando perfiles de envío y, al actualizar, las tarifas existentes se migran automáticamente.

Para saber cuál usa su tienda, abra «Configuración» > «Envíos y entrega». Si aparece la sección «Perfiles de envío», es el método tradicional; si aparece la sección «Opciones de envío», es el nuevo. Los pasos de este artículo se explican para el método de perfiles de envío, que es el que usa la mayoría de las tiendas.

## Cómo configurar zonas de envío y tarifas internacionales en Shopify

Para crear una zona de envío al extranjero en Shopify, se añade una zona dentro del perfil de envío, se seleccionan los países y después se añade la tarifa (la opción de envío). Si se aplica la misma tarifa a todos los productos, basta con el «perfil general» (General profile), que ya existe de forma predeterminada.

1. En el panel, abrir «Configuración» > «Envíos y entrega»
2. En la sección «Perfiles de envío», hacer clic en «Perfil general»
3. En la sección de zonas de envío, hacer clic en «Añadir zona» e introducir un nombre (por ejemplo, Asia, Norteamérica)
4. Seleccionar los países y regiones y hacer clic en «Listo»
5. Hacer clic en «Añadir opción de envío» e introducir el nombre del método de envío, el tipo de tarifa y el importe; luego hacer clic en «Listo»
6. Por último, hacer clic en «Guardar»

Lo habitual es dividir las zonas por grupos de países con la misma tarifa. Si utiliza EMS, dividir las zonas según las zonas tarifarias de Japan Post (zonas 1 a 5) permite aplicar la tabla de precios tal cual.

### Tarifas distintas según el producto: el perfil personalizado

Si desea cambiar la tarifa solo para algunos productos, como artículos frágiles o voluminosos, cree un perfil específico con «Añadir perfil personalizado». Según el Centro de ayuda, se pueden crear hasta 99 perfiles personalizados y un producto (o variante) solo puede pertenecer a un perfil.

Hay que tener en cuenta que, si en un mismo pedido hay productos de distintos perfiles, las tarifas de cada uno se suman y se muestran como una sola. Crear demasiados perfiles encarece con facilidad el envío de las compras de varios artículos.

## Tipos de tarifas de envío en Shopify y cuándo usar cada una

En Shopify se pueden configurar manualmente tres tipos de tarifa: fija, según el importe del pedido y según el peso. Además existe el «cálculo por el transportista», que muestra automáticamente en el pago las tarifas del transportista.

| Tipo de tarifa | En qué consiste | Adecuada si… |
|---|---|---|
| Fija | Una tarifa fija por pedido | los productos tienen un tamaño y peso similares |
| Según el importe del pedido | Tarifa distinta según el tramo de importe | quiere fijar un umbral de envío gratuito |
| Según el peso | Tarifa distinta según el tramo de peso total del carrito | usa un correo internacional cuyo precio varía mucho con el peso |
| Cálculo por el transportista | Se muestran en el pago las tarifas de UPS, FedEx, etc. | quiere una tarifa cercana al coste real del transportista |

El cálculo por el transportista (método que usa la cuenta de un transportista externo) está disponible, según el Centro de ayuda, en los planes Advanced y Plus. En el plan Grow se puede usar pagando un cargo mensual adicional o cambiando al pago anual (noviembre de 2026).

### Cómo configurar el envío gratuito

Para ofrecer envío gratuito a partir de cierto importe, seleccione «Ofrecer envío gratuito» en la pantalla de edición de la opción de envío e introduzca el «importe mínimo del pedido». Como el coste real del envío al extranjero es alto, usar el mismo umbral que en el mercado nacional puede generar pérdidas con facilidad.

## Cómo decidir la tarifa internacional: ejemplo de cálculo con la tabla del EMS

La tarifa internacional se calcula, en principio, a partir de la tabla del servicio de envío utilizado, fijando para cada tramo de peso un importe que no sea inferior al coste real. A continuación se muestra un ejemplo de cómo construir tarifas por peso en Shopify a partir de la tabla del EMS (Express Mail Service) de Japan Post.

### Tarifas del EMS por zona (noviembre de 2026)

La tarifa del EMS depende de la zona de destino y del peso. Estos son los precios de los pesos principales (en yenes):

| Peso | Zona 1 (China, Corea del Sur, Taiwán) | Zona 2 (resto de Asia) | Zona 3 (Oceanía, Canadá, México, Oriente Medio, Europa) | Zona 4 (Estados Unidos) |
|---|---|---|---|---|
| hasta 500 g | 1.450 | 1.900 | 3.150 | 3.900 |
| hasta 1 kg | 2.200 | 3.150 | 4.400 | 5.300 |
| hasta 2 kg | 3.400 | 4.550 | 6.700 | 7.900 |
| hasta 5 kg | 6.400 | 8.150 | 13.000 | 15.100 |

En la tabla de Japan Post, las tarifas de las zonas 3 y 4 incluyen recargos especiales. Para un paquete de 1 kg, el envío a Taiwán cuesta 2.200 yenes y a Estados Unidos 5.300 yenes, más del doble.

### Ejemplo: tarifas por peso para Estados Unidos

Si se aplican tal cual las tarifas del EMS a una zona de envío para Estados Unidos, el resultado es el siguiente:

| Tramo de peso en Shopify | Tarifa |
|---|---|
| 0 a 0,5 kg | 3.900 yenes |
| 0,5 a 1 kg | 5.300 yenes |
| 1 a 2 kg | 7.900 yenes |
| 2 kg o más (sin límite superior) | 15.100 yenes |

Al configurarlo hay tres puntos que cuidar:

1. **Incluir el peso del embalaje**: según el Centro de ayuda, a las tarifas por peso se suma el peso predeterminado del paquete definido en la tienda. Si incluye en él el peso de la caja y del material de protección, el cálculo se acerca más al peso real del envío
2. **Dejar vacío el límite superior del último tramo**: si se introduce un límite, los pedidos más pesados dan error en el pago. En el ejemplo se aplica la tarifa de 5 kg a partir de 2 kg, así que, si su tienda recibe pedidos de más de 5 kg, añada más tramos (el EMS admite hasta 30 kg)
3. **No dejar huecos entre tramos**: según el Centro de ayuda, si hay huecos se aplica la tarifa del siguiente tramo más caro y pueden mostrarse tarifas inesperadamente altas

### Tres formas de decidir quién asume el coste del envío

Si se envía a Estados Unidos una unidad de un producto de 6.000 yenes que pesa 1 kg, los 5.300 yenes del EMS equivalen a cerca del 88 % del precio del producto. Hay tres formas principales de decidirlo:

| Forma de decidirlo | Tarifa que paga el comprador | Coste para la tienda | Adecuada para tiendas que… |
|---|---|---|---|
| Ajustarse al coste real (por peso) | 5.300 yenes | prácticamente ninguno | venden muchos productos de pesos distintos |
| Incluir una parte en el precio del producto (ej.: tarifa única de 2.500 yenes) | 2.500 yenes | 2.800 yenes por unidad | quieren evitar que el precio del envío haga desistir de la compra |
| Gratis a partir de cierto importe (ej.: desde 30.000 yenes) | 0 yenes a partir de 30.000 yenes | 7.900 yenes en un pedido de 2 kg (cerca del 26 % del importe) | reciben muchos pedidos de varios artículos y tienen margen bruto suficiente |

Si incluye una parte del coste en el precio del producto, decida junto con el margen bruto si la parte que asume la tienda (2.800 yenes en el ejemplo) se añade a los precios para el extranjero. Lo más seguro es fijar el umbral de envío gratuito en un importe en el que la tarifa no supere el margen bruto ni siquiera en un pedido justo en el umbral.

## Qué tener en cuenta en los envíos internacionales con Shopify

Además de la configuración de tarifas, en el envío internacional conviene decidir de antemano quién asume los aranceles, qué productos no se pueden enviar, cómo se elabora la etiqueta de envío y cómo se informa a los compradores.

### Quién paga los aranceles e impuestos de importación (DDP y DAP)

Para los aranceles e impuestos de importación existen el DDP (Delivered Duty Paid, derechos pagados), en el que los asume el vendedor, y el DAP (Delivered at Place), en el que los paga el comprador al recibir el pedido. Según el Centro de ayuda de Shopify, con DAP el comprador paga los costes de importación al transportista y, si no se han pagado por adelantado, este puede añadir una comisión de cobro.

Shopify también ofrece una función para cobrar en el pago el importe estimado de aranceles e impuestos de importación. Según el Centro de ayuda, como condiciones de uso se indican, entre otras, que los productos tengan configurado el código HS (número de clasificación de los productos objeto de importación y exportación) y que, si se usan etiquetas de envío, se emplee un transportista compatible con etiquetas DDP. Las condiciones y los países admitidos pueden cambiar, por lo que conviene comprobarlos en el Centro de ayuda antes de usarla.

### Comprobar qué no se puede enviar por correo internacional

Japan Post no admite en el correo internacional las mercancías peligrosas para el transporte aéreo, como aerosoles, perfumes, esmalte de uñas, baterías externas y cigarrillos electrónicos. Indica además que tampoco las admite por vía marítima. Algunos países de destino prohíben también la importación de ciertos productos, y los alimentos y el alcohol requieren especial atención.

### La etiqueta de envío se crea con el «Kokusai Yūbin My Page Service»

Para el correo internacional de Japan Post, la creación de la etiqueta requiere el «Kokusai Yūbin My Page Service» (cuenta de cliente de correo internacional); no se aceptan etiquetas escritas a mano. Para los envíos a países de la UE, entre otros, se recomienda introducir el código HS del contenido.

### Crear una página con las tarifas, los plazos de entrega y los aranceles

Reunir en una sola página la lista de tarifas, los plazos de entrega orientativos y quién paga los aranceles permite informar a los compradores del extranjero antes de la compra. El blog de Shopify también recomienda, si se envía al extranjero, indicar en la página de envíos las tarifas de paquetes internacionales.

### Comprobar la tarifa mostrada con un pedido de prueba

Cuando termine la configuración, avance por el pago con una dirección del extranjero y compruebe que la tarifa se muestra correctamente. Según el Centro de ayuda, un pago abandonado conserva la tarifa del momento en que se creó, por lo que para comprobar debe usarse un pago nuevo. Si aparece un error que indica que no se puede enviar a la dirección seleccionada, revise si el país está incluido en el mercado y en la zona de envío, y si los tramos de peso tienen huecos.

## Shopify y herramientas de comercio electrónico transfronterizo: funciones y costes para vender en el extranjero

La fortaleza de Shopify es que permite configurar con detalle envíos, varios idiomas, varias divisas e incluso B2B en una sola tienda. Por otro lado, si desea avanzar en la captación de clientes en el extranjero con poco personal, existen otras opciones. Estos son los puntos principales (noviembre de 2026, según los sitios oficiales de cada empresa):

| Aspecto | Shopify | Leap |
|---|---|---|
| Precio (mensual) | Desde 4.850 yenes (pago mensual) o 3.650 yenes (pago anual) en Basic | Desde 0 yenes en Free; Starter 9.800 yenes (sin impuestos) |
| Comisiones | Pago con tarjeta en línea con Shopify Payments: 3,55 % en Basic (3,9 % con tarjetas extranjeras), menos en los planes superiores. Servicios de pago externos: 2 % de comisión por transacción en Basic | 6 % de las ventas (incluye la comisión del pago con tarjeta de crédito) |
| Soporte transfronterizo (varios idiomas, varias divisas, pagos) | Traducción de la tienda, precios en moneda local y Shopify Markets en todos los planes | 22 países principales, dólar estadounidense, euro y yen. Pago con Visa y Mastercard (B2B: transferencia bancaria y pago contra factura) |
| Captación de clientes | Campañas de correo, segmentos de clientes, automatización de marketing | Propuestas de localización, creación automática de blogs multilingües (desde Basic), CRM, boletines multilingües |
| B2B | Shopify B2B (hasta 3 catálogos de Basic a Advanced, ilimitado en Plus) | Carrito B2B específico (precios por empresa, solicitudes de presupuesto, pago contra factura) |
| Personalización | Gran ampliación posible con aplicaciones y temas | Se basa sobre todo en plantillas y edición mediante chat con IA. Para una personalización fina, Shopify es más adecuado |

Shopify es adecuado para quienes quieren configurar el envío con todo detalle y ampliar funciones con aplicaciones. Para quienes quieren dejar en manos de la IA todo, desde la traducción del sitio hasta la captación de clientes en el extranjero, Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, es una opción.

## Preguntas frecuentes

**Q. ¿Dónde se configuran las tarifas de envío internacionales en Shopify?**

A. En el panel, en «Configuración» > «Envíos y entrega». Añada, dentro del perfil de envío, una zona de envío que incluya los países extranjeros y, a esa zona, una opción de envío (la tarifa). Además, el país debe estar incluido en un mercado.

**Q. ¿Cómo dejo de enviar al extranjero en Shopify y envío solo dentro del país?**

A. Elimine las zonas de envío y las tarifas para el extranjero. El blog de Shopify indica que, si no se envía al extranjero, se compruebe que no haya zonas de envío ni tarifas internacionales configuradas y que, si las hay, se eliminen desde el menú «…» de la zona de envío.

**Q. ¿Qué pasa con la tarifa si hay productos con tarifas distintas en el mismo carrito?**

A. Con el método de perfiles de envío, las tarifas de cada perfil se suman y se muestran como una sola. Con el método de opciones de envío por mercado, dentro de la misma opción de envío solo se aplica la tarifa más alta de las que correspondan.

**Q. ¿Puede Shopify calcular automáticamente la tarifa a partir de los precios del transportista?**

A. Con el cálculo por el transportista pueden mostrarse en el pago las tarifas de UPS, FedEx, etc. Según el Centro de ayuda, está disponible en los planes Advanced y Plus, y en Grow con un cargo mensual adicional o cambiando al pago anual (noviembre de 2026).

## Resumen y conclusiones

El envío internacional en Shopify puede empezar cuando están listos el mercado, la zona de envío y las tarifas. La configuración en sí no es difícil. Lo difícil es decidir el importe de la tarifa. Según la tabla del EMS, el envío a Estados Unidos cuesta más del doble que a Taiwán, y un umbral de envío gratuito pensado con la lógica del mercado nacional puede generar pérdidas.

El cálculo de este artículo muestra que la tarifa internacional no es una «tarea de configuración» sino un «diseño de precios». Si primero se decide qué productos se venderán en qué países, las zonas de envío y los tramos de tarifa se simplifican y es más fácil evitar los pedidos en los que el envío genera pérdidas.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles)
- [Setting up and managing your shipping profiles - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/setting-up-shipping-profiles)
- [Shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates)
- [Setting up shipping zones and rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates)
- [Third-party carrier-calculated shipping - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping)
- [Troubleshooting and testing shipping rates - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting)
- [Upgrading to shipping options by market - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/whats-changing-with-shipping)
- [Carriers and shipping terms for international orders - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Collecting international duties and import taxes at checkout - Shopify Help Center](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Guía de tarifas de envío de Shopify (en japonés) - Shopify Japan](https://www.shopify.com/jp/blog/setup-shipping-rates)
- [Precios (Japón) - Shopify](https://www.shopify.com/jp/pricing)
- [Precios - Leap](https://www.leap.site/es/pricing/)
- [Tabla de tarifas EMS, todos los destinos (en japonés) - Japan Post](https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html)
- [Objetos que no se pueden enviar por correo internacional (en japonés) - Japan Post](https://www.post.japanpost.jp/service/send/oversea/attention/restriction/)
