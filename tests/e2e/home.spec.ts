import { test, expect } from "@playwright/test";

test("Home renders critical content", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Soaring minds");
  await expect(page.getByRole("link", { name: /Schedule a tour/i }).first()).toBeVisible();

  // Scope to the program cards: the header nav dropdown has a hidden
  // "Toddler Community" link, and "ENROLLING NOW" also appears on the Toddler
  // card and the enroll CTA eyebrow.
  const programCards = page.getByRole("article");
  const toddlerCard = programCards.filter({ hasText: "Toddler Community" });
  const primaryCard = programCards.filter({ hasText: "Primary Classroom" });
  await expect(toddlerCard.getByText("Toddler Community")).toBeVisible();
  await expect(primaryCard.getByText("ENROLLING NOW", { exact: true })).toBeVisible();
});
