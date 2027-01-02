import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import axe from 'axe-core'
import { chromium } from 'playwright'
import { preview } from 'vite'

const base = '/subarna-portfolio/'
const server = process.env.QA_URL ? null : await preview({
  base, preview: { host: '127.0.0.1', port: 0, open: false },
})
const url = process.env.QA_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port + base
const issues = []
const chrome = existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' }
const browser = await chromium.launch(chrome)

async function run() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 980 } })
  page.setDefaultTimeout(5500)
  page.on('pageerror', error => issues.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') issues.push(msg.text()) })
  page.on('response', response => { if (response.status() >= 400) issues.push(response.url()) })
  page.on('requestfailed', request => issues.push(request.url() + ' ' + request.failure()?.errorText))
  // Keep copy actions inside this test, without altering the system clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async value => { window.copied = value } } })
  })
  const button = name => page.getByRole('button', { name, exact: true })
  const click = name => button(name).click()
  const study = page.getByRole('dialog')
  const art = page.locator('canvas')
  const pixels = () => art.evaluate(el => el.toDataURL())
  const name = () => study.locator('h2').innerText()
  async function accessibility(label) {
    if (!await page.evaluate(() => !!window.axe)) await page.addScriptTag({ content: axe.source })
    const violations = await page.evaluate(async () => {
      const audit = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] },
      })
      return audit.violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])])
    })
    if (violations.length) issues.push([label, violations])
  }
  async function fits(label) {
    const overflow = await page.evaluate(() => {
      const elements = [document.documentElement, ...document.querySelectorAll('dialog, .wrap, .study')]
      return elements.filter(el => el.scrollWidth > el.clientWidth + 1)
        .map(el => [el.className || el.tagName, el.clientWidth, el.scrollWidth])
    })
    assert.deepEqual(overflow, [], label)
  }
  async function load(hash = '') {
    await page.goto(url + hash, { waitUntil: 'networkidle' })
    await page.locator('h1').waitFor()
    await page.evaluate(() => document.fonts.ready)
  }

  await load()
  assert.match(await page.title(), /Subarna Sutradhar/)
  assert.equal(await page.locator('h1').count(), 1)
  await page.waitForTimeout(600)
  const start = await pixels()
  await page.waitForTimeout(220)
  assert.ok(await pixels() !== start, 'Animated sculpture')
  await click('Pause animation')
  const paused = await pixels()
  await page.waitForTimeout(180)
  assert.ok(await pixels() === paused, 'Pause')
  await art.press('ArrowLeft')
  assert.ok(await pixels() !== paused, 'Keyboard rotation')
  const box = await art.boundingBox()
  const beforeDrag = await pixels()
  await page.mouse.move(box.x + 75, box.y + 50)
  await page.mouse.down()
  await page.mouse.move(box.x + 180, box.y + 80, { steps: 4 })
  await page.mouse.up()
  assert.ok(await pixels() !== beforeDrag, 'Pointer rotation')
  for (const figure of ['Orbit', 'Wave', 'Trefoil']) {
    await click('Next sculpture')
    assert.ok((await art.getAttribute('aria-label')).includes(figure))
  }
  await click('Previous sculpture')
  await click('Play animation')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await button('Play animation').waitFor()
  await page.reload({ waitUntil: 'networkidle' })
  const still = await pixels()
  await page.waitForTimeout(180)
  assert.ok(still === await pixels(), 'Reduced motion')
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  await accessibility('Light')
  await click('Use dark theme')
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark')
  await accessibility('Dark')
  await click('Use light theme')
  console.log('Motion, rotation, pause, reduced motion and theme persistence passed')

  const downloaded = page.waitForEvent('download')
  await page.locator('.hero a[download]').click()
  const download = await downloaded
  assert.ok((await readFile(await download.path())).equals(await readFile('public/assets/resume.pdf')), 'Resume PDF')
  await page.locator('.hero a[href="#work"]').click()
  await page.waitForURL('**/#work')
  assert.equal(await page.locator('.project-button, .project-row').count(), 7)
  await click('Personal')
  assert.equal(await page.locator('.project-button, .project-row').count(), 3)
  await click('Enterprise')
  assert.equal(await page.locator('.project-button, .project-row').count(), 4)
  await page.locator('.project-row').first().click()
  await page.keyboard.press('ArrowLeft')
  assert.equal(await name(), 'Software asset dashboard')
  await page.keyboard.press('Escape')
  await study.waitFor({ state: 'hidden' })
  await click('All')
  const opener = page.getByRole('button', { name: /ExceptionOS case study/i })
  await opener.click()
  await accessibility('Project')
  for (const step of ['Evidence', 'Recovery', 'Timeout']) {
    await click(step)
    const img = study.locator('img')
    await img.evaluate(el => el.decode())
    assert.equal(await img.evaluate(el => el.naturalWidth), 1440)
  }
  await click('Copy project link')
  assert.equal(await page.evaluate(() => window.copied), url + '#project/exceptionos')
  const titles = new Set()
  for (let i = 0; i < 7; i++) {
    titles.add(await name())
    assert.equal(await study.locator('.study-row').count(), 4)
    await page.keyboard.press('ArrowRight')
  }
  assert.equal(titles.size, 7)
  await click('Close project')
  await study.waitFor({ state: 'hidden' })
  assert.equal(await opener.evaluate(el => el === document.activeElement), true, 'Restore focus')
  await page.goForward()
  assert.equal(await name(), 'ExceptionOS')
  await page.goBack()
  await study.waitFor({ state: 'hidden' })
  await click('Copy email address')
  assert.equal(await page.evaluate(() => window.copied), 'subarna04work@gmail.com')
  console.log('Resume, filters, case studies, walkthrough, keyboard, history and copy actions passed')

  for (const [width, height] of [[320,710],[360,800],[390,844],[740,900],[768,1024],[1024,768],[1440,940],[1920,1080]]) {
    await page.setViewportSize({width, height})
    await page.locator('footer a[href="#top"]').last().click()
    await page.waitForURL('**/#top')
    await fits('Page at ' + width)
    if (width === 390 || width === 1440) {
      await page.screenshot({path: 'qa-home-' + width + '.png'})
      await page.screenshot({path: 'qa-full-' + width + '.png', fullPage: true})
    }
    if (width === 390) {
      await click('Open menu')
      await page.keyboard.press('Escape')
      assert.equal(await button('Open menu').getAttribute('aria-expanded'), 'false')
      await click('Open menu')
      await page.locator('nav a[href="#work"]').click()
      await page.waitForURL('**/#work')
      assert.ok(!await page.locator('nav').isVisible())
      await accessibility('Mobile')
    }
    await opener.click()
    await fits('Dialog at ' + width)
    await click('Close project')
    await study.waitFor({state:'hidden'})
  }
  const freshPage = await browser.newPage()
  await freshPage.goto(url + '#experience', { waitUntil: 'networkidle' })
  const top = await freshPage.locator('#experience').evaluate(el =>
    el.getBoundingClientRect().top - document.querySelector('header').offsetHeight)
  assert.ok(Math.abs(top) < 3, 'Direct navigation to experience')
  await freshPage.close()
  await load('#project-tab-4')
  assert.equal(await name(), 'Scribe')
  await click('Close project')
  await load('#project/exceptionos')
  await page.reload()
  assert.equal(await name(), 'ExceptionOS')
  await click('Close project')
  await study.waitFor({ state: 'hidden' })
  await page.waitForURL('**/#work')
  await page.waitForFunction(() => Math.abs(document.querySelector('#work').getBoundingClientRect().top - document.querySelector('header').offsetHeight) < 3)
  console.log('Eight responsive layouts, mobile navigation, direct links and legacy links passed')
  assert.deepEqual(issues, [])
  console.log('No browser errors, failed requests or automated WCAG A/AA findings in the tested views')
}

try {
  await run()
} finally {
  if (issues.length) console.error(JSON.stringify(issues, null, 2))
  await browser.close()
  if (server) await server.close()
}
