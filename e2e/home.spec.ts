import { test, expect } from '@playwright/test'

test('home page loads and shows correct content', async ({ page }) => {
  await page.goto('/')
  
  await expect(page).toHaveTitle(/React SaaS Boilerplate/)
  await expect(page.getByRole('heading', { name: /React \+ Vite \+ TypeScript Boilerplate/i })).toBeVisible()
  await expect(page.getByText(/Lightning-fast development/i)).toBeVisible()
})

test('navigation works correctly', async ({ page }) => {
  await page.goto('/')
  
  await page.getByRole('link', { name: /about/i }).click()
  await expect(page).toHaveURL('/about')
  await expect(page.getByRole('heading', { name: /about/i })).toBeVisible()
  
  await page.getByRole('link', { name: /home/i }).click()
  await expect(page).toHaveURL('/')
})

test('404 page shows for invalid routes', async ({ page }) => {
  await page.goto('/invalid-route')
  
  await expect(page.getByRole('heading', { name: /404.*not found/i })).toBeVisible()
  await expect(page.getByText(/doesn't exist/i)).toBeVisible()
})