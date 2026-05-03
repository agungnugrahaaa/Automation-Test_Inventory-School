import test, { expect } from "@playwright/test";
// import { test } from "../resources/helper/exer-each.spec";

test.describe("TESTCASE", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://automationexercise.com/");

    const header = page.getByRole("heading", { name: "Features Items" });
    const home = page.getByRole("link", { name: /Home/ });
    const color = await page.$eval(
      ".container .row .shop-menu ul li:first-child a",
      (el) => getComputedStyle(el).color
    );

    await expect(header).toBeVisible();
    await expect(home).toBeVisible();
    expect(color).toBe("rgb(255, 165, 0)");
  });

  test("Verify Test Cases Page", async ({ page }) => {
    const navTc = page.getByRole("link", { name: "Test Cases", exact: true });
    const header = page.getByRole("heading", {
      name: "Test Cases",
      exact: true,
    });
    const color = page.locator(
      ".container .row .shop-menu ul li:nth-child(5) a"
    );

    await expect(navTc).toBeVisible();
    await navTc.click();
    await expect(header).toBeVisible();
    await expect(color).toHaveCSS("color", "rgb(255, 165, 0)");
  });

  test("Verify All Products and product detail page", async ({ page }) => {
    const navProd = page.getByRole("link", { name: "Products" });
    const header = page.getByRole("heading", { name: "All Products" });
    const viewProd = page.getByRole("link", { name: "View Product" }).first();
    const prodName = page.getByRole("heading", { name: "Blue Top" });
    const priceProd = page.getByText("Rs. 500");
    const availability = page.getByText("Availability:\n In Stock");

    await expect(navProd).toBeVisible();
    await navProd.click();
    await expect(header).toBeVisible();
    await expect(
      page.locator(".container .row .shop-menu ul li:nth-child(2) a")
    ).toHaveCSS("color", "rgb(255, 165, 0)");
    await viewProd.click();
    await expect(prodName).toBeVisible();
    await expect(priceProd).toBeVisible();
    await expect(availability).toBeVisible();
  });

  test("Search Product", async ({ page }) => {
    const navProd = page.getByRole("link", { name: "Products" });
    const header = page.getByRole("heading", { name: "All Products" });
    const fieldSearch = page.locator("#search_product");
    const btnSearch = page.locator("#submit_search");
    const prodName = page.locator(".productinfo p");

    const data: string = "Premium Polo T-Shirts";

    await expect(navProd).toBeVisible();
    await navProd.click();
    await expect(header).toBeVisible();
    await expect(
      page.locator(".container .row .shop-menu ul li:nth-child(2) a")
    ).toHaveCSS("color", "rgb(255, 165, 0)");
    await expect(fieldSearch).toBeVisible();
    await expect(btnSearch).toBeVisible();
    await fieldSearch.fill(data);
    await btnSearch.click();

    await expect(prodName).toHaveText(data);
  });

  test("Add Products in Cart", async ({ page }) => {
    const navProd = page.getByRole("link", { name: "Products" });
    const header = page.getByRole("heading", { name: "All Products" });
    const product = page.locator(".btn.btn-default.add-to-cart");
    const continueShop = page.getByRole("button", {
      name: "Continue Shopping",
    });
    const viewCart = page.getByRole("link", { name: "View Cart" });

    await expect(navProd).toBeVisible();
    await navProd.click();
    await expect(header).toBeVisible();

    await page.hover('a[data-product-id="1"]');
    await product.first().click();
    await page.waitForSelector(".modal-title", { state: "visible" });
    await expect(continueShop).toBeVisible();
    await continueShop.click();

    await page.hover('a[data-product-id="2"]');
    await page
      .locator(
        "div:nth-child(4) > .product-image-wrapper > .single-products > .productinfo > .btn"
      )
      .click();
    await page.waitForSelector(".modal-title", { state: "visible" });
    await expect(viewCart).toBeVisible();
    await viewCart.click();

    await expect(page.getByRole("link", { name: "Blue Top" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Men Tshirt" })).toBeVisible();
  });

  test("Verify Product quantity in Cart", async ({ page }) => {
    const viewProd = page.locator('a[href="/product_details/1"]');
    const prodTitle = page.getByRole("heading", { name: "Blue Top" });
    const addCart = page.getByRole("button", { name: /Add to cart/ });

    await expect(viewProd).toBeVisible();
    await viewProd.click();
    await expect(prodTitle).toBeVisible();
  });
});
