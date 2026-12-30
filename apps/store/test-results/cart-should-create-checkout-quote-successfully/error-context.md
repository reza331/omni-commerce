# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> should create checkout quote successfully
- Location: src\shared\tests\e2e\cart.spec.ts:76:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - navigation [ref=e3]:
      - link "Omni Commerce" [ref=e4] [cursor=pointer]:
        - /url: ""
      - generic [ref=e5]:
        - generic [ref=e6] [cursor=pointer]:
          - checkbox
        - link "1" [ref=e11] [cursor=pointer]:
          - /url: cart
        - generic [ref=e17]:
          - generic [ref=e18]:
            - button "CU" [ref=e19] [cursor=pointer]
            - text: customer@alpha.test
          - button "Logout" [ref=e20] [cursor=pointer]
  - region "Notifications alt+T"
  - main [ref=e21]:
    - generic [ref=e23]:
      - textbox "Search product ..." [ref=e26]
      - button [ref=e28] [cursor=pointer]
      - button [ref=e32] [cursor=pointer]
      - button [ref=e35] [cursor=pointer]
    - generic [ref=e41]:
      - link "Noise Cancelling Headphones 1 $100,123 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e43] [cursor=pointer]:
        - /url: products/p1
        - generic [ref=e46]:
          - heading "Noise Cancelling Headphones 1" [level=2] [ref=e47]
          - generic [ref=e48]: $100,123
          - generic [ref=e50]:
            - generic "1 star" [ref=e51]
            - generic "2 star" [ref=e52]
            - generic "3 star" [ref=e53]
            - generic "4 star" [ref=e54]
            - generic "5 star" [ref=e55]
        - button "Add To Cart" [ref=e57]
      - link "Mechanical Keyboard 3 $100,369 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e60] [cursor=pointer]:
        - /url: products/p3
        - generic [ref=e63]:
          - heading "Mechanical Keyboard 3" [level=2] [ref=e64]
          - generic [ref=e65]: $100,369
          - generic [ref=e67]:
            - generic "1 star" [ref=e68]
            - generic "2 star" [ref=e69]
            - generic "3 star" [ref=e70]
            - generic "4 star" [ref=e71]
            - generic "5 star" [ref=e72]
        - button "Add To Cart" [ref=e74]
      - link "Espresso Machine 5 $100,615 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e77] [cursor=pointer]:
        - /url: products/p5
        - generic [ref=e80]:
          - heading "Espresso Machine 5" [level=2] [ref=e81]
          - generic [ref=e82]: $100,615
          - generic [ref=e84]:
            - generic "1 star" [ref=e85]
            - generic "2 star" [ref=e86]
            - generic "3 star" [ref=e87]
            - generic "4 star" [ref=e88]
            - generic "5 star" [ref=e89]
        - button "Add To Cart" [ref=e91]
      - link "Noise Cancelling Headphones 7 $100,861 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e94] [cursor=pointer]:
        - /url: products/p7
        - generic [ref=e97]:
          - heading "Noise Cancelling Headphones 7" [level=2] [ref=e98]
          - generic [ref=e99]: $100,861
          - generic [ref=e101]:
            - generic "1 star" [ref=e102]
            - generic "2 star" [ref=e103]
            - generic "3 star" [ref=e104]
            - generic "4 star" [ref=e105]
            - generic "5 star" [ref=e106]
        - button "Add To Cart" [ref=e108]
      - link "Mechanical Keyboard 9 $101,107 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e111] [cursor=pointer]:
        - /url: products/p9
        - generic [ref=e114]:
          - heading "Mechanical Keyboard 9" [level=2] [ref=e115]
          - generic [ref=e116]: $101,107
          - generic [ref=e118]:
            - generic "1 star" [ref=e119]
            - generic "2 star" [ref=e120]
            - generic "3 star" [ref=e121]
            - generic "4 star" [ref=e122]
            - generic "5 star" [ref=e123]
        - button "Add To Cart" [ref=e125]
      - link "Espresso Machine 11 $101,353 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e128] [cursor=pointer]:
        - /url: products/p11
        - generic [ref=e131]:
          - heading "Espresso Machine 11" [level=2] [ref=e132]
          - generic [ref=e133]: $101,353
          - generic [ref=e135]:
            - generic "1 star" [ref=e136]
            - generic "2 star" [ref=e137]
            - generic "3 star" [ref=e138]
            - generic "4 star" [ref=e139]
            - generic "5 star" [ref=e140]
        - button "Add To Cart" [ref=e142]
      - link "Noise Cancelling Headphones 13 $101,599 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e145] [cursor=pointer]:
        - /url: products/p13
        - generic [ref=e148]:
          - heading "Noise Cancelling Headphones 13" [level=2] [ref=e149]
          - generic [ref=e150]: $101,599
          - generic [ref=e152]:
            - generic "1 star" [ref=e153]
            - generic "2 star" [ref=e154]
            - generic "3 star" [ref=e155]
            - generic "4 star" [ref=e156]
            - generic "5 star" [ref=e157]
        - button "Add To Cart" [ref=e159]
      - link "Mechanical Keyboard 15 $101,845 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e162] [cursor=pointer]:
        - /url: products/p15
        - generic [ref=e165]:
          - heading "Mechanical Keyboard 15" [level=2] [ref=e166]
          - generic [ref=e167]: $101,845
          - generic [ref=e169]:
            - generic "1 star" [ref=e170]
            - generic "2 star" [ref=e171]
            - generic "3 star" [ref=e172]
            - generic "4 star" [ref=e173]
            - generic "5 star" [ref=e174]
        - button "Add To Cart" [ref=e176]
      - link "Espresso Machine 17 $102,091 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e179] [cursor=pointer]:
        - /url: products/p17
        - generic [ref=e182]:
          - heading "Espresso Machine 17" [level=2] [ref=e183]
          - generic [ref=e184]: $102,091
          - generic [ref=e186]:
            - generic "1 star" [ref=e187]
            - generic "2 star" [ref=e188]
            - generic "3 star" [ref=e189]
            - generic "4 star" [ref=e190]
            - generic "5 star" [ref=e191]
        - button "Add To Cart" [ref=e193]
      - link "Noise Cancelling Headphones 19 $102,337 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e196] [cursor=pointer]:
        - /url: products/p19
        - generic [ref=e199]:
          - heading "Noise Cancelling Headphones 19" [level=2] [ref=e200]
          - generic [ref=e201]: $102,337
          - generic [ref=e203]:
            - generic "1 star" [ref=e204]
            - generic "2 star" [ref=e205]
            - generic "3 star" [ref=e206]
            - generic "4 star" [ref=e207]
            - generic "5 star" [ref=e208]
        - button "Add To Cart" [ref=e210]
      - link "Mechanical Keyboard 21 $102,583 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e213] [cursor=pointer]:
        - /url: products/p21
        - generic [ref=e216]:
          - heading "Mechanical Keyboard 21" [level=2] [ref=e217]
          - generic [ref=e218]: $102,583
          - generic [ref=e220]:
            - generic "1 star" [ref=e221]
            - generic "2 star" [ref=e222]
            - generic "3 star" [ref=e223]
            - generic "4 star" [ref=e224]
            - generic "5 star" [ref=e225]
        - button "Add To Cart" [ref=e227]
      - link "Espresso Machine 23 $102,829 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e230] [cursor=pointer]:
        - /url: products/p23
        - generic [ref=e233]:
          - heading "Espresso Machine 23" [level=2] [ref=e234]
          - generic [ref=e235]: $102,829
          - generic [ref=e237]:
            - generic "1 star" [ref=e238]
            - generic "2 star" [ref=e239]
            - generic "3 star" [ref=e240]
            - generic "4 star" [ref=e241]
            - generic "5 star" [ref=e242]
        - button "Add To Cart" [ref=e244]
      - link "Noise Cancelling Headphones 25 $103,075 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e247] [cursor=pointer]:
        - /url: products/p25
        - generic [ref=e250]:
          - heading "Noise Cancelling Headphones 25" [level=2] [ref=e251]
          - generic [ref=e252]: $103,075
          - generic [ref=e254]:
            - generic "1 star" [ref=e255]
            - generic "2 star" [ref=e256]
            - generic "3 star" [ref=e257]
            - generic "4 star" [ref=e258]
            - generic "5 star" [ref=e259]
        - button "Add To Cart" [ref=e261]
      - link "Mechanical Keyboard 27 $103,321 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e264] [cursor=pointer]:
        - /url: products/p27
        - generic [ref=e267]:
          - heading "Mechanical Keyboard 27" [level=2] [ref=e268]
          - generic [ref=e269]: $103,321
          - generic [ref=e271]:
            - generic "1 star" [ref=e272]
            - generic "2 star" [ref=e273]
            - generic "3 star" [ref=e274]
            - generic "4 star" [ref=e275]
            - generic "5 star" [ref=e276]
        - button "Add To Cart" [ref=e278]
      - link "Espresso Machine 29 $103,567 1 star 2 star 3 star 4 star 5 star Add To Cart" [ref=e281] [cursor=pointer]:
        - /url: products/p29
        - generic [ref=e284]:
          - heading "Espresso Machine 29" [level=2] [ref=e285]
          - generic [ref=e286]: $103,567
          - generic [ref=e288]:
            - generic "1 star" [ref=e289]
            - generic "2 star" [ref=e290]
            - generic "3 star" [ref=e291]
            - generic "4 star" [ref=e292]
            - generic "5 star" [ref=e293]
        - button "Add To Cart" [ref=e295]
  - generic [ref=e299]:
    - generic [ref=e300]: Drag to move the badge to another corner. To move it with a keyboard, open Preferences and choose Position.
    - button "Open Next.js Dev Tools" [ref=e303]
  - alert [ref=e307]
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
      |                             ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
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