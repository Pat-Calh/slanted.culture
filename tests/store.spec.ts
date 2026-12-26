import { test, expect } from "@playwright/test";
test("discover the brand, shop gear, and complete a local demo", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("requestfailed", (r) => {
    if (r.failure()?.errorText?.includes("CONNECTION_REFUSED"))
      errors.push(r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const fits = async () => {
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(page.viewportSize()!.width);
  };
  await page.goto("/", { waitUntil: "networkidle" });
  await fits();
  await page.screenshot({ path: info.outputPath("home.jpg"), quality: 80 });
  await page.getByLabel("Next image").click();
  await expect(
    page.getByText(/Drift session/i, { exact: false }).first(),
  ).toBeVisible();
  if (page.viewportSize()!.width < 800) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.locator("nav").getByText("Shop").click();
  } else await page.getByText("Shop the drop").click();
  await expect(page.locator(".cards a")).toHaveCount(11);
  await fits();
  await page.screenshot({ path: info.outputPath("shop.jpg"), quality: 75 });
  await page.getByRole("link", { name: "Moto", exact: true }).click();
  await expect(page.locator(".cards a")).toHaveCount(3);
  await page.getByText("Ignition tag", { exact: true }).click();
  await page.getByLabel("Enlarge artwork").click();
  await page.getByLabel("Close preview").click();
  await fits();
  await page.getByText(/Add to bag/).click();
  const bag = page.getByRole("dialog", { name: "Shopping bag" });
  await bag.getByLabel("Increase").click();
  await expect(bag).toContainText("$24");
  await page.reload({ waitUntil: "networkidle" });
  await page.getByText("Bag (2)").click();
  await bag.getByLabel("Decrease").click();
  await bag.getByLabel("Close bag").click();
  await page.goto("/shop/?print=1");
  await page.locator("select").selectOption("1");
  await page.getByText(/Add to bag/).click();
  await expect(bag).toContainText("$67");
  await bag.getByText("Demo checkout").click();
  await bag.getByText("Confirm demo order").click();
  await expect(bag).toContainText("No payment");
  await bag.getByLabel("Close bag").click();
  await expect(page.getByText("Bag (0)")).toBeVisible();
  for (const path of ["/about/", "/faq/", "/events/", "/scene/"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await fits();
    if (await page.locator("summary").count())
      await page.locator("summary").first().click();
  }
  await page.getByText(/Share your build/).click();
  await page.getByLabel("Name", { exact: true }).fill("Test Driver");
  await page.locator("main input[type=email]").fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Demo car submission");
  await page.getByText(/Submit demo/).click();
  await expect(page).toHaveURL(/thank-you/);
  await page.getByLabel("Email for newsletter").fill("test@example.com");
  await page.getByRole("button", { name: /Join/i }).click();
  await expect(page.getByText(/No email saved/)).toBeVisible();
  expect(errors).toEqual([]);
});
