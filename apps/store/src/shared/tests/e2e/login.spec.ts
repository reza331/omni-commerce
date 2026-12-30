import { test, expect } from '@playwright/test'

test('should login successfully', async ({ page }) => {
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

    const response = await loginRequest

    console.log('Login status:', response.status())
    console.log('Login response:', await response.text())

    await expect(page).toHaveURL('/')

    await expect(page).not.toHaveURL('/login')
    
})