import type { ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export type HeroVariant = 'default' | 'people' | 'event' | 'sources'

type PageFrameProps = {
  title: string
  subtitle?: string
  heroVariant?: HeroVariant
  tabs?: string[]
  children: ReactNode
}

/** Hero band (172px) + overlapping tab bar + content, as on the entity boards. */
export function PageFrame({
  title,
  subtitle,
  heroVariant = 'default',
  tabs,
  children,
}: PageFrameProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="hero" data-variant={heroVariant}>
        <div className="absolute inset-0 z-[2] px-6 py-[18px] text-white">
          <h1 className="mt-2 mb-1.5 font-serif text-[34px] leading-[1.12] font-medium [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]">
            {title}
          </h1>
          {subtitle ? (
            <p className="m-0 text-xs font-medium tracking-[0.2em] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
              {subtitle}
            </p>
          ) : null}
        </div>
      </header>
      {tabs ? (
        <Tabs defaultValue={tabs[0]} className="relative z-[3] mx-6 -mt-[30px] flex-none">
          <TabsList className="h-[50px] w-full rounded-2xl border border-line bg-card/95 px-2 shadow-float">
            {tabs.map((t) => (
              <TabsTrigger
                key={t}
                value={t}
                className="rounded-none border-0 bg-transparent font-serif text-[15px] text-ink-2 shadow-none data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-ink data-[state=active]:shadow-none"
              >
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
          {/* Panels exist so each tab's aria-controls resolves; page content renders below the bar. */}
          {tabs.map((t) => (
            <TabsContent key={t} value={t} />
          ))}
        </Tabs>
      ) : null}
      <div className="min-h-0 flex-1 overflow-auto px-6 pt-3.5 pb-4">{children}</div>
    </div>
  )
}

export function PlaceholderCard({
  milestone,
  children,
}: {
  milestone: string
  children: ReactNode
}) {
  return (
    <section className="rounded-card border border-line bg-card p-4 shadow-card">
      <div className="mb-2 text-xs font-semibold tracking-[0.14em] text-ink-2 uppercase">
        Placeholder · {milestone}
      </div>
      <p className="m-0 font-serif text-[13.5px] leading-[1.55] text-ink">{children}</p>
    </section>
  )
}
