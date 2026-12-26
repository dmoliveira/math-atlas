// Render the cover with the same local fonts, mark and illustration as the site.
import { chromium } from 'playwright'
import { createServer } from 'vite'
const server = await createServer({ server: { host: '127.0.0.1', port: 5195 } })
await server.listen()
let browser
try {
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1600, height: 520 } })
  await page.goto(server.resolvedUrls.local[0])
  await page.locator('main h1').waitFor()
  await page.evaluate(async () => {
    document.body.innerHTML = `
      <style>
        body { position:relative; width:1600px; height:520px; overflow:hidden; background:var(--bg) }
        .summit { width:790px; position:absolute; right:32px; top:-4px; mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent),linear-gradient(transparent,#000 5%,#000 95%,transparent);mask-composite:intersect }
        article { position:absolute; top:83px; left:93px; }
        .label { display:flex; align-items:center; gap:20px; font: 500 22px var(--mono); color:var(--green); letter-spacing:3px }
        .label img {width:60px}
        h1 { font:530 134px/1 var(--serif); letter-spacing:-6px; margin:40px 0 -2px -5px }
        em { color:var(--green); font:430 italic 54px/1.3 var(--serif); letter-spacing:-1.7px }
        .paths { display:flex; gap:22px; align-items:center; font:580 25px var(--sans); color:var(--ink); margin-top:38px }
        i { border-radius:100%; background:var(--accent); width:8px; height:8px }
      </style>
      <img class="summit" src="./art/summit.webp" alt="" />
      <article>
        <div class="label"><img src="./mark.svg" alt="" /> AN INTERACTIVE FIELD GUIDE </div>
        <h1>Math Atlas</h1>
        <em>Mathematics, from the ground up.</em>
        <div class="paths">Foundations<i></i>Computer science<i></i>Engineering</div>
      </article>`
    await Promise.all([...document.images].map((img) => img.decode()))
    await document.fonts.ready
  })
  await page.screenshot({ path: 'public/art/banner.png', animations: 'disabled' })
} finally {
  await browser?.close()
  await server.close()
}
