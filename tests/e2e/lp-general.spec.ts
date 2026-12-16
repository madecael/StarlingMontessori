import { test, expect } from "@playwright/test";

test("General Montessori DC LP renders and routes the program picker", async ({ page }) => {
  await page.goto("/lp/montessori-school-dc");
  await expect(page.locator("h1")).toHaveText("A Montessori school in Washington, DC, on Capitol Hill.");
  await expect(page.getByLabel(/WHICH PROGRAM/i)).toBeVisible();
  await expect(page.getByText("Montessori pre-K and kindergarten.").first()).toBeVisible();
});

test("Tour CTA and phone are visible on a phone without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/lp/primary-2026", "/lp/toddler-capitol-hill", "/lp/montessori-school-dc"]) {
    await page.goto(path);
    const header = page.locator("header");
    await expect(header.getByRole("link", { name: /tour/i })).toBeInViewport();
    await expect(header.getByRole("link", { name: /^Call/ })).toBeInViewport();
  }
});
