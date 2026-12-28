import { expect, test } from "@playwright/test";

const whatsappUrl = "https://wa.me/555397107655";

test.describe("institutional website", () => {
  test("presents professional discovery content", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toHaveText("Dra. Jordana de Paula");
    await expect(page.getByText("cirurgiã-dentista", { exact: false })).toBeVisible();
    await expect(page.locator(".hero-image")).toHaveAttribute(
      "alt",
      "Dra. Jordana de Paula sorrindo em retrato profissional",
    );
    await expect(page.locator("#sobre").getByText("CRO RS 33647")).toBeVisible();
    await expect(page.getByRole("link", { name: "Agendar Consulta" })).toHaveAttribute(
      "href",
      whatsappUrl,
    );
  });

  test("keeps WhatsApp links consistent", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("link", { name: "Agendar Consulta" })).toHaveAttribute(
      "href",
      whatsappUrl,
    );
    await expect(page.getByRole("link", { name: "Chamar no WhatsApp" })).toHaveAttribute(
      "href",
      whatsappUrl,
    );
    await expect(page.getByRole("link", { name: "WhatsApp", exact: true })).toHaveAttribute(
      "href",
      whatsappUrl,
    );

    await page.getByRole("button", { name: "Saiba Mais" }).first().click();
    await expect(page.getByRole("link", { name: "Agendar", exact: true })).toHaveAttribute(
      "href",
      whatsappUrl,
    );
  });

  test("groups treatments and opens modal details", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Cirurgia oral", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Tratamentos gerais", exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Implantes" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ortodontia" })).toBeVisible();

    await page.getByRole("button", { name: "Saiba Mais" }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("link", { name: "Agendar", exact: true })).toBeVisible();
  });

  test("supports section navigation and privacy route", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Avaliações" }).click();
    await expect(page.locator("#avaliacoes")).toBeInViewport();

    await expect(page.getByRole("contentinfo").getByText("CRO RS 33647")).toBeVisible();
    await page.getByRole("link", { name: "Política de Privacidade" }).click();

    await expect(page).toHaveURL(/\/privacidade$/);
    await expect(page.getByRole("heading", { name: "Política de Privacidade" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Voltar ao site" })).toBeVisible();
  });

  test("shows trust content with carousel controls and differentiators", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Avaliações" }).click();
    await expect(page.locator("#avaliacoes")).toBeInViewport();

    const activeReview = page.locator(".review-card");
    await expect(activeReview).toContainText("Maria Silva");
    await page.getByRole("button", { name: "Próxima avaliação" }).click();
    await expect(activeReview).toContainText("João Pedro");
    await page.getByLabel("Carrossel de avaliações").focus();
    await page.keyboard.press("ArrowRight");
    await expect(activeReview).toContainText("Fernanda Costa");

    await expect(page.locator(".differential-card")).toHaveCount(4);
    await expect(page.getByRole("heading", { name: "Atendimento humanizado" })).toBeVisible();
  });

  test("keeps mobile navigation reachable", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.getByRole("button", { name: "Tratamentos" })).toBeVisible();
    await page.getByRole("button", { name: "Tratamentos" }).click();
    await expect(page.locator("#tratamentos")).toBeInViewport();
  });
});
