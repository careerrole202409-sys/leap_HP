---
layout: ec-guide-post.njk
title: "La IA de Shopify redacta la respuesta a los contracargos: qué ofrece la nueva función y cómo prepararse en el comercio electrónico transfronterizo (noviembre de 2026)"
description: "El 25 de noviembre de 2026, Shopify amplió la respuesta a contracargos redactada por IA a todos los motivos de disputa. Este artículo explica, con información oficial, las pruebas de pago que se añaden solas, el registro de los pedidos hechos por IA, cómo y hasta cuándo impugnar, la comisión de 1.300 yenes en Japón con una estimación de pérdidas, la aceptación automática y las medidas para pedidos internacionales."
thumbnail: https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-11-30
topic: cross-border
locale: es
tags:
  - ec-guide
  - comercio electrónico transfronterizo
  - Shopify
  - contracargos
  - IA
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios de comercio electrónico
---

## Resumen rápido: ¿qué ha cambiado en la respuesta a contracargos de Shopify?

El 25 de noviembre de 2026, Shopify amplió a todos los motivos de disputa la respuesta redactada por IA a los contracargos (el procedimiento por el que el titular de una tarjeta pide a su banco o a la emisora que anule un pago). Hasta entonces, solo se aplicaba a las disputas por «producto no recibido».

- **Respuesta redactada por IA**: se elabora combinando las pruebas que aporta el comerciante con las que se añaden automáticamente. Viene activada por defecto y se puede desactivar
- **Pruebas añadidas automáticamente**: en las disputas por fraude se incluyen los resultados de la comprobación del código de seguridad y de la dirección, y los registros de 3D Secure (autenticación del titular). En los pedidos hechos por asistentes de compra con IA se incluye el registro de la aprobación del pago
- **No hacer nada puede significar perder**: los contracargos que se consideran con muy pocas probabilidades de ganar se aceptan automáticamente si no se actúa antes del plazo
- **Coste**: la comisión por contracargo de Shopify Payments en Japón es de 1.300 yenes por caso, y se devuelve si se gana
- **Lo que debe aportar el comerciante**: la comunicación con el comprador, las firmas de entrega, la página del producto en el momento de la compra, etc.

Este artículo explica, a partir de la información oficial de Shopify, lo que ofrece la nueva función, cómo impugnar un contracargo, una estimación de pérdidas y qué hacer con los pedidos al extranjero. La información corresponde al 30 de noviembre de 2026.

## Qué es un contracargo

Un contracargo es el procedimiento por el que el titular de una tarjeta impugna un cargo y el banco anula ese pago. En Shopify Payments (el servicio de pagos de Shopify), el importe disputado y la comisión por contracargo se descuentan de inmediato. Quien decide el resultado no es Shopify, sino el banco del comprador y la emisora de la tarjeta.

### Diferencia entre contracargo, consulta y reembolso

La diferencia entre un contracargo y una consulta está en si se descuenta dinero durante la revisión. La consulta (inquiry) es el procedimiento por el que el banco pregunta al comerciante después de que el comprador haya planteado una duda o una preocupación.

| | Contracargo | Consulta | Reembolso normal |
|---|---|---|---|
| Quién lo inicia | Comprador (contacta con su banco) | Comprador (contacta con su banco) | Comerciante |
| Movimiento del dinero | Se descuenta de inmediato | No se descuenta durante la investigación | El comerciante reembolsa |
| Comisión por contracargo | 1.300 yenes en Japón | Ninguna (se genera si pasa a contracargo) | Ninguna |
| Reembolso una vez iniciado | No es posible | Con un reembolso total, ya no se puede iniciar un contracargo | – |

Sobre el reembolso en la fase de consulta, las páginas de ayuda oficiales no coinciden. Una página dice que se puede reembolsar el importe total si la reclamación está justificada, y otra dice que el reembolso «es posible pero no se recomienda». Con un reembolso solo parcial, la consulta puede acabar en un contracargo por el importe total.

### Por qué se producen los contracargos

El motivo más habitual de contracargo es el uso fraudulento. También hay cargos que el titular no reconoce, cargos duplicados, productos no recibidos, productos distintos de lo descrito, reembolsos sin procesar y suscripciones canceladas. No solo las tarjetas robadas: una compra hecha por un familiar sin que lo sepa el titular también puede disputarse como transacción no autorizada.

## Los cuatro cambios en los contracargos de Shopify del 25 de noviembre de 2026

Lo que cambió en la gestión de contracargos de Shopify son cuatro cosas: la respuesta redactada, las pruebas de pago, las pruebas de los pedidos hechos por IA y las notificaciones.

### Respuesta redactada por IA: ahora para todos los motivos de disputa

La respuesta redactada por IA se añade por defecto a las respuestas a contracargos y consultas de pagos con tarjeta en Shopify Payments. Responde, para cada código de motivo, a lo que exigen la emisora y el banco, y las pruebas se ordenan con títulos en el orden en que respaldan el argumento.

Si no quiere usarla, desmarque «Incluir información generada por Shopify para reforzar el caso (recomendado)» en el formulario de envío de pruebas.

### Disputas por fraude: las pruebas de pago se añaden solas

Cuando la disputa alega que el titular no autorizó la compra, se añaden automáticamente las siguientes pruebas, sin que el comerciante tenga que buscarlas.

- Resultados de la comprobación del código de seguridad (CVV) y de la dirección (AVS), y el código de autorización
- Detalles de la autenticación 3D Secure (si el comprador la completó y el resultado respalda su postura)
- En los pagos presenciales, los datos del chip y el recibo
- En Visa, los pedidos anteriores sin problemas del mismo comprador que cumplan las condiciones de «Compelling Evidence 3.0»

### Pedidos hechos por agentes de IA: registro de la aprobación del pago

En los pedidos que un asistente de compra con IA hace en nombre del comprador, se añaden automáticamente como prueba el límite de gasto fijado por el comprador, la aprobación del pago en el proceso de compra y, cuando se conoce, el nombre del asistente. Estos pedidos se ven en el panel de administración igual que cualquier otro, de modo que los registros del propio comerciante no permitían demostrar qué había configurado el comprador.

En relación con esto, el anuncio del 23 de noviembre de 2026 hizo que el «pago agéntico» (agentic checkout), con el que la IA puede comprar en nombre del comprador, también pueda usarse en ChatGPT. En las tiendas que cumplen las condiciones, está activado por defecto, salvo en algunos ajustes. Una de las condiciones es vender a compradores de Estados Unidos; la tienda puede estar ubicada fuera de ese país. Si no quiere recibir estos pedidos, puede desactivarlo en los ajustes de ChatGPT, pero las compras mediante la habilidad Shop o la aplicación Shop no se detienen y es posible que no se puedan impedir otras vías.

### Notificaciones: también para el personal a cargo

Los avisos de inicio, cambio de fase y resultado de una disputa pueden recibirlos ahora, por correo, notificación push y panel de administración, también los empleados a cargo, además del propietario de la tienda. En «Configuración», dentro de «Notificaciones» y «Notificaciones del personal», active «Actualizaciones de disputas de pedidos». Solo las reciben los empleados con permiso para gestionar disputas, y no quienes están registrados únicamente con una dirección de correo. En las tiendas existentes solo está activada para el propietario, así que, si hay otra persona a cargo del comercio transfronterizo, compruebe el ajuste.

## Cómo impugnar un contracargo de Shopify

Ante un contracargo de Shopify hay tres opciones: «presentar pruebas y defenderse», «aceptarlo» o «pedir al comprador que lo retire». Si lo acepta, la comisión no se devuelve. Solo el comprador puede retirarlo, y usted envía como prueba el documento oficial de retirada que emite el banco. Aunque el comprador diga que lo ha retirado, no significa que esté resuelto, así que presente siempre pruebas.

### Pasos para impugnar

La impugnación se hace desde el pedido, en el panel de administración de Shopify.

1. En «Pedidos», abra el pedido en cuestión y compruebe el motivo y el plazo
2. En el banner del contracargo, haga clic en «Agregar pruebas»
3. Añada archivos para cada tipo de prueba y guarde
4. Pulse «Enviar ahora» o espere al envío automático el día del plazo

Sin embargo, si aparece «No hay pruebas suficientes para impugnar este contracargo», esperar no hará que se envíe nada. Antes del plazo debe añadir pruebas, editar la respuesta o enviarla.

### Plazos y requisitos de los archivos

El plazo para presentar pruebas suele ser de 7 a 21 días desde que se inicia la disputa.

| Aspecto | Contenido (Shopify Payments, noviembre de 2026) |
|---|---|
| Plazo de envío | Normalmente de 7 a 21 días. Si no se indica la hora, las 23:59 de ese día en la zona horaria de la tienda |
| Edición tras el envío | Si se envía pronto, ya no se puede editar |
| Revisión | Hasta 75 días tras el envío |
| Archivos | PDF, JPEG y PNG. Hasta 2,5 MB por archivo y en total por tipo de prueba, y hasta 3,5 MB en conjunto. PDF de menos de 50 páginas |
| No se admite | Audio y vídeo, enlaces externos, solicitudes de confirmación por teléfono o correo |
| Decisión definitiva | No se puede apelar. Tras ganar, el banco puede volver a disputar la misma transacción |

En las disputas de servicios de pago externos, como PayPal, el procedimiento y los plazos pueden ser distintos.

## Comisión por contracargo de Shopify y estimación de pérdidas

La comisión por contracargo de Shopify Payments en Japón es de 1.300 yenes por caso (noviembre de 2026). Si se gana, el importe disputado y la comisión se devuelven en el siguiente pago (el ingreso de Shopify). Según el resultado, a veces solo se devuelve una parte. Si el país del medio de pago del comprador es distinto del de la tienda, el importe se ve afectado por el tipo de cambio.

La siguiente tabla es la estimación de este artículo de lo que le queda en la mano, según el resultado, en un pedido internacional (supuesto: ventas de 12.000 yenes, coste de 4.000 yenes, envío internacional de 3.000 yenes) cuando el producto no vuelve. No incluye comisiones de pago, aranceles ni diferencias de cambio.

| Resultado | Cálculo | Lo que queda |
|---|---|---|
| Se gana | 12.000 yenes − 4.000 yenes − 3.000 yenes | 5.000 yenes |
| Reembolso total en la fase de consulta | 0 yenes − 4.000 yenes − 3.000 yenes | −7.000 yenes |
| Se pierde el contracargo | 0 yenes − 4.000 yenes − 3.000 yenes − 1.300 yenes | −8.300 yenes |

Para recuperar los 8.300 yenes de la derrota en este ejemplo, hacen falta dos pedidos que dejen 5.000 yenes cada uno. La diferencia entre ganar y perder es de 13.300 yenes, así que preparar la defensa compensa.

## Medidas contra los contracargos en el comercio electrónico transfronterizo

Las medidas contra los contracargos en el comercio transfronterizo se apoyan en dos pilares: detener los pedidos sospechosos antes del envío y conservar registros de la entrega y de la comunicación. Aunque la IA redacte la respuesta, tener todas las pruebas no garantiza ganar, porque los bancos también pueden decidir a favor del comprador.

### Detener los pedidos sospechosos antes del envío

En Shopify puede comprobar los pedidos fraudulentos antes del envío con las siguientes funciones.

- **Análisis de fraude**: muestra el riesgo de contracargo de los pedidos con tarjeta elegibles como bajo, medio o alto. En los pedidos de riesgo alto, verifique, cancele o reembolse
- **Captura manual del pago**: permite revisar los pedidos de riesgo alto antes de cobrar
- **Shopify Flow**: puede marcar, retener o cancelar automáticamente los pedidos de riesgo alto
- **3D Secure**: en Shopify Payments se usa automáticamente, por ejemplo, cuando lo exigen la emisora de la tarjeta o la normativa. En los pagos autenticados, la responsabilidad en las disputas del tipo «no lo autoricé» suele pasar a la emisora. En Japón, se pidió en principio a todos los comercios de comercio electrónico que implantaran «EMV 3-D Secure» antes de finales de marzo de 2025
- **Verificación de dirección (AVS)**: para los productos enviados a Estados Unidos, Reino Unido y Canadá, se aconseja valorar enviar solo los pedidos que superen la verificación

### Conservar pruebas según el motivo

En los pedidos al extranjero, conserve los siguientes registros según el motivo de la disputa.

| Motivo de la disputa | Pruebas que conservar | Medidas para evitarla |
|---|---|---|
| Producto no recibido | Número de seguimiento, prueba de entrega (mejor con firma o foto), registro del envío a la dirección indicada en el pedido | Avisar al comprador de los retrasos. Exigir firma en los pedidos de importe alto |
| Distinto de lo descrito, dañado | Página del producto en el momento de la compra, fotos previas al envío, mensajes | Que las imágenes y la descripción sean exactas y embalar para que no se dañe en el transporte |
| No reconocido | Comunicaciones del comprador, historial de pedidos | Usar en el extracto el nombre de la tienda o del dominio y enviar recibos |
| Reembolso sin procesar | Registro del reembolso, seguimiento de la devolución, condiciones de reembolso | Mostrar las condiciones de devolución en un lugar fácil de encontrar y reembolsar rápido |
| Importe distinto del esperado | Recibo desglosado, importe antes del pago, tipo de cambio aplicado | Explicar de antemano las condiciones de impuestos, envío y conversión de divisas |

La información del pedido y los números de seguimiento del panel se añaden automáticamente, y con algunos transportistas también las fotos de entrega. Las demás pruebas, conviértalas en imágenes a partir de las páginas de seguimiento y de las pantallas de comunicación, añada una descripción en la que se vean la fecha y el contenido, y ponga la más sólida en primer lugar. También es útil conservar los mensajes sobre retrasos en la aduana y las condiciones de devolución redactadas en el idioma del comprador.

### Responder enseguida a las consultas

Responder pronto a las consultas es una de las medidas para reducir los contracargos. Las redes de tarjetas esperan que el comprador intente resolverlo con el comerciante antes de abrir una disputa en el banco. Haga que sus datos de contacto sean fáciles de encontrar y organícese para que el idioma o la diferencia horaria no retrasen la respuesta. Con Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, puede gestionar las consultas del formulario en una lista y encargar la redacción de las respuestas al chat de IA.

## Qué ocurre si la tasa de contracargos es alta

Con una tasa de contracargos alta, puede retenerse parte de los pagos de Shopify Payments o dejar de ser posible defenderse en las disputas. La tasa es el número de contracargos del mes dividido entre el número de transacciones elegibles del mismo mes, y cuentan también los que se ganan.

Si la tasa de los últimos 90 días llega al 1,5 % o más, puede inscribirle automáticamente en el «Programa de resolución de disputas de la red (NDRP)». Una vez inscrito, las nuevas disputas se resuelven automáticamente con reembolso total y no se pueden impugnar; además, en Japón se aplican 1.300 yenes por caso y una retención del 10 % de los pagos. Quedan excluidos los comerciantes que no alcanzan un número mínimo de pedidos. Por ejemplo, con 200 transacciones elegibles en 90 días, bastan tres contracargos para llegar al 1,5 %.

Reducir las propias disputas influye más en la tasa que esperar que la respuesta de la IA gane más casos. Para elegir un servicio de pagos en general, consulte «[Comparativa de pasarelas de pago para el comercio electrónico transfronterizo](/es/ec-guide/cross-border/cross-border-ec-payment-service-comparison/)».

## Preguntas frecuentes

**Q. ¿Tienen cobertura los contracargos de Shopify?**

A. Las tiendas de Japón no entran en el programa de protección de Shopify, «Shopify Protect». Shopify Protect protege los pedidos elegibles de las tiendas de Estados Unidos que usan Shop Pay frente a pedidos fraudulentos y contracargos no reconocidos. Tampoco compensa Shopify los cargos que anula el banco.

**Q. ¿Hasta cuándo puedo impugnar un contracargo de Shopify?**

A. Normalmente, de 7 a 21 días desde que se inicia la disputa. Pasado el plazo que aparece en el panel de administración, no se pueden añadir pruebas, sin excepción.

**Q. ¿Qué ocurre con mis ventas cuando recibo un contracargo?**

A. El importe disputado y la comisión (en Japón, 1.300 yenes por caso) se descuentan de inmediato. Si gana, recupera ambos; si pierde, pierde ambos.

**Q. ¿Cancelar un pedido fraudulento evita siempre el contracargo?**

A. No siempre. Cancelar reduce el riesgo, pero no impide que el banco tramite un contracargo.

**Q. ¿Puedo rechazar un contracargo?**

A. El descuento es inmediato, pero puede defenderse con pruebas. Además de la respuesta de la IA y de las pruebas que se añaden solas, añada lo que solo usted tiene, como la comunicación con el comprador.

## Resumen y conclusiones

Con la actualización del 25 de noviembre de 2026, la respuesta a los contracargos de Shopify se redacta automáticamente para todos los motivos de disputa, y las pruebas de pago también se añaden solas. En los pedidos de los asistentes de compra con IA queda además el registro de la aprobación del comprador.

Lo que se ha automatizado es «redactar» y «reunir los datos que tiene Shopify». Los mensajes en los que avisó de un retraso, la página del producto en el momento de la compra y las firmas de entrega que no se añaden solas las aporta el propio comerciante. Cuanto más pueda asumir la IA, más dependerá la diferencia de si usted conserva a diario los registros de envío y comunicación.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Get AI-written responses for every chargeback reason (25 de noviembre de 2026) - Shopify Changelog](https://changelog.shopify.com/posts/get-ai-written-responses-for-every-chargeback-reason)
- [Fraud and unauthorized chargebacks now include payment verification proof (25 de noviembre de 2026) - Shopify Changelog](https://changelog.shopify.com/posts/fraud-and-unauthorized-chargebacks-now-include-payment-verification-proof)
- [Get more evidence for chargebacks on Agentic orders (25 de noviembre de 2026) - Shopify Changelog](https://changelog.shopify.com/posts/get-more-evidence-for-chargebacks-on-agentic-orders)
- [Choose which staff get chargeback notifications (25 de noviembre de 2026) - Shopify Changelog](https://changelog.shopify.com/posts/choose-which-staff-get-chargeback-notifications)
- [Manage agentic checkout for ChatGPT (23 de noviembre de 2026) - Shopify Changelog](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt)
- [Chargeback and inquiry process - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process)
- [Resolve a chargeback or inquiry - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback)
- [Managing chargebacks in the admin - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargebacks-in-admin)
- [Chargeback and inquiry reasons - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-reasons)
- [Preventing chargebacks and inquiries - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/preventing-chargebacks)
- [Chargeback monitoring with Shopify Payments - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-monitoring)
- [Network dispute resolution programs - Shopify Help Center](https://help.shopify.com/en/manual/payments/chargebacks/network-dispute-resolution-programs)
- [Staff notifications - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/setup/notifications/staff-notifications)
- [Fraud analysis - Shopify Help Center](https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis)
- [Preventing fraud - Shopify Help Center](https://help.shopify.com/en/manual/payments/fraud-prevention/preventing-fraud)
- [PSD2 and 3D Secure checkout - Shopify Help Center](https://help.shopify.com/en/manual/payments/shopify-payments/transactions/psd2-and-3d-secure-checkout)
- [Selling on ChatGPT - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt)
- [Introducción de EMV 3-D Secure, el servicio de autenticación en pagos con tarjeta (en japonés) - JCB](https://www.jcb.co.jp/merchant/release/emv3-dsecure.html)
