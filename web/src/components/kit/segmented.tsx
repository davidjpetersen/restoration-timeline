import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

export type SegmentedOption<T extends string> = { value: T; label: string }

type SegmentedProps<T extends string> = {
  value: T
  onValueChange: (value: T) => void
  options: SegmentedOption<T>[]
  'aria-label': string
  className?: string
}

/** Single-select segmented control (Timeline | Map | Network | Sources). */
export function Segmented<T extends string>({
  value,
  onValueChange,
  options,
  className,
  ...rest
}: SegmentedProps<T>) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(v) => v && onValueChange(v as T)}
      aria-label={rest['aria-label']}
      className={cn('inline-flex gap-0.5 rounded-xl bg-parchment p-[3px]', className)}
    >
      {options.map((o) => (
        <ToggleGroupItem
          key={o.value}
          value={o.value}
          className="hit-44 h-7 rounded-[9px] px-3 text-xs text-ink-2 data-[state=on]:bg-charcoal data-[state=on]:text-white"
        >
          {o.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
