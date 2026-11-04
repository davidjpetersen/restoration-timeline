import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const pill = cva(
  'inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs',
  {
    variants: {
      tone: {
        neutral: 'border-taupe bg-parchment text-ink',
        primary: 'border-timeline-deep bg-timeline-deep font-medium text-white',
        people: 'border-people bg-people font-medium text-white',
        dark: 'border-charcoal bg-charcoal text-white',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export type PillProps = ComponentProps<'span'> & VariantProps<typeof pill>

export function Pill({ tone, className, ...props }: PillProps) {
  return <span className={cn(pill({ tone }), className)} {...props} />
}
