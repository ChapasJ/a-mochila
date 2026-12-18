# A Mochila · Biblioteca de actividades

Versión 1.8 de una web para monitores de ocio y tiempo libre. **El nombre «A Mochila» es provisional y puede cambiarse.**

## Contenido

- **51 juegos**, **17 canciones** y **9 obradoiros** (77 fichas independientes).
- 5 colecciones: **Paracaídas**, **Otoño**, **Halloween**, **Reciclaje creativo**, **Orientación y exploración** (las colecciones no se cuentan dos veces).
- Buscador sin tildes, filtros por participantes, edad, duración y material; navegación por tipo.
- Fichas detalladas con pasos, letras, gestos, variantes, seguridad y datos pendientes.
- Fotografías originales de los obradoiros aportadas durante el curso, recortadas para centrarse en las manualidades.
- Botón para guardar actividades en «Mi mochila», exportar una selección a `.txt` y compartir enlaces directos a fichas.
- Diseño adaptable a móvil. **No utiliza bases de datos, cuentas ni servicios de terceros**.

## Abrir en tu ordenador

Puedes abrir `index.html` con doble clic. También puedes utilizar la extensión Live Server de VS Code o un servidor estático local para reproducir cómo funcionará en la web. No necesita instalar Node.js ni ejecutar compilaciones.

## Publicar

Sube **todo el contenido de esta carpeta** al directorio raíz de un repositorio nuevo en GitHub. Después crea un proyecto de sitio estático en Cloudflare Pages que use ese repositorio. Selecciona la rama principal (`main`), deja el comando de compilación vacío (o `exit 0`) y usa `.` como directorio de salida **si todo está en la raíz del repositorio**. Si la interfaz te ofrece Cloudflare Workers Static Assets para webs estáticas, también es una opción compatible con estos archivos. No uses un dominio existente sin decidir antes dónde quieres alojar este proyecto.

La documentación de Cloudflare puede cambiar: https://developers.cloudflare.com/pages/configuration/build-configuration/

## Editar o añadir recursos

El archivo fuente de datos es **`data/recursos.json`**. Cada entrada contiene un código (p. ej. `JUEGO 048`), tipo, título, resumen, edad, grupo, duración, materiales, pasos, etc.

Tras modificar ese JSON, ejecuta desde la carpeta raíz:

```bash
python scripts/generar_js.py
```

Esto actualiza **`data/recursos.js`**, que es el archivo que lee la página. No necesitas instalar ninguna dependencia. Si prefieres no usar Python, puedes editar ambos archivos manualmente y conservar la misma información.

Para mantenimiento futuro, una mejora aconsejable es un editor visual de recursos para evitar tocar JSON manualmente.

## Información que falta

Algunas fichas no incluyen una edad o duración concreta, porque no se documentaron durante la conversación. Las actividades de papel y otoño incluyen pasos reconstruidos a partir de las fotos cuando no se recogió el detalle exacto, y se indica esa limitación.

El proyecto no muestra anuncios ni recopila datos. «Mi mochila» utiliza `localStorage` del dispositivo y no sincroniza la selección entre navegadores.

## Estructura

- `index.html`: estructura de la web.
- `styles.css`: diseño y adaptación móvil.
- `app.js`: buscador, filtros, fichas, favoritos y exportación.
- `data/recursos.json`: catálogo editable.
- `data/recursos.js`: versión para el navegador.
- `assets/`: fotografías optimizadas y favicon.
- `scripts/generar_js.py`: convierte el catálogo JSON a JavaScript.

## Cambios de la versión 1.8

- Incorporado **JUEGO 051 — Enigmas** con 14 tarjetas originales, respuestas desplegables para el monitor y las secuencias de seis figuras.
- Se incluyeron las 14 fotografías originales en `assets/enigma-01.webp` a `assets/enigma-14.webp`, comprimidas para navegación móvil.
- Los acertijos 5, 6 y 9 muestran advertencia explícita sobre la incertidumbre de su solución original.
- La duración, edad, tamaño de equipo, y criterio competitivo son **propuestas**; la mecánica central procede de la descripción del curso.
- Total: **51 juegos, 17 canciones, 9 obradoiros = 77 recursos**.

## Cambios de la versión 1.7

- Añadida **CANCIÓN 017 — «Soy una taza»**, con 12 utensilios y gestos propuestos para cada uno, clasificada como canción gestual infantil.
- Se enlaza la interpretación de CantaJuego, sin transcribir la letra completa. Los movimientos se presentan como coreografía ORIENTATIVA, no como los gestos confirmados del curso.
- Datos de edad, participantes, duración y distribución pendientes de confirmar.
- Total actualizado a **50 juegos, 17 canciones y 9 obradoiros: 76 recursos**.

## Cambios de la versión 1.6

- Incorporados **JUEGO 048 — Orientaventura**, **JUEGO 049 — Las descubiertas**, y **JUEGO 050 — Geocaching**.
- Añadida colección de acceso rápido **«Orientación y exploración»** (3 juegos).
- IMPORTANTE: las tres fichas son **PROPUESTAS / RECONSTRUCCIONES** a partir de los nombres recordados y fuentes informativas, no son las reglas verificadas que se siguieron en el curso.
- Los números de participantes, edades recomendadas, tiempos de duración, sistema de puntuación y retos son orientativos y pueden adaptarse.
- Incorporadas notas de seguridad para salidas al exterior, geocachés y supervisión de menores.
- Total actualizado a **50 juegos, 16 canciones y 9 obradoiros: 75 recursos**.

## Cambios de la versión 1.5

- Incorporado **JUEGO 047 — «Isto é un Quinqué»**, un juego de atención y transmisión encadenada de preguntas y respuestas con dos mensajes en sentidos contrarios.
- Añadidas las variantes practicadas **«Isto é un bico»** y **«Isto é unha aperta»**, con alternativas respetuosas sin contacto.
- Datos confirmados: mayores de 7 años; 14–28 participantes; 15–20 minutos; sentados en círculo; sin materiales.
- Total actualizado a **47 juegos, 16 canciones y 9 obradoiros: 72 recursos**.

## Cambios de la versión 1.4.1

- Confirmada la **técnica de papel maché** del OBRADOIRO 008: mezclar cola y agua y aplicar capas de periódico sobre la botella de plástico.
- Actualizadas las instrucciones y los datos pendientes de la hucha sin inventar proporciones ni detalles de montaje.
- Siguen siendo **71 recursos**.

## Cambios de la versión 1.4

- Añadidos **OBRADOIRO 008 — Hucha cerdito con botella de plástico** y **OBRADOIRO 009 — Billetera con brik de leche**, con materiales confirmados y procedimientos señalados como orientativos.
- Incorporada la colección **Reciclaje creativo** y un acceso directo en la portada.
- Precauciones de seguridad para cortes con cúter y limpieza de materiales reciclados.
- Total actualizado a **46 juegos, 16 canciones y 9 obradoiros: 71 recursos**.

## Cambios de la versión 1.3

- Añadida **CANCIÓN 016 — «Caballeros»** con la letra dictada y su secuencia acumulativa: mano derecha, mano izquierda, pierna derecha, pierna izquierda, todo el cuerpo.
- Conservados los detalles todavía no especificados sin inventar coreografía ni edades.
- Total actualizado a **46 juegos, 16 canciones y 7 obradoiros: 69 recursos**.

## Cambios de la versión 1.2

- Añadida **CANCIÓN 015 — «Mambrú se fue a la guerra»** con la estrofa proporcionada, avance en círculo, paso hacia el centro al finalizar cada ronda, sujeción al compañero de delante y sentada colectiva final.
- Incluidas precauciones y una adaptación sin contacto para la sentada final.
- Catálogo actualizado a **46 juegos, 15 canciones y 7 obradoiros: 68 recursos**.

## Cambios de la versión 1.1

- Añadida **CANCIÓN 014 — «Ey, boogie boogie, ey»** con la letra dictada, las cinco rondas (mano, pierna, lengua, cabeza, cuerpo), desplazamiento circular, saltos en cada «ey», giros saltados y palmas.
- En aquella versión el catálogo contenía **46 juegos, 14 canciones y 7 obradoiros: 67 recursos**.


## Versión 2.0 — catálogo uniformado

Las 78 fichas presentan edad mínima (`X+ años`), participantes (`X–Y personas`), duración en minutos y al menos tres objetivos educativos propios de cada actividad. El conjunto funciona como un repertorio práctico de referencia; las cifras de grupos y tiempos son recomendaciones de planificación. Se han eliminado las secciones de «Datos pendientes de confirmar» y los avisos generales de procedencia, sin alterar las reglas principales ni las recomendaciones de seguridad.

Para editar las actividades modifica `data/recursos.json` y ejecuta `python scripts/generar_js.py`. Para cambiar los estilos usa `styles.css`; la ficha y los filtros se generan desde `app.js`.
