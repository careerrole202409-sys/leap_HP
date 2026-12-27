---
layout: blog-post.njk
title: "Método de script de WOVN: cómo insertarlo en el HTML, cómo funciona y en qué se diferencia de otros métodos"
description: "WOVN es un servicio SaaS que añade traducción multilingüe a un sitio web existente con solo agregar código. Explicamos el método de script, el más sencillo: cómo funciona, los pasos de instalación, la inserción mediante GTM y las diferencias con otros métodos."
thumbnail: https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80
date: 2026-05-22
topic: marketing
locale: es
tags:
  - blog
  - Sitios multilingües
  - Desarrollo web
  - Expansión internacional
  - SEO
author: Equipo editorial de Leap
author_image: https://placehold.co/100x100/e2e8f0/94a3b8?text=Leap
author_bio: Equipo de expertos en negocios internacionales
---

## Resumen rápido: visión general del método de script de WOVN

WOVN es un servicio SaaS que añade traducción multilingüe a un sitio web existente con solo agregar código. Sus métodos de implantación se dividen en tres tipos, y el más sencillo es el "método de script".

El principio del método de script es simple: basta pegar en la etiqueta `<head>` del HTML un fragmento de código de una sola línea que emite WOVN, y todo el sitio queda traducido a varios idiomas. No hace falta configurar un servidor propio ni modificar el código del back-end, de modo que incluso un entorno sin ingenieros puede ponerlo en marcha en pocos minutos. Esa es su mayor característica.

Sin embargo, aunque es el método "más rápido y sencillo", tiene una limitación importante. Como la traducción se ejecuta en el navegador (del lado del cliente), buscadores como Google no indexan correctamente el contenido traducido. Es decir, no funciona como medida de SEO internacional, y conviene tenerlo claro antes de implantarlo.

Este artículo reúne cómo funciona el método de script de WOVN, los pasos para obtener el código en el panel de administración, cómo insertarlo mediante Google Tag Manager (GTM) y los criterios para elegir entre este método y los métodos de biblioteca y de proxy. Su objetivo es ofrecer criterios concretos de decisión a los responsables web e ingenieros que estudian WOVN pero no saben qué método elegir.

## ¿Qué es WOVN? Información básica del servicio de multilingüismo

WOVN es un SaaS para hacer multilingües los sitios web que ofrece Wovn Technologies Inc. (sede en Minato, Tokio). Su punto fuerte es que, con cambios mínimos de configuración en un sitio existente, permite añadir traducción a 79 idiomas, entre ellos inglés, chino (simplificado y tradicional), coreano y tailandés.

Admite varios motores de traducción, como Google Translate, Microsoft Translator, DeepL y Mirai Translator, que se pueden combinar según el uso y el par de idiomas. También incluye funciones de control de calidad: corregir manualmente los resultados de la traducción en el panel de administración y registrar un glosario que unifica el tratamiento de los nombres propios.

En cuanto a navegadores, cubre todos los principales: Google Chrome, Firefox, Safari y Edge (tanto basado en Chromium como en modo IE), además de navegadores móviles. El uso se controla con límites en el número de caracteres traducidos, de páginas traducidas y de páginas vistas (PV), que varían según el plan.

Lo que distingue a WOVN de otras herramientas de traducción es que no se limita a pegar traducción automática: ofrece también la personalización del diseño del widget de cambio de idioma, la corrección de los desajustes de maquetación tras traducir y métodos de implantación pensados para el SEO (los métodos de biblioteca y de proxy que se describen más adelante). En Japón cuenta con una amplia base de clientes, desde grandes empresas hasta pymes, y gana presencia como opción para las empresas que se plantean expandirse al extranjero.

## Cómo funciona el método de script

### ¿Dónde se ejecuta la traducción?

Lo primero que hay que entender de los métodos de implantación de WOVN es dónde se ejecuta la traducción. Los métodos de script, de biblioteca y de proxy se distinguen precisamente por ese lugar.

En el método de script, la traducción se ejecuta en el navegador del usuario. Cuando alguien visita el sitio, primero se carga la página original en japonés. Después se activa el script de WOVN y solicita el texto traducido a los servidores de WOVN (CDN). Con el texto traducido recibido se sustituyen las cadenas del HTML, y por último el navegador muestra la página ya traducida.

Todo este proceso lo realiza automáticamente el script de WOVN, así que quien administra el sitio no necesita llamar por su cuenta a una API de traducción ni guardar los resultados en una base de datos.

### Recopilación y almacenamiento de los textos traducidos

Conocer el flujo de la primera traducción de los textos del sitio ayuda a entender mejor la implantación. El script incrustado extrae automáticamente del HTML los textos que se van a traducir; al ejecutar la traducción a cualquier idioma desde el panel de administración, el resultado se guarda en los servidores y el CDN de WOVN. En los accesos posteriores se utilizan los datos de traducción almacenados en ese CDN.

Gracias a este diseño, el segundo acceso y los siguientes al mismo contenido se procesan con rapidez. Eso sí, como punto operativo, hay que traducir y registrar los textos nuevos cada vez que se actualiza el contenido del sitio.

## Pasos para obtener el código del script (operaciones en el panel de administración)

### Obtener el fragmento de código desde el panel de administración de WOVN

La instalación del método de script consta de dos pasos. Primero, se inicia sesión en el panel de administración de WOVN y se obtiene el token del proyecto (el fragmento de código). Después, se incrusta ese código en el HTML del sitio.

Los pasos concretos para obtener el token del proyecto en el panel son los siguientes. Tras iniciar sesión en el panel de administración de WOVN, abra la página "Configuración del proyecto" o "Instalación" y copie el fragmento de código que aparece. Tiene este formato:

```html
<script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
```

La parte XXXXXXXX es el token propio de su proyecto. Mediante este token se identifica qué datos de traducción de qué proyecto de WOVN se utilizan.

### Cómo insertarlo en la etiqueta head del HTML

El fragmento obtenido se pega dentro de la etiqueta `<head>` de la plantilla HTML común a todas las páginas del sitio. Quedaría así:

```html
<head>
  <meta charset="UTF-8">
  <title>Título del sitio</title>
  <!-- Script de WOVN -->
  <script src="https://wovn.global.ssl.fastly.net/widget/XXXXXXXX.js"></script>
</head>
```

WOVN recomienda colocarlo lo más arriba posible dentro de `<head>` (antes de otros scripts). Así el script de WOVN arranca en la fase más temprana posible de la carga de la página y se minimiza el retraso de la traducción. En un entorno WordPress, lo habitual es encolar (enqueue) el script en wp_head desde functions.php. En un entorno Next.js (App Router), se añade como componente Script en la parte de layout.tsx equivalente a `<head>`.

Como ejemplo de implementación con microCMS y Next.js, microCMS ha publicado un caso de implantación en su propio blog. Confirma que basta con añadir la etiqueta de script de WOVN en app/layout.tsx para que toda la página, incluido el contenido gestionado en el CMS, sea multilingüe. Como la cantidad de cambios en el código se reduce al mínimo, se valora que se pueda implantar sin alterar mucho el flujo de desarrollo existente.

## Implantación mediante Google Tag Manager (GTM): pasos y advertencias

### Pasos para insertar el script con GTM

Distribuir el script de WOVN a través de Google Tag Manager (GTM) también cuenta con soporte oficial. En un entorno que ya usa GTM, se puede añadir WOVN sin editar el HTML directamente, por lo que es una opción que un responsable web sin perfil de ingeniero puede manejar con facilidad.

Los pasos de configuración en GTM son los siguientes. Primero, inicie sesión en GTM y abra el contenedor correspondiente. En el menú "Etiquetas" elija "Nueva" y, como tipo de etiqueta, "HTML personalizado". Pegue tal cual el fragmento de WOVN en el campo de HTML personalizado y configure el activador en "All Pages" (todas las páginas). Una vez configurado, compruebe el funcionamiento en el modo de vista previa y, si no hay problemas, publíquelo.

### Qué tener en cuenta al usar GTM

Insertar el script mediante GTM tiene varios puntos que conviene vigilar. En primer lugar, GTM está diseñado para cargar los scripts de forma asíncrona, por lo que el script de WOVN puede ejecutarse más tarde que si se escribiera directamente en la etiqueta head. Por eso es más probable que ocurra el llamado "flash de contenido original" (FOOC, Flash of Original Content), en el que justo después de cargar la página se ve un instante el idioma original (japonés).

Además, WOVN no funciona hasta que termina de cargarse el propio contenedor de GTM, de modo que en conexiones lentas el retraso en mostrar la traducción puede ser más evidente. Si le importa la experiencia del usuario, se recomienda insertar el código directamente en la etiqueta head del HTML siempre que sea posible. La implantación mediante GTM resulta adecuada cuando, por los permisos de administración del sitio, no se puede editar el HTML directamente, o cuando se quiere gestionar el script junto con otras etiquetas de marketing.

## Ventajas y desventajas del método de script

### Ventaja: la implantación más rápida y sencilla

La mayor ventaja del método de script es lo fácil que resulta implantarlo. Basta añadir una línea al HTML, por lo que se consigue el multilingüismo con un esfuerzo de desarrollo casi nulo.

Las ventajas concretas son estas. Primero, no requiere cambios de configuración en el servidor, así que no hace falta coordinarse con el personal de infraestructura ni con los administradores de sistemas. Segundo, con independencia del tipo de CMS o de framework, en principio se puede implantar en cualquier página que genere HTML. Funciona no solo en WordPress, sino también en sitios creados con Wix o con diversas herramientas sin código. Tercero, revisar y corregir las traducciones en el panel de administración tras la implantación es relativamente sencillo, por lo que la operación resulta viable incluso sin un ingeniero dedicado.

En un caso en que el grupo D2C implantó WOVN con el método de script en un sitio WordPress, se informó de que la implementación en sí se completó en unas horas y de que la mayor parte del tiempo se dedicó a revisar las traducciones y ajustar la maquetación en el panel de administración. Es otro ejemplo que confirma lo baja que es la barrera técnica.

### Desventaja: no admite el SEO internacional

Por otro lado, el método de script tiene una limitación inevitable por su estructura. La mayor desventaja es que no admite el SEO internacional.

Como el método de script traduce en el navegador, cuando un rastreador como el de Google visita la página y obtiene el HTML, la traducción todavía no se ha realizado. El rastreador solo reconoce el contenido original en japonés, y el contenido traducido al inglés, al chino u otros idiomas no se indexa en los buscadores.

Esto significa que el método de script no sirve para el propósito de mostrar páginas traducidas en los resultados de búsqueda a usuarios extranjeros que buscan en inglés. Si quiere captar tráfico de usuarios del extranjero a través de buscadores, tendrá que elegir el método de biblioteca o el de proxy que se describen más adelante.

Además, por el flujo de procesamiento (el script actúa y sustituye la traducción después de mostrarse la página), también puede aparecer el problema visual (FOOC) de que se vea un instante el idioma original (japonés). Para no causar extrañeza a los visitantes, conviene tener también esto en cuenta al elegir el método.

## Criterios para elegir entre el método de script, el de biblioteca y el de proxy

### Comparación de las características de los tres métodos

WOVN ofrece tres métodos de implantación: script, biblioteca y proxy. Hay que entender las características de cada uno antes de elegir.

El método de script, como se ha explicado, funciona con solo añadir una línea al HTML. No admite SEO, pero es el que se implanta en menos tiempo.

El método de biblioteca consiste en integrar en su propio servidor web una biblioteca de WOVN (PHP, Java, Ruby, C#, plugin de WordPress, etc.). Como la traducción se realiza en el servidor, los rastreadores reconocen el HTML ya traducido. Es posible aplicar medidas de SEO mediante URL por idioma (formato de ruta, de subdominio o de parámetro de consulta) y la adición automática de atributos hreflang, pero los lenguajes de programación y frameworks compatibles son limitados y el esfuerzo de implantación es mayor.

El método de proxy se lanzó en abril de 2022 y es relativamente nuevo. Permite un multilingüismo compatible con el SEO sin instalar ninguna biblioteca en el servidor. Al cambiar la configuración del DNS o del proxy inverso para que el tráfico pase por el servidor proxy de WOVN, el HTML traducido se genera en los servidores de WOVN y se devuelve al usuario. Su punto fuerte es la poca dependencia del entorno del servidor, lo que permite implantarlo incluso en lenguajes y entornos que la biblioteca no admite. Por otro lado, hay que tener presente el riesgo de verse afectado por una incidencia en la plataforma de WOVN.

### ¿Qué método elegir?

Los criterios de elección según el uso se pueden ordenar así.

En primer lugar, para usos que no necesitan SEO, como sistemas internos, intranets o la traducción de la interfaz de una herramienta, el método de script es el más adecuado. Permite el soporte multilingüe con rapidez y con un coste de desarrollo mínimo.

En segundo lugar, si quiere captar tráfico de búsqueda de usuarios del extranjero o desplegar medidas de SEO global, debe elegir el método de biblioteca o el de proxy. Lo realista es optar por el de biblioteca si los lenguajes y frameworks de su servidor son compatibles, y estudiar el de proxy si no lo son.

También existe una estrategia por fases: desplegar rápidamente para uso interno ahora y reforzar más adelante el SEO internacional. En la práctica, algunos implantan primero el método de script y luego migran al de proxy o al de biblioteca.

## Casos reales de implantación

### Implantación del método de script con microCMS y Next.js

microCMS Inc., la empresa que ofrece el CMS headless microCMS, ha publicado en su propio blog los pasos detallados para implantar WOVN en un sitio web creado con Next.js (App Router).

En el caso de la empresa se presentan estos pasos: crear un proyecto en el panel de administración de WOVN, obtener el script (token del proyecto) e incrustarlo como componente Script en app/layout.tsx. Confirmaron que la traducción se aplica a toda la página, incluido el contenido gestionado en el CMS, y que se puede implantar WOVN sin cambiar mucho el flujo de desarrollo existente. También comprobaron el funcionamiento en un entorno desplegado en Vercel, por lo que es un caso que muestra la validez del método de script en entornos de alojamiento en la nube.

### El caso de WordPress de D2C Inc.

El equipo de ingenieros de D2C Inc. comparte en un blog técnico su experiencia al implantar WOVN en un sitio WordPress que opera la propia empresa. Como motivo para elegir el método de script señalan que permite el multilingüismo en el menor tiempo posible y con el mínimo impacto en el entorno del servidor. También comparten el proceso en el que investigaron y ordenaron por su cuenta el flujo de funcionamiento de los métodos de script, de biblioteca y de proxy de WOVN, y concluyeron que el de script era adecuado para el uso del sitio (añadir una función de traducción a una herramienta de administración que no necesita SEO). Es una referencia útil para elegir método en la práctica.

### El informe de investigación sobre WOVN de PLAY Inc.

El equipo de desarrollo de PLAY Inc., que da soporte a grandes servicios de streaming de vídeo como Hulu y TVer, ha publicado un informe que analiza WOVN en detalle como parte de la selección de un servicio de traducción multilingüe. Su comparación técnica, que ordena el flujo de funcionamiento, las ventajas y las desventajas de los tres métodos, es un recurso útil para los ingenieros que estudian WOVN. Se valora especialmente que organice de forma sistemática el funcionamiento de WOVN desde la perspectiva de en qué capa (navegador, servidor o proxy) se realiza la traducción.

## Preguntas frecuentes

**Q. He implantado el método de script, pero no se muestra la traducción. ¿Qué debo comprobar?**

A. Primero, compruebe el token del proyecto en el panel de administración y confirme que coincide con el del código incrustado en el HTML. Después, verifique en el código fuente que el script está correctamente colocado dentro de la etiqueta `<head>` de todas las páginas. En WordPress en particular, a veces un plugin de caché guarda el HTML y el script no se refleja, por lo que también puede ayudar vaciar la caché. Compruebe además en el panel de administración de WOVN que la página en cuestión está registrada como "objeto de traducción" y que el idioma de traducción está activado.

**Q. ¿Aparece el método de script en los resultados de Google o Bing en el extranjero?**

A. No aparece. El método de script es renderizado del lado del cliente: traduce ejecutando JavaScript en el navegador, por lo que el HTML que obtienen los rastreadores de los buscadores solo contiene el contenido anterior a la traducción. Para que las páginas traducidas aparezcan en los resultados de buscadores extranjeros, es necesario cambiar al método de biblioteca o al de proxy. Si le importa captar tráfico de búsqueda del extranjero, le recomendamos elegir el método teniendo esto en cuenta desde la fase de implantación.

**Q. Ahora uso el método de script. ¿Puedo migrar más adelante al método de proxy?**

A. Sí, es posible migrar. Para pasar al método de proxy, primero configure el método de proxy en el panel de administración de WOVN y, a continuación, cambie el DNS o el proxy inverso para que las solicitudes se redirijan al servidor proxy de WOVN. Después, elimine del HTML la etiqueta de script que había. Como los cambios de configuración para el método de proxy son complejos, le recomendamos avanzar con ayuda del soporte oficial de WOVN. Los datos de traducción ya están acumulados en el panel de administración de WOVN, así que no hace falta volver a traducir.

## Resumen y conclusiones: aprovechar el método de script de WOVN y dar el siguiente paso

El método de script de WOVN reduce mucho la barrera técnica del multilingüismo con una sencillez abrumadora: "basta añadir una línea al HTML". Para usos en los que no importa el tráfico de búsqueda, como herramientas internas, intranets o páginas de destino que no necesitan SEO, puede decirse que es hoy la solución de multilingüismo más rápida y de menor coste.

Por otro lado, en una expansión internacional en serio es importante el proceso de que los usuarios extranjeros encuentren su sitio cuando buscan en su idioma local. El método de script no sirve para eso, de modo que, según la fase de crecimiento del negocio, habrá que plantearse migrar al método de biblioteca o al de proxy.

Y aquí hay otro punto de vista importante. Las herramientas de traducción y multilingüismo de sitios existentes, WOVN incluido, siguen el enfoque de traducir un sitio japonés ya existente. Para obtener resultados reales en el extranjero, en cambio, es imprescindible contar con páginas localizadas, adaptadas al idioma, la cultura y las necesidades de búsqueda de cada lugar.

Si quiere ir más allá de la traducción y localizar para sus países de destino, Leap, la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes, también es una opción. Se puede empezar rápido con el soporte multilingüe usando el método de script de WOVN y, como siguiente fase, avanzar con firmeza en la estrategia de localización.

Leap es la herramienta de comercio electrónico transfronterizo que deja en manos de la IA hasta la captación de clientes. Con solo chatear, puede crear una tienda online multilingüe y multidivisa y gestionar la captación de clientes en el extranjero, desde el SEO hasta los boletines por correo electrónico.

## Referencias

- [Hagamos multilingüe con WOVN.io, de forma sencilla, un sitio web con microCMS ✕ Next.js (blog de microCMS, en japonés)](https://blog.microcms.io/multiiingualization-wovn/)
- [Impresiones tras hacer multilingüe un sitio WordPress con el SaaS WOVN (Qiita, en japonés)](https://qiita.com/XLndt70b/items/e866545e35abd6af15a4)
- [Investigando el servicio de traducción multilingüe WOVN (PLAY DEVELOPERS BLOG, en japonés)](https://developers.play.jp/entry/2024/04/12/172605)
- [WOVN lanza la nueva función "método Proxy" (PR TIMES, en japonés)](https://prtimes.jp/main/html/rd/p/000000173.000010446.html)
- [Sitio de soporte de WOVN.io (en japonés)](https://support.wovn.io/hc/ja)
