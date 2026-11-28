# Último reparto
## Game Design Document (GDD)

**Autor:** Christian David Pisco García · **Curso:** JUEG GR3  
**Versión del documento:** 1.0 · **Fecha:** 28 de noviembre de 2026  
**Base:** prototipo web 6.0.0 del repositorio.

Este documento define el diseño de la versión jugable actual. Las mejoras futuras se identifican en el plan de producción; no son funcionalidades existentes. Los ejemplos de la consigna orientan la estructura, pero no forman parte de la ficción ni de las mecánicas del proyecto.

## 1. Portada y ficha técnica: High Concept

| Campo | Definición |
| --- | --- |
| Título | **Último reparto** |
| Integrante y roles | Christian David Pisco García: diseño, programación, integración de arte y audio, pruebas y documentación. Desarrollo individual con asistencia de Codex. |
| Género | Conducción arcade 2D, entregas y decisión narrativa mediante acciones. |
| Plataforma objetivo | Navegador web en computadora, con teclado. Incluye controles táctiles y diseño adaptable; falta validar teléfonos físicos. |
| Modalidad | Un jugador; partidas independientes, sin conexión multijugador. |
| Público objetivo | Orientativo 7+, sin clasificación oficial: personas que disfrutan recorridos breves, conducción con inercia y decisiones de rescate. |
| Perspectiva y estilo | Vista cenital 2D, ilustración geométrica con tejados, ventanas y rótulos; ciudad azul y variante violeta llamada Eco. |
| Duración | Límite de 110, 140 o 170 segundos de juego activo por intento, según el recorrido. |
| Distribución | Juego HTML5 gratuito, preparado para GitHub Pages e itch.io. |

**Elevator pitch**  
Conduce una moto entre dos versiones de una ciudad para alimentar las estaciones de un portal.  
Administra el tiempo, protege los núcleos y decide si la última batería te devuelve a casa o libera a Nara.  
Una reserva escondida en la ruta permite alimentar ambos circuitos.

## 2. Pilares de diseño y experiencia: enfoque MDA

| Pilar innegociable | Mecánicas (M) | Dinámicas (D) | Estética o emoción (A) |
| --- | --- | --- | --- |
| **Conducir exige anticipar.** | Inercia lateral, frenada, reversa, derrape y estacionamiento alineado. | Soltar aceleración antes del cruce, controlar el deslizamiento y corregir la entrada a una bahía. | Dominio progresivo y satisfacción al completar una maniobra limpia. |
| **Los dos mundos forman una sola ruta.** | Estaciones asignadas a un mundo, cuatro portales y cierres diferentes. | Elegir dónde cruzar y recalcular el camino; un destino cercano puede requerir un desvío. | Exploración, orientación y tensión por el tiempo disponible. |
| **La decisión final se conduce.** | Última batería bloqueada hasta completar estaciones; dos destinos y reserva opcional. | Elegir físicamente entre regresar y rescatar; valorar el desvío de la reserva. | Responsabilidad por Nara, duda y alivio al conseguir el desenlace conjunto. |

La experiencia alterna velocidad y precisión: circular deprisa ayuda al reloj, pero llegar sin frenar impide entregar. La narrativa usa los mismos desplazamientos que la conducción, sin detener la partida para seleccionar un final en un diálogo.

## 3. Core loop y mecánicas

### Bucle principal

```mermaid
flowchart LR
    A[Consultar destino y mundo] --> B[Conducir y cruzar portales]
    B --> C[Evitar choques y recuperar carga]
    C --> D[Alinear, detenerse y entregar]
    D --> E[Encender estación y actualizar objetivo]
    E --> A
```

**Segundo a segundo:** acelerar, anticipar tráfico, girar, frenar y corregir la orientación. **Durante el recorrido:** consultar la flecha y el minimapa, cruzar al mundo necesario y completar estaciones. Todas las cargas empiezan a bordo; no hay que buscarlas en un almacén. Tras las estaciones se habilita la última entrega. Se elige su destino conduciendo y se vuelve a la base para cerrar la partida.

### Tabla de mecánicas principales

Las distancias y velocidades técnicas se expresan en píxeles del mundo y píxeles por segundo; el velocímetro convierte la velocidad a un valor visual en km/h.

| Acción | Input | Regla y resultado | Feedback al jugador |
| --- | --- | --- | --- |
| Acelerar y girar | W/↑; A-D/←-→ | La moto acelera con inercia. El giro necesita movimiento; la carga pendiente reduce aceleración y velocidad máxima. | Rotación y desplazamiento de la moto, cámara de seguimiento y velocímetro. |
| Frenar y retroceder | Espacio; S/↓ | El freno reduce velocidad sin invertir la marcha. Reversa frena primero si se circula hacia delante y después permite retroceder. | Desaceleración visible; marcas de frenada a velocidad suficiente. |
| Derrapar | Shift mientras se gira en movimiento | Reduce agarre lateral y permite orientar la moto mientras sigue deslizándose. Un derrape sostenido aumenta el estrés de la carga. | Trayectoria lateral y huellas; aviso si cae un núcleo. |
| Entregar | Entrar en una bahía; sin botón adicional | Núcleo a bordo, estación en su mundo y 1 s continuo bien estacionado. Tolerancias locales: menos de 36 px longitudinales y 19 px laterales; velocidad menor de 13 px/s; desviación angular aproximada menor de 16,3° respecto al eje, en cualquiera de sus dos sentidos. Salir de la condición reinicia el segundo de espera. | «ENTREGANDO», anillo de progreso, sonido, destino completado y edificio iluminado. Avisos «ENTRA EN EL RECUADRO», «ALINEA LA MOTO» o «FRENA». |
| Cambiar de mundo | E o botón contextual | A menos de 65 px de un portal y velocidad de hasta 18 px/s; espera mínima de 1 s entre cruces. Mantiene posición, detiene la moto y comprueba que la llegada esté libre. | Cambian edificios, colores, tráfico y etiqueta AZUL/ECO; se actualizan destinos. |
| Perder y recuperar carga | Caída automática; E para recuperar | Un impacto con velocidad mayor de 135 px/s o estrés de derrape de al menos 1 suelta un núcleo pendiente. Hay 3 s de espera entre caídas. Se recoge a menos de 65 px y casi detenido, con velocidad de hasta 18 px/s; recuperar tiene prioridad sobre cruzar. | Núcleo en el suelo, flecha hacia la carga y aviso «Paquete caído»/«Carga recuperada». |
| Recibir un golpe | Colisión con tráfico, edificios o barreras | Sin escudo, un golpe válido desde 35 px/s resta `5 + velocidad × 0,045` de integridad y cuenta un impacto. Tras recibir daño hay 0,9 s de protección. | Integridad y barra disminuyen, moto parpadea, sonido grave y sacudida si no se solicita reducir movimiento. |
| Recoger ayudas | Pasar a menos de 27 px | Escudo: absorbe un golpe, sin acumular más de uno. Turbo: 6 s. Reparación: +25 de integridad, máximo 100. Cada objeto se consume una vez por intento y no reaparece al cambiar de mundo. | Icono desaparece, aviso y tono de recogida; escudo o turbo visibles sobre la moto. |
| Obtener reserva | Pasar sobre la batería violeta | Activa la energía adicional para el final conjunto; no sustituye estaciones ni evita una derrota. | Aviso de reserva e indicador de batería adicional. |
| Consultar ruta | Flecha, minimapa y botones de encargo | Se puede seleccionar un destino pendiente. Si requiere otro mundo, la flecha apunta a un portal conveniente; si la carga cayó, apunta a ella. Las estaciones se asignan alternadamente a Azul y Eco, pero no se obliga a entregarlas en ese orden. | Destino seleccionado resaltado, nombre y aviso de cruce. |
| Pausar o reiniciar | P/Esc; botón de pausa; R para reiniciar | La pausa detiene la actualización del recorrido. Perder foco también pausa. R durante la partida reinicia el recorrido elegido, con tiempo, integridad, carga y ayudas iniciales. | Pantalla «PAUSA» con «SEGUIR», o comienzo de un nuevo intento. |

La lluvia reduce el agarre y la eficacia de frenada en el tercer recorrido. Los charcos también reducen agarre en los recorridos de 5 y 7 núcleos. Los semáforos regulan a los vehículos: el jugador no recibe una multa por ignorarlos, pero aumenta su exposición a choques.

### Victoria, derrota y puntuación

**Victoria mecánica:** completar todas las entregas, incluida la última, y volver a menos de 52 px de la base `(160, 800)`, con velocidad longitudinal absoluta menor de 32 px/s, antes de agotar tiempo o integridad. La comprobación de regreso no exige un mundo específico: se usa la misma coordenada en ambos. Entregar a Nara no termina inmediatamente el intento.

| Desenlace | Condición, además de completar el regreso | Consecuencia narrativa |
| --- | --- | --- |
| **De vuelta** | Última batería entregada en Azul, sin reserva. | El protagonista regresa; se pierde la señal de Nara. |
| **Nara está libre** | Última batería entregada a Nara en Eco, sin reserva. | Nara queda libre, pero ambos permanecen sin energía para volver a casa. |
| **Dos viajeros** | Reserva recogida y recorrido completado, con cualquiera de los dos destinos finales. | La energía alcanza para ambos circuitos y Nara cruza con el protagonista. |
| **Portal cerrado** | Tiempo agotado o integridad en cero. | El intento fracasa, incluso si se había recogido la reserva. |

El regreso a la base cierra el intento; no garantiza por sí solo un regreso narrativo a casa. La derrota muestra «REINTENTAR» y reinicia el mismo recorrido completo: no hay vidas limitadas ni checkpoints. El texto actual de «Portal cerrado» menciona tiempo agotado también cuando la causa fue integridad; diferenciar ese mensaje queda pendiente.

**Puntuación actual:** `máx(0, redondear(entregas × 400 + tiempo restante × 8 + integridad × 8 + bonos − impactos × 40))`. Cada entrega vigente añade 350 de bono; no hay plazos individuales activos. El resultado muestra puntos; el récord por recorrido se guarda solo al ganar. El último desenlace se registra tanto al ganar como al perder. No hay puntuación mínima para desbloquear un final.

## 4. Narrativa, mundo y personajes

### Premisa y contexto

Una avería dejó sin energía el portal de regreso del protagonista. La ciudad existe en dos versiones conectadas: Azul, con edificios cotidianos, y Eco, con arquitectura de relojes y lugares transformados. Nara permanece atrapada en una cápsula en Eco. La época y la ubicación geográfica no se especifican: la identidad del mundo depende de sus dos realidades y de sus hitos urbanos.

El repartidor lleva núcleos para alimentar estaciones de ambos mundos. Al completar esos suministros queda una última batería: puede dirigirla al portal de regreso o a Nara. Explorar para recoger una reserva permite resolver ambas necesidades. La historia se comunica con el objetivo, los edificios encendidos, la figura de Nara y la pantalla final; no hay conversaciones obligatorias durante la conducción.

### Entidades y comportamientos

| Entidad | Rol y motivación | Habilidades o patrón jugable |
| --- | --- | --- |
| Repartidor, sin nombre propio establecido | Protagonista; reparar la conexión y decidir cómo usar la última batería. | Conduce, derrapa, transporta núcleos y cruza portales. Comienza en Azul con 100 de integridad y toda la carga. |
| Nara | Persona atrapada; su liberación da sentido al destino alternativo. | Permanece en Eco en `(778, 400)`. No patrulla, acompaña ni combate. Es el destino final alternativo cuando las estaciones ya están encendidas. |
| Tráfico urbano | Obstáculo móvil, sin motivación hostil. | Autos recorren carriles horizontales o verticales, con velocidades propias; esperan ante semáforos y barreras. Al alcanzar el límite reaparecen en su circuito. Un contacto cercano puede dañar la moto y detenerla. |
| Estaciones | Infraestructura que alimenta el portal. | Ubicación y mundo fijos por encargo. Aceptan carga cuando se cumple el estacionamiento y quedan iluminadas. |
| Portales | Conectores de las dos ciudades. | Cuatro posiciones compartidas entre mundos. Exigen cercanía e interacción, sin combustible ni cruce automático. |

No hay enemigos de combate ni NPC con inteligencia de persecución. El reto proviene del tráfico, los cierres, la conducción y el límite global de tiempo.

## 5. Diseño de niveles y progresión

### Estructura del prototipo

Un escenario de **1600 × 1280 px**, con cinco calles verticales, cuatro horizontales y doce manzanas, tiene dos variantes de mundo. Los tres recorridos se seleccionan libremente desde el inicio: son configuraciones de dificultad sobre el mismo escenario, sin desbloqueo secuencial.

| Recorrido | Núcleos y tiempo | Tráfico activo | Objetivos obligatorios y aprendizaje |
| --- | --- | --- | --- |
| **01 · Dos direcciones** | 3; 110 s; seco. | 8 autos. | Invernadero en Azul y Casa del insomne en Eco, más última batería. Introduce estacionamiento, cruce y elección final con la menor carga. |
| **02 · Calles partidas** | 5; 140 s; seco, con charcos que afectan agarre. | 12 autos. | Invernadero y Teatro en Azul; Taller de sombras y Faro invertido en Eco; más última batería. Más estaciones, tráfico y un cierre adicional en cada mundo exigen planear desvíos. |
| **03 · Último cruce** | 7; 170 s; lluvia. | 17 autos. | Invernadero, Observatorio y Teatro en Azul; Casa del insomne, Taller de sombras y Patio de invierno en Eco; más última batería. Combina más carga, tráfico y menor agarre para exigir frenadas anticipadas. |

Completar entregas aligera la moto dentro del intento. La progresión entre intentos depende de aprender rutas, mejorar puntos y descubrir finales; no hay mejoras permanentes de vehículo. Todos los recorridos ofrecen los tres desenlaces de éxito y la misma derrota.

### Boceto del recorrido 01

Esquema cenital de coordenadas, con norte arriba. Las líneas representan calles, no rutas obligatorias. Los destinos se ubican junto a las calles; sus coordenadas exactas aparecen debajo. **T** marca corredores con tráfico móvil, no posiciones iniciales fijas de vehículos.

```text
                         AZUL
 x →       160          480          800         1120         1440
 y=160      +------------+-----------P------------+------------+
            | Escudo     |           |            |            |
 y=480      +------------P-----------+------------+------------+
            |            |           X            |            |
            A            |           |            |            |
 y=800     I/G-----------+-----------+------------+------------+
            |            |           |            |            |
 y=1120     +------------+-----------+------------P------------R
                         T ↔ tráfico horizontal y vertical ↕

                         ECO
 x →       160          480          800         1120         1440
 y=160      +------------+-----------P------------+------------+
            |            |           N            |            |
 y=480      +------------P-----------+----B--------+------------+
            |            |           |            X            |
 y=800      P/G----------+-----------+------------+------------+
            |            |           |            |            |
 y=1120     +------------+-----X-----+------------P------------R
                         T ↔ tráfico horizontal y vertical ↕
```

**Leyenda:** I = inicio; G = base/meta de cierre; P = portal; A/B = estaciones obligatorias; N = Nara, destino final alternativo; R = reserva opcional; X = cierre; T = tráfico, equivalente funcional a un peligro móvil. Los objetos que ya se recogieron no vuelven a aparecer al cruzar.

| Elemento del recorrido 01 | Posición y uso |
| --- | --- |
| Inicio y meta de cierre | `(160, 800)`, junto al primer portal. Última entrega en Azul: bahía del portal de regreso en `(138, 800)`. |
| A: Invernadero | Azul, `(138, 560)`; primera estación sugerida por su cercanía. |
| B: Casa del insomne | Eco, `(960, 458)`; segunda estación, con cruce obligatorio. |
| N: Nara | Eco, `(778, 400)`; alternativa para la última batería tras completar A y B. |
| Portales | `(160, 800)`, `(480, 480)`, `(1120, 1120)` y `(800, 160)`, en ambos mundos. |
| Cierres de Azul | Rectángulo `(725, 620, 150, 26)`, que interrumpe la calle vertical central. |
| Cierres de Eco | `(1045, 620, 150, 26)` y `(620, 1045, 26, 150)`; obligan a usar otra intersección. |
| Coleccionables | Escudos: `(160, 350)` y `(1440, 800)`; turbos: `(660, 160)` y `(1100, 1120)`; reparación: `(480, 960)`; reserva: `(1440, 1120)`. |
| Obstáculos y peligros | Edificios sólidos en las manzanas, límites del mapa, cierres y ocho autos móviles del recorrido. |

**Secuencia de aprendizaje sugerida:** salir de la base hacia el Invernadero; estacionar un segundo; buscar un portal para llegar a Casa del insomne; completar la segunda estación; decidir si desviar hacia la reserva; entregar la última batería en el destino elegido y volver a la base. La reserva introduce un desvío considerable: su viabilidad temporal debe comprobarse mediante partidas completas.

## 6. Dirección de arte, audio y UI/UX

### Arte y referencias visuales

Arte 2D de formas geométricas y contornos claros, dibujado con Graphics de Phaser y SVG. Se conservan cubiertas, ventanas y rótulos de edificios; Eco usa bases violetas y motivos de reloj. La carretera organiza la lectura espacial. Portales, conos y ayudas se reconocen por su silueta además del color.

| Color principal | Función visual |
| --- | --- |
| Azul petróleo `#152D38` | Fondo urbano, contraste con caminos y luces. |
| Cian `#83D9E8` | Portales y asociación con Azul. |
| Violeta `#C7A1EE` | Asociación con Eco y energía alternativa. |
| Ocre `#E4AD6A` | Conos y señalización de obstáculos. |
| Crema `#F1E8CA` | Texto e instrumentos legibles sobre fondos oscuros. |

**Referencia 1: escenario actual del propio juego.** Fija el aspecto de calles, edificios con rótulos, portales, bahías y HUD. Es la referencia funcional vigente.

![Escenario actual de Último reparto con HUD, calles, edificios y portales](ultimo-reparto-escenario.png)

**Referencia 2: captura histórica del propio proyecto, usada como moodboard.** Aporta la relación entre moto pequeña, edificios geométricos, tejados y pasos peatonales. Sus nombres de destinos, interfaz y objetivos pertenecen a una versión anterior: no especifican el diseño actual.

![Referencia histórica de la ciudad: proporciones, arquitectura y moto cenital](reparto-ciudad.jpg)

### Audio

**Estado actual:** sonido sintetizado con oscilador triangular de Web Audio; inicia silenciado y se activa con el botón de sonido. No hay pista de música de fondo ni ambiente continuo. **Dirección propuesta para BGM, pendiente:** base instrumental discreta de sintetizadores y percusión suave, con variación tímbrica al cruzar a Eco y volumen que permita distinguir avisos.

| Evento | SFX implementado |
| --- | --- |
| Entrega completada | Tono de 800 Hz. |
| Recogida de ayuda | Tono de 620 Hz. |
| Carga caída | Tono de 160 Hz, 0,2 s. |
| Impacto sin escudo / con escudo | 100 Hz, 0,15 s / 500 Hz. |
| Recorrido completado / derrota | 740 Hz / 100 Hz, durante 0,3 s. |
| Activación de sonido | Tono de confirmación de 440 Hz. |

Los avisos visuales permiten jugar sin audio. No hay SFX dedicado de motor, cruce de portal o botones generales en la versión vigente.

### HUD y flujo de navegación

```text
┌ Tiempo: 110 s   Entregas: 0/3   Integridad: 100% [barra]   [Ⅱ] ┐
│ → Invernadero                                                 │
│ Enciende las estaciones (0/2)                                 │
│ [encargo Azul] [encargo Eco] [última batería]                   │
│ AZUL / ECO · indicadores de escudo, turbo o reserva            │
│                                                              │
│              ESCENARIO + MOTO + FLECHA DE RUTA                 │
│                [aviso de maniobra o recogida]                 │
│                                         [E · acción cercana] │
│ Velocímetro                                      Minimapa    │
└ Controles táctiles en pantallas pequeñas o puntero táctil ─────┘
```

El minimapa muestra calles, cierres, portales, ayudas, destinos y posición/orientación de la moto. El puntaje aparece al terminar; no hay inventario abierto, barra de combustible ni contador de estrés visibles. La selección de encargo cambia el foco de navegación, no el mundo requerido.

```mermaid
flowchart LR
    A[Inicio: elegir 3, 5 o 7 núcleos] -->|JUGAR| B[Juego]
    B -->|P, Esc o perder foco| C[Pausa]
    C -->|SEGUIR| B
    B -->|Regreso completado| D[Desenlace y puntos]
    B -->|Tiempo o integridad agotados| E[Portal cerrado]
    D -->|OTRA RUTA| A
    E -->|REINTENTAR| B
```

El menú ofrece controles, sonido, inicio y enlace a la web. Hay avisos textuales, foco visible y adaptación a pantallas pequeñas. Se respeta la preferencia de reducir movimiento para lluvia animada y sacudidas. El canvas no ofrece accesibilidad completa con lector de pantalla; la experiencia táctil necesita evaluación en dispositivos reales.

## 7. Alcance técnico y plan de producción: MVP

### Motor y herramientas

| Área | Tecnología utilizada |
| --- | --- |
| Motor | Phaser 3.90.0; renderizado 2D WebGL/Canvas y simulación propia de conducción. |
| Lenguajes e interfaz | JavaScript, HTML y CSS. HUD y menús en DOM; escenario en canvas. |
| Arte | Graphics de Phaser y SVG escritos en el proyecto; no se requiere un editor de arte externo para ejecutar o mantener los recursos actuales. |
| Audio | Web Audio API con síntesis de tonos; sin archivos musicales externos. |
| Desarrollo y repositorio | Node.js para servidor, pruebas y empaquetado; Git y GitHub para control de versiones. |
| Persistencia | localStorage: récord por cantidad de núcleos y último desenlace. Sin cuentas ni guardado de un intento a mitad de recorrido. |
| Distribución | `dist/web` para Pages; `dist/itch` para HTML5, con `index.html` en la raíz del ZIP. Phaser tiene respaldo local en `vendor`. |

El cargador vigente usa, en orden, `delivery-rules.js`, `campaign.js`, `driving.js`, `delivery-art.js` y `delivery.js`. Los archivos de otros prototipos que permanecen en el repositorio no amplían el alcance de este GDD.

### Matriz MoSCoW

| Prioridad | Alcance | Estado o criterio |
| --- | --- | --- |
| **Must have** | Conducción con inercia, frenada, reversa y derrape; integridad y reloj; caída recuperable de núcleos; estacionamiento de 1 s. | Implementado. Las entregas deben rechazar una moto rápida, desalineada o fuera de la bahía. |
| **Must have** | Dos mundos, portales, estaciones de mundo fijo y desbloqueo de última batería. | Implementado. No debe poder entregarse la última batería antes de las estaciones. |
| **Must have** | Tres recorridos, tráfico, cierres, ayudas, tres desenlaces de éxito y derrota. | Implementado. Reserva y destino deben producir el final correspondiente solo tras completar el recorrido. |
| **Must have** | HUD, minimapa, pausa, reintento, instrucciones, audio opcional y ejecución HTML5. | Implementado. Resta confirmar equilibrio completo y funcionamiento en los dispositivos objetivo. |
| **Should have** | Mensajes de derrota que distingan tiempo e integridad; guía que recuerde el regreso a la base. | Pendiente de pulido de comunicación. |
| **Should have** | Partidas completas de los tres recorridos, comparación de tiempos y pruebas táctiles físicas. | Pendiente de validación; las pruebas de transiciones no sustituyen medir recorridos reales. |
| **Could have** | BGM y ambiente por mundo; SFX propios de motor y portal. | Opcional, después del equilibrio y la claridad de objetivos. |
| **Could have** | Automatizar la actualización de itch.io con Butler. | Flujo preparado; requiere configurar variables y secreto de despliegue. |
| **Won't have en este MVP** | Multijugador, combate, ciudad procedural, más mundos, árbol de mejoras, cuentas o guardado en nube. | Fuera de alcance. |
| **Won't have en este MVP** | Combustible, fracturas, cruces forzados y plazos por paquete. | Mecánicas retiradas; no forman parte de las reglas vigentes. |

### Plan de cierre de producción

Las siguientes etapas son una estimación de trabajo pendiente, sin comprometer fechas externas. El objetivo es consolidar el prototipo existente.

| Etapa | Tiempo estimado | Trabajo y criterio de salida |
| --- | --- | --- |
| Documentación | Una sesión | Mantener este GDD alineado con controles, destinos, cifras y alcance; revisar tablas, diagramas y referencias locales. |
| Claridad de objetivos | Una sesión | Corregir el motivo mostrado al perder y explicar el cierre en la base. Verificar ambas causas de derrota y el regreso tras entregar a Nara. |
| Equilibrio | Dos sesiones | Jugar cada recorrido completo sin alterar posiciones ni recursos; registrar tiempos, golpes, entregas y acceso a la reserva. Ajustar límites solo si los resultados lo justifican. |
| Compatibilidad y entrega | Una o dos sesiones | Revisar teclado, táctil físico, pérdida de foco, sonido opcional y adaptación. Ejecutar comprobaciones y generar los paquetes de distribución. |
| Audio opcional | Una sesión adicional | Añadir ambiente solo si el MVP ya es estable y los avisos siguen siendo claros. |

**Validación técnica disponible:** `npm run check` revisa sintaxis; `npm test` cubre reglas de entregas, desenlaces, conectividad y conducción; `npm run build` genera paquetes. El historial de pruebas de navegador y sus límites se conserva en [VERIFICACION.md](VERIFICACION.md). No se declara demostrado el equilibrio de los tres recorridos completos ni el funcionamiento en teléfonos físicos.

**Riesgos concretos:** los plazos cortos pueden dificultar alcanzar la reserva; las variantes de mundo pueden confundir la navegación; el teclado y el táctil pueden requerir ajustes distintos. Se resuelven midiendo partidas y observando si el jugador comprende el destino y el regreso, antes de añadir contenido.

**Créditos y licencias:** arte vectorial y sonido sintetizado creados para este proyecto con asistencia de Codex. Phaser conserva su licencia MIT en [vendor/PHASER-LICENSE.md](../mi-primer-juego/vendor/PHASER-LICENSE.md). Las imágenes de la consigna no se usan como recursos del juego.

**Fuentes internas del diseño:** [README](../README.md), [concepto del taller](TALLER.md), [cargador activo](../mi-primer-juego/src/loader.js), [campaña y mundos](../mi-primer-juego/src/campaign.js), [conducción y estacionamiento](../mi-primer-juego/src/driving.js), [bucle e interfaz](../mi-primer-juego/src/delivery.js) y [arte vigente](../mi-primer-juego/src/delivery-art.js). Ante una diferencia con documentos históricos, este GDD toma como referencia esos módulos activos.
