import { expect, test } from "@playwright/test";

test("home and test use DM Sans while aula and islas keep the system font", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const homeFont = await page
    .locator(".home")
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(homeFont).toContain("DM Sans");

  await page.goto("/test", { waitUntil: "domcontentloaded" });
  const testFont = await page
    .locator(".test-page")
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(testFont).toContain("DM Sans");

  await page.goto("/aula", { waitUntil: "domcontentloaded" });
  const aulaFont = await page
    .locator(".aula-page")
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(aulaFont).not.toContain("DM Sans");

  await page.goto("/no-somos-islas", { waitUntil: "domcontentloaded" });
  const islasFont = await page
    .locator(".islas-page")
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(islasFont).not.toContain("DM Sans");
});
