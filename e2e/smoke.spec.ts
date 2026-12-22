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
  "enfoque",
  "test",
  "recursos",
  "sobre-mi",
  "preguntas",
  "novedades",
];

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

  await expect(page.getByRole("link", { name: "Conocer el ebook ↗" })).toHaveAttribute(
    "href",
    "https://ebook.emotia.ar/",
  );
  await expect(page.getByText("Enlace a confirmar")).toBeVisible();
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
  await expect(page.locator("#emotia-newsletter")).toHaveAttribute("data-hydrated", "true");
  const email = page.getByLabel("Tu correo electrónico");
  const submit = page.getByRole("button", { name: "Suscribirme" });

  await expect(submit).toBeDisabled();
  await email.fill("no-es-un-correo");
  await expect(submit).toBeDisabled();
  await email.press("Enter");
  await expect(page.getByRole("status")).toHaveText("");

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
  const form = page.locator("#emotia-newsletter");
  await expect(form).toHaveAttribute("data-hydrated", "true");
  await page.getByLabel("Tu correo electrónico").fill("persona@correo.com");
  await page.getByRole("button", { name: "Suscribirme" }).click();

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
