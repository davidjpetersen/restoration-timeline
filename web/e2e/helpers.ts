import type { Page } from '@playwright/test'

/**
 * Hit-area audit (design decision D4): every interactive element must offer a >= 44x44 target.
 * A target is its own box or the ::after expansion added by the `hit-44` utility, whichever is larger.
 * Returns a description of each offender. Opt out with data-hit-audit="skip".
 */
export async function findSmallTargets(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const selector =
      'a[href], button, input:not([type=hidden]), select, textarea, [role=tab], [role=radio], [role=button]'
    const out: string[] = []
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      if (el.closest('[data-hit-audit=skip]')) continue
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      const after = getComputedStyle(el, '::after')
      const aw = after.content !== 'none' ? parseFloat(after.width) || 0 : 0
      const ah = after.content !== 'none' ? parseFloat(after.height) || 0 : 0
      const w = Math.max(r.width, aw)
      const h = Math.max(r.height, ah)
      if (w < 44 - 0.5 || h < 44 - 0.5) {
        const label =
          el.getAttribute('aria-label') || el.textContent?.trim().slice(0, 30) || el.tagName
        out.push(`${el.tagName.toLowerCase()} "${label}" is ${Math.round(w)}x${Math.round(h)}`)
      }
    }
    return out
  })
}
