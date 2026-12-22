# sitio-ruth-arias

## rediseno-landing

<!-- Archived by dw-told-ai close rediseno-landing, from dw-flow/rediseno-landing.md. -->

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

### Estado al cierre

- Estado: `cerrado`
- CA-01 ✔
- CA-02 ✔
- CA-03 ✔
- CA-04 ✔
- CA-05 ✔
- CA-06 ✔
- CA-07 ✔
- CA-08 ✔
- CA-09 ✔
- Diseño técnico, tareas y evidencia: `dw-ai/changes/archive/2026-12-22-rediseno-landing.md`
