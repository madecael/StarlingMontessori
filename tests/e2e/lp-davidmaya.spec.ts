import { test, expect } from "@playwright/test";

test("LP D&M renders Primary 2026 critical content", async ({ page }) => {
  await page.goto("/lp/primary-2026");
  await expect(page.locator("h1")).toContainText("a new Primary classroom on Capitol Hill");

  // Hero scarcity box ("ENROLLING" / "For January").
  const hero = page.locator("section").filter({ has: page.locator("h1") });
  await expect(hero.getByText("ENROLLING", { exact: true })).toBeVisible();
  await expect(hero.getByText("For January", { exact: true })).toBeVisible();

  await expect(page.getByText("Saint Mark Episcopal").first()).toBeVisible();
  await expect(page.getByText("Three-year cycle, intact")).toBeVisible();
  await expect(page.getByLabel(/CURRENT MONTESSORI/i)).toBeVisible();
});
