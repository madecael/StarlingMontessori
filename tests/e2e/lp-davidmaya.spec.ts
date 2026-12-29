import { test, expect } from "@playwright/test";

test("LP D&M renders Primary 2026 critical content", async ({ page }) => {
  await page.goto("/lp/primary-2026");
  // Spans the highlight <span>, so it also guards against "Kindergarten in".
  await expect(page.locator("h1")).toHaveText(
    "Montessori Pre-K & Kindergarten in Washington, DC (ages 3–6), Capitol Hill.",
  );

  // Hero scarcity box ("ENROLLMENT" / "Now enrolling").
  const hero = page.locator("section").filter({ has: page.locator("h1") });
  await expect(hero.getByText("ENROLLMENT", { exact: true })).toBeVisible();
  await expect(hero.getByText("Now enrolling", { exact: true })).toBeVisible();

  await expect(page.getByText("Saint Mark Episcopal").first()).toBeVisible();
  await expect(page.getByText("Three-year cycle, intact")).toBeVisible();
  await expect(page.getByLabel(/CURRENT MONTESSORI/i)).toBeVisible();
});
