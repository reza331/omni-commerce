import { test, expect } from '@playwright/test'

test('should load the homepage successfully', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveURL('/')

    await expect(page.locator('body')).toBeVisible()
})