---
layout: ec-guide-post.njk
title: "Configurar aranceles e impuestos en Shopify: cómo mostrar y cobrar aranceles en el comercio electrónico transfronterizo"
description: "Cómo cobrar aranceles e impuestos de importación a clientes del extranjero en el checkout de Shopify, basado solo en lo confirmado en el centro de ayuda oficial. Incluye requisitos, códigos HS, etiquetas DDP, una estimación de la comisión por transacción y puntos a vigilar para tiendas en Japón."
thumbnail: https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-21
topic: cross-border
locale: es
tags:
  - ec-guide
  - Shopify
  - aranceles
  - comercio electrónico transfronterizo
  - venta internacional
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios de comercio electrónico
---

## Resumen rápido: la configuración de aranceles en Shopify se reduce a tres puntos: registrar el código HS, activar la función y enviar con etiquetas DDP

En Shopify puede cobrar en el checkout, por adelantado, el importe estimado de aranceles e impuestos de importación que se facturarían a sus clientes del extranjero. Se activa desde el panel de administración, en [Configuración] > [Impuestos y aranceles]. Si no hace nada, es posible que se le cobre al cliente cuando llegue el paquete.

Hay tres puntos clave:

1. Las condiciones de uso son que los productos tengan un código HS (número de clasificación de mercancías de importación y exportación), que no utilice Shopify Fulfillment Network y que, si usa etiquetas de envío, trabaje con un transportista compatible con etiquetas DDP.
2. Una vez activada la función, envíe con etiquetas DDP en lugar de con etiquetas de envío normales. Si envía con una etiqueta normal, el cliente pagará los aranceles dos veces al recibir el paquete.
3. Se cobran aranceles e impuestos juntos; no es posible cobrar solo los impuestos. La comisión se aplica a cada pedido para el que se calculan aranceles.

Este artículo resume los pasos de configuración y los puntos de operación a partir del centro de ayuda oficial de Shopify (a diciembre de 2026). Para entender quién debe asumir los aranceles, consulte [¿Quién paga los aranceles en el comercio electrónico transfronterizo? Diferencias entre DDP y DAP y cómo elegir](/es/ec-guide/cross-border/cross-border-ec-duties-ddp-dap/).

## Qué significa cobrar aranceles e impuestos de importación en Shopify

Cobrar aranceles e impuestos de importación en Shopify significa calcular el importe estimado de ambos para un pedido del extranjero y cobrárselo al cliente por adelantado, en el checkout. El centro de ayuda oficial de Shopify lo describe como una función para evitar que el cliente reciba un cobro inesperado en la entrega.

El arancel es un impuesto que grava los productos importados, y el impuesto de importación suele ser el impuesto sobre las ventas del país de destino, como el IVA (VAT) o el GST. Los importes los determina la autoridad aduanera de cada país. La cifra que Shopify muestra en el checkout es una estimación basada en la información disponible en el momento del pedido. Si los datos del producto son inexactos, es posible que al cliente se le cobren aranceles adicionales en la entrega.

## Condiciones que conviene comprobar antes de activar el cobro

Para cobrar aranceles e impuestos de importación en el checkout, hay que cumplir los tres requisitos siguientes (a diciembre de 2026).

| Requisito | Contenido |
|---|---|
| Transportista | Las tiendas que usan etiquetas de envío trabajan con un transportista compatible con etiquetas DDP |
| Fulfillment | No se utiliza Shopify Fulfillment Network |
| Datos del producto | Los productos tienen un código HS aplicado |

Los requisitos del centro de ayuda oficial no indican un plan de contratación concreto. Sin embargo, sí mencionan que, con el plan Plus y B2B dentro de Markets, la configuración de un mercado principal B2B puede heredarse en los submercados. Para saber si su plan puede usar la función, consulte [Aranceles e impuestos de importación] en su panel de administración.

Si no puede cumplir los requisitos, el centro de ayuda oficial indica que existe la opción de calcular aranceles e impuestos de importación con una aplicación de un servicio externo.

### Otras consideraciones

En la página de «consideraciones» del centro de ayuda oficial figura lo siguiente:

- **No se pueden cobrar solo los impuestos**: si quiere cobrar únicamente el impuesto de importación, como en los pedidos al Reino Unido o a la UE, no active esta función. Si ya la activó, debe desactivarla.
- **Países y regiones donde no se puede cobrar**: entre ellos, Rusia, Irlanda del Norte, Puerto Rico e Irak. Consulte la lista completa en el centro de ayuda oficial.
- **Envíos incluidos**: solo se tienen en cuenta los envíos internacionales. No se calculan los envíos dentro de un mismo país ni los envíos entre Estados miembros de la UE.

## Pasos de configuración

La configuración empieza por preparar los datos de los productos.

### 1. Registrar el código HS y el país de origen en los productos

El código HS es un número internacional, normalmente de seis dígitos, que sirve para clasificar las mercancías. Los aranceles y los impuestos de importación se calculan a partir del código HS y del país de origen de cada producto (el país o la región donde se fabricó o se ensambló).

Hay tres formas de registrarlos:

1. **Página del producto**: en [Productos], abra un producto e introduzca el [País de origen] y el [Código del Sistema Armonizado (HS)] en la sección [Envío]. Si no conoce el código HS, al empezar a escribir la descripción del producto se buscan sugerencias.
2. **Edición masiva**: en [Productos], seleccione productos y use [Edición masiva] > [Columnas] para mostrar y editar el código HS y el país de origen. Con este método no se pueden añadir códigos HS específicos por país.
3. **Importación por CSV**: exporte la información de los productos desde [Configuración] > [Aranceles e impuestos], edite el CSV e impórtelo. Si la mayoría de sus productos tienen el mismo país de origen, también puede establecer un país de origen predeterminado.

Si no hay código HS, el cálculo se hace a partir de la descripción y la categoría del producto. Si tampoco existen, el resultado puede ser inexacto.

### 2. Iniciar la configuración de aranceles e impuestos de importación

1. En el panel de administración, abra [Configuración] > [Impuestos y aranceles].
2. En la sección [Aranceles e impuestos de importación], elija [Configurar].
3. Compruebe que su transportista y las integraciones con servicios externos son compatibles con DDP.
4. Elija los países o regiones de destino en los que cobrará aranceles e impuestos de importación.
5. Revise los productos marcados por falta de código HS o país de origen y añada la información.
6. Confirme que ha actualizado las políticas y las notificaciones de la tienda para la venta internacional.
7. Revise las condiciones de uso sobre el cálculo de aranceles e impuestos internacionales en el checkout y elija [Aceptar y activar].

Una vez activada, los pedidos procedentes del extranjero llevan aranceles e impuestos de importación. No se ven afectados los pedidos procedentes del país o la región donde tenga una ubicación de fulfillment.

### 3. Configurar la visualización por mercado

En [Markets], en el panel de administración, puede elegir para cada mercado si se cobran aranceles e impuestos de importación y cómo se muestran al cliente.

| Ajuste | Opciones |
|---|---|
| Cobrar aranceles e impuestos de importación | Activar o desactivar por mercado. Al activarlo se muestra una vista previa |
| Visualización de impuestos | Visualización dinámica de impuestos (cambia automáticamente según el país) / mostrar como incluidos / mostrar como partida aparte |
| Tratamiento de los aranceles | Mostrar como partida aparte (se suma al total) / incluir los aranceles en el precio (no se suman al total del cliente; usted paga los aranceles) |

Los valores predeterminados son [Visualización dinámica de impuestos] y [Mostrar como partida aparte].

### 4. Revisar los ajustes relacionados que afectan al cálculo

En [Administrar], dentro de [Configuración] > [Impuestos y aranceles] > [Aranceles e impuestos de importación], se pueden cambiar los siguientes ajustes relacionados:

- **Acuerdos comerciales preferenciales**: trata los casos en que acuerdos como el Acuerdo de Comercio y Cooperación entre la UE y el Reino Unido o el T-MEC (USMCA) reducen los aranceles. Por defecto se incluyen en el cálculo. Si no puede presentar documentos como certificados de origen, desactívelos.
- **Tipos arancelarios postales**: método de cálculo para envíos a Estados Unidos cuando se usa un operador postal como Canada Post. El centro de ayuda no indica si se puede usar con Japan Post, así que compruébelo antes de usarlo.
- **Aranceles de la Sección 232**: aranceles sobre los envíos a Estados Unidos que contienen acero o aluminio. Se puede indicar el porcentaje de metal contenido; el valor predeterminado es el 100 %.

## Operación tras la activación

### Enviar con etiquetas DDP

Los pedidos en los que ha cobrado aranceles deben enviarse con una etiqueta DDP, no con una etiqueta de envío normal. Con una etiqueta normal, al cliente se le cobran de nuevo aranceles e impuestos de importación en la entrega y acaba pagando dos veces.

Como transportistas con los que se pueden comprar etiquetas DDP a través de la cuenta de transportista de Shopify, el centro de ayuda oficial menciona los cuatro siguientes:

- Canada Post (solo con destino a Estados Unidos)
- DHL Express
- DHL Express Canada
- DHL eCommerce

Si usa otro transportista en su cuenta de transportista de Shopify, no podrá comprar la etiqueta de los pedidos en los que se cobraron aranceles. Deberá comprar la etiqueta fuera de Shopify o reembolsar el pedido. Si compra etiquetas en el exterior, pregunte al transportista si se puede usar DDP en ese destino.

Además, DDP y DAP se elige uno u otro por país o región. No se pueden ofrecer ambos a clientes del mismo país.

### Elaborar facturas comerciales precisas

Todos los pedidos internacionales necesitan una factura comercial (el documento de envío que se presenta en aduana). Si los aranceles están pagados, indique «DDP» como condición de entrega; si no lo están, «DAP». El código HS, el país de origen, el precio tras los descuentos, la cantidad y los aranceles e impuestos de importación cobrados deben coincidir en la factura y en el pedido de Shopify.

### Actualizar la política de envíos y las notificaciones

Actualice la política de envíos en [Configuración] > [Políticas]. Si utiliza las plantillas de correo estándar de «confirmación de pedido» y «reembolso de pedido», la línea «Aranceles» se añade automáticamente. Si ha personalizado las plantillas, debe añadir código para incluir la línea «Aranceles».

### Reembolsos y promociones

- Usted decide si se reembolsan los aranceles y los impuestos de importación. Se pueden reembolsar incluso en pedidos ya enviados, pero el transportista no devuelve el dinero usado para comprar la etiqueta DDP.
- En las ventas flash, conviene valorar desactivar el cobro hasta que termine la promoción.

### Comparar lo cobrado con los aranceles reales

Cuando reciba la primera factura del transportista, compare lo cobrado en el checkout con los aranceles aplicados en destino. Si la diferencia es grande, revise la configuración.

## Comisión por transacción y estimación

A los pedidos para los que se calculan aranceles e impuestos de importación se les aplica una comisión por transacción. El centro de ayuda oficial indica lo siguiente (a diciembre de 2026).

| Condición | Comisión por transacción |
|---|---|
| Periodo de reducción temporal (desde el 2 de febrero de 2025, con independencia del proveedor de pagos) | 0,5 % |
| Cuando no se aplica la reducción: Shopify Payments es la pasarela principal | 0,85 % |
| Cuando no se aplica la reducción: otro proveedor de pagos es la pasarela principal | 1,5 % |

La comisión se aplica a todos los pedidos en los que se calcularon aranceles e impuestos de importación en el checkout, incluso si el importe calculado es cero, y también a los pedidos de prueba. No se aplica a pedidos al mismo país o región de la tienda, a pedidos entre Estados miembros de la UE ni a checkouts abandonados.

### Estimación: un pedido de 20.000 yenes enviado al extranjero

El centro de ayuda oficial solo indica los porcentajes de la comisión y no aclara sobre qué importe se aplican. Por eso, la estimación siguiente es una cifra orientativa: el porcentaje multiplicado por un pedido de 20.000 yenes.

| Porcentaje de la comisión por transacción | Importe orientativo |
|---|---|
| 0,5 % (reducción temporal) | 100 yenes |
| 0,85 % (Shopify Payments como principal) | 170 yenes |
| 1,5 % (otro proveedor de pagos como principal) | 300 yenes |

Aparte de esta comisión, se aplican las comisiones de procesamiento de pagos. En la página de precios de Shopify (a diciembre de 2026), los pagos en línea del plan Basic son del 3,55 % con tarjetas estándar y del 3,9 % con tarjetas internacionales.

Las tasas de despacho aduanero y las comisiones por anticipo de pago que cobra el transportista no están incluidas en el importe que se cobra con esta función. Si quiere que las asuma el cliente, el centro de ayuda recomienda incluirlas en los gastos de envío.

## Normativa que conviene conocer según el destino de venta

Los aranceles y los impuestos dependen del país de destino. Lo principal que se pudo confirmar en el centro de ayuda oficial es lo siguiente (a diciembre de 2026).

| Destino | Lo que indica el centro de ayuda oficial |
|---|---|
| Estados Unidos | Desde el 29 de agosto de 2025, se aplican aranceles e impuestos de importación a todas las importaciones, sea cual sea el valor del envío. El arancel depende del código HS y del país de origen |
| UE | Con DDP, los pedidos de 150 euros o menos están sujetos a IVA, y los de más de 150 euros, a IVA de importación y aranceles |
| Reino Unido | Con DDP y con el registro fiscal británico introducido en la configuración de impuestos, los pedidos de 135 libras o menos están sujetos a IVA, y los de más de 135 libras, a IVA de importación y aranceles |

El umbral de exención (el valor por debajo del cual los envíos no pagan aranceles ni impuestos) varía según el país y la región. Consulte a la autoridad tributaria del país de destino o a un especialista.

## Qué comprobar cuando los aranceles no son los esperados

La página de «solución de problemas» del centro de ayuda oficial menciona los siguientes casos:

| Situación | Causa principal |
|---|---|
| No se cobran aranceles ni impuestos y aparece «Puede cobrarse en la entrega» | Código HS ausente o incorrecto |
| Los aranceles e impuestos son 0 | El pedido está por debajo del umbral de exención (de minimis) o no se introdujo el registro fiscal |
| Se cobran impuestos pero no aranceles | El pedido está por debajo del umbral de exención de aranceles, o hay un registro fiscal en un país donde no se cobran aranceles |
| La factura del transportista es mayor | Código HS ausente o incorrecto, la aduana aplicó otro código HS, el precio de la factura difiere del pedido, variación del tipo de cambio |

## Puntos a tener en cuenta para tiendas con sede en Japón

Las tiendas con sede en Japón deben tener presente lo siguiente:

- **No se puede usar Managed Markets**: es la función en la que Global-e actúa como vendedor y gestiona los aranceles y los impuestos de importación. Según el centro de ayuda oficial, está pensada para comerciantes con sede en la parte continental de Estados Unidos y para ciertas tiendas de Canadá y el Reino Unido. Una tienda en Japón gestiona el pago y el despacho aduanero con el transportista o el agente de aduanas con el que tenga contrato.
- **Compruebe el transportista de etiquetas DDP**: las etiquetas DDP que se pueden comprar con la cuenta de transportista de Shopify se limitan a los cuatro transportistas que menciona el centro de ayuda oficial. Si envía desde Japón con EMS de Japan Post u otros, compruebe si la etiqueta creada fuera de Shopify admite DDP. Sobre EMS, consulte la [comparativa de transportistas internacionales para el comercio electrónico transfronterizo](/es/ec-guide/cross-border/overseas-carrier-comparison-dhl-fedex-ems/).
- **El impuesto sobre el consumo de Japón es otro sistema**: para las operaciones de exportación, consulte [El impuesto sobre el consumo de Japón en el comercio electrónico transfronterizo](/es/ec-guide/cross-border/cross-border-ec-consumption-tax/).
- **Configuración general de la venta internacional**: los mercados y los gastos de envío se tratan en [Cómo vender en el extranjero con Shopify: configuración, comisiones y aspectos fiscales](/es/ec-guide/cross-border/shopify-international-selling-guide/).

## Shopify frente a Leap (desde la perspectiva de aranceles e impuestos)

Como opción para quien quiere dejar en manos de la IA también la captación de clientes en el extranjero, comparamos Shopify con Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Shopify se compara a partir del centro de ayuda oficial y la página de precios, y Leap a partir de su página de precios y su alcance funcional (a diciembre de 2026).

| Aspecto | Shopify | Leap |
|---|---|---|
| Precio (mensual) | Basic 3.650 yenes (pago anual) / 4.850 yenes (pago mensual), Grow 10.100 / 13.500, Advanced 44.000 / 58.500 | Free 0 yenes, Starter 9.800, Basic 39.000, Standard 98.000 (sin impuestos) |
| Comisiones | Pago con tarjeta: estándar 3,55 %, tarjetas internacionales 3,9 % (Basic). A los pedidos con aranceles calculados se suma una comisión por transacción (del 0,5 % al 1,5 %) | Comercio electrónico transfronterizo: 6 % de las ventas (incluidas las comisiones de pago con tarjeta de crédito) |
| Soporte transfronterizo | Multilingüe, multidivisa y gestión de mercados. Se pueden cobrar en el checkout los aranceles e impuestos de importación estimados | 22 países principales; dólar estadounidense, euro y yen. En el alcance revisado para este artículo, no se indica ninguna función para cobrar aranceles e impuestos de importación en el checkout |
| Funciones de captación de clientes | Incluye campañas de correo electrónico y más. La creación de contenidos para el extranjero, como artículos, corre por su cuenta | Incorpora blog multilingüe (SEO/AIO), boletines multilingües, CRM y análisis de accesos |
| B2B | Con el plan Plus se puede usar B2B en Markets (según el centro de ayuda oficial) | Carrito exclusivo B2B (precios por empresa, solicitudes de presupuesto) |
| Personalización | Muy configurable; las funciones se amplían con aplicaciones | Se centra en plantillas y edición mediante chat con IA; la personalización detallada es limitada |

Si quiere afinar al detalle un flujo que estime los aranceles en el checkout y envíe con DDP, Shopify es una buena opción. Si le importa más atraer clientes del extranjero que la configuración de aranceles y quiere que la IA se ocupe de esa parte en conjunto, Leap es una alternativa.

## Preguntas frecuentes

**Q. ¿Cómo configuro el cobro de aranceles en el checkout de Shopify?**

A. Registre el código HS y el país de origen en los productos, luego elija [Configurar] en [Aranceles e impuestos de importación], dentro de [Configuración] > [Impuestos y aranceles], seleccione los países donde cobrará y actívelo. Si usa etiquetas de envío, necesita un transportista compatible con etiquetas DDP.

**Q. ¿Desde qué plan se puede usar el cobro de aranceles?**

A. Los requisitos del centro de ayuda oficial no indican ningún plan. Para saber si su plan puede usar la función, consulte [Aranceles e impuestos de importación] en el panel de administración.

**Q. ¿Qué comisión tiene el cobro de aranceles?**

A. Con la reducción temporal, a los pedidos para los que se calculan aranceles e impuestos de importación se les aplica una comisión por transacción del 0,5 %. Cuando no se aplica la reducción, es del 0,85 % si Shopify Payments es la pasarela principal y del 1,5 % con otros proveedores de pagos. Aunque el importe calculado sea cero, a los pedidos calculados se les aplica la comisión.

**Q. ¿Qué pasa con los productos sin código HS?**

A. Los aranceles se calculan a partir de la descripción y la categoría del producto. Sin embargo, es más fácil que el resultado sea inexacto y que al cliente se le cobren aranceles adicionales en la entrega, así que registre los códigos antes.

**Q. ¿Qué pasa si envío con una etiqueta normal un pedido en el que se cobraron aranceles?**

A. Al cliente se le cobran de nuevo aranceles e impuestos de importación en la entrega y paga dos veces. Envíe con una etiqueta DDP los pedidos en los que se cobraron aranceles.

## Resumen y conclusiones

En la configuración de aranceles de Shopify, lo importante es la preparación previa y posterior, más que activar la función. Deje listos de antemano los códigos HS y los países de origen y, una vez activada, envíe con etiquetas DDP y facturas comerciales. La cifra del checkout es una estimación, así que siga comparándola con las facturas y revisando la configuración.

Otra conclusión es que la función de Shopify llega solo hasta calcular y cobrar los aranceles; el pago y el despacho aduanero se gestionan con el transportista o el agente de aduanas. En una tienda de Japón, decidir antes un método de envío compatible con DDP facilita la configuración.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Aranceles e impuestos de importación - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes)
- [Cobro de aranceles e impuestos de importación internacionales en el checkout - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties)
- [Consideraciones sobre el cobro de aranceles e impuestos de importación en el checkout - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations)
- [Tareas adicionales para cobrar aranceles e impuestos de importación en el checkout - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks)
- [Transportistas y condiciones de envío para pedidos internacionales - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/carriers-and-shipping-terms)
- [Cómo funcionan las tasas aduaneras - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/understanding-customs-fees)
- [Solución de problemas de aranceles e impuestos de importación en el checkout - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/duties-and-import-taxes/troubleshooting)
- [Añadir códigos HS a los productos - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/shipping/hs-codes)
- [Managed Markets - Centro de ayuda de Shopify (en inglés)](https://help.shopify.com/en/manual/international/managed-markets)
- [Precios - Shopify (Japón)](https://www.shopify.com/jp/pricing)
- [Precios - Leap (en japonés)](https://www.leap.site/ja/pricing/)
