# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> should add product to cart
- Location: src\shared\tests\e2e\cart.spec.ts:57:1

# Error details

```
Error: page.waitForResponse: Target page, context or browser has been closed
```

# Test source

```ts
  1   | 
  2   | import { test, expect, Page } from '@playwright/test'
  3   | 
  4   | async function login(page: Page) {
  5   |     await page.goto('/login')
  6   | 
  7   |     const emailInput = page.locator('input[name="email"]')
  8   |     await emailInput.clear()
  9   |     await emailInput.fill('customer@alpha.test')
  10  | 
  11  |     const passwordInput = page.locator('input[name="password"]')
  12  |     await passwordInput.clear()
  13  |     await passwordInput.fill('Password123!')
  14  | 
  15  |     const loginRequest = page.waitForResponse(response =>
  16  |         response.url().includes('/auth/login') &&
  17  |         response.request().method() === 'POST'
  18  |     )
  19  | 
  20  |     await page.getByRole('button', { name: 'Login' }).click()
  21  | 
  22  |     const loginResponse = await loginRequest
  23  |     expect(loginResponse.status()).toBe(200)
  24  | 
  25  |     await expect(page).toHaveURL('/')
  26  | }
  27  | 
  28  | async function addFirstProductToCart(page: Page) {
  29  |     const productCard = page.locator('a[href^="/products/"]').first()
  30  | 
  31  |     await expect(productCard).toBeVisible()
  32  | 
  33  |     const productName = await productCard.locator('h2').innerText()
  34  | 
  35  |     const addButton = productCard.getByRole('button', {
  36  |         name: 'Add To Cart'
  37  |     })
  38  | 
  39  |     await expect(addButton).toBeEnabled()
  40  | 
> 41  |     const addRequest = page.waitForResponse(response =>
      |                             ^ Error: page.waitForResponse: Target page, context or browser has been closed
  42  |         response.url().includes('/proxy/cart/items') &&
  43  |         response.request().method() === 'POST'
  44  |     )
  45  | 
  46  |     await addButton.click()
  47  | 
  48  |     const addResponse = await addRequest
  49  |     expect(addResponse.ok()).toBeTruthy()
  50  | 
  51  |     // Wait until the cart mutation has settled.
  52  |     await expect(addButton).toBeEnabled()
  53  | 
  54  |     return productName
  55  | }
  56  | 
  57  | test('should add product to cart', async ({ page }) => {
  58  |     await login(page)
  59  | 
  60  |     const productName = await addFirstProductToCart(page)
  61  | 
  62  |     await page.goto('/cart')
  63  | 
  64  |     const purchaseButton = page.getByRole('button', {
  65  |         name: 'Purchase'
  66  |     })
  67  | 
  68  |     // Wait until cart data is loaded and Purchase is enabled.
  69  |     await expect(purchaseButton).toBeEnabled()
  70  | 
  71  |     await expect(
  72  |         page.getByRole('link', { name: productName })
  73  |     ).toBeVisible()
  74  | })
  75  | 
  76  | test('should create checkout quote successfully', async ({ page }) => {
  77  |     await login(page)
  78  | 
  79  |     await addFirstProductToCart(page)
  80  | 
  81  |     await page.goto('/cart')
  82  | 
  83  |     const purchaseButton = page.getByRole('button', {
  84  |         name: 'Purchase'
  85  |     })
  86  | 
  87  |     await expect(purchaseButton).toBeEnabled()
  88  |     await purchaseButton.click()
  89  | 
  90  |     const modal = page.getByRole('dialog')
  91  | 
  92  |     await expect(modal).toBeVisible()
  93  | 
  94  |     await modal.getByRole('button', {
  95  |         name: 'Continue purchasing'
  96  |     }).click()
  97  | 
  98  |     await expect(page).toHaveURL('/checkout')
  99  | 
  100 |     await expect(
  101 |         page.getByRole('button', { name: 'Create Order' })
  102 |     ).toBeVisible()
  103 | 
  104 |     await expect(
  105 |         page.getByRole('main').getByText('Total price')
  106 |     ).toBeVisible()
  107 | 
  108 |     const orderRequest = page.waitForResponse(response =>
  109 |         response.url().includes('/proxy/orders') &&
  110 |         response.request().method() === 'POST'
  111 |     )
  112 | 
  113 |     page.on('framenavigated', frame => {
  114 |         if (frame === page.mainFrame()) {
  115 |             console.log('Navigation:', frame.url())
  116 |         }
  117 |     })
  118 | 
  119 |     page.on('response', response => {
  120 |         if (
  121 |             response.url().includes('/proxy/auth/me') ||
  122 |             response.url().includes('/proxy/orders')
  123 |         ) {
  124 |             console.log(
  125 |                 'API:',
  126 |                 response.request().method(),
  127 |                 response.url(),
  128 |                 response.status()
  129 |             )
  130 |         }
  131 |     })
  132 | 
  133 |     await page.getByRole('button', {
  134 |         name: 'Create Order'
  135 |     }).click()
  136 | 
  137 |     const orderResponse = await orderRequest
  138 | 
  139 |     console.log('Order status:', orderResponse.status())
  140 |     expect(orderResponse.ok()).toBeTruthy()
  141 | 
```