// Produce an A4 sheet from the exact QR codes displayed by the running site.
import { chromium } from 'playwright'

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1240, height: 1754 },
    deviceScaleFactor: 2,
  })
  const tags = []
  const base = process.env.PLANT_URL || 'http://localhost:5173/'
  for (const id of ['golden-pothos', 'heartleaf', 'peace-lily', 'spinach']) {
    const url = new URL(base)
    url.searchParams.set('plant', id)
    await page.goto(url.href, { waitUntil: 'networkidle' })
    await page.click('#qr')
    await page.waitForFunction(
      () => document.querySelector('.qr-card canvas')?.width === 720,
    )
    const qr = await page
      .locator('.qr-card canvas')
      .evaluate((c) => c.toDataURL())
    const title = await page.innerText('h1')
    const latin = await page.innerText('.latin')
    tags.push(`<section>
      <img class="plant" src="./textures/${id}.webp">
      <div><b><img src="./mark.svg" width="37">Kaushal Bodh</b>
      <h1 style="font-size:${title.length > 18 ? 46 : 55}px">${title}</h1>
      <em>${latin}</em>
      <p>Scan to explore in 3D</p></div>
      <img class="qr" src="${qr}">
    </section>`)
  }
  await page.evaluate((html) => {
    document.body.innerHTML = html
  }, tags.join(''))
  await page.addStyleTag({
    content: `
    html,body{background:white;height:100%}
    body{display:grid;align-content:center;justify-items:center;gap:28px}
    section{display:grid;width:1080px;height:377px;grid-template-columns:320px 1fr 331px;align-items:center;border:2px dashed #9aaea0;border-radius:28px}
    b{display:flex;align-items:center;gap:8px;color:#19563c;font-size:26px;letter-spacing:-1px}
    h1{margin:22px 0 12px;max-width:380px;text-wrap:balance}
    em{font:italic 25px Georgia;color:#526057}
    p{font-size:24px;font-weight:600;color:#19563c;margin-top:36px}
    .qr{width:321px;height:321px;image-rendering:pixelated}
    .plant{width:335px;margin-left:-8px}
  `,
  })
  await page.evaluate(() =>
    Promise.all([
      document.fonts.ready,
      ...Array.from(document.images, (i) => i.decode()),
    ]),
  )
  await page.screenshot({ path: 'Kaushal-Bodh-tags.png' })
} finally {
  await browser.close()
}
