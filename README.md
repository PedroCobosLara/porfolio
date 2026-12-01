# Pedro Cobos Lara — Portfolio
Portfolio estático en HTML, CSS y JavaScript, sin dependencias externas. Compatible con Windows, Linux y GitHub Pages.

## Ejecutar
Abre la carpeta en VS Code y utiliza Live Server, o abre index.html directamente.

## Personalizar
- Fotografía: se utiliza el avatar público de GitHub de PedroCobosLara, con un SVG local de respaldo si no se puede cargar.
- Contacto: revisa los enlaces de correo, teléfono y LinkedIn en index.html antes de publicar. Son públicos.
- Proyectos: modifica el array projects de assets/app.js. Las vistas son ilustraciones con datos ficticios, no capturas. Comprueba los enlaces de publicación y repositorios; no se han verificado en directo. Motos Huesca no tiene enlace porque no se ha facilitado uno.
- Historia: edita index.html.

## Publicar
Crea el repositorio PedroCobosLara.github.io (si no existe). Sube el contenido de esta carpeta, con index.html en la raíz. En Settings > Pages elige Deploy from a branch, main, / (root). Deja Custom domain vacío. Espera la publicación y visita https://pedrocoboslara.github.io/.

## Accesibilidad
Navegación por teclado, enlaces semánticos, modo claro/oscuro persistente y respeto de prefers-reduced-motion. No se requiere GSAP: las animaciones usan CSS e IntersectionObserver.

## Otros proyectos automáticos
La API pública de GitHub carga los repositorios del usuario PedroCobosLara al abrir la web, con paginación y orden por actualización. Se excluyen los tres destacados, el repositorio del portfolio principal y el README de perfil. Se incluyen forks y archivados públicos. El enlace Ver web solo aparece si el repositorio tiene una URL de sitio configurada. No se necesitan tokens. GitHub limita las peticiones anónimas; si falla la carga, aparece un botón para reintentar y un enlace al perfil.

## Archivo de proyectos
La portada muestra hasta tres repositorios adicionales por fecha de creación. proyectos.html muestra todos los repositorios públicos salvo los repositorios de perfil y portfolio, con búsqueda y ordenación. Las vistas destacadas son ilustraciones HTML/CSS con datos ficticios, no capturas.

## Animaciones cinematográficas
La capa `assets/motion.css` y `assets/motion.js` añade entrada letra a letra, órbitas, parallax, línea temporal progresiva, gráficos animados, iluminación y perspectiva de tarjetas, navegación activa y entradas escalonadas del catálogo. El botón II permite detener las animaciones y guarda la preferencia. También se respeta `prefers-reduced-motion` del sistema. No requiere librerías externas.

## Revisión visual y GitHub
Iconos de contacto, órbitas 3D y degradados reforzados. La API pública pagina por número, muestra errores HTTP y no oculta tarjetas cargadas tras animaciones.

## V5
Selector personalizado con teclado y transición de tema de 3 segundos; respeta movimiento reducido.

## V6
Perfil de desarrollador web junior, avatar sin marco rojo exterior y tarjetas de repositorios con inclinación 3D y elevación al pasar el ratón. Se respeta la preferencia de movimiento reducido.

## V7
Animaciones de entrada repetibles al volver al viewport, hover 3D reforzado y transición de navegación entre index.html y proyectos.html. Respeta movimiento reducido y el botón de pausa.

## V8
Línea temporal alineada con el primer punto y movimiento 3D moderado (10 px, 7°/8,5°, escala 1,018).

### V9 — móvil y compatibilidad
Diseño adaptable desde 320 px, navegación táctil en dos filas, tarjetas en una columna, campos de 16 px para evitar el zoom automático de iOS, áreas táctiles amplias, prefijos WebKit y alternativas a color-mix. Los efectos de inclinación se reservan al ratón; se mantienen las animaciones de entrada y transiciones. Se recomienda Chrome, Brave y Safari actualizados.
