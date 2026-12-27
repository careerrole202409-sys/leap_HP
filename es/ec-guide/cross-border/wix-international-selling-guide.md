---
layout: ec-guide-post.njk
title: "Cómo vender al extranjero con Wix: configuración multilingüe, multidivisa y de envíos internacionales, y costes"
description: "Cómo vender al extranjero con Wix Stores, basado solo en lo que confirma el centro de ayuda oficial de Wix. Incluye por qué Wix Payments no está disponible en Japón, los pasos para configurar idiomas, divisas, envíos e impuestos, los costes y una comparación con Leap."
thumbnail: https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-14
topic: cross-border
locale: es
tags:
  - ec-guide
  - Wix
  - comercio electrónico transfronterizo
  - venta internacional
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en comercio electrónico
---

## Resumen rápido: para vender al extranjero con Wix hay que configurar por cuenta propia los pagos, los idiomas y los envíos

Con Wix se puede vender al extranjero. Wix Stores ofrece la traducción del sitio con «Wix Multilingüe», la visualización en varias divisas con «Multidivisa», la configuración de envíos por país y región, y el cálculo automático de impuestos (Avalara). Sin embargo, los usuarios de Japón no pueden usar Wix Payments, por lo que hay que conectar servicios externos como Stripe o PayPal para cobrar.

Estos son los tres avisos principales:

1. Para recibir pedidos se necesita un plan Premium de pago que admita cobros.
2. Los clientes pueden pagar en varias divisas solo si se conecta Stripe o PayPal.
3. En un sitio multilingüe no se puede mostrar una divisa distinta para cada idioma.

Este artículo resume, a partir del centro de ayuda oficial de Wix (a diciembre de 2026), los pasos de configuración, los costes y cómo cubrir lo que falta.

## ¿Se puede vender al extranjero con Wix?

Sí, con Wix se puede vender al extranjero. La página oficial de Wix «Cross Border eCommerce» presenta cinco funciones para la venta internacional: traducción de idiomas, pagos internacionales, cálculo automático de impuestos, envíos al extranjero e integración con marketplaces. Wix Stores se puede añadir gratis, pero para que los clientes puedan hacer pedidos hay que pasar a un plan que admita pagos.

La configuración sigue este orden: pagos, idiomas, divisas, envíos e impuestos. A continuación se explica en ese mismo orden.

## 1. Pagos: Wix Payments no está disponible en Japón

Los usuarios de Japón no pueden utilizar el servicio de pagos de Wix, «Wix Payments». El centro de ayuda oficial de Wix indica expresamente en «Comisiones de Wix Payments»: «Actualmente, los usuarios de Japón no pueden utilizar Wix Payments». Para vender al extranjero desde Japón, se conecta un procesador de pagos de terceros.

| Procesador de pagos | Lo que indica el centro de ayuda de Wix (a diciembre de 2026) |
|---|---|
| Stripe | Japón figura entre los países compatibles. Admite tarjetas de crédito y débito, Google Pay, Apple Pay, Klarna, AliPay, etc. (los métodos disponibles varían según el país). Comisión de pago: «2,9 % + 0,30 $ por transacción; varía según el país» |
| PayPal | Compatible con más de 200 países. Requiere una cuenta PayPal Business. Las comisiones por transacción varían según la región; consulte los detalles con PayPal |

Con Stripe, la divisa de la cuenta de Wix debe coincidir con la de la cuenta de Stripe. Si las divisas no coinciden, las transacciones pueden rechazarse.

Además, el centro de ayuda de Wix indica que ya no se pueden configurar Pay-easy ni los pagos en tiendas de conveniencia a través de GMO. Es posible que los métodos de pago para Japón que aparecen en artículos antiguos ya no estén disponibles. Compruebe siempre los métodos de pago en el panel de Wix y en el centro de ayuda.

### Sobre el plan para recibir pedidos

Para recibir pedidos en Wix Stores se necesita un plan Premium que admita pagos. El precio de los planes Premium depende de la región en la que se encuentre. Según el centro de ayuda de Wix, hay una garantía de reembolso total de 14 días y los planes se pueden mejorar o rebajar en cualquier momento. Además, cada plan Premium solo es válido para un sitio.

En este artículo no se incluye la cuota mensual de cada plan, porque las cifras difieren entre los distintos sitios de análisis. Consúltela en la página de precios de Wix antes de contratar.

## 2. Traducción del sitio: cómo usar Wix Multilingüe

Wix Multilingüe es la aplicación oficial para mostrar un sitio de Wix en varios idiomas. Según el centro de ayuda oficial de Wix, el sitio se puede traducir, de forma manual o automática, a más de 180 idiomas.

### Pasos de configuración

1. Añada «Wix Multilingüe» al sitio desde el Wix App Market.
2. Abra «Multilingüe» en el panel y elija el idioma principal y un segundo idioma.
3. Elija el método de traducción (manual o traducción automática con IA).
4. Revise las traducciones en el «editor de traducciones» y corríjalas si es necesario.
5. Cambie el idioma a «Visible» y publique el sitio.

Hasta que termine la traducción, puede mantener oculto el segundo idioma.

### Costes y limitaciones

Añadir la aplicación es gratis. La traducción automática consume «palabras traducibles» y, cuando se agotan, se pueden comprar paquetes de traducción (3.000, 10.000 o 50.000 palabras). Las palabras traducibles compradas no caducan, pero los paquetes de traducción no son reembolsables. En cuanto a las palabras que se pueden usar gratis, la información está dividida: los pasos de configuración del centro de ayuda indican 5.000 palabras y la página de la aplicación en el App Market indica 3.000. El precio de los paquetes se consulta en la pantalla de compra.

Conviene tener en cuenta lo siguiente en el día a día:

- **El idioma principal no se puede cambiar después:** una vez elegido el idioma principal del sitio, no se puede cambiar por otro.
- **Hay que traducir en cada actualización:** las páginas o elementos nuevos y los cambios en el idioma principal no se reflejan automáticamente en los demás idiomas. Filtre por «Sin traducir» y «Requiere actualización» en el editor de traducciones y corríjalos.
- **La traducción automática admite más de 130 idiomas:** los idiomas no compatibles se traducen manualmente.
- **El SEO se puede ajustar por idioma:** para la estructura de las URL se puede elegir entre subdirectorio, subdominio y parámetro de idioma.

## 3. Multidivisa: mostrar precios en la divisa local y cobrar en ella

La función multidivisa permite que los clientes vean los precios en la divisa de su país y paguen en ella. Según el centro de ayuda oficial de Wix, está disponible para los sitios que pueden usar Wix Payments y para los que tienen PayPal o Stripe conectados. Los usuarios de Japón conectan PayPal o Stripe.

### Pasos de configuración

1. Conecte Wix Payments, PayPal o Stripe.
2. Añada al sitio el «conversor de divisas».
3. En el panel, abra «Multidivisa», entre en «Gestionar divisas» y añada las divisas que quiera mostrar.
4. Publique el sitio.

Los precios se convierten automáticamente con los tipos de cambio de XE y se actualizan a diario.

### Limitaciones que conviene conocer

- **Hay divisas solo de visualización:** las divisas que el procesador de pagos conectado no admite pasan a ser «solo de visualización». El cliente ve el precio, pero paga en la divisa principal del sitio.
- **Las divisas disponibles dependen del procesador de pagos:** con PayPal, las divisas utilizables para pagos multidivisa son 23, entre ellas yen, dólar estadounidense, euro y libra esterlina. Stripe admite en pagos con tarjeta de crédito más de 100 divisas, incluido el JPY (centro de ayuda de Wix, a diciembre de 2026).
- **No se puede cambiar la divisa por idioma:** en un sitio multilingüe no se puede mostrar una divisa distinta en cada versión de idioma. Si cambia la divisa del sitio, el cambio se aplica a todos los idiomas.

Los pagos multidivisa con Wix Payments conllevan, entre otros, una comisión de conversión de divisas (1 % en el ejemplo de Estados Unidos). Como los usuarios de Japón no pueden usar Wix Payments, las comisiones reales dependen de las tarifas de Stripe o PayPal.

## 4. Envíos al extranjero: zonas de envío y gastos de envío

En Wix Stores, las tiendas nuevas incluyen desde el principio dos zonas de envío: «Nacional» y «Resto de regiones (extranjero)». En ambas, el ajuste inicial es envío gratuito. Para vender a clientes del extranjero, hay que volver a fijar usted mismo los gastos de envío de «Extranjero».

### Pasos de configuración

1. Abra «Gestión de envíos y logística» en el panel.
2. Elija «Crear zona de envío» y cree zonas por país, por varios países o por regiones como estados y provincias (por ejemplo, Estados Unidos; Estados Unidos + Canadá + México).
3. Configure para cada zona el método de envío y los gastos de envío. Los gastos de envío pueden ser una tarifa plana, por peso, por importe de compra o gratuitos.
4. También se pueden ofrecer varios métodos de envío, como envío estándar y urgente.

Los clientes de zonas sin reglas de envío no pueden comprar en la tienda. Si no quiere vender al extranjero, elimine o desactive la zona «Extranjero».

También existe la posibilidad de mostrar en tiempo real las tarifas de las empresas de transporte. La página oficial de Wix presenta aplicaciones como Envia, Shippo y ShipStation. En cambio, el cálculo de gastos de envío de USPS en tiempo real que figura en el centro de ayuda solo es válido para Estados Unidos. Compruebe en cada aplicación si se puede usar desde Japón. Cómo fijar los gastos de envío y elegir la empresa de transporte se explica en la [comparativa de empresas de transporte internacional](/es/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/).

## 5. Impuestos: cálculo automático de las tasas extranjeras con Avalara

Wix utiliza la aplicación de terceros «Avalara» para calcular los impuestos automáticamente. Según el centro de ayuda de Wix, con Avalara se aplica automáticamente el tipo impositivo correcto de cada región y, cuando cambia el tipo, también se actualiza automáticamente en el sitio.

Tenga en cuenta lo siguiente:

- Usar Avalara no tiene comisión, pero no está disponible en todos los planes Premium. Se necesita un plan que incluya el cálculo automático de impuestos.
- No se puede usar en algunas regiones, como la India y Brasil.
- El responsable de cumplir la normativa fiscal es el vendedor. Wix también recomienda consultar con un especialista.

En qué países hay que tributar o registrarse depende de cada país. Para el tratamiento del impuesto sobre el consumo de Japón en las exportaciones, consulte [El impuesto sobre el consumo en el comercio electrónico transfronterizo](/es/ec-guide/cross-border/cross-border-ec-consumption-tax/).

## Costes de vender al extranjero con Wix

Los costes de vender al extranjero con Wix se dividen así (a diciembre de 2026).

| Concepto | Contenido |
|---|---|
| Plan Premium | Necesario para recibir pedidos. El precio varía según la región y el periodo de contrato. Garantía de reembolso total de 14 días |
| Wix Multilingüe | Aplicación gratuita. Si se agotan las palabras traducibles usadas en la traducción automática, se compra un paquete de traducción |
| Comisiones de pago | Tarifas de Stripe o PayPal. Stripe, según el centro de ayuda: «2,9 % + 0,30 $; varía según el país» |
| Cálculo automático de impuestos (Avalara) | Sin comisión. Requiere un plan compatible |
| Gastos de envío al extranjero | Se configuran por su cuenta. Se paga el coste real de la empresa de transporte |

## Comparación entre Wix y Leap

Wix es una herramienta de creación de sitios web a la que se suma la función de tienda online (Wix Stores). Reúne en general las funciones necesarias para vender al extranjero, pero la configuración y la gestión corren básicamente por su cuenta. En la tabla comparativa, Wix muestra lo que se pudo confirmar en el centro de ayuda oficial y Leap lo que figura en su página oficial de precios y en su alcance funcional (a diciembre de 2026).

| Aspecto | Wix | Leap |
|---|---|---|
| Precio (mensual) | Requiere plan Premium (consulte el importe en la página de precios) | Free 0 yenes, Starter 9.800 yenes, Basic 39.000 yenes, Standard 98.000 yenes (sin impuestos) |
| Comisiones | El sistema de pagos propio de Wix no está disponible en Japón; se pagan las comisiones de Stripe, PayPal, etc. | Comercio electrónico transfronterizo: 6 % de las ventas (incluye la comisión del pago con tarjeta de crédito) |
| Multilingüe | Más de 180 idiomas. La traducción y las actualizaciones las gestiona usted | De 1 a 10 idiomas según el plan (ilimitado en Enterprise). Propuestas de localización y corrección automática |
| Multidivisa | Con Stripe o PayPal conectados, muestra y cobra en la divisa local. No permite cambiar la divisa por idioma | Dólar estadounidense, euro y yen. Conversión automática con el tipo de cambio del día anterior |
| Pagos | Conexión con Stripe, PayPal, etc. | Tarjeta de crédito (Visa, Mastercard). En la tienda exclusiva B2B, también transferencia bancaria y pago contra factura |
| Captación de clientes | Lo confirmado en el centro de ayuda oficial llega hasta los ajustes de SEO por idioma | Incluye blog multilingüe (SEO/AIO), boletín multilingüe, CRM y análisis de accesos |
| B2B | No consta en las páginas oficiales revisadas | Carrito exclusivo B2B (precios por empresa, solicitudes de presupuesto) |
| Personalización | El diseño del sitio se edita en el editor | Se centra en plantillas y edición mediante chat con IA; la personalización detallada es limitada |

Wix es adecuado para quien ya gestiona con Wix un sitio para el mercado nacional y quiere ampliarlo directamente al extranjero. Para quien desea dejar en manos de la IA, de forma conjunta, hasta la redacción de artículos para el extranjero y el envío de boletines, Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, es una opción.

## Cómo cubrir lo que falta al vender al extranjero con Wix

La traducción y la multidivisa de Wix crean las condiciones para que la gente del extranjero pueda comprar. Que esas personas encuentren el sitio es un trabajo aparte. Hay tres formas de cubrirlo:

1. **Ajustar el SEO por idioma:** en Wix Multilingüe se puede ajustar el SEO por idioma. Así las páginas traducidas pueden encontrarse en las búsquedas de cada país.
2. **Publicar contenido en el idioma local:** además de las páginas de producto traducidas, prepare artículos y avisos en el idioma local.
3. **Probar primero en un solo mercado:** compruebe en qué países y con qué productos hay respuesta y, después, amplíe los países de envío.

## Preguntas frecuentes

**Q. ¿Se puede vender al extranjero con Wix?**

A. Sí. En Wix Stores se pueden usar la traducción del sitio (Wix Multilingüe), la multidivisa, la configuración de envíos por país y región, y el cálculo automático de impuestos. Para recibir pedidos se necesita un plan Premium que admita pagos; en Japón se conectan servicios de pago como Stripe o PayPal.

**Q. ¿Se puede usar Wix Payments en Japón?**

A. No. El centro de ayuda oficial de Wix indica que, actualmente, los usuarios de Japón no pueden utilizar Wix Payments. Desde Japón se conectan servicios de pago de terceros, como Stripe, PayPal o KOMOJU.

**Q. ¿Cuesta algo traducir el sitio con Wix?**

A. Añadir la aplicación es gratis. La traducción automática consume «palabras traducibles» y, si se supera la cantidad gratuita, se compran paquetes de traducción de 3.000, 10.000 o 50.000 palabras. Si traduce manualmente, no hace falta comprar paquetes.

**Q. ¿Se puede mostrar una divisa distinta por idioma?**

A. No. En un sitio multilingüe no se puede mostrar una divisa distinta en cada versión de idioma, y si se cambia la divisa del sitio, el cambio se aplica a todos los idiomas. Con el conversor de divisas de la función multidivisa, es el visitante quien elige la divisa.

**Q. ¿Cómo se configura en Wix el envío a clientes del extranjero?**

A. En «Gestión de envíos y logística», cree zonas de envío y fije los gastos de envío de cada zona. Las tiendas nuevas ya incluyen la zona «Extranjero», pero con envío gratuito como ajuste inicial, así que vuelva a fijar los gastos de envío. Los clientes de zonas sin reglas no pueden comprar.

## Resumen y conclusiones

Wix cuenta con todas las funciones necesarias para vender al extranjero: pagos, idiomas, divisas, envíos e impuestos. Al mismo tiempo, hay limitaciones que solo se descubren al leer el centro de ayuda oficial, como que Wix Payments no está disponible en Japón o que no se puede cambiar la divisa por idioma. Si se avanza solo con la información de artículos antiguos, se puede acabar diseñando la tienda sobre métodos de pago que no se pueden usar.

Resulta más fácil de ordenar si se divide la venta al extranjero en «hacer que se pueda comprar» y «hacer que lo encuentren». Lo primero se puede preparar con las funciones de Wix. Lo segundo requiere un sistema para publicar de forma constante en el idioma local. Decida hasta dónde llega por su cuenta y desde dónde delega, según su equipo y sus puntos fuertes. Las diferencias con otros carritos de compra también se pueden consultar en la [comparativa de los cuatro grandes carritos de compra](/es/ec-guide/cross-border/four-carts-cross-border-comparison/).

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Wix Stores: mejorar el plan del sitio - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-ストア：ストアのプレミアムプランをアップグレードする)
- [Precios de los planes Premium de Wix - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-プレミアムプランの料金)
- [Comisiones de Wix Payments - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-payments-の手数料)
- [Configurar Stripe como método de pago - Centro de ayuda de Wix](https://support.wix.com/ja/article/stripe-を決済方法として設定する)
- [Conectar PayPal como procesador de pagos de terceros - Centro de ayuda de Wix](https://support.wix.com/ja/article/paypal-をサードパーティの決済代行サービスとして接続する)
- [Procesadores de pagos de terceros - Centro de ayuda de Wix](https://support.wix.com/ja/third-party-payment-providers)
- [Wix Multilingüe: descripción general - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-multilingual-an-overview)
- [Wix Multilingüe: añadir y configurar - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-multilingual-adding-and-setting-up-wix-multilingual)
- [Wix Multilingüe: traducir el sitio automáticamente - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-マルチリンガル：多言語サイトを機械翻訳する)
- [Wix Multilingüe - Wix App Market](https://www.wix.com/app-market/web-solution/wix-multilingual)
- [Multidivisa: descripción general - Centro de ayuda de Wix](https://support.wix.com/ja/article/多通貨対応について)
- [Multidivisa: configurar la función multidivisa - Centro de ayuda de Wix](https://support.wix.com/ja/article/多通貨対応を設定する)
- [Multidivisa: divisas compatibles - Centro de ayuda de Wix](https://support.wix.com/ja/article/多通貨対応：対応通貨)
- [Wix Stores: crear zonas de envío - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-ストア：配送地域を作成する)
- [Wix Stores: configurar los gastos de envío con la app de Wix - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-ストア：wix-アプリを使用して配送料を設定する)
- [Wix Stores: configurar gastos de envío de tarifa plana - Centro de ayuda de Wix](https://support.wix.com/ja/article/wix-ストア：一律料金の配送料を設定する-429955)
- [Sobre la automatización del cálculo de impuestos - Centro de ayuda de Wix](https://support.wix.com/ja/article/税金計算の自動化について)
- [Cobro de impuestos: descripción general - Centro de ayuda de Wix](https://support.wix.com/ja/article/税金の徴収：概要)
- [Cross Border eCommerce: Sell Worldwide with Wix eCommerce - Wix](https://www.wix.com/ecommerce/sell/cross-border)
- [Planes y precios - Leap](https://www.leap.site/es/pricing/)
