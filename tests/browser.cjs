const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const root = (process.env.DEMO_ROOT || 'http://127.0.0.1:8080/').replace(/\/?$/, '/')

async function main() {
  const browser = await chromium.launch({ channel:'chrome' })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:900} })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const go = async url => {
      const res = await page.goto(root+url, {waitUntil:'domcontentloaded'})
      if (res) assert.equal(res.status(), 200, url)
      else assert.equal(page.url(), new URL(url,root).href)
    }
    await go('#setup')
    await page.getByText('要不要读研',{exact:true}).first().click()
    const measure = async years => {
      await page.click('[data-k="gradYears"] [data-v="'+years+'"]')
      await page.waitForTimeout(180)
      return page.locator('#degreeTable tr').evaluateAll(rows => rows.map(row=>[...row.cells].map(c=>c.innerText.trim())))
    }
    const a = await measure(2), b = await measure(3)
    const master = values => values.find(row=>row.some(s=>s.includes('硕士')))
    assert.notDeepEqual(a,b)
    assert(master(a) && master(b))
    await page.click('[data-k="chartMode"] [data-v="liquid"]')
    const liquid = await page.innerHTML('#lineChart')
    await page.click('[data-k="chartMode"] [data-v="net"]')
    assert.notEqual(await page.innerHTML('#lineChart'),liquid)
    assert.deepEqual(await measure(2),a)
    assert(!/NaN|Infinity/.test(await page.innerText('#yearTable')))
    console.log('通过 · 两年、三年、还原及曲线口径切换', master(a),master(b))
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
