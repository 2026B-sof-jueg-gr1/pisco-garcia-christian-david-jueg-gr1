# Último reparto

Juego de repartos entre dos mundos. Christian David Pisco García · JUEG GR3.

## Objetivo

Nara está atrapada en Eco y el portal de regreso está sin energía. Lleva los núcleos a las estaciones indicadas: hay entregas obligatorias en cada mundo. Después, decide dónde llevar la última batería: al portal azul para regresar o a Nara para liberarla. La batería violeta de reserva permite alimentar ambos circuitos.

`npm start` y abre http://127.0.0.1:5173/mi-primer-juego/ . La web de presentación está en http://127.0.0.1:5173/ . No hay dependencias que instalar.

- ↑ / W: acelerar; ← → / A D: girar; ↓ / S: reversa.
- Espacio: frenar; Shift: derrapar; E: cruzar un portal o recuperar un núcleo caído, casi detenido.
- La flecha señala el destino. Si está en el otro mundo, señala un portal conveniente para la ruta.
- Detén y alinea la moto en el punto de entrega durante un segundo. Se ilumina el edificio y se carga el portal.
- La velocidad lateral no cambia instantáneamente con el manillar. Derrapes sostenidos y choques fuertes pueden soltar carga; vuelve a recogerla con E.
- Escudo azul: bloquea un golpe. Flechas naranjas: turbo de seis segundos. Llave inglesa verde: +25 de integridad, sin superar 100. Se recogen al pasar, una vez por recorrido.
- Batería violeta: reserva opcional para el final conjunto.
- El tiempo o la integridad agotados terminan el recorrido. No hay combustible, fracturas, cruces forzados ni plazos por paquete.

En los recorridos de 3, 5 y 7 núcleos, los primeros 2, 4 o 6 abastecen estaciones, alternadas entre mundos. El último queda disponible al completar las demás entregas. Hay tres desenlaces de regreso y uno de derrota. No se elige el final en un menú.

Los edificios conservan el aspecto anterior: tejados, ventanas y rótulos, con su variante de Eco. Los símbolos nuevos se aplican a los objetos de la calle: semáforos de tres luces, portales con carga, puntos de entrega, conos y ayudas reconocibles por su icono.

## Verificación y distribución

`npm run check`: sintaxis. `npm test`: reglas. `npm run build`: `dist/web` para Pages y `dist/itch` para HTML5. Para itch, index.html debe ir directamente en la raíz del ZIP.

[Game Design Document (GDD)](docs/GDD.md) · [Documento del taller](docs/TALLER.md) · [Verificación](docs/VERIFICACION.md).

La web y el juego se publican mediante GitHub Actions. El flujo de itch.io está preparado y se habilita con ITCH_ENABLED, ITCH_TARGET y el secreto BUTLER_API_KEY.

Arte vectorial y sonido sintetizado para este proyecto, con asistencia de Codex. Phaser 3.90.0 conserva la licencia MIT en vendor. Público orientativo 7+, sin clasificación oficial ESRB/PEGI. Sin compras, anuncios ni analítica propia. Récords y último final guardados localmente. Phaser tiene copia local de respaldo.

## Enlaces de entrega

- Web: https://2026b-sof-jueg-gr1.github.io/pisco-garcia-christian-david-jueg-gr1/
- Juego: https://2026b-sof-jueg-gr1.github.io/pisco-garcia-christian-david-jueg-gr1/mi-primer-juego/
- Ficha itch.io: https://chris-dpg.itch.io/ultimo-reparto

El repositorio fue renombrado de jueg-gr3 a jueg-gr1; los enlaces usan el nombre actual.
