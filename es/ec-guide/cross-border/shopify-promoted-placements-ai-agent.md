---
layout: ec-guide-post.njk
title: "Shopify añade posiciones de pago a las búsquedas de agentes de IA: cómo funcionan los Promoted Placements y cómo preparar tu tienda (diciembre de 2026)"
description: Shopify ha creado "Promoted Placements", posiciones de pago dentro del catálogo de productos que consultan los agentes de IA. Esta guía resume, con los documentos oficiales de Shopify, la comisión del 0,3 % para desarrolladores, el importe adicional del comerciante, las condiciones exclusivas de EE. UU. y la vista previa solo por invitación, y explica cómo pueden prepararse las empresas japonesas.
thumbnail: https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-12-08
topic: cross-border
locale: es
tags:
  - ec-guide
  - comercio electrónico transfronterizo
  - Shopify
  - agentes de IA
  - Promoted Placements
  - IA
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en comercio electrónico
---

## Resumen rápido: qué son los Promoted Placements de Shopify

Los Promoted Placements son un mecanismo que mezcla posiciones de pago en los resultados de búsqueda del catálogo de productos de Shopify, el "Global Catalog", que consultan los agentes de IA (IA que busca productos y gestiona la compra en nombre del usuario). Aparece en la documentación para desarrolladores de Shopify, y a principios de diciembre de 2026 varios medios de marketing extranjeros lo publicaron.

- **Flujo del dinero**: el desarrollador que creó el agente de IA recibe una comisión base del 0,3 % por las compras realizadas a través de ese agente. Si el comerciante asume un importe adicional, la tasa de comisión sube
- **Carga para el comerciante**: el importe adicional se paga mediante "Shop Campaigns", el servicio de publicidad de Shopify. Si en Shop Campaigns se activa la publicación en otras plataformas, también se incluye la Catalog API (publicación para agentes de IA y otras aplicaciones que usan el catálogo de Shopify)
- **Ámbito geográfico**: el importe adicional solo se aplica a productos de una campaña activa en EE. UU. y con precio en dólares estadounidenses. La publicación en la Catalog API de Shop Campaigns solo está disponible en EE. UU.
- **Situación actual**: es una vista previa para desarrolladores solo por invitación. Shopify indica que las tasas y las especificaciones pueden cambiar antes de la disponibilidad general

Este artículo ordena únicamente lo que se puede confirmar en los documentos oficiales de Shopify y explica qué pueden preparar ya las empresas que venden desde Japón al extranjero. La información corresponde al 8 de diciembre de 2026.

## Cómo funcionan los Promoted Placements

El mecanismo de los Promoted Placements es el siguiente: cuando un desarrollador llama a la búsqueda del agente de IA con el ID de un catálogo, Shopify mezcla productos de pago con los resultados normales y, si se produce una compra, el desarrollador recibe una comisión.

### Qué es el Global Catalog

El Global Catalog es un catálogo de productos que Shopify pone a disposición de los desarrolladores y que permite buscar de forma transversal los productos de los comerciantes de Shopify. Los agentes de IA encuentran productos con tres funciones: búsqueda (search_catalog), consulta por ID de producto (lookup_catalog) y obtención de los detalles de un producto (get_product).

### Cómo se mezclan las posiciones de pago

1. El desarrollador activa, en un catálogo guardado, el ajuste "Earn commission" (obtener comisión)
2. El agente añade el ID de ese catálogo al buscar
3. Shopify devuelve un resultado ordenado en el que se mezclan productos de pago (Promoted) y productos normales (Organic). Los productos de pago llevan información sobre la tasa de comisión
4. Se dirige al comprador a la página del producto con la URL tal como la devolvió Shopify. Si la compra se completa, el desarrollador recibe la comisión

En la información de los productos de pago, el tipo figura siempre como "affiliate" (comisión por recomendación); los productos normales no incluyen este dato.

### Quién recibe cuánto

| Concepto | Contenido de los documentos oficiales |
|---|---|
| Tasa de comisión base | 0,3 % (30 bps) del importe de compra de los productos incluidos |
| Parte que puede añadir el comerciante | Si el comerciante paga un importe adicional en Shop Campaigns, se suma a la tasa base. La tasa total se muestra como una sola cifra; el ejemplo es 1,5 % |
| Condición para pagar el adicional | Solo cuando el comprador completa la compra en Shop (la app de Shop o shop.com) |
| Ámbito del adicional | Solo productos de una campaña activa en EE. UU. con precio en dólares estadounidenses |
| API de carrito y checkout | Las compras iniciadas desde las funciones de carrito y checkout de Shopify para agentes solo reciben la tasa base |
| Productos que generan comisión | Todos los productos incluidos del pedido comprado que se pueden adquirir en el Global Catalog, no solo el producto en el que se hizo clic |
| Método de atribución | Último clic indirecto, con un plazo de 7 días |
| Pago | Una vez al mes, mediante el sistema de pagos de Shopify para socios. La compra se confirma tras un periodo de retención que verifica Shopify |
| Productos excluidos | Los productos vendidos fuera de Shopify no se convierten en posiciones de pago ni generan comisión |
| Casos sin comisión | Pedidos cancelados, devueltos o reembolsados, accesos fraudulentos, compras del propio desarrollador o de personas vinculadas, y compras en las que los parámetros de la URL desaparecieron o fueron modificados |

En los productos con importe adicional, la URL del producto que devuelve Shopify no apunta a la tienda online del comerciante, sino a una página de Shop (shop.com). Se exige a los desarrolladores que usen esa URL sin modificarla.

### Divulgación exigida a los desarrolladores

Shopify pide a los desarrolladores tres cosas:

- Informar a los usuarios de que pueden recibir una comisión
- Mostrar las posiciones de pago de forma que se distingan de los resultados normales
- No esconder la divulgación en el pie de página ni en la política de privacidad

Shopify menciona las normas de la FTC (Comisión Federal de Comercio) de EE. UU. y las normas publicitarias de la UE y del Reino Unido, pero indica que la redacción y la ubicación las decide el desarrollador.

## Coste para el comerciante: cómo funciona Shop Campaigns

El coste que asume el comerciante es el coste de adquisición de clientes (CAC) que se paga cuando se completa un pedido en Shop Campaigns (el servicio de publicidad de Shopify basado en resultados). No se factura al comerciante una tarifa aparte con el nombre de Promoted Placements.

Las principales condiciones que se pueden confirmar en el Centro de ayuda de Shopify son las siguientes.

| Concepto | Contenido |
|---|---|
| Forma de cobro | Basada en resultados. Se cobra cuando el cliente, tras ver el anuncio, usa una oferta o hace un pedido. El importe de cada caso puede ser mayor o menor que el promedio configurado, pero el promedio se acerca al importe establecido |
| Presupuesto | Se fija un presupuesto diario. Lo no gastado se traslada dentro de la semana de domingo a sábado, y el límite de pago semanal es 7 veces el presupuesto diario |
| Reembolso y cancelación | Aunque el pedido se cancele o se reembolse, el coste de adquisición de clientes no se devuelve |
| Periodo de atribución | Se incluyen los pedidos realizados en los 7 días siguientes al clic. Tras detener la campaña, todavía pueden llegar cobros durante un máximo de 7 días |
| Publicación en otras plataformas | Es opcional, pero si se elige, se publica en todas las plataformas disponibles. No se pueden excluir una por una |
| Países compatibles | Catalog API, ChatGPT, Microsoft Monetize, Pinterest, Snapchat y X: solo EE. UU. Bing, Google y Meta: Australia, Canadá, Reino Unido y EE. UU. |

Conviene tener en cuenta que las tiendas que han activado la publicación en otras plataformas de Shop Campaigns pueden estar ya publicándose también en la Catalog API. Para comprobarlo, abre "Configuración" en el administrador de Shopify, entra en "Facturación" y consulta los cargos de Shop Campaigns en "Ver cargos" de la factura.

## Qué significa para las empresas japonesas

La conclusión es que no se trata de una función publicitaria que las empresas japonesas puedan usar ahora mismo. Hay tres motivos.

1. **Es una vista previa para desarrolladores solo por invitación**: pueden participar los desarrolladores de agentes de IA a los que se avisa desde la lista de espera. En los documentos oficiales que pudimos confirmar no hay una pantalla en la que el comerciante se inscriba por sí mismo
2. **El importe adicional es solo para EE. UU.**: el adicional que paga el comerciante solo se aplica a productos de una campaña activa en EE. UU. con precio en dólares. Dentro de la publicación en otras plataformas de Shop Campaigns, la Catalog API también es solo para EE. UU.
3. **Los documentos confirmados no indican si las empresas japonesas pueden usarlo**: el Centro de ayuda no menciona las monedas ni los planes con los que se puede usar Shop Campaigns. Hay que comprobar si es posible en el administrador de Shopify y en el Centro de ayuda

Por otro lado, con o sin posiciones de pago, las vías por las que los agentes de IA encuentran productos ya se están ampliando. En su anuncio del 1 de diciembre de 2026, Shopify informó de que los pedidos a través de IA fueron 6,6 veces los del año anterior ([artículo sobre el BFCM 2026](/es/ec-guide/cross-border/shopify-bfcm-2026-results-cross-border-prep/)). Las Agentic storefronts de Shopify (mecanismo para vender en canales de IA) están activadas por defecto en las tiendas que cumplen los requisitos, e incluyen ChatGPT, el modo IA de Google y Gemini, Microsoft Copilot y las pantallas de Meta, entre otros. Los países disponibles dependen de las condiciones de cada canal. El panorama general de los canales de IA se resume en el [artículo sobre Shopify Editions Fall '26](/es/ec-guide/ec-marketing/shopify-editions-fall-2026-ai-agent/).

### ¿Se puede comprar posición con las posiciones de pago?

Los documentos de Shopify no indican si una tasa de comisión más alta mejora la posición en los resultados de búsqueda. Shopify solo explica que mezcla productos de pago en los resultados ordenados. Oficialmente no se sabe si se puede comprar posición.

## Ejemplo de cálculo: la comisión del 0,3 % y cómo leer el coste de adquisición de clientes

Aquí se usan las condiciones de los documentos oficiales con cifras hipotéticas. No son importes reales, sino un ejemplo para entender el mecanismo.

### Comisión que recibe el desarrollador

Supongamos que se completa, a través de un agente de IA, una compra con un importe de pedido de 200 dólares.

| Caso | Tasa de comisión | Comisión del desarrollador |
|---|---|---|
| Solo la tasa base | 0,3 % | 0,60 dólares |
| El comerciante paga el adicional y se compra en Shop (total del ejemplo de los documentos oficiales) | 1,5 % | 3,00 dólares |

La diferencia de tasa es de 1,2 puntos, que en dinero son 2,40 dólares. El comerciante que paga el adicional asume ese coste mediante la configuración de Shop Campaigns para generar esta diferencia.

### Coste de adquisición de clientes y reembolsos del comerciante

Supongamos que el comerciante fija el coste medio de adquisición de clientes en 20 dólares. Se reciben 10 pedidos en los 7 días siguientes al clic y uno de ellos se reembolsa.

- El coste de los 10 pedidos es de unos 200 dólares de media (el importe de cada uno varía)
- El coste del pedido reembolsado no se devuelve
- Como solo 9 pedidos conservan la venta, el coste por pedido es de unos 22,2 dólares (200 dólares ÷ 9 pedidos)

Cuantas más devoluciones y reembolsos tenga un producto, más pesará el coste real frente al coste de adquisición de clientes configurado. Además, este cálculo no incluye la comisión del 0,3 % para el desarrollador, porque los documentos de Shopify no indican que el comerciante pague la comisión base del 0,3 %.

## Preparación de la tienda

Incluso las tiendas que no pueden usar posiciones de pago se preparan igual para que los agentes de IA encuentren sus productos. Conviene ordenar estos cinco puntos.

1. **Redactar la información del producto de forma concreta, en el idioma del comprador**: nombre, material, tamaño, uso, países de envío y condiciones de devolución, en el idioma del país de destino. Los agentes de IA leen y comparan el texto de la información del producto, no los banners
2. **Configurar las políticas de la tienda**: en la ayuda de Agentic storefronts se mencionan como requisito los "Términos del servicio", la "Política de privacidad" y la "Política de devoluciones y reembolsos"
3. **Controlar la situación de devoluciones y reembolsos**: la ayuda indica que el alcance de los anuncios de Shop Campaigns depende de la valoración de la tienda (basada en rapidez de envío, seguimiento, días de entrega, reembolsos, cancelaciones, valoraciones, etc.) y que se reduce si es "Critical". Las tiendas que cumplan los requisitos deben revisar esta cifra con regularidad
4. **Registrar el origen del tráfico**: los documentos de Shopify indican que las URL que llegan por el Global Catalog llevan `utm_source=shopify` y `utm_medium=catalog`. Comprueba en el análisis de acceso si existe este tráfico y registra por separado la vía de pago y la vía orgánica. Sin embargo, las compras hechas en shop.com no aparecen en el análisis de tu propia tienda
5. **Probar a pequeña escala las acciones de pago para agentes de IA**: cuando estén disponibles, acota los productos y mide con el coste real, incluidas devoluciones y reembolsos

## Qué puede hacer Leap

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Al elegir idioma y país de destino, la IA propone la localización y se puede corregir directamente. También se pueden crear por chat artículos de blog multilingües (SEO/AIO). El análisis de acceso muestra las visitas por país, por lo que sirve para comprobar desde qué países se recibe tráfico.

![Pantalla de análisis de acceso de Leap](https://res.cloudinary.com/duh6rnjba/image/upload/v1780396709/424a013d-81c9-412d-86ea-5dd63bb63738.png)

## Preguntas frecuentes

**Q. ¿Qué son los Promoted Placements de Shopify?**

A. Es un mecanismo que mezcla posiciones de pago en el catálogo de productos de Shopify (Global Catalog) que consultan los agentes de IA. El desarrollador que creó el agente de IA recibe una comisión base del 0,3 % por las compras, y la tasa sube si el comerciante asume un importe adicional. A 8 de diciembre de 2026 es una vista previa para desarrolladores solo por invitación.

**Q. ¿Pueden las empresas japonesas publicar sus productos en las posiciones de pago?**

A. Según los documentos oficiales confirmados, no se puede decir que sí. La vía por la que el comerciante paga el adicional es Shop Campaigns, cuya publicación en la Catalog API es solo para EE. UU., y el adicional solo se aplica a productos de una campaña activa en EE. UU. con precio en dólares. Los documentos oficiales no indican si las empresas japonesas pueden usarla.

**Q. ¿Cobra Shopify al comerciante una tarifa por usar los Promoted Placements?**

A. En los documentos oficiales confirmados no existe una tarifa de uso con el nombre de Promoted Placements. El coste del comerciante es el coste de adquisición de clientes que paga en Shop Campaigns cuando se completa un pedido. Tampoco hay en los documentos de Shopify ninguna indicación de que el comerciante pague la comisión base del 0,3 %.

**Q. ¿Sube la posición en los resultados si aumento la tasa de comisión?**

A. Los documentos de Shopify no dicen que la posición suba. Solo explican que se mezclan productos de pago en los resultados ordenados. El efecto sobre la posición no se ha aclarado oficialmente.

**Q. ¿Pueden los agentes de IA encontrar mis productos aunque no use posiciones de pago?**

A. Es posible. En las tiendas de Shopify que cumplen los requisitos, las Agentic storefronts están activadas por defecto y los productos pueden aparecer en ChatGPT o en el modo IA de Google, entre otros. Sin embargo, Shopify no garantiza ni la publicación ni la posición.

## Resumen y conclusiones

El anuncio de los Promoted Placements muestra que la búsqueda de productos por agentes de IA empieza a pasar de ser una puerta de entrada gratuita a un lugar que incluye posiciones de pago. Sin embargo, por ahora es una vista previa para desarrolladores solo por invitación, y la vía por la que el comerciante paga el adicional se limita a Shop Campaigns en EE. UU. Para las empresas japonesas, no es momento de asignar presupuesto, sino de conocer la evolución.

Un punto que merece atención es que el adicional solo se paga si la compra se completa en Shop. En la vía de posiciones de pago, la compra se completa en shop.com y no en la tienda propia, por lo que hay que pensar cómo mantener la relación con el cliente. Sobre este punto, los documentos de Shopify no mencionan el tratamiento de los datos del cliente. Es algo que conviene comprobar cuando se pueda usar.

Lo que se puede hacer ahora es lo mismo con o sin posiciones de pago: ordenar la información del producto de forma concreta en el idioma del país de destino, configurar las políticas, controlar la situación de devoluciones y reembolsos y registrar el origen del tráfico.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Earn with promoted placements - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/promoted-placement)
- [Promoted Placements beta now includes Shop Campaigns (27 de octubre de 2026) - Shopify developer changelog](https://shopify.dev/changelog/posts/promoted-placements-beta-now-includes-shop-campaigns)
- [About Catalogs - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog)
- [Global Catalog MCP - Shopify Developer Docs](https://shopify.dev/docs/agents/catalog/global-catalog)
- [Understanding Shop Campaigns - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns)
- [Shop Campaigns payment - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment)
- [Shop Campaigns Merchant Terms - Shopify](https://www.shopify.com/legal/shop-campaigns-merchant-terms)
- [Agentic storefronts - Shopify Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts)
- [Shopify Adds Paid Placements to the Catalog AI Agents Search (5 de diciembre de 2026) - The Keyword](https://www.thekeyword.co/news/shopify-catalog-promoted-placements)
- [Shopify will pay AI shopping agents commission on promoted products - Relevant Audience](https://www.relevantaudience.com/ecommerce-marketing/shopify-promoted-placements-ai-agent-commission/)
- [Shopify Now Lets Stores Pay The Company Behind Your AI Shopping Agent - No Hacks](https://nohacks.co/blog/shopify-promoted-placements-pay-ai-shopping-agents)
