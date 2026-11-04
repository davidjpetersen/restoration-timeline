import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { findSmallTargets } from './helpers'

const STORYBOOK = 'http://localhost:6006'

type IndexJson = {
  entries: Record<string, { id: string; type: string; title: string; name: string }>
}

test('every story passes axe (WCAG 2.1 AA) and the 44px hit-area audit', async ({
  page,
  request,
}) => {
  const index = (await (await request.get(`${STORYBOOK}/index.json`)).json()) as IndexJson
  const stories = Object.values(index.entries).filter((e) => e.type === 'story')
  expect(stories.length).toBeGreaterThan(0)

  const failures: string[] = []
  for (const s of stories) {
    await page.goto(`${STORYBOOK}/iframe.html?id=${s.id}&viewMode=story`)
    await page.locator('#storybook-root > *').first().waitFor()
    await page.waitForTimeout(250)

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .include('#storybook-root')
      .analyze()
    for (const v of axe.violations)
      for (const n of v.nodes)
        failures.push(
          `${s.title}/${s.name}: axe ${v.id} on ${n.target.join(' ')} ${JSON.stringify(n.any[0]?.data ?? {}).slice(0, 200)}`,
        )

    for (const small of await findSmallTargets(page))
      failures.push(`${s.title}/${s.name}: ${small}`)
  }
  expect(failures, failures.join('\n')).toEqual([])
})
