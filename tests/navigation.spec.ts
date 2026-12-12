import { expect, test } from '@playwright/test'

test('demo navigation, data and theme work without external requests', async ({ page, baseURL }) => {
  const externalRequests: string[] = []
  await page.route('**/*', route => {
    if (new URL(route.request().url()).origin === baseURL) return route.continue()
    externalRequests.push(route.request().url())
    return route.abort()
  })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/')
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', /connect-src 'none'/)
  await page.getByRole('link', { name: 'Abrir demostración' }).click()
  await expect(page.getByText('75 min')).toBeVisible()
  await page.getByRole('link', { name: 'Abrir calendario' }).click()
  await expect(page.getByText('Movilidad general')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Calendario' })).toBeVisible()
  await page.getByRole('link', { name: 'Actividades' }).click()
  await expect(page.getByText('Caminata suave')).toBeVisible()
  await expect(page.getByText('Movilidad general')).toHaveCount(0)
  await page.getByRole('link', { name: 'Rendimiento' }).click()
  await expect(page.getByText('14 km')).toBeVisible()
  await page.getByLabel('Tema de color').selectOption('oscuro')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'oscuro')
  expect(externalRequests).toEqual([])
  expect(errors).toEqual([])
})

test('mobile menu works and unknown routes provide a return link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/vista-previa')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  const menu = page.getByRole('dialog')
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: 'Calendario' }).click()
  await expect(menu).toBeHidden()
  await expect(page.getByRole('main')).toBeFocused()
  await page.goto('/#/vista-previa/desconocida')
  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(page.getByRole('link', { name: 'Abrir demostración' })).toBeVisible()
})
