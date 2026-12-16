// Save the default camera views for browsers without hardware acceleration.
// Run with the Vite dev server on port 5173 and Chrome installed.
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 } })
await page.addInitScript(() => {
  const original = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (kind, opts) {
    return original.call(this, kind, { ...opts, preserveDrawingBuffer: true })
  }
})
for (const id of ['golden-pothos', 'heartleaf', 'peace-lily', 'spinach']) {
  await page.goto('http://localhost:5173/?plant=' + id, {
    waitUntil: 'networkidle',
  })
  await page.locator('#expand').click()
  for (const detail of [false, true]) {
    if (detail)
      await page
        .locator('.marker[data-part=leaf] button')
        .evaluate((el) => el.click())
    await page.waitForTimeout(500)
    const result = await page
      .locator('.stage canvas')
      .evaluate((canvas) => canvas.toDataURL('image/webp', 0.94).split(',')[1])
    await writeFile(
      'public/textures/' + id + (detail ? '-detail' : '') + '.webp',
      Buffer.from(result, 'base64'),
    )
  }
}
await browser.close()
