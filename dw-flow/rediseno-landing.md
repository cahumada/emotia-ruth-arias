# rediseno-landing

Aplicar el rediseño aprobado de la home y de `/test` (entrega «Ruth Arias — Rediseño web») sobre la aplicación actual, sin perder funciones existentes: agenda de Emotia, newsletter con Resend, preferencias de cookies, GA4 con consentimiento y la lógica del test.

El cambio altera mensajes que ve el usuario. No hay historia de tablero: se avanza sin ella por decisión explícita del desarrollador. DW Review se ejecuta antes del cierre.

## Specs

### Pedido original

Analizar y aplicar los cambios de la landing del mockup `C:\Users\Cristian\Downloads\Ruth_Arias_Entrega_Programador` (`index.html`, `test.html`, `LEEME.txt`). Copia de trabajo, ignorada por git: `.dw-told-ai/tmp/mockup/`.

Instrucciones de la entrega (`LEEME.txt`), resumidas:

- Tomar los HTML como referencia visual y adaptar el código existente. Conservar las rutas públicas (incluida `/test`) y enlazar hacia ellas, no hacia `test.html`.
- Mantener la agenda pública de Emotia, los enlaces a publicaciones, recursos y redes, las preferencias de cookies y las demás integraciones.
- En `/test` aplicar solo el rediseño visual (portada, selección, progreso, navegación y devolución). La devolución del HTML es una muestra fija: no usarla como motor de resultados. Reutilizar la puntuación, todas las devoluciones, las funciones y los avisos actuales. Las respuestas se procesan en el navegador, sin recopilar datos.
- Identidad: DM Sans, logo original, violeta #512681, lavanda #E2CAFD, verde suave #E8F1EE y blanco. No alterar textos ni distribución aprobados sin consulta.

### Decisiones del desarrollador

- RN-D01 (2026-12-22) El alcance incluye la home y `/test`, en tareas separadas.
- RN-D02 (2026-12-22) La estructura de la home es la del mockup. La sección de cierre con el newsletter (`#novedades`) se elimina.
- RN-D03 (2026-12-22) El enlace «Recibir novedades» del pie abre un diálogo con el formulario de newsletter actual. No lleva a una URL externa.
- RN-D04 (2026-12-22) La clase sigue enlazando a `https://www.emotia.ar/clase-la-misma-pelea` (con `www`), no a la URL sin `www` del mockup.
- RN-D05 (2026-12-22) Se respeta el mockup: se eliminan la sección `#situaciones` y el aviso «La clase es un recurso psicoeducativo y no reemplaza la psicoterapia».
- RN-D06 (2026-12-22) El pie conserva el botón «Preferencias de cookies», aunque el mockup no lo muestra, porque la entrega exige mantener esa función.
- RN-D07 (2026-12-22) En `/test`, los textos propios de la maqueta («Maqueta visual · ejemplo de devolución…», «Ver devolución de ejemplo →», «Copiar esta devolución de ejemplo», la devolución fija) no se publican. Se mantienen «Ver mi devolución →», «Copiar mi devolución» y las devoluciones reales.

### Alcance

Incluye:

- Home `/`: encabezado, navegación, secciones, textos, imágenes, enlaces, pie y metadatos según `index.html`.
- `/test`: portada, cuestionario, progreso, navegación, devolución, encabezado y pie según `test.html`.

No incluye:

- `/aula` y `/no-somos-islas`: no cambian.
- La puntuación del test, sus devoluciones y la acción de newsletter: no cambian su comportamiento.
- Nuevas páginas o enlaces que el mockup no tenga.

### Estructura de la home

Orden de las secciones, con su ancla:

1. Encabezado: logo de firma «Lic. Ruth Arias · Emotia» (imagen) con «Psicóloga clínica»; navegación «Sobre mí», «Psicoterapia», «Mi enfoque», «Test gratuito», «Reflexiones», «Publicaciones» y botón «Ver disponibilidad».
2. `#inicio` (el `main`): hero con eyebrow «Ruth Arias · Psicóloga clínica · MN 53986», título, posicionamiento, texto, «Ver disponibilidad», «Conocé mi espacio de terapia», «Modalidad online · Personas adultas», foto y franja de credenciales (15 años · UBA · TFE · EFIT).
3. `#terapia`: «Un espacio para vivir algo diferente.», tres pasos del proceso, foto, ficha «¿Cómo son las sesiones?» y panel de agenda `#agenda`.
4. `#enfoque`: «Más allá de comprender.», tres columnas y nota final.
5. `#test`: «¿Qué hacés cuando una discusión empieza a repetirse?», botón «Hacer el test gratuito» hacia `/test` y recuadro «6 preguntas…».
6. `#reflexiones`: «Los vínculos, de cerca.», clase destacada «La misma pelea otra vez» y reflexión desplegable «Cuando entender no alcanza».
7. `#recursos`: «Otras formas de acompañar.», botón «Explorar Emotia Editorial» y tres publicaciones.
8. `#sobre-mi`: foto, texto, lista de formación y enlace a LinkedIn.
9. `#proyectos`: «La psicología, más allá del consultorio.», Emotia App, La trama del encuadre y Hago Terapia digital.
10. `#preguntas`: seis preguntas frecuentes en acordeón.
11. Pie: logo de firma con «Psicóloga clínica · MN 53986», redes en texto, «Recibir novedades», «Preferencias de cookies», «© Ruth Arias · Emotia®» y «Psicoterapia individual online · Argentina».

Los textos visibles se copian literalmente de `index.html` y `test.html`, salvo lo que fijan RN-D04, RN-D06 y RN-D07.

### Enlaces

- Agenda (los tres «Ver disponibilidad»): `https://app.emotia.ar/org/emotia/bookings/TRqG-Obv-lmYP6PP`, en pestaña nueva.
- Test gratuito: `/test`.
- Clase: `https://www.emotia.ar/clase-la-misma-pelea` (RN-D04).
- Emotia Editorial: `https://ebook.emotia.ar/`.
- Ebook: `https://ebook.emotia.ar/ebooks/entre-la-cercania-y-la-distancia`.
- Guía: `https://ebook.emotia.ar/ebooks/cuidar-lo-que-tambien-necesitaste`.
- Hago Terapia: `https://www.emotia.ar/hago-terapia`.
- Emotia App: `https://app.emotia.ar/`.
- Redes: Instagram `https://www.instagram.com/lic_rutharias/`, LinkedIn `https://www.linkedin.com/in/ruth-arias/`, TikTok `https://www.tiktok.com/@lic_rutharias`, YouTube `https://www.youtube.com/@ruthariaspsicologa`.
- Desde `/test`, el logo y «← Volver al sitio» llevan a `/#test`.

Los externos abren en pestaña nueva con `rel="noopener noreferrer"`. Siguen vigentes las redirecciones `/index.html`, `/test.html` y `/aula.html`.

### Contrato

Diálogo de novedades (RN-D03):

- Se abre con el botón «Recibir novedades» del pie. Muestra el formulario actual de newsletter (`NewsletterForm`) con sus textos, validaciones y mensajes, sin cambios: correo obligatorio y válido, y consentimiento marcado, con validación en el cliente y en el servidor.
- Se cierra con Escape y con un botón de cierre visible. Al cerrarse, el foco vuelve a «Recibir novedades».

### Seguridad y datos sensibles

- Correo electrónico (dato personal) del newsletter: el tratamiento no cambia. No se guarda y no aparece en los logs. Solo cambia el lugar donde está el formulario.
- El test sigue procesando las respuestas solo en el navegador. No se envían ni se guardan.

### Criterios de aceptación

- CA-01 (RN-D02, RN-D05) La home muestra las secciones, el orden, los textos y el aspecto de `index.html` (DM Sans; violeta #512681, lavanda #E2CAFD, verde #E8F1EE, blanco) en escritorio (1280 px) y en móvil (375 px). Ya no están `#situaciones` ni la sección de cierre.
- CA-02 La navegación principal tiene los seis enlaces del mockup y «Ver disponibilidad». En móvil, el botón «Menú ☰» la abre y pasa a «Cerrar ×». El menú se cierra al elegir un enlace o con Escape, y en ese caso el foco vuelve al botón.
- CA-03 (RN-D04) Los enlaces son exactamente los de la sección Enlaces. Ninguno apunta a `test.html` ni a `rutharias.emotia.ar`.
- CA-04 (RN-D02, RN-D05) Existen las anclas `inicio`, `terapia`, `agenda`, `enfoque`, `test`, `reflexiones`, `recursos`, `sobre-mi`, `proyectos` y `preguntas`. El salto al contenido lleva a `#inicio`.
- CA-05 (RN-D03) «Recibir novedades» abre el diálogo con el formulario de newsletter, que valida y envía como antes. Se cierra con Escape o con su botón, y el foco vuelve al disparador.
- CA-06 (RN-D06) El pie de la home y el de `/test` mantienen «Preferencias de cookies», que reabre el aviso de consentimiento. GA4 sigue cargando solo con consentimiento.
- CA-07 `/test` muestra la portada, el cuestionario (barra lateral, «Pregunta n de 6», porcentaje, pasos), la navegación «← Anterior» / «Siguiente →», la devolución, el encabezado con logo y «← Volver al sitio», y el pie de `test.html`, en escritorio y en móvil.
- CA-08 (RN-D07) `/test` conserva la puntuación, las devoluciones de todos los resultados, «Volver a comenzar», «Copiar mi devolución», el aviso «Sobre este recurso» y el procesamiento local. No aparece ningún texto de muestra de la maqueta.
- CA-09 La home declara `lang="es-AR"`, el título «Ruth Arias | Psicóloga clínica» y la descripción del mockup, y sigue siendo indexable. `/aula` y `/no-somos-islas` no cambian.

## Plan

Status: accepted
Specs: sha256:7e0896fbcfcc24318cd8a4de745909b2b08cbee4de922dba4397e32ca1e06130 sig:bb41ed7c09589019f8be9b669ff07cc6c66a892f2111c68706333e7e7aaef9ae

### Diseño

Mismo patrón que hoy: Server Components con islas cliente, textos en `messages.ts`, y la cascada del diseñador en CSS bajo `@scope` con tokens en `:scope`.

- **Recursos (T1).** Se extraen del base64 de los HTML las imágenes (foto del hero, foto de terapia, foto de sobre mí, imagen de la clase, tres portadas, isotipo de Emotia, logo de firma y las tres imágenes de `/test`) a `public/assets/` como `webp`, o `png` cuando lleva transparencia. Luego se borran los recursos que ya no se usan. La extracción se hace con un script descartable en `.dw-told-ai/tmp/`, que no se versiona. DM Sans (400, 700 y 700 itálica) se carga con `next/font/google` como variable CSS, y solo se aplica en `.home` y en `/test`: `/aula` y `/no-somos-islas` conservan su tipografía.
- **Home (T2, T3).** `src/features/home/`:
  - `messages.ts` se reescribe con los textos del mockup, y `home-ids.ts` y `home-images.ts` con las anclas y las imágenes nuevas.
  - `SiteHeader.tsx` cambia al logo de imagen y al menú con texto. Escape cierra el menú y devuelve el foco.
  - Las secciones se dividen en `HomeIntro.tsx` (hero, terapia con agenda, enfoque, test) y `HomeRest.tsx` (reflexiones, recursos, sobre mí, proyectos, preguntas). Se borra `ClosingSection.tsx`.
  - `SiteFooter.tsx` incorpora el diálogo de novedades. Sigue usando `CookiePreferencesButton`.
  - `home.css` se reemplaza por la cascada de `index.html` bajo `@scope (.home)`, incluidos sus bloques de ajuste (`faq-compaction`, `approach-layout-v2`, `project-portfolio-layout`, `brand-heading-colors`, panel de agenda).
  - `src/lib/external-links.ts` suma los enlaces nuevos y quita `rutharias` si deja de usarse.
  - `src/app/page.tsx` fija el título y la descripción del mockup.
- **Diálogo de novedades (T3).** `NewsletterDialog.tsx` (cliente) en `src/features/newsletter/`, con `<dialog>` nativo y `showModal()`. Monta `NewsletterForm` sin cambiarlo. Su título y el texto de cierre se agregan a `newsletter/messages.ts`.
- **Test (T4).** `src/features/test/`: `TestExperience.tsx` y `test.css` toman la estructura y la cascada de `test.html`, y `messages.ts` suma los textos nuevos de la portada y la barra lateral. No cambian `score-test.ts`, `test-content.ts` ni sus pruebas.

Errores: no hay rutas de error nuevas. El diálogo reutiliza los estados de error de `NewsletterForm`.

Pruebas por criterio:

- CA-01, CA-07: capturas de Playwright de la app y del HTML del mockup en 1280 y 375 px, comparadas a la vista, más estilos calculados (fuente, colores) en elementos clave.
- CA-02, CA-03, CA-04, CA-09: Playwright en `e2e/smoke.spec.ts`, actualizado (anclas, `href` exactos, menú móvil con teclado, metadatos).
- CA-05: Playwright (abrir, validar con correo inválido, cerrar con Escape, foco) y Vitest de `NewsletterForm` existente, que sigue en verde.
- CA-06: `e2e/consent.spec.ts`, actualizado al pie nuevo.
- CA-08: `score-test.test.ts` sin cambios y en verde, y Playwright que recorre el test hasta cada devolución, verifica copiar y reiniciar, y confirma que no aparece «Maqueta visual».

### Verificación

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` y `pnpm test:e2e`.

### Rollback

Revertir los commits de la rama. No hay cambios de datos ni de configuración externa.

### Pronóstico de tamaño

Unas 1.300 líneas escritas (sin binarios): T1 ~80, T2 ~420, T3 ~450, T4 ~300, T5 ~50. Supera las ~400 por PR: se recomienda abrir dos PR encadenados, uno con la home (T1 a T3) y otro con `/test` (T4 y T5).

Conteo real: 0.

## Tasks

- [x] T1 (CA-01, CA-07): Extraer las imágenes del mockup a `public/assets/` y cargar DM Sans con `next/font`, aplicada solo en la home y en `/test`.
  - Evidence: RED `pnpm exec vitest run` sobre `home-images.test.ts` y `test-images.test.ts`: fallan (`Cannot find module '@/features/test/test-images'`, falta `brandSignature`); RED Playwright `e2e/fonts.spec.ts`: recibe la fuente del sistema en lugar de «DM Sans»
  - Evidence: GREEN: 4 pruebas de Vitest en verde; Playwright (puerto 3100 con una configuración temporal, porque el 3000 está ocupado por otra app): 18 passed, 4 skipped
  - Evidence: `pnpm lint`: sin errores; `pnpm typecheck`: sin errores; `pnpm test`: 60 pruebas en verde; `pnpm build`: correcto
  - Evidence: quedan 8 imágenes únicas tras deduplicar por hash (la foto de terapia es la misma que la de sobre mí, y las tres imágenes de `/test` son la de la clase); `emotia-isotipo.png` queda en PNG porque no hay conversor disponible (commit 8160036)
- [x] T2 (CA-01, CA-02, CA-03, CA-04, CA-09): Encabezado y navegación nuevos, hero con credenciales, `#terapia` con `#agenda`, `#enfoque` y `#test`. Se quita `#situaciones`. Textos, metadatos, CSS y e2e de esa mitad.
  - Evidence: primera parte (encabezado, navegación, hero con credenciales, `main#inicio`, metadatos y cascada completa del mockup en `home.css`). RED Playwright `smoke.spec.ts`: no encuentra «Menú ☰»; GREEN: 2 passed
  - Evidence: primera parte: `pnpm lint` sin errores; `pnpm typecheck` sin errores; `pnpm test` 60 en verde; `pnpm build` correcto; Playwright completo (puerto 3100): 19 passed, 4 skipped; sin desborde horizontal en 1280 y 375 px; h1 en DM Sans 700 y #512681 (commit 92bd571)
  - Evidence: segunda parte (`#terapia` con `#agenda`, `#enfoque`, `#test` y el bloque de test viejo quitado). RED Playwright `smoke.spec.ts`: se esperaban 3 «Ver disponibilidad» y había 2; GREEN: Playwright completo, 20 passed y 4 skipped
  - Evidence: segunda parte: `pnpm lint` sin errores; `pnpm typecheck` sin errores; `pnpm test` 60 en verde; `pnpm build` correcto; capturas de la app y del mockup en 1280 y 375 px, sin desborde horizontal y con los estilos calculados iguales a los del mockup (commit 252a02e)
- [x] T3 (CA-01, CA-03, CA-04, CA-05, CA-06): `#reflexiones`, `#recursos`, `#sobre-mi`, `#proyectos`, `#preguntas` y el pie con el diálogo de novedades y «Preferencias de cookies». Se borra la sección de cierre. CSS y e2e de esa mitad.
  - Evidence: RED Playwright `smoke.spec.ts`: el orden de secciones no incluye `reflexiones` ni `proyectos`; GREEN: `smoke.spec.ts` 10 passed; Playwright completo (puerto 3100): 22 passed y 4 skipped, incluido `consent.spec.ts` («Preferencias de cookies» reabre el aviso en `/` y `/test`)
  - Evidence: `pnpm lint` sin errores; `pnpm typecheck` sin errores; `pnpm test` 60 en verde; `pnpm build` correcto
  - Evidence: el diálogo abre con «Recibir novedades» y se cierra con Escape y con «Cerrar ×», devolviendo el foco. Con un correo válido y sin `RESEND_*`, el diálogo muestra «No pudimos completar el envío…». Con un correo inválido, «Suscribirme» queda deshabilitado, igual que antes (`NewsletterForm` sin cambios)
  - Evidence: capturas de la app y del mockup en 1280 y 375 px, sin desborde horizontal, con los estilos calculados iguales a los del mockup; se borran 6 imágenes viejas sin referencias (commit f8d4a64)
- [x] T4 (CA-06, CA-07, CA-08): Rediseño visual de `/test` sin cambiar la puntuación ni las devoluciones, con e2e del recorrido completo.
  - Evidence: RED Playwright `e2e/test-flow.spec.ts`: no encuentra el enlace del logo «Ir al sitio de Ruth Arias»; GREEN: 5 passed (las cinco devoluciones A, B, C, D y M, «← Anterior» conserva la selección, teclado, copiado y fallo de copiado, «Volver a comenzar», enlaces a `/#test`, sin «Maqueta visual», 375 px sin desborde)
  - Evidence: Playwright completo (puerto 3100): 27 passed, 4 skipped; `pnpm lint` sin errores; `pnpm typecheck` sin errores; `pnpm test` 60 en verde (`score-test.test.ts` sin cambios); `pnpm build` correcto
  - Evidence: capturas de la app y del mockup de la portada, el cuestionario y la devolución en 1280 y 375 px, con los estilos calculados iguales; las preguntas de `test-content.ts` coinciden con las del mockup. «Volver a comenzar» mantiene el comportamiento actual (vuelve a la pregunta 1), no el de la maqueta (commit 463bdb4)
- [x] T5 (CA-01, CA-02, CA-03, CA-04, CA-05, CA-06, CA-07, CA-08, CA-09): Verificación completa de la rama y comparación visual en 1280 y 375 px de la home y de `/test` contra el mockup.
  - Evidence: tarea de verificación, sin cambios de código (sin RED). Corrida propia en la sesión principal: `pnpm lint` sin errores (se borraron dos scripts descartables de `.dw-told-ai/tmp/` que lint incluía); `pnpm typecheck` sin errores; `pnpm test` 18 archivos y 60 pruebas en verde; `pnpm build` correcto
  - Evidence: Playwright completo (puerto 3100): 27 passed, 4 skipped. Los 4 skipped son esperados: necesitan `NEXT_PUBLIC_GA_ID`/`E2E_GA_ID`. Una corrida anterior inmediata reportó 23 passed sin mostrar fallos: puede haber inestabilidad, a observar en CI
  - Evidence: dw-implement: capturas de página completa de la app y del mockup (home, portada, cuestionario y devolución de `/test`, en 1280 y 375 px) con el orden, los textos y los colores iguales y desborde 0 en las 16 vistas; teclado (salto al contenido, menú, FAQ, «Leer reflexión», diálogo) correcto; CA-09 verificado (`es-AR`, título, descripción, `index, follow`; `/aula` y `/no-somos-islas` sin DM Sans); sin claves, imágenes ni enlaces muertos; README sin referencias viejas
  - Evidence: observaciones fuera de alcance: README no lista `/no-somos-islas` (preexistente); `home.css` conserva las reglas `.closing` que trae el CSS del mockup (commit fe938a6)

## Progreso

Plan aprobado. T1 a T5 terminadas. DW Review contra `origin/master`: se corrigieron READ-01 (textos con énfasis escritos en componentes, commit 0c63ebe), RES-01/REL-01 (el diálogo de novedades se reabría con el envío anterior, commit 7e25c09) y RISK-01 (el e2e enviaba una suscripción real, commit b9b3422). Recibo `ready`, aceptado por el desarrollador. Cierre en `dw-ai/specs/sitio-ruth-arias.md`.

## Closure

<!-- Written by dw-told-ai close: run it again instead of editing this section. -->

- Estado del cierre: `cerrado`
- DW Review: `ready`, reconocida por cahumada85@gmail.com el 2026-12-22T23:32:57Z
- Especificación viva: `dw-ai/specs/sitio-ruth-arias.md`
- Copia archivada: `dw-ai/changes/archive/2026-12-22-rediseno-landing.md`

- CA-01 ✔ — T1, T2, T3, T5
- CA-02 ✔ — T2, T5
- CA-03 ✔ — T2, T3, T5
- CA-04 ✔ — T2, T3, T5
- CA-05 ✔ — T3, T5
- CA-06 ✔ — T3, T4, T5
- CA-07 ✔ — T1, T4, T5
- CA-08 ✔ — T4, T5
- CA-09 ✔ — T2, T5

La evidencia de cada tarea está en ## Tasks, una sola vez.

<!-- dw-told-ai:usage:start -->
## Consumption

| Phase | Provider / model | Runs | Input | Output | Cache read | Cache write | Cost (US$) |
|---|---|---:|---:|---:|---:|---:|---:|
| `dw-implement` | `nan/deepseek-v4-flash:medium` | 11 | 1237518 | 325974 | 37912192 | 0 | 0.0000 |
| `dw-review-resilience` | `nan/deepseek-v4-flash:medium` | 3 | 310906 | 54672 | 5333504 | 0 | 0.0000 |
| `dw-review-risk` | `nan/deepseek-v4-flash:medium` | 4 | 371978 | 59063 | 5842688 | 0 | 0.0000 |
| `dw-review-readability` | `nan/deepseek-v4-flash:medium` | 2 | 230992 | 42192 | 6644224 | 0 | 0.0000 |
| `dw-review-reliability` | `nan/deepseek-v4-flash:medium` | 3 | 413160 | 102184 | 16437632 | 0 | 0.0000 |
| `dw-review-refuter` | `nan/deepseek-v4-flash:medium` | 3 | 162284 | 10908 | 1007488 | 0 | 0.0000 |
| **Total** | | 26 | 2726838 | 594993 | 73177728 | 0 | 0.0000 |

Measured by dw-told-ai from each phase's own usage report. A phase that ran more than once counts every run. Cost is what the provider reported; with a subscription login it is an estimate, not a charge.
<!-- dw-told-ai:usage:end -->
