import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 } })
  const link = new URL(process.env.PLANT_URL || 'http://localhost:5173/')
  link.searchParams.set('plant', 'spinach')
  await page.goto(link.href, { waitUntil: 'networkidle' })
  await mkdir('output/pdf', { recursive: true })
  await page.pdf({
    path: 'output/pdf/Spinach-analysis.pdf',
    preferCSSPageSize: true,
    printBackground: true,
  })
  await page.screenshot({ path: '/tmp/spinach-main.png' })
  await page.click('#qr')
  const saved = page.waitForEvent('download')
  await page.click('#download')
  await (await saved).saveAs('output/Spinach-tag.png')
  await page.click('.dismiss')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(500)
  await page.screenshot({ path: '/tmp/spinach-mobile.png', fullPage: true })
  await page.click('[data-part=stem] button')
  assert.equal(await page.innerText('#part-note strong'), 'Crown')
  await page.click('[data-part=leaf] button')
  await page.click('[data-part=tip] button')
  assert.match(await page.innerText('#part-note'), /apex/)
  await page.click('[data-tab=overview]')
  await page.click('#edit')
  await page.selectOption('select', '0')
  await page.fill('[name=m2]', '15')
  await page.click('form .primary')
  assert.match(await page.innerText('.conclusion'), /Prioritize soil moisture/)
  assert.match(await page.innerText('.comparisons'), /Water slowly/)
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.locator('.reading b').first().innerText(), 'Dry')
  await page.click('.analysis-link')
  assert.equal(await page.locator('.sheet').count(), 2)
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth === innerWidth,
    ),
  )
} finally {
  await browser.close()
}
