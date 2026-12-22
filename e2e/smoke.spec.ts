import { expect, test } from "@playwright/test";

const bookingUrl = "https://app.emotia.ar/org/emotia/bookings/TRqG-Obv-lmYP6PP";

const navLinks = [
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Psicoterapia", href: "#terapia" },
  { name: "Mi enfoque", href: "#enfoque" },
  { name: "Test gratuito", href: "#test" },
  { name: "Reflexiones", href: "#reflexiones" },
  { name: "Publicaciones", href: "#recursos" },
] as const;

const anchors = [
  "inicio",
  "terapia",
  "agenda",
  "enfoque",
  "test",
  "reflexiones",
  "recursos",
  "sobre-mi",
  "proyectos",
  "preguntas",
];

async function dismissCookieNotice(page: import("@playwright/test").Page) {
  const reject = page.getByRole("button", { name: "Rechazar" });
  await expect(reject).toBeVisible();
  await reject.click();
}

async function openNewsletterDialog(page: import("@playwright/test").Page) {
  await expect(page.locator("#emotia-newsletter")).toHaveAttribute("data-hydrated", "true");
  await page.getByRole("button", { name: "Recibir novedades" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  return dialog;
}

test("home keeps the designer heading and anchors and is indexable", async ({ page }) => {
  const response = await page.goto("/", { waitUntil: "domcontentloaded" });

  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "es-AR");
  await expect(page).toHaveTitle("Ruth Arias | Psicóloga clínica");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Ruth Arias, psicóloga clínica. Psicoterapia individual online desde una perspectiva emocional y vincular.",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index,\s*follow/);
  await expect(page.getByText("Demo para revisión")).toHaveCount(0);
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toContainText("A veces, entender lo que te pasa");
  await expect(heading).toContainText("no alcanza para vivirlo de otra manera.");

  for (const anchor of anchors) {
    await expect(page.locator(`#${anchor}`)).toHaveCount(1);
  }
  await expect(page.locator("#situaciones")).toHaveCount(0);
  await expect(page.locator("#main")).toHaveCount(0);
  await expect(page.locator("main#inicio")).toHaveCount(1);

  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toHaveAttribute(
    "href",
    "#inicio",
  );

  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  for (const link of navLinks) {
    await expect(nav.getByRole("link", { name: link.name })).toHaveAttribute("href", link.href);
  }
  const navBooking = nav.getByRole("link", { name: "Ver disponibilidad" });
  await expect(navBooking).toHaveAttribute("href", bookingUrl);
  await expect(navBooking).toHaveAttribute("target", "_blank");
  await expect(navBooking).toHaveAttribute("rel", "noopener noreferrer");

  const hero = page.locator("section.hero");
  await expect(hero.getByText("Ruth Arias · Psicóloga clínica · MN 53986")).toBeVisible();
  await expect(hero.getByRole("link", { name: "Ver disponibilidad" })).toHaveAttribute(
    "href",
    bookingUrl,
  );
  await expect(hero.getByRole("link", { name: "Conocé mi espacio de terapia" })).toHaveAttribute(
    "href",
    "#terapia",
  );
  await expect(hero.getByText("Modalidad online · Personas adultas")).toBeVisible();
  await expect(hero.locator(".credential")).toHaveText([
    "15 añosde experiencia clínica",
    "UBALicenciatura en Psicología",
    "TFE · EFITApego adulto",
  ]);
  await expect(hero.getByRole("img", { name: "Retrato de Ruth Arias, psicóloga clínica" })).toBeVisible();
});

test("therapy, approach and free test follow the mockup", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const bookingLinks = page.getByRole("link", { name: "Ver disponibilidad", exact: true });
  await expect(bookingLinks).toHaveCount(3);
  for (const bookingLink of await bookingLinks.all()) {
    await expect(bookingLink).toHaveAttribute("href", bookingUrl);
    await expect(bookingLink).toHaveAttribute("target", "_blank");
    await expect(bookingLink).toHaveAttribute("rel", "noopener noreferrer");
  }

  const therapy = page.locator("section.therapy#terapia");
  await expect(therapy.getByText("Mi espacio de terapia")).toBeVisible();
  await expect(therapy.getByRole("heading", { level: 2 })).toHaveText(
    "Un espacio para vivir algo diferente.",
  );
  await expect(therapy.locator(".therapy-head > p")).toContainText(
    "Quizás ya hayas hecho terapia y puedas reconocer qué se repite en tu historia",
  );
  await expect(therapy.locator(".therapy-lead")).toHaveText(
    "En sesión, vamos a acercarnos a lo que te pasa, no solo a lo que pensás acerca de eso.",
  );
  await expect(therapy.locator("article.process-step h3")).toHaveText([
    "Escuchar tu experiencia",
    "Comprender cómo aprendiste a protegerte",
    "Explorar nuevas formas de estar en vínculo",
  ]);
  await expect(
    therapy.getByRole("img", { name: "Ruth Arias en su espacio de atención" }),
  ).toBeVisible();
  const session = therapy.locator("aside.session");
  await expect(session.getByRole("heading", { level: 3 })).toHaveText("¿Cómo son las sesiones?");
  await expect(session.locator("dl > div")).toHaveText([
    "ModalidadOnline · Google Meet",
    "EspacioIndividual · Adultos",
    "Duración45–50 minutos",
    "FrecuenciaSemanal o quincenal",
  ]);
  await expect(session.locator("p")).toContainText(
    "La frecuencia se acuerda según las características del proceso.",
  );
  const agenda = page.locator("div.agenda-panel#agenda");
  await expect(agenda.getByRole("heading", { level: 3 })).toHaveText(
    "Si querés comenzar un espacio de terapia.",
  );
  await expect(agenda.locator("p")).toHaveText(
    "Consultá los turnos disponibles y reservá directamente desde mi agenda online.",
  );
  await expect(agenda.getByRole("link", { name: "Ver disponibilidad" })).toHaveAttribute(
    "href",
    bookingUrl,
  );

  const approach = page.locator("section.approach#enfoque");
  await expect(approach.getByText("Mi perspectiva clínica")).toBeVisible();
  await expect(approach.getByRole("heading", { level: 2 })).toHaveText("Más allá de comprender.");
  await expect(approach.locator(".approach-list article h3")).toHaveText([
    "Apego adulto",
    "Terapia Focalizada en las Emociones · EFIT",
    "Neurociencia vincular y regulación",
  ]);
  await expect(approach.locator(".approach-note")).toContainText(
    "Explorar cómo tu historia emocional se hace presente en tus vínculos",
  );

  const freeTest = page.locator("section.free-test#test");
  await expect(freeTest.getByText("Recurso gratuito")).toBeVisible();
  await expect(freeTest.getByRole("heading", { level: 2 })).toHaveText(
    "¿Qué hacés cuando una discusión empieza a repetirse?",
  );
  await expect(freeTest.getByRole("link", { name: "Hacer el test gratuito" })).toHaveAttribute(
    "href",
    "/test",
  );
  await expect(freeTest.locator(".test-prompt strong")).toHaveText("6");
  await expect(freeTest.locator(".test-prompt h3")).toHaveText(
    "preguntas para empezar a observar tus respuestas.",
  );
  await expect(freeTest.locator(".test-prompt p")).toHaveText(
    "Sin registro obligatorio · Devolución orientativa. No es una evaluación diagnóstica.",
  );

  const order = await page
    .locator("main#inicio > section")
    .evaluateAll((sections) => sections.map((section) => section.id || section.className));
  expect(order.slice(0, 4)).toEqual(["hero", "terapia", "enfoque", "test"]);
  await expect(page.locator("a[href*='test.html']")).toHaveCount(0);
});

test("reflections, resources, about, projects, faq and footer follow the mockup", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const order = await page
    .locator("main#inicio > section")
    .evaluateAll((sections) => sections.map((section) => section.id || section.className));
  expect(order).toEqual([
    "hero",
    "terapia",
    "enfoque",
    "test",
    "reflexiones",
    "recursos",
    "sobre-mi",
    "proyectos",
    "preguntas",
  ]);
  await expect(page.locator("#novedades")).toHaveCount(0);

  const reflections = page.locator("section.reflections#reflexiones");
  await expect(reflections.getByText("Reflexiones")).toBeVisible();
  await expect(reflections.getByRole("heading", { level: 2 })).toHaveText("Los vínculos, de cerca.");
  await expect(
    reflections.getByRole("img", {
      name: "Una pareja sentada en silencio, mirando en direcciones opuestas",
    }),
  ).toBeVisible();
  await expect(reflections.locator(".editorial-feature h3")).toHaveText("La misma pelea otra vez");
  const classLink = reflections.getByRole("link", { name: "Conocer la clase" });
  await expect(classLink).toHaveAttribute("href", "https://www.emotia.ar/clase-la-misma-pelea");
  await expect(classLink).toHaveAttribute("target", "_blank");
  await expect(classLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByText("La clase es un recurso psicoeducativo")).toHaveCount(0);
  const reflection = reflections.locator("article.editorial-article");
  await expect(reflection.locator("h3")).toHaveText("Cuando entender no alcanza");
  await expect(page.locator("#emotia-newsletter")).toHaveAttribute("data-hydrated", "true");
  await reflection.getByText("Leer reflexión").click();
  await expect(reflection.locator("details")).toHaveAttribute("open", "");
  await expect(reflection.locator("details p")).toContainText(
    "Más que exigirte reaccionar distinto, quizás sea necesario acercarte a lo que esa respuesta intenta proteger.",
  );

  const resources = page.locator("section.resources#recursos");
  await expect(resources.getByRole("heading", { level: 2 })).toHaveText(
    "Otras formas de acompañar.",
  );
  const editorialLink = resources.getByRole("link", { name: "Explorar Emotia Editorial" });
  await expect(editorialLink).toHaveAttribute("href", "https://ebook.emotia.ar/");
  await expect(editorialLink).toHaveAttribute("target", "_blank");
  await expect(editorialLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(resources.locator("article.resource-item h3")).toHaveText([
    "Entre la cercanía y la distancia",
    "Cuidar lo que también necesitaste",
    "Hago Terapia",
  ]);
  const resourceLinks = [
    { name: "Conocer el ebook", href: "https://ebook.emotia.ar/ebooks/entre-la-cercania-y-la-distancia" },
    { name: "Conocer la guía", href: "https://ebook.emotia.ar/ebooks/cuidar-lo-que-tambien-necesitaste" },
    { name: "Conocer el libro", href: "https://www.emotia.ar/hago-terapia" },
  ];
  for (const resourceLink of resourceLinks) {
    const link = resources.getByRole("link", { name: resourceLink.name });
    await expect(link).toHaveAttribute("href", resourceLink.href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }

  const about = page.locator("section.about#sobre-mi");
  await expect(
    about.getByRole("img", { name: "Ruth Arias en su espacio de trabajo con una tablet" }),
  ).toBeVisible();
  const aboutTitle = about.getByRole("heading", { level: 2 });
  await expect(aboutTitle).toContainText("Soy Ruth Arias.");
  await expect(aboutTitle).toContainText("Psicóloga clínica con perspectiva vincular.");
  const credentials = about.getByLabel("Formación profesional");
  await expect(credentials.locator("div")).toHaveText([
    "Licenciatura en Psicología · UBA",
    "Máster en Psicología Clínica y Salud Mental",
    "Formación en Terapia Focalizada en la Emoción · EFIT",
    "Diplomatura en Apego Adulto",
    "Diplomatura en Teoría Polivagal",
    "Formación en Sexología Clínica",
  ]);
  const linkedinLink = about.getByRole("link", { name: "Ver perfil profesional en LinkedIn" });
  await expect(linkedinLink).toHaveAttribute("href", "https://www.linkedin.com/in/ruth-arias/");
  await expect(linkedinLink).toHaveAttribute("target", "_blank");
  await expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");

  const projects = page.locator("section.projects#proyectos");
  await expect(projects.getByRole("heading", { level: 2 })).toHaveText(
    "La psicología, más allá del consultorio.",
  );
  await expect(
    projects.getByRole("img", { name: "Isotipo original de Emotia: globo de diálogo" }),
  ).toBeVisible();
  await expect(projects.locator("article h3")).toHaveText([
    "Emotia App",
    "La trama del encuadre",
    "Hago Terapia digital",
  ]);
  const appLink = projects.getByRole("link", { name: "Conocer Emotia App" });
  await expect(appLink).toHaveAttribute("href", "https://app.emotia.ar/");
  await expect(appLink).toHaveAttribute("target", "_blank");
  await expect(appLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(projects.locator(".project-trama a")).toHaveCount(0);
  await expect(projects.locator(".project-hago a")).toHaveCount(0);

  const faq = page.locator("section.faq#preguntas");
  await expect(faq.getByRole("heading", { level: 2 })).toHaveText("Preguntas frecuentes.");
  await expect(faq.locator("details")).toHaveCount(6);
  await expect(faq.locator("details summary")).toHaveText([
    "¿Tengo que estar atravesando un problema de pareja para consultar?",
    "¿Necesito saber exactamente qué me pasa?",
    "¿Cómo es la primera sesión?",
    "¿Realizás terapia de pareja?",
    "¿Cómo puedo reservar una sesión?",
    "¿Necesito hacer el test o adquirir algún recurso antes de empezar?",
  ]);

  const footer = page.locator("footer.footer");
  await expect(footer.locator(".wordmark")).toHaveAttribute("href", "#inicio");
  await expect(footer.getByRole("img", { name: "Lic. Ruth Arias · Emotia" })).toBeVisible();
  await expect(footer.getByText("Psicóloga clínica · MN 53986")).toBeVisible();
  const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/lic_rutharias/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ruth-arias/" },
    { name: "TikTok", href: "https://www.tiktok.com/@lic_rutharias" },
    { name: "YouTube", href: "https://www.youtube.com/@ruthariaspsicologa" },
  ];
  for (const socialLink of socialLinks) {
    const link = footer.getByRole("link", { name: socialLink.name, exact: true });
    await expect(link).toHaveAttribute("href", socialLink.href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  await expect(footer.getByRole("button", { name: "Recibir novedades" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Recibir novedades" })).toHaveCount(0);
  await expect(footer.getByRole("button", { name: "Preferencias de cookies" })).toBeVisible();
  await expect(footer.locator(".footer-bottom > span")).toHaveText([
    "© Ruth Arias · Emotia®",
    "Psicoterapia individual online · Argentina",
  ]);
  await expect(page.locator("a[href*='rutharias.emotia.ar']")).toHaveCount(0);
});

test("newsletter dialog opens from the footer, closes on Escape and returns focus", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await dismissCookieNotice(page);
  const trigger = page.getByRole("button", { name: "Recibir novedades" });
  await expect(page.getByRole("dialog")).toBeHidden();

  const dialog = await openNewsletterDialog(page);
  await expect(dialog).toContainText("Recibí novedades de Emotia");

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Cerrar" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("mobile menu opens with the keyboard, closes on Escape and on choosing a link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const nav = page.locator("#nav");
  const openButton = page.getByRole("button", { name: "Menú ☰" });
  await expect(openButton).toHaveAttribute("data-hydrated", "true");
  await expect(openButton).toHaveAttribute("aria-expanded", "false");
  await expect(openButton).toHaveAttribute("aria-controls", "nav");
  await expect(nav).toBeHidden();

  await openButton.focus();
  await page.keyboard.press("Enter");
  const closeButton = page.getByRole("button", { name: "Cerrar ×" });
  await expect(closeButton).toHaveAttribute("aria-expanded", "true");
  await expect(nav).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(page.getByRole("button", { name: "Menú ☰" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.getByRole("button", { name: "Menú ☰" })).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "Psicoterapia" }).click();
  await expect(nav).toBeHidden();
  await expect(page.getByRole("button", { name: "Menú ☰" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});

test("legacy html paths redirect to the app routes", async ({ page }) => {
  await page.goto("/index.html", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/test.html", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/test$/);
  await page.goto("/aula.html", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/aula$/);
});

test("test and aula render and are indexable", async ({ page }) => {
  await page.goto("/test", { waitUntil: "domcontentloaded" });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index,\s*follow/);
  await expect(page.getByText("No publicado")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Empezar el test" })).toBeVisible();

  await page.goto("/aula", { waitUntil: "domcontentloaded" });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index,\s*follow/);
  await expect(page.getByText("Prototipo de revisión")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("La misma pelea");
  await expect(page.getByRole("tablist", { name: "Elegí cómo trabajar" })).toHaveAttribute(
    "data-hydrated",
    "true",
  );
  await page.getByRole("tab", { name: "Cuadernillo" }).click();
  await expect(page.getByRole("button", { name: "Descargar cuadernillo ↓" })).toBeDisabled();
});

test("newsletter keeps subscribe unavailable until the address is valid", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await dismissCookieNotice(page);
  const dialog = await openNewsletterDialog(page);
  const email = dialog.getByLabel("Tu correo electrónico");
  const submit = dialog.getByRole("button", { name: "Suscribirme" });

  await expect(submit).toBeDisabled();
  await email.fill("no-es-un-correo");
  await expect(submit).toBeDisabled();
  await email.press("Enter");
  await expect(dialog.getByRole("status")).toHaveText("");

  await email.fill("persona@correo.com");
  await expect(submit).toBeEnabled();
  await email.fill("persona@");
  await expect(submit).toBeDisabled();
});

test("home exposes the web and mobile app icons", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const links = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((nodes) =>
    nodes.map((node) => ({
      rel: node.getAttribute("rel"),
      href: node.getAttribute("href"),
      sizes: node.getAttribute("sizes"),
      type: node.getAttribute("type"),
    })),
  );

  expect(links.some((link) => link.rel === "icon" && link.href?.includes("favicon.ico"))).toBe(true);
  expect(links.some((link) => link.type === "image/svg+xml")).toBe(true);
  expect(links.some((link) => link.sizes === "16x16")).toBe(true);
  expect(links.some((link) => link.sizes === "32x32")).toBe(true);
  expect(links.some((link) => link.sizes === "192x192")).toBe(true);
  expect(links.some((link) => link.sizes === "512x512")).toBe(true);
  expect(links.some((link) => link.rel === "apple-touch-icon" && link.sizes === "180x180")).toBe(true);

  for (const link of links) {
    const response = await page.request.get(new URL(link.href ?? "", page.url()).href);
    expect(response.status(), link.href ?? "").toBe(200);
  }
});

test("newsletter explains a missing consent next to the checkbox", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await dismissCookieNotice(page);
  await openNewsletterDialog(page);
  const form = page.locator("#emotia-newsletter");
  await form.getByLabel("Tu correo electrónico").fill("persona@correo.com");
  await form.getByRole("button", { name: "Suscribirme" }).click();

  const consent = form.getByRole("checkbox", { name: /Quiero recibir novedades de Emotia por email/ });
  const alert = form.getByRole("alert");
  await expect(consent).toHaveAttribute("aria-invalid", "true");
  await expect(alert).toBeVisible();
  await expect(alert).toHaveText(
    "Para suscribirte, primero tenés que aceptar recibir novedades.",
  );
  await expect(form.getByRole("status")).toHaveText("");

  const placement = await form.locator(".news-accept").evaluate((label) => {
    const error = document.getElementById("news-consent-error");
    const note = document.getElementById("news-info");
    if (!(error instanceof HTMLElement) || !(note instanceof HTMLElement)) {
      return null;
    }
    const labelBox = label.getBoundingClientRect();
    const errorBox = error.getBoundingClientRect();
    const noteBox = note.getBoundingClientRect();
    return {
      followsLabel: label.nextElementSibling === error,
      gap: errorBox.top - labelBox.bottom,
      aboveNote: errorBox.bottom <= noteBox.top + 1,
      height: errorBox.height,
      background: getComputedStyle(error).backgroundColor,
    };
  });

  expect(placement?.followsLabel).toBe(true);
  expect(placement?.gap ?? -1).toBeGreaterThanOrEqual(0);
  expect(placement?.gap ?? 99).toBeLessThanOrEqual(24);
  expect(placement?.aboveNote).toBe(true);
  expect(placement?.height ?? 0).toBeGreaterThan(20);
  expect(placement?.background).toBe("rgb(255, 255, 255)");
});

test("newsletter dialog reopens with an empty form after a failed submission", async ({
  page,
}) => {
  let serverActionResponses = 0;
  page.on("response", (response) => {
    const request = response.request();
    if (request.method() === "POST" && request.headers()["next-action"]) {
      serverActionResponses += 1;
    }
  });
  // The server action is never reached: the dev server may load real RESEND_* values and send mail.
  await page.route("**/*", (route) => {
    const request = route.request();
    if (request.method() === "POST" && request.headers()["next-action"]) {
      return route.abort();
    }
    return route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await dismissCookieNotice(page);
  const dialog = await openNewsletterDialog(page);
  await dialog.getByLabel("Tu correo electrónico").fill("persona@example.com");
  await dialog
    .getByRole("checkbox", { name: /Quiero recibir novedades de Emotia por email/ })
    .check();
  await dialog.getByRole("button", { name: "Suscribirme" }).click();
  await expect(dialog.getByRole("status")).toHaveText(
    "No pudimos completar el envío. Tu correo no se guardó. Probá de nuevo en unos minutos.",
  );
  expect(serverActionResponses).toBe(0);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  const reopenedDialog = await openNewsletterDialog(page);
  await expect(reopenedDialog.getByRole("status")).toHaveText("");
  await expect(reopenedDialog.getByLabel("Tu correo electrónico")).toHaveValue("");
  await expect(
    reopenedDialog.getByRole("checkbox", {
      name: /Quiero recibir novedades de Emotia por email/,
    }),
  ).not.toBeChecked();
});
