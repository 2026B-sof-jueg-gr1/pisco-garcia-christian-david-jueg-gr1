# Verificación de Último reparto: objetivo y escenario

La versión actual usa estaciones en mundos fijos, una última batería de destino libre y una reserva opcional. Se retiraron cruces forzados, fracturas, combustible y plazos individuales. Los informes sobre esas mecánicas describen una revisión anterior.

## Pruebas de reglas

Se comprueban desenlaces por destino de la última batería y por reserva; bloqueo del último encargo hasta completar las estaciones; imposibilidad de cruzar fuera de un portal; conectividad de destinos y ayudas en ambos mapas; asignación de una manzana y silueta distintas por destino; fases exclusivas de los semáforos; límites de reparación, escudo y turbo.

La conducción cubre deslizamiento lateral, lluvia, reversa sin derrape falso, frenada, alineación de la entrega, giro en reposo, turbo y comparación a 60/120 FPS. También se conservan pruebas de ayudantes de la base.

## Navegador

Se verificó con Chrome y Playwright, resolviendo solicitudes locales desde los archivos del proyecto:

- Menú con misión resumida y escenario sin letreros de edificios.
- Hospital, invernadero, observatorio, tren, teatro, faro y otros hitos renderizados en el mundo azul y variantes en Eco.
- Ayudas recogidas: escudo, turbo y reparación; un golpe consume el escudo sin dañar la moto.
- Rechazo de entrega en el mundo incorrecto y necesidad de cruzar para completar la segunda estación.
- Habilitación de la última batería al completar las estaciones.
- Tres finales por entrega y uno de derrota, con registro local del desenlace.
- Batería de reserva vinculada al final conjunto.
- Escenario e interfaz a 390 × 844.
- Ningún error JavaScript en ese recorrido de integración.

Las transiciones de los desenlaces usaron posiciones asistidas; no demuestran el equilibrio de los tres recorridos completos. Por separado, el primer envío se condujo con controles de teclado, sin alterar posición, tiempo, carga ni recursos, y se completó mediante el estacionamiento normal. No se ha probado en teléfonos físicos.

## Publicación verificada

El 28 de noviembre de 2026 se verificó el despliegue de GitHub Pages mediante Actions y la respuesta HTTP 200 de la web, el juego y sus recursos principales. En itch.io se subió el ZIP con index.html en la raíz, se activó su ejecución en navegador y se comprobó el paso desde «Run game» hasta el menú y una partida con tiempo, entregas e integridad. La ficha quedó en estado PUBLISHED, con acceso público, portada y captura. La publicación automática de itch.io sigue pendiente del secreto de Butler; Pages sí está automatizado.


## Corrección de identidad y alcance visual

Se recupera el nombre original, Último reparto, en el menú, pestaña, web y metadatos. Se recuperan los tejados y rótulos de los edificios anteriores. Las referencias de la sección histórica a edificios nuevos sin letreros describen la revisión descartada. Se mantienen los símbolos de semáforos, portales, ayudas y entregas. Esta corrección no cambia las reglas de la misión ni los desenlaces.
