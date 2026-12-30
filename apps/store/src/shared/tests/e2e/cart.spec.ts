
import { test, expect, Page } from '@playwright/test'

async function login(page: Page) {
    await page.goto('/login')

    const emailInput = page.locator('input[name="email"]')
    await emailInput.clear()
    await emailInput.fill('customer@alpha.test')

    const passwordInput = page.locator('input[name="password"]')
    await passwordInput.clear()
    await passwordInput.fill('Password123!')

    const loginRequest = page.waitForResponse(response =>
        response.url().includes('/auth/login') &&
        response.request().method() === 'POST'
    )

    await page.getByRole('button', { name: 'Login' }).click()

    const loginResponse = await loginRequest
    expect(loginResponse.status()).toBe(200)

    await expect(page).toHaveURL('/')
}

async function addFirstProductToCart(page: Page) {
    const productCard = page.locator('a[href^="/products/"]').first()

    await expect(productCard).toBeVisible()

    const productName = await productCard.locator('h2').innerText()

    const addButton = productCard.getByRole('button', {
        name: 'Add To Cart'
    })

    await expect(addButton).toBeEnabled()

    const addRequest = page.waitForResponse(response =>
        response.url().includes('/proxy/cart/items') &&
        response.request().method() === 'POST'
    )

    await addButton.click()

    const addResponse = await addRequest
    expect(addResponse.ok()).toBeTruthy()

    // Wait until the cart mutation has settled.
    await expect(addButton).toBeEnabled()

    return productName
}

test('should add product to cart', async ({ page }) => {
    await login(page)

    const productName = await addFirstProductToCart(page)

    await page.goto('/cart')

    const purchaseButton = page.getByRole('button', {
        name: 'Purchase'
    })

    // Wait until cart data is loaded and Purchase is enabled.
    await expect(purchaseButton).toBeEnabled()

    await expect(
        page.getByRole('link', { name: productName })
    ).toBeVisible()
})

test('should create checkout quote successfully', async ({ page }) => {
    await login(page)

    await addFirstProductToCart(page)

    await page.goto('/cart')

    const purchaseButton = page.getByRole('button', {
        name: 'Purchase'
    })

    await expect(purchaseButton).toBeEnabled()
    await purchaseButton.click()

    const modal = page.getByRole('dialog')

    await expect(modal).toBeVisible()

    await modal.getByRole('button', {
        name: 'Continue purchasing'
    }).click()

    await expect(page).toHaveURL('/checkout')

    await expect(
        page.getByRole('button', { name: 'Create Order' })
    ).toBeVisible()

    await expect(
        page.getByRole('main').getByText('Total price')
    ).toBeVisible()

    const orderRequest = page.waitForResponse(response =>
        response.url().includes('/proxy/orders') &&
        response.request().method() === 'POST'
    )

    page.on('framenavigated', frame => {
        if (frame === page.mainFrame()) {
            console.log('Navigation:', frame.url())
        }
    })

    page.on('response', response => {
        if (
            response.url().includes('/proxy/auth/me') ||
            response.url().includes('/proxy/orders')
        ) {
            console.log(
                'API:',
                response.request().method(),
                response.url(),
                response.status()
            )
        }
    })

    await page.getByRole('button', {
        name: 'Create Order'
    }).click()

    const orderResponse = await orderRequest

    console.log('Order status:', orderResponse.status())
    expect(orderResponse.ok()).toBeTruthy()

    await expect(page).toHaveURL(/\/checkout\/[^/]+\/payment/)

    await expect(
        page.getByRole('heading', { name: 'Payment' })
    ).toBeVisible()
})


