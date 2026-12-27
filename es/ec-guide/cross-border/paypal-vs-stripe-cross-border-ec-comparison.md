---
layout: ec-guide-post.njk
title: "PayPal frente a Stripe: comisiones, divisas y facilidad de implantación en el comercio electrónico transfronterizo"
description: Comparación de PayPal y Stripe desde la perspectiva del comercio electrónico transfronterizo. Resume, con información oficial, las comisiones al cobrar a compradores extranjeros, la conversión de divisas, las divisas admitidas, los pagos y la facilidad de implantación, con un cálculo de comisiones para las mismas ventas.
thumbnail: https://images.unsplash.com/photo-1601597111158-2fceff292cdc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: es
tags:
  - ec-guide
  - comercio electrónico transfronterizo
  - PayPal
  - Stripe
  - pagos
  - comisiones
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en comercio electrónico
---

## Resumen rápido: la diferencia de comisiones entre PayPal y Stripe depende de si cobra en yenes o convierte una divisa extranjera

Comparar PayPal y Stripe consiste en contrastar dos servicios de pago para cobrar a compradores extranjeros, según comisiones, divisas, pagos y facilidad de implantación.

- Al cobrar en yenes, la comisión de Stripe es del 3,6 % y la de PayPal del 4,10 % más una comisión fija (40 yenes por transacción en yenes). Con 10.000 yenes de ventas, Stripe descuenta 360 yenes y PayPal 450 yenes (a diciembre de 2026).
- Si cobra en una divisa extranjera y la convierte a yenes, Stripe añade un 2 % de comisión de conversión. PayPal añade un 3 % al tipo de cambio base (un 4 % según el tipo de conversión). En el cálculo de 100 dólares estadounidenses convertidos a yenes, la diferencia en lo que usted recibe es de unos 250 yenes (suponiendo 1 dólar = 150 yenes).
- En cuanto a las divisas, Stripe permite cobrar a los clientes en más de 135 divisas. PayPal fija una comisión fija para cada divisa que usted recibe.
- En cuanto a los pagos, Stripe no ofrece pagos diarios en Japón. PayPal acredita primero un saldo que usted retira a una cuenta bancaria, y las retiradas inferiores a 50.000 yenes cuestan 250 yenes.
- Como regla básica: añada PayPal si vende a países donde los compradores lo conocen bien, y elija Stripe si prioriza el coste del pago en sí y la facilidad de desarrollo. Ambos son servicios de pago, así que el sitio web y la captación de clientes deben prepararse aparte.

## ¿Qué diferencia hay entre PayPal y Stripe?

La mayor diferencia entre PayPal y Stripe es cómo paga el comprador. PayPal es un servicio de pago en el que el comprador paga con el método registrado en su cuenta de PayPal. Stripe es un servicio de pago en el que el comprador puede pagar directamente en el sitio del vendedor con tarjeta (Visa, Mastercard, etc.) o con Apple Pay y Google Pay, entre otros.

| Concepto | PayPal | Stripe |
|---|---|---|
| Costes iniciales y cuota mensual | No hay (solo comisión al recibir el pago; información oficial) | Sin cuota de configuración ni comisión de cancelación (información oficial) |
| Métodos de pago del comprador | Pago con cuenta de PayPal, tarjetas, etc. | Tarjetas, Apple Pay, Google Pay, Alipay, WeChat Pay, etc. |
| Uso recomendado | Venta a países donde los compradores conocen bien PayPal, cobro mediante facturas | Integración en el propio sitio, página de pago personalizable, pagos recurrentes |

## Comparación de comisiones de PayPal y Stripe

Al cobrar a compradores extranjeros, la comisión de Stripe es del 3,6 % y la de PayPal del 4,10 % más una comisión fija. Ambas son las tarifas básicas al cobrar en yenes; el coste de conversión de divisas se cobra aparte.

### Comisiones al cobrar a compradores extranjeros

| Concepto | PayPal | Stripe |
|---|---|---|
| Tarifa de pago con tarjeta | Transacción nacional 3,60 % más comisión fija. En transacciones internacionales se suma un 0,50 %, es decir, 4,10 % más comisión fija | 3,6 % (la página oficial de precios de Stripe no indica un recargo adicional para tarjetas emitidas en el extranjero) |
| Comisión fija | Por transacción. 40 yenes en yenes japoneses, 0,30 dólares estadounidenses, 0,35 euros | Ninguna (apartado de pagos con tarjeta) |
| Cuando hace falta conversión de divisas | 3,00 % sobre el tipo de cambio base (4,00 % según el tipo de conversión) | 2 % |
| Al reembolsar | No hay comisión por el reembolso. La comisión cobrada al recibir el pago no se devuelve | No hay comisión por el reembolso (salvo transferencia bancaria). La comisión de pago y la de conversión de divisas no se devuelven |
| Contracargo (solicitud de anulación del pago a la compañía de la tarjeta) | Puede cobrarse 1.300 yenes por caso | El importe disputado y las comisiones correspondientes se descuentan del saldo |

Nota: A diciembre de 2026. En PayPal, son las tarifas de las transacciones comerciales estándar de la tabla oficial de comisiones (actualizada el 22 de enero de 2026). En Stripe, son las tarifas de la página oficial de precios para Japón.

PayPal llama «transacción internacional» a aquella en la que los mercados de registro del remitente y del destinatario son distintos, no al país emisor de la tarjeta. Por su parte, en la página oficial de precios de Stripe, el único coste adicional que figura en el apartado de pagos con tarjeta es «2 % cuando hace falta conversión de divisas». Algunos artículos comparativos afirman que a las tarjetas extranjeras de Stripe se les suma un 1 % o un 1,5 %, pero la tabla oficial de precios de pagos con tarjeta no lo indica. Algunos métodos de pago, como el adeudo en cuenta, muestran un 1,5 % «aplicable a transacciones internacionales»; no los confunda.

### Al usar otros métodos de pago en Stripe

Según la página oficial de precios de Stripe, las tarifas de Alipay, WeChat Pay, Apple Pay y Google Pay son las mismas que las de las tarjetas, un 3,6 % (más un 2 % cuando hace falta conversión de divisas). Si quiere añadir Alipay o WeChat Pay para compradores chinos, la tarifa también es la misma que la de las tarjetas.

### Otros costes de PayPal

Al retirar el saldo de PayPal a una cuenta bancaria japonesa, si el importe de cada retirada es inferior a 50.000 yenes, se cobran 250 yenes. A partir de 50.000 yenes no hay comisión (si no incluye conversión de divisas).

## Cálculo de comisiones con las mismas ventas

Aunque las ventas sean las mismas, lo que le queda cambia según cobre en yenes o convierta una divisa extranjera a yenes. A partir de las tarifas oficiales, se calculan dos casos.

### Caso 1: cobro en yenes a un comprador extranjero

| Importe de la venta | Stripe (3,6 %) | PayPal (4,10 % + 40 yenes) | Leap (6 %) |
|---|---|---|---|
| 2.000 yenes | Comisión 72 yenes, neto 1.928 yenes | Comisión 122 yenes (6,1 %), neto 1.878 yenes | Comisión 120 yenes, neto 1.880 yenes |
| 10.000 yenes | Comisión 360 yenes, neto 9.640 yenes | Comisión 450 yenes (4,5 %), neto 9.550 yenes | Comisión 600 yenes, neto 9.400 yenes |
| 50.000 yenes | Comisión 1.800 yenes, neto 48.200 yenes | Comisión 2.090 yenes (aprox. 4,2 %), neto 47.910 yenes | Comisión 3.000 yenes, neto 47.000 yenes |

PayPal cobra una comisión fija por transacción, por lo que cuanto menor es el precio del producto, mayor es el porcentaje del coste. En un producto de 2.000 yenes, el coste de PayPal sube al 6,1 %.

### Caso 2: cobro de 100 dólares en divisa extranjera y conversión a yenes

Cálculo con la suposición de 1 dólar = 150 yenes (equivalente a 15.000 yenes de ventas).

| Servicio | Cálculo | Neto (en yenes) |
|---|---|---|
| Stripe | 3,6 % + 2 % de conversión = 5,6 % (840 yenes) | Aprox. 14.160 yenes (coste 5,6 %) |
| PayPal | Comisión de 4,10 dólares + 0,30 dólares = 4,40 dólares. Al convertir los 95,60 dólares restantes (equivalentes a 14.340 yenes), el 3 % (aprox. 430 yenes) se pierde | Aprox. 13.910 yenes (coste aprox. 7,3 %) |

Nota: El tipo de cambio es una suposición para el cálculo. Si el recargo de conversión de PayPal es del 4 %, el neto baja aún más. No se incluyen las comisiones de la retirada.

En este cálculo, con las mismas ventas de 100 dólares, Stripe le deja unos 250 yenes más. Cuanto más cobra en divisa extranjera y la convierte a yenes, mayor es el peso del coste de conversión en el coste total.

### Una referencia con 100 ventas al mes

Si cobra en yenes 100 pedidos al mes desde el extranjero (ventas de 1 millón de yenes) con un promedio de 10.000 yenes, las comisiones son las siguientes:

- Stripe: 36.000 yenes (3,6 %)
- PayPal: 45.000 yenes (el 4,10 % suma 41.000 yenes, y la comisión fija de 40 yenes × 100 pedidos, 4.000 yenes)

La diferencia es de 9.000 yenes al mes. Por otro lado, PayPal cumple la función de no perder a los compradores que quieren «pagar con PayPal». Compare la diferencia de comisiones y su efecto en las ventas con las cifras de su propio negocio.

## Divisas admitidas y facilidad de los pagos

Stripe permite cobrar en más de 135 divisas. Sin embargo, a una cuenta bancaria japonesa solo se ingresan yenes; la divisa extranjera la convierte Stripe a yenes antes del ingreso.

### Divisas y pagos de Stripe

- Divisas: puede cobrar a los clientes en más de 135 divisas (según Stripe).
- Cuenta de ingreso: una cuenta de ahorro ordinaria o una cuenta corriente en Japón. Los servicios de cuentas virtuales como Wise o Payoneer, que no abren una cuenta a su nombre, no pueden usarse como cuenta de ingreso en Japón.
- Calendario de pagos: en Japón no se pueden usar pagos diarios. La configuración inicial es manual, y también pueden elegirse pagos semanales o mensuales.
- Primer pago: suele programarse en un plazo de 7 a 14 días desde que se completa el primer cobro en el entorno de producción (según el sector, el país y el nivel de riesgo).

### Divisas y pagos de PayPal

- Divisas: para cada divisa que recibe hay una comisión fija (yen japonés, dólar estadounidense, euro, libra esterlina, dólar de Hong Kong, etc.). Los importes de otras divisas pueden consultarse en la tabla oficial de comisiones.
- Pagos: el dinero recibido entra primero en el saldo de PayPal. Para pasarlo a la cuenta bancaria hay que retirarlo. Las retiradas inferiores a 50.000 yenes cuestan 250 yenes.

## Facilidad de implantación y diferencias en la operativa

La facilidad de implantación depende del carrito de compra que use y de hasta qué punto personalice usted la página de pago.

### Pasos de implantación

En PayPal, abre una cuenta comercial, completa la verificación de identidad y configura PayPal como método de pago en el carrito que utiliza. En Shopify, al crear la tienda se prepara automáticamente una cuenta de PayPal Express Checkout.

En Stripe, crea una cuenta y registra los documentos de identidad y una cuenta bancaria. Si quiere empezar sin integrarlo en el sitio, también puede crear un enlace de pago (Payment Link) y enviar la URL. Para integrarlo en su propio sitio o usar pagos recurrentes, se emplean la API o las integraciones oficiales.

### La diferencia desde el punto de vista del comprador

- PayPal: los compradores con cuenta de PayPal pueden pagar sin introducir el número de tarjeta. Para quienes conocen PayPal, es un método de pago que transmite confianza.
- Stripe: el comprador no necesita crear una cuenta de Stripe y puede pagar con tarjeta o con Apple Pay, entre otros. La página de pago puede adaptarse a su sitio.

### Mecanismos de protección del vendedor

PayPal cuenta con una protección del vendedor, que se aplica a las transacciones que cumplen las condiciones, como vender bienes físicos con una cuenta con dirección en Japón, enviarlos a la dirección de entrega y contar con un comprobante de entrega válido. Stripe ofrece Radar, una herramienta de detección de fraude. Ninguno elimina por completo los daños por uso fraudulento ni por contracargos, por lo que es imprescindible tomar precauciones, como elegir un método de envío con número de seguimiento.

## Cómo elegir en el comercio electrónico transfronterizo, diferencias entre PayPal y Stripe y comparación con Leap

La elección básica depende de si solo quiere dejar listo el pago o también avanzar con la creación del sitio y la captación de clientes. PayPal y Stripe son servicios de pago; la creación del sitio y la captación de clientes en el extranjero quedan fuera de su alcance.

| Concepto | PayPal | Stripe | Leap |
|---|---|---|---|
| Posicionamiento | Servicio de pago | Servicio de pago | Herramienta que permite avanzar desde la creación del sitio de comercio electrónico transfronterizo hasta la captación de clientes y la gestión |
| Precio | Sin costes iniciales ni cuota mensual | Sin cuota de configuración | El plan Gratuito cuesta 0 yenes al mes. Desde el plan Starter, desde 9.800 yenes al mes (sin impuestos, a noviembre de 2026) |
| Comisiones | Transacción internacional 4,10 % más comisión fija. Conversión de divisas aparte | 3,6 %. Si hace falta conversión de divisas, se suma un 2 % | 6 % de las ventas (incluye la comisión del pago con tarjeta de crédito) |
| Soporte para comercio transfronterizo | Permite recibir en varias divisas. No incluye la traducción del sitio a varios idiomas | Permite cobrar en más de 135 divisas. No incluye la traducción del sitio a varios idiomas | Multilingüe y multidivisa. Configuración de productos por país, conversión automática con el tipo de cambio del día anterior |
| Métodos de pago | Pago con cuenta de PayPal, tarjetas, etc. | Tarjetas, Apple Pay, Google Pay, Alipay, WeChat Pay, etc. | Tarjeta de crédito (Visa, Mastercard). En la tienda exclusiva para B2B, también transferencia bancaria y pago contra factura |
| Funciones de captación de clientes | No incluidas | No incluidas | Creación automática de blogs para SEO, boletines, CRM, análisis de accesos (según el plan) |
| B2B | Se puede cobrar con la herramienta de facturas | Función de facturación (Invoicing). 0,4 % por cada factura pagada | Carrito exclusivo B2B (solicitud de presupuesto, precios por empresa) |

La elección según las condiciones es la siguiente:

- Si vende a países donde los compradores están acostumbrados a PayPal y quiere añadir un método de pago a su carrito actual, elija PayPal.
- Si quiere reducir el coste del pago en sí y usar una página de pago personalizada, pagos recurrentes o Alipay y WeChat Pay para China, elija Stripe.
- También puede usar ambos. Si el comprador puede elegir el método de pago, es posible reducir los abandonos en la página de pago.
- Si quiere dejar en manos de la IA desde la creación del sitio hasta la captación de clientes en el extranjero, elija Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. El método de pago es la tarjeta de crédito (Visa, Mastercard); PayPal y Stripe no están incluidos.
- Si quiere personalizar al detalle el diseño y las funciones, Shopify u otras plataformas son más adecuadas.

Con las mismas ventas de 10.000 yenes, la comisión de Leap es de 600 yenes. Parece más alta que los 450 yenes de PayPal o los 360 yenes de Stripe, pero el 6 % de Leap incluye la comisión del pago con tarjeta y es un precio que se suma a las funciones de creación y gestión del sitio.

## Preguntas frecuentes

**Q. ¿Qué es más barato, PayPal o Stripe?**

A. Al cobrar en yenes, el 3,6 % de Stripe es inferior al 4,10 % más comisión fija (40 yenes en yenes) de PayPal. También al convertir una divisa extranjera a yenes, Stripe aplica un 2 % y PayPal un 3 % (un 4 % según el tipo de conversión), por lo que Stripe resulta más barato (a diciembre de 2026).

**Q. ¿Sube la comisión de Stripe con las tarjetas de compradores extranjeros?**

A. La tabla oficial de precios de pagos con tarjeta no indica un recargo adicional para tarjetas emitidas en el extranjero. Lo único que se añade es el 2 % cuando hace falta conversión de divisas. Algunos artículos comparativos hablan de un recargo del 1 % o del 1,5 %; compruebe lo que indica la página oficial de precios.

**Q. ¿Se pueden implantar PayPal y Stripe a la vez?**

A. Sí. El comprador puede elegir el método de pago, así que puede atender tanto a quienes quieren usar PayPal como a quienes prefieren pagar con tarjeta. Como la gestión de comisiones y pagos queda repartida en dos servicios, debe revisar los extractos por separado.

**Q. ¿Cuál ingresa el dinero más rápido?**

A. No se puede decir de forma general. Stripe no permite pagos diarios en Japón; la configuración inicial es manual y también pueden elegirse pagos semanales o mensuales. En PayPal puede retirar el saldo cuando quiera, pero las retiradas inferiores a 50.000 yenes cuestan 250 yenes.

**Q. Si hago un reembolso, ¿se devuelve la comisión cobrada al recibir el pago?**

A. En ninguno de los dos casos. Stripe indica oficialmente de forma expresa que la comisión de pago y la comisión de conversión de divisas de la transacción original no se reembolsan. PayPal tampoco cobra comisión por reembolsar al comprador, pero la comisión pagada al recibir el cobro no se devuelve.

## Resumen y conclusiones

Al comparar PayPal y Stripe, no basta con mirar la diferencia entre el «3,6 %» y el «4,10 %». Lo que le queda cambia según cobre en yenes o cobre en una divisa extranjera y la convierta. Incluso con las mismas ventas de 100 dólares, PayPal deja unos 13.910 yenes y Stripe unos 14.160 yenes, y el coste de conversión explica gran parte de la diferencia.

Por otro lado, la comisión más baja no siempre favorece más las ventas. Si el servicio no encaja con los métodos de pago que se usan en el país del comprador, este abandonará en la página de pago. Si primero decide los países de venta, el precio medio y la divisa en la que cobrará, y elige tras calcularlo con sus propias cifras, se ahorrará revisiones posteriores.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Precios - Stripe](https://stripe.com/jp/pricing)
- [Precios de los métodos de pago locales - Stripe](https://stripe.com/jp/pricing/local-payment-methods)
- [Divisas admitidas - Documentación de Stripe](https://docs.stripe.com/currencies)
- [Recibir pagos de Stripe - Documentación de Stripe](https://docs.stripe.com/payouts)
- [Cómo funcionan las disputas - Documentación de Stripe](https://docs.stripe.com/disputes/how-disputes-work)
- [Comisiones de la cuenta comercial de PayPal (Premier), actualizadas el 22 de enero de 2026 - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/jp-merchant-fees-22-jan-2026.pdf)
- [Comisiones de la cuenta comercial de PayPal (Premier) - PayPal](https://www.paypal.com/jp/business/paypal-business-fees)
- [Protección del vendedor de PayPal (última actualización: 13 de junio de 2024) - PayPal](https://www.paypalobjects.com/marketing/ua/pdf/JP/ja/seller-protection-061324.pdf)
- [PayPal Express Checkout - Centro de ayuda de Shopify](https://help.shopify.com/ja/manual/payments/paypal)
- [Precios - Leap](https://www.leap.site/ja/pricing/)
