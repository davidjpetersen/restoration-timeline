import { expect, test } from '@playwright/test'

test('the app shell loads and navigates', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/timeline/)
  await expect(page.getByRole('heading', { name: 'Restoration Timeline' })).toBeVisible()
  await page.getByRole('link', { name: 'People' }).click()
  await expect(page).toHaveURL(/\/people/)
  await expect(page.getByRole('heading', { name: 'People' })).toBeVisible()
})

test('layout mode follows the viewport: full sidebar at >=1024px, icon rail below', async ({
  page,
}) => {
  await page.goto('/timeline')
  const nav = page.getByRole('navigation', { name: 'Primary' })
  const width = (await nav.boundingBox())?.width ?? 0
  const viewport = page.viewportSize()?.width ?? 0
  if (viewport >= 1024) {
    expect(width).toBeGreaterThan(150)
    await expect(nav.getByText('Sources', { exact: true })).toBeVisible()
  } else {
    expect(width).toBeLessThan(100)
    await expect(nav.getByText('Sources', { exact: true })).toBeHidden()
    // still reachable by name for assistive tech
    await expect(nav.getByRole('link', { name: 'Sources' })).toBeVisible()
  }
})

test('view state round-trips through the URL', async ({ page }) => {
  await page.goto('/timeline?level=year&lo=1829&hi=1830')
  await expect(page.getByTestId('level')).toHaveText('year')
  await expect(page.getByTestId('window')).toHaveText('1829–1830')
})

test('the web app manifest is installable', async ({ page, request }) => {
  await page.goto('/')
  const href = await page.locator('link[rel=manifest]').getAttribute('href')
  expect(href).toBeTruthy()
  const manifest = await (await request.get(href!)).json()
  expect(manifest.display).toBe('standalone')
  expect(manifest.name).toBe('Restoration Timeline')
  for (const icon of manifest.icons) {
    expect((await request.get('/' + icon.src)).ok()).toBe(true)
  }
  expect(manifest.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true)
})
