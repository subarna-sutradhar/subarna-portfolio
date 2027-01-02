import { chromium } from 'playwright'

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
})
const baseUrl = process.env.QA_URL ?? 'http://127.0.0.1:5174/'
const page = await browser.newPage({ colorScheme: 'dark', viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 })
const consoleErrors = []
const failedRequests = []
const notFoundResponses = []
page.on('console', message => {
  if (message.type() === 'error') consoleErrors.push(message.text())
})
page.on('pageerror', error => consoleErrors.push(error.message))
page.on('requestfailed', request => failedRequests.push(`${request.method()} ${request.url()} — ${request.failure()?.errorText ?? 'failed'}`))
page.on('response', response => {
  if (response.status() === 404) notFoundResponses.push(`${response.status()} ${response.url()}`)
})

await page.goto(baseUrl, { waitUntil: 'networkidle' })
await page.screenshot({ path: 'qa-desktop.png', fullPage: true })

const initialTitle = await page.locator('h1').innerText()
await page.getByRole('button', { name: /Use light theme/i }).click()
const lightTheme = await page.evaluate(() => document.documentElement.dataset.theme)
await page.waitForTimeout(600)
await page.screenshot({ path: 'qa-light.png' })
await page.getByRole('tab').first().click()
await page.locator('.project-feature').scrollIntoViewIfNeeded()
await page.screenshot({ path: 'qa-light-work.png' })
await page.getByRole('button', { name: /Use dark theme/i }).click()
const darkTheme = await page.evaluate(() => document.documentElement.dataset.theme)

const projectTabs = page.getByRole('tab')
const projectCount = await projectTabs.count()
await page.locator('#project-tab-4').click()
const scribeVisible = await page.getByText('A more natural way to ask a document a question.').isVisible()
const projectCaptions = ['Natural-language query', 'Reporting logic', 'Workflow modernisation', 'Software asset management', 'Pricing & Shipping', 'Document assistant', 'Refund investigation']
const projectVisuals = []
for (let index = 0; index < projectCount; index += 1) {
  await projectTabs.nth(index).click()
  projectVisuals.push({ index, caption: projectCaptions[index], visible: await page.locator('.project-feature').getByText(projectCaptions[index], { exact: true }).isVisible() })
}

await page.setViewportSize({ width: 390, height: 844 })
await page.reload({ waitUntil: 'networkidle' })
await page.screenshot({ path: 'qa-mobile-top.png' })
await page.screenshot({ path: 'qa-mobile.png', fullPage: true })
const menuButton = page.getByRole('button', { name: 'Open menu' })
await menuButton.click()
const menuVisible = await page.getByRole('navigation', { name: 'Primary navigation' }).evaluate(element => getComputedStyle(element).display !== 'none')
await page.getByRole('button', { name: 'Close menu' }).click()

await page.emulateMedia({ reducedMotion: 'reduce' })
await page.reload({ waitUntil: 'networkidle' })
const animationDuration = await page.locator('.hero-console').evaluate(element => getComputedStyle(element).animationDuration)

console.log(JSON.stringify({
  initialTitle,
  lightTheme,
  darkTheme,
  projectCount,
  projectVisuals,
  scribeVisible,
  menuVisible,
  reducedMotionAnimationDuration: animationDuration,
  consoleErrors,
  failedRequests,
  notFoundResponses,
}, null, 2))

await browser.close()
