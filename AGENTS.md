# Autoescola Xarau · Guía de desarrollo

Estas instrucciones se aplican a todo el repositorio `MarcGanella/web-xarau`, la web de Autoescola Xarau en Rubí (Barcelona). La referencia inicial es V2.1. Contrasta los detalles de implementación con el código de la rama antes de editar. Los puntos pendientes que se describen aquí no autorizan cambios por sí solos.

## Flujo de trabajo y permisos

1. Comprueba `git status --short --branch`. Trabaja exclusivamente en `MarcG`. Si está activa otra rama, no edites en ella. Conserva los cambios previos del usuario.
2. Lee los archivos afectados y sus consumidores. Antes de modificar archivos, explica el objetivo, los cambios propuestos y cómo los verificarás. Divide el trabajo en fases pequeñas y verificables.
3. Limita los cambios a la tarea. Conserva la arquitectura, las interfaces, el contenido y las funcionalidades existentes. Justifica de antemano cualquier cambio arquitectónico importante. Evita refactorizaciones y renombrados ajenos al objetivo.
4. Verifica cada cambio relevante. Al terminar, indica los archivos modificados, el motivo, las comprobaciones realizadas y sus resultados. Distingue los problemas previos, las limitaciones de las pruebas, las recomendaciones y las decisiones pendientes de autorización.

- `main` es producción. Nunca la modifiques directamente. Sin autorización expresa, no hagas commits, push, merges, eliminación de ramas, despliegues ni cambios en GitHub Actions.
- Mantén JavaScript y JSX. No introduzcas TypeScript ni otros frameworks sin autorización. Antes de añadir una dependencia, justifica su necesidad y comprueba si el proyecto ya ofrece una solución sencilla.
- No ejecutes `npm audit fix --force` ni actualices dependencias automáticamente sin autorización. Distingue las dependencias de ejecución de las herramientas de desarrollo al evaluar los avisos.

## Arquitectura y navegación actuales

La aplicación es una SPA de React 19 con Vite 7, React Router 7, i18next, react-i18next y CSS. No hay un servidor propio en el repositorio. Usa npm y respeta `package-lock.json`. Vite utiliza `@vitejs/plugin-react`.

- `index.html` contiene el nodo raíz. `src/main.jsx` carga los estilos globales e i18n y monta `App` con `StrictMode` y `BrowserRouter`. El `basename` procede de `import.meta.env.BASE_URL`.
- `src/App.jsx` reúne la cabecera, el contenido principal, las rutas y el pie. `ScrollToTop` busca el ancla si hay un fragmento en la URL y vuelve arriba en los demás cambios de ruta. El comodín redirige a `/` con `replace`.
- `src/components/Header/Header.jsx` contiene el logo, el menú móvil, los enlaces activos según `useLocation()` y el selector ES/CA. `src/components/Footer/Footer.jsx` enlaza las cuatro páginas legales y el sitio externo de zonas de examen.

| Ruta interna | Implementación | Comportamiento que hay que tener en cuenta |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` y `src/pages/home/` | `Hero` lleva a `#contacto`. Siguen `Advantages`, `ExamsB` con animación SVG, `AboutUs` en `#quienes-somos` y `ContactBlock` con datos de contacto, teléfono, enlace al formulario y mapa. |
| `/contactar` | `src/pages/Contactar.jsx` | Valida nombre, teléfono, correo y mensaje en el navegador. Abre un borrador mediante `mailto:`. El envío lo completa el visitante en su cliente de correo. |
| `/zonas` | `src/components/ZonasExamen/ZonasExamen.jsx` | Filtra por ciudad y busca por nombre o dirección. Barcelona es la selección inicial. Incluye tarjetas y estado sin resultados. |
| `/zonas/:slug` | `src/components/ZonasExamen/ZonaDetalle.jsx` | Resuelve el `slug` con `useParams()`. Muestra navegación, descripción, enlace externo, mapa, galería, enlaces de la DGT y vuelta al listado. Un `slug` inexistente tiene un estado propio. |
| `/privacidad`, `/nota-legal`, `/cookies`, `/devoluciones` | `src/pages/legal/` con `Privacy.jsx`, `LegalNotice.jsx`, `Cookies.jsx` y `Returns.jsx` | Títulos traducidos, contenido pendiente y enlace de vuelta. Utiliza únicamente textos aprobados. |

Usa `Link` para la navegación interna, sin anteponer `/web-xarau/` a las rutas. Conserva `/#quienes-somos`, el desplazamiento a contacto y los estados activos del menú. Usa enlaces nativos para destinos externos, teléfono y correo. Para una página nueva, revisa las rutas, los puntos de acceso, los dos idiomas y el CSS asociado. La sección de presentación es un ancla y no hay una ruta de precios activa.

## Contenido, idiomas y zonas

- Conserva toda la información de Autoescola Xarau. No inventes precios, servicios, estadísticas, contactos ni datos de examen. No elimines textos ni funcionalidades sin autorización. Si falta información, señala qué necesita confirmación.
- `src/i18n/index.js` registra los JSON de `src/i18n/resources/es/` y `src/i18n/resources/ca/`. Usa `useTranslation` y `t` con el espacio de nombres correspondiente. `common` es el predeterminado para elementos compartidos, `home` cubre inicio y formulario, `zones` el listado y `zoneDetail` la ficha.
- Mantén claves, interpolaciones y estructuras de listas equivalentes en ES y CA. No escribas textos traducibles directamente en JSX. Incluye también errores, estados vacíos, etiquetas accesibles, textos alternativos y mensajes del formulario. Comprueba ambos idiomas en pantalla.
- Al cargar la web, `?lang=es` o `?lang=ca` tiene prioridad sobre `i18nextLng` en `localStorage`. Sin preferencia o con un valor no válido se usa castellano. El detector de i18next guarda el idioma activo. El selector usa `i18n.changeLanguage` y actualiza `lang` en la URL si ya estaba presente. Comprueba el atributo `lang` del HTML, la navegación y la persistencia al reabrir el navegador.
- El listado y el detalle comparten `zonasExamenMock` en `src/components/ZonasExamen/mockData.js`. Hay 18 entradas iniciales, 7 de Barcelona, 5 de Sabadell y 6 de Girona. Mantén `id` y `slug` únicos y estables, `nombre`, `ciudad`, `descripcion` (dirección), `descripcionCorta`, `infoUrl` y `mapaThumbnail`. El campo `descripcionCorta` referencia la clave `descriptions.<slug>` de `zoneDetail.json` en ES y CA. Revisa el filtro y la ficha en ambos idiomas al cambiar datos. La información de las zonas sigue pendiente de verificación.

## Código y accesibilidad

- Escribe JavaScript moderno, sencillo y legible. Usa nombres descriptivos, `const` por defecto y `let` cuando haya reasignación. Evita `var`, duplicación, valores arbitrarios y abstracciones innecesarias. Gestiona explícitamente los errores.
- Usa componentes funcionales en PascalCase y Hooks. Mantén el estado local e inmutable, deriva los valores calculables y reserva los efectos para efectos secundarios. Extrae componentes o Hooks cuando exista reutilización real o mejore la comprensión. Usa claves estables en listas.
- Separa la presentación de los datos y la lógica compleja. Mantén juntas las secciones propias de una página y reserva `src/components/` para elementos compartidos y el módulo de zonas existente.
- Usa HTML semántico, un único `main` por vista, botones y enlaces nativos, etiquetas asociadas a los campos, foco visible y navegación por teclado. Distingue imágenes informativas y decorativas. Prevé errores, carga y estados vacíos cuando corresponda.
- Revisa imports, código temporal y mensajes de depuración de tus cambios. Comenta las decisiones poco evidentes. No dejes código obsoleto comentado.

## Diseño y CSS

Preserva la identidad de Autoescola Xarau y el verde corporativo **#007A33**. Mantén una estética moderna, profesional, limpia y cercana, coherente en todas las páginas. Diseña primero para móvil y comprueba tablet y escritorio. Centra el contenido con `.container` y permite que fondos e imágenes ocupen todo el ancho cuando lo requiera el diseño.

- `src/index.css` importa `src/styles/tokens.css` y define tipografía, estilos base, estructura flexible y espacio para la cabecera fija. La clase `.page` aplica `padding-top` según `--header-h`. Revisa el contenedor padre antes de volver a aplicarla.
- Reutiliza `--brand-600`, `--brand-500`, `--brand-100`, `--ink-900`, `--ink-600`, `--muted-500`, `--line`, `--bg`, `--radius-s`, `--radius-m`, `--radius-l`, `--shadow-1`, `--shadow-2` y `--ease-smooth`. Las referencias antiguas a `--ink`, `--muted` y `--brand` carecen de definición.
- `--container` limita el ancho a 1200 px. `--gutter` pasa de 16 a 24 y 32 px en los cortes de 768 y 1200 px. La cabecera parte de 64 px. Desde 768 px, los tokens declaran 72 px y `header.css` redefine la altura en 84 px. También hay reglas e imágenes adaptadas desde 1024 px.
- Los estilos se importan junto a los componentes, pero los selectores son globales. Revisa `header.css`, `footer.css`, `zonasExamen.css` y `zonaDetalle.css` en sus carpetas de componentes. Las páginas usan `src/pages/contactar.css` y `src/pages/home/home.css`. Este último también define `.btn` y `.btn-primary` usados fuera de inicio. `src/pages/home.css` y `src/App.css` no están importados en la aplicación actual.
- Escribe una propiedad CSS por línea. Sigue los nombres descriptivos existentes, como `.zone-card__title`. Prefiere Flexbox, Grid, tamaños fluidos y selectores sencillos. Evita `!important` salvo excepción justificada. Centraliza valores compartidos en los tokens.

## Recursos, mapas y seguridad

- Importa desde `src/assets/` las imágenes procesadas por Vite. El hero usa `picture` con variantes móvil, tablet y escritorio. Para archivos de `public/` referenciados desde JavaScript, respeta `import.meta.env.BASE_URL` como en `Header.jsx` con `tierra.png`. El favicon se referencia en `index.html`. Confirma el uso real de cada recurso antes de proponer su retirada.
- Las miniaturas de zonas y las tres imágenes comunes de la galería proceden de Unsplash. No presupongas que representan ubicaciones verificadas.
- En inicio y en la ficha de zona, `src/components/MapEmbed.jsx` usa `src/utils/mapsEmbed.js` para Maps Embed API. El iframe se carga de forma diferida. Si falta la clave o la dirección, se muestra un aviso. El detalle pasa la dirección de `descripcion` sin añadir la ciudad. Verifica la ubicación al revisar esos datos.
- `src/utils/maps.js` prepara URLs de Maps Static API. No se han encontrado consumidores activos de esta utilidad en la aplicación. Conserva ambas integraciones salvo indicación expresa.
- La variable es `VITE_GOOGLE_MAPS_API_KEY`. Mantén `.env` y sus variantes locales fuera de Git. `.env.example` solo es una plantilla sin credenciales. Nunca muestres, copies ni incluyas valores reales en respuestas, documentación, código, commits, registros, capturas o URLs compartidas.
- Vite incorpora las variables de cliente utilizadas al compilar. Trata las URLs de Maps y los archivos generados como posibles portadores de la clave. Mantén sus restricciones de Google Cloud. No añadas secretos al frontend.

## Comprobaciones y despliegue

- Usa Node.js 24 LTS. Desde la raíz, `nvm install` y `nvm use` seleccionan la versión exacta de `.nvmrc` que también usa GitHub Actions. Mantén `engines.node` coherente en ambos manifiestos. En un entorno limpio, `npm ci` reproduce la instalación del workflow. No reinstales dependencias para una revisión documental.
- `npm run dev` inicia Vite. Ejecuta `npm run lint` y verifica la compilación con `npm run build` después de cada modificación relevante de la aplicación. `npm run preview` permite revisar el resultado bajo `/web-xarau/`. No hay un script `test` definido.
- Según el alcance, prueba teclado, menú móvil, anclas, ES/CA, enlaces y recarga directa de rutas internas. En zonas, cubre los tres filtros, búsqueda sin resultados, ficha válida y desconocida. En contacto, comprueba la validación y el borrador sin enviar mensajes. Revisa los mapas y el estado sin clave sin exponerla.
- Revisa `git diff --check`, el diff y `git status --short --branch`. Comprueba también los archivos nuevos sin seguimiento. Informa de comprobaciones omitidas y de cualquier fallo que no puedas resolver dentro del alcance.
- Producción se publica en [GitHub Pages](https://marcganella.github.io/web-xarau/). Respeta `base: "/web-xarau/"` en `vite.config.js`, el `basename` del router y la copia de `dist/index.html` a `dist/404.html` que genera `npm run build` para accesos directos. El workflow verifica que ambos archivos coinciden. No edites `dist/` a mano.
- En `.github/workflows/deploy-pages.yml`, la ejecución manual desde `MarcG` valida instalación, lint y compilación sin el secreto de Maps ni publicación. Solo un push a `main` proporciona la clave al paso de compilación de producción, sube `dist/` y permite desplegar. Fija las acciones por SHA completo verificado y anota su versión.
- Aprovecha las convenciones de componentes, rutas e idiomas de `.github/copilot-instructions.md`. Su indicación de ejecutar `npm run deploy` invoca `gh-pages` y queda fuera del flujo habitual de GitHub Actions. No la ejecutes como comprobación.
