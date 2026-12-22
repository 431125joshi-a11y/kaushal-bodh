import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const output = await mkdtemp(join(tmpdir(), 'plantlens-'))
console.log('Screenshots and tags saved in', output)
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.setDefaultTimeout(4500)
const shot = async (name) => {
  await page.waitForTimeout(300)
  await page.screenshot({ path: join(output, name + '.png'), fullPage: true })
}
const base = process.env.PLANT_URL || 'http://localhost:5173/'
async function tag(name) {
  await page.click('#qr')
  await page.waitForSelector('.qr-card canvas')
  const code = await page.locator('.qr-card canvas').boundingBox()
  const card = await page.locator('.qr-card').boundingBox()
  assert(
    code.x >= card.x && code.x + code.width <= card.x + card.width,
    'QR code must fit inside its card',
  )
  const href = await page.locator('.address').getAttribute('href')
  const saved = page.waitForEvent('download')
  await page.click('#download')
  await (await saved).saveAs(join(output, name + '.png'))
  if (name === 'golden-pothos') {
    await page.emulateMedia({ media: 'print' })
    await shot('print')
    await page.emulateMedia({ media: 'screen' })
  }
  await page.click('.dismiss')
  return href
}
try {
  await page.goto(base, { waitUntil: 'networkidle' })
  assert.equal(await page.title(), 'Kaushal Bodh')
  await shot('home')
  await page.click('#play')
  await page.waitForSelector('#track[data-mode=running]')
  await page.keyboard.press('Escape')
  await page.waitForSelector('#track[data-mode=paused]')
  await page.click('#play')
  await page.waitForSelector('#track[data-mode=over]')
  await page.keyboard.press('Space')
  await page.waitForSelector('#track[data-mode=running]')
  await page.click('#play')
  await page.click('#sections a[href="#aim"]')
  await page.waitForURL('**/#aim')
  await page.click('#sections a[href="#how"]')
  await page.waitForURL('**/#how')
  await page.click('#sections a[href="#products"]')
  await page.waitForSelector('.turntable canvas:not([hidden])')
  for (const id of ['magsafe', 'magnets', 'bookmark']) {
    await page.click('#tab-' + id)
    assert.equal(await page.locator('#snap').isVisible(), id === 'magsafe')
    assert((await page.locator('.product-copy li').count()) > 5)
  }
  await page.click('#tab-magsafe')
  await page.click('#snap')
  assert.equal(await page.getAttribute('#snap', 'aria-pressed'), 'true')
  await page.goto(new URL('?plant=spinach#analysis', base).href, {
    waitUntil: 'networkidle',
  })
  assert(Math.abs((await page.locator('#analysis').boundingBox()).y) < 6)
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.click('.home-actions a')
  await page.waitForURL('**/#library')
  assert.equal(await page.locator('.specimen-link').count(), 4)
  await page.click('.specimen-link[href="?plant=golden-pothos"]')
  await page.waitForSelector('#edit')
  await shot('overview')
  assert.equal(await page.innerText('#mode'), '3D View')
  const canvas = page.locator('.stage canvas')
  const { x, y, width, height } = await canvas.boundingBox()
  const before = await page.locator('[data-part=soil]').getAttribute('style')
  await page.mouse.move(x + width * 0.4, y + height * 0.5)
  await page.mouse.down()
  await page.mouse.move(x + width * 0.65, y + height * 0.52, { steps: 5 })
  await page.mouse.up()
  await page.click('#in')
  await page.waitForTimeout(150)
  assert.notEqual(
    await page.locator('[data-part=soil]').getAttribute('style'),
    before,
  )
  await page.click('#reset')
  await page.waitForTimeout(200)
  await canvas.click({ position: { x: width * 0.45, y: height * 0.38 } })
  await page.waitForSelector('[data-part=veins] button')
  for (const part of ['midrib', 'tip', 'veins', 'blade', 'petiole']) {
    await page.click('[data-part=' + part + '] button')
    assert.equal(
      await page.locator('.part.selected').getAttribute('data-key'),
      part,
    )
  }
  await page.click('#whole')
  await page.click('#expand')
  await page.click('[data-part=soil] button')
  assert.equal(await page.innerText('#part-note strong'), 'Soil')
  await page.keyboard.press('Escape')
  await page.click('[data-tab=care]')
  await page.locator('summary').last().click()
  assert(await page.locator('details p').last().isVisible())
  await page.click('[data-tab=overview]')
  await tag('golden-pothos')
  await page.click('#edit')
  await page.fill('input[name=m0]', '27')
  await page.fill('input[name=m1]', '8')
  await page.click('form .primary')
  const shared = await tag('custom')
  assert.equal(new URL(shared).searchParams.get('readings'), '27,8,24,6.2')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(shared, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('.reading b').first().innerText(), '27%')
  assert.equal(await page.locator('.status').first().innerText(), 'Low')
  await page.click('[data-part=leaf] button')
  await page.click('[data-part=veins] button')
  await shot('leaf-mobile')
  await page.click('#whole')
  for (const id of ['heartleaf', 'peace-lily', 'spinach']) {
    await page.click('#library')
    await page.click('a[href="?plant=' + id + '"]')
    await page.waitForSelector('#edit')
    await shot('mobile-' + id)
    assert.equal(new URL(await tag(id)).searchParams.get('plant'), id)
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    )
  }
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind === 'webgl2' ? null : original.call(this, kind, ...args)
    }
  })
  await page.goto(new URL('?plant=golden-pothos', base).href, {
    waitUntil: 'networkidle',
  })
  assert.equal(await page.innerText('#mode'), 'Plant view')
  await shot('fallback')
  await page.click('[data-part=leaf] button')
  await page.waitForSelector('[data-part=midrib] button')
  assert.deepEqual(errors, [])
  console.log(
    'Passed homepage, game, sections, model, anatomy, care, readings, tag downloads, shared link, library, mobile and fallback checks.',
  )
} finally {
  await browser.close()
}
