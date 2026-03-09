import { test, expect } from "@playwright/test";

test("Test 3: image loads when page loads", async ({ page }) => {

  await page.goto("http://localhost:5173");

  const image = page.locator("img");

  await expect(image).toHaveAttribute("src", /https:\/\//);

});


test("Test 4: image loads when button clicked", async ({ page }) => {

  await page.goto("http://localhost:5173");

  await page.click("button");

  const image = page.locator("img");

  await expect(image).toHaveAttribute("src", /https:\/\//);

});


test("Test 5: show error when API fails", async ({ page }) => {

  await page.route("**/api/dogs/random", route => route.abort());

  await page.goto("http://localhost:5173");

  const error = page.locator("text=/error/i");

  await expect(error).toBeVisible();

});