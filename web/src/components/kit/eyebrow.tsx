import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Letter-spaced caps label. 12px minimum (D4), up from the 10px in the mockup. */
export function Eyebrow({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('text-xs font-semibold tracking-[0.14em] text-ink-2 uppercase', className)}
      {...props}
    />
  )
}
