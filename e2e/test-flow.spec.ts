import { expect, test, type Page } from "@playwright/test";
import { answerLetters, type AnswerLetter, type OutcomeKey } from "../src/features/test/score-test";
import { testQuestions, testResults } from "../src/features/test/test-content";

const classUrl = "https://www.emotia.ar/clase-la-misma-pelea";

const answersByOutcome: Record<OutcomeKey, AnswerLetter[]> = {
  A: ["A", "A", "A", "A", "A", "A"],
  B: ["B", "B", "B", "B", "B", "B"],
  C: ["C", "C", "C", "C", "C", "C"],
  D: ["D", "D", "D", "D", "D", "D"],
  M: ["A", "A", "B", "B", "C", "D"],
};

async function dismissCookieNotice(page: Page) {
  const reject = page.getByRole("button", { name: "Rechazar" });
  await expect(reject).toBeVisible({ timeout: 15_000 });
  await reject.click();
  await expect(page.getByRole("region", { name: "Aviso de cookies" })).toHaveCount(0);
}

async function startQuiz(page: Page) {
  await page.getByRole("button", { name: "Empezar el test" }).click();
  await expect(page.locator("#quiz")).toBeVisible();
}

async function chooseAnswer(page: Page, letter: AnswerLetter) {
  const index = answerLetters.indexOf(letter);
  await page.locator("#options input[type='radio']").nth(index).check();
}

async function walkToResult(page: Page, outcome: OutcomeKey) {
  const letters = answersByOutcome[outcome];
  for (let index = 0; index < letters.length; index += 1) {
    await chooseAnswer(page, letters[index]);
    const isLast = index === letters.length - 1;
    await page
      .getByRole("button", { name: isLast ? "Ver mi devolución →" : "Siguiente →" })
      .click();
  }
  await expect(page.locator("#result")).toBeVisible();
}

async function expectNoHorizontalOverflow(page: Page, label: string) {
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(overflow.scrollWidth, label).toBeLessThanOrEqual(overflow.clientWidth);
}

test.describe("free test", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/test", { waitUntil: "domcontentloaded" });
    await dismissCookieNotice(page);
  });

  test("shows the cover, header, notice and footer of the mockup without sample texts", async ({
    page,
  }) => {
    const brand = page.getByRole("link", { name: "Ir al sitio de Ruth Arias" });
    await expect(brand).toHaveAttribute("href", "/#test");
    await expect(brand.getByRole("img", { name: "Lic. Ruth Arias" })).toBeVisible();
    await expect(page.locator("header .brand-caption")).toHaveText("PSICÓLOGA CLÍNICA");
    const back = page.getByRole("link", { name: "← Volver al sitio" });
    await expect(back).toHaveAttribute("href", "/#test");

    const cover = page.locator("#cover");
    await expect(cover.getByText("Test interactivo gratuito · Vínculos")).toBeVisible();
    await expect(cover.getByRole("heading", { level: 1 })).toHaveText(
      "¿Qué hacés cuando una discusión empieza a repetirse?",
    );
    await expect(cover.locator(".lead")).toHaveText(
      "Descubrí cómo solés reaccionar cuando una conversación con alguien importante termina en reclamos, silencios o distancia.",
    );
    await expect(cover.getByRole("button", { name: "Empezar el test" })).toBeVisible();
    await expect(cover.getByText("6 preguntas · 2–3 minutos")).toBeVisible();
    await expect(
      cover.getByRole("img", {
        name: "Una pareja sentada en silencio después de una conversación difícil",
      }),
    ).toBeVisible();
    await expect(cover.locator(".pull")).toHaveText(
      "A veces discutimos por temas diferentes, pero terminamos sintiéndonos de una manera muy parecida.",
    );
    await expect(cover.locator(".copy p")).toHaveText([
      "Quizás intentás explicar lo que te pasa y sentís que no te escuchan. Tal vez insistís para encontrar una respuesta, preferís alejarte o terminás dejando de lado lo que necesitabas expresar.",
      "Este breve cuestionario te invita a observar qué solés hacer cuando aparece tensión en un vínculo importante.",
      "No hay respuestas correctas o incorrectas. Elegí la opción que más se acerque a tu experiencia habitual.",
    ]);

    const notice = page.locator(".notice");
    await expect(notice.locator("strong")).toHaveText("Sobre este recurso.");
    await expect(notice).toContainText(
      "Es una herramienta psicoeducativa de autorreflexión, no un test psicológico validado.",
    );

    const footer = page.locator("footer");
    await expect(footer).toContainText(
      "Lic. Ruth Arias · Psicóloga Clínica · Emotia® | Colección Vínculos",
    );
    await expect(footer.getByRole("button", { name: "Preferencias de cookies" })).toBeVisible();

    await expect(page.getByText("Maqueta visual")).toHaveCount(0);
    await expect(page.getByText("Ver devolución de ejemplo")).toHaveCount(0);
    await expect(page.getByText("Copiar esta devolución de ejemplo")).toHaveCount(0);
  });

  test("quiz shows the sidebar, progress, steps and keeps the selected answer on previous", async ({
    page,
  }) => {
    await startQuiz(page);

    const sidebar = page.locator("#quiz aside.sidebar");
    await expect(sidebar.getByText("Colección Vínculos")).toBeVisible();
    await expect(sidebar.getByRole("heading", { level: 3 })).toHaveText(
      "Cuando una discusión se repite.",
    );
    await expect(sidebar.locator("figure.art img")).toHaveAttribute("alt", "");
    await expect(sidebar.locator("p")).toHaveText([
      "No hay respuestas correctas o incorrectas.",
      "Elegí la opción que más se acerque a tu experiencia habitual.",
    ]);

    await expect(page.locator(".progress-label span")).toHaveText(["Pregunta 1 de 6", "0 %"]);
    await expect(page.locator("#steps span")).toHaveCount(6);
    await expect(page.locator("#steps span").nth(0)).toHaveClass("current");
    await expect(page.locator("#steps span").nth(1)).not.toHaveClass(/completed/);

    const title = page.locator("#qtitle");
    await expect(title).toHaveText(testQuestions[0].title);
    await expect(title).toBeFocused();
    await expect(page.locator("#quiz .instruction")).toHaveText(
      "Elegí una opción para continuar.",
    );
    const next = page.getByRole("button", { name: "Siguiente →" });
    await expect(next).toBeDisabled();
    await expect(page.getByRole("button", { name: "← Anterior" })).toBeDisabled();

    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio").first()).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("radio").nth(1)).toBeChecked();
    await expect(next).toBeEnabled();

    await next.click();
    await expect(page.locator("#qtitle")).toHaveText(testQuestions[1].title);
    await expect(page.locator("#qtitle")).toBeFocused();
    await expect(page.locator(".progress-label span")).toHaveText(["Pregunta 2 de 6", "17 %"]);
    await expect(page.locator("#steps span").nth(0)).toHaveClass("completed");
    await expect(page.locator("#steps span").nth(1)).toHaveClass("current");

    await page.getByRole("button", { name: "← Anterior" }).click();
    await expect(page.locator("#qtitle")).toHaveText(testQuestions[0].title);
    await expect(page.getByRole("radio").nth(1)).toBeChecked();
  });

  test("walks to every result, copies it and restarts the quiz", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await startQuiz(page);

    for (const outcome of Object.keys(answersByOutcome) as OutcomeKey[]) {
      await walkToResult(page, outcome);
      const expected = testResults[outcome];

      await expect(page.locator("#rtitle")).toHaveText(expected.title);
      await expect(page.locator("#rtitle")).toBeFocused();
      await expect(page.locator(".result-head .eyebrow")).toHaveText(
        "Tu devolución orientativa",
      );
      await expect(page.locator(".result-head p")).toHaveText(expected.paras[0]);
      await expect(page.locator(".result-body p")).toHaveText(expected.paras.slice(1));
      await expect(page.locator(".question-box .eyebrow")).toHaveText(
        "Una pregunta para seguir explorando",
      );
      await expect(page.locator(".question-box h3")).toHaveText(expected.question);
      await expect(page.locator(".deeper").getByText("Para seguir profundizando")).toBeVisible();
      await expect(
        page.getByRole("img", { name: "Una pareja tras un desacuerdo" }),
      ).toBeVisible();

      const classLink = page.getByRole("link", { name: "Conocé la clase →" });
      await expect(classLink).toHaveAttribute("href", classUrl);
      await expect(classLink).toHaveAttribute("target", "_blank");
      await expect(classLink).toHaveAttribute("rel", "noopener noreferrer");

      await expect(page.getByText("Maqueta visual")).toHaveCount(0);

      if (outcome === "A") {
        await page.getByRole("button", { name: "Copiar mi devolución" }).click();
        await expect(page.locator("#copymsg")).toHaveText("Devolución copiada.");
        const copied = await page.evaluate(() => navigator.clipboard.readText());
        expect(copied).toContain(expected.title);
        expect(copied).toContain(expected.question);
      }

      await page.getByRole("button", { name: "Volver a comenzar" }).click();
      await expect(page.locator("#quiz")).toBeVisible();
      await expect(page.locator("#qtitle")).toHaveText(testQuestions[0].title);
      await expect(page.locator(".progress-label span")).toHaveText(["Pregunta 1 de 6", "0 %"]);
      await expect(page.locator("#options input:checked")).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Siguiente →" })).toBeDisabled();
    }
  });

  test("explains a blocked clipboard when copying fails", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: () => Promise.reject(new Error("Clipboard blocked")) },
      });
    });
    await page.reload({ waitUntil: "domcontentloaded" });
    await startQuiz(page);

    await walkToResult(page, "B");
    await page.getByRole("button", { name: "Copiar mi devolución" }).click();

    await expect(page.locator("#copymsg")).toHaveText(
      "Tu navegador no permite copiar automáticamente. Podés seleccionar el texto de arriba.",
    );
  });

  test("fits 375 px without horizontal overflow across the whole flow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await expectNoHorizontalOverflow(page, "cover");
    await startQuiz(page);
    await expectNoHorizontalOverflow(page, "quiz");
    await chooseAnswer(page, "A");
    await expectNoHorizontalOverflow(page, "quiz with a choice");
    await walkToResult(page, "M");
    await expectNoHorizontalOverflow(page, "result");
  });
});
