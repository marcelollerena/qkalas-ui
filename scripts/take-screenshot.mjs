import puppeteer from 'puppeteer-core'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const URL = process.argv[2] || 'http://localhost:3000/__seed-light.html'
const OUT = process.argv[3] || 'product/sections/pagina-principal/pagina-principal.png'
const WIDTH = Number(process.argv[4] || 1440)

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--hide-scrollbars'],
  defaultViewport: { width: WIDTH, height: 900, deviceScaleFactor: 1 },
})

try {
  const page = await browser.newPage()
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }])
  await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60_000 })
  await new Promise((r) => setTimeout(r, 2_000))

  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready
  })
  await new Promise((r) => setTimeout(r, 500))

  await page.screenshot({ path: OUT, fullPage: true, type: 'png' })

  const dims = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
  }))
  console.log(`Captured ${OUT} at ${dims.width}x${dims.height}`)
} finally {
  await browser.close()
}
