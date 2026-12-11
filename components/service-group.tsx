import { formatIDR, isDiscountEligible, type Service } from '@/lib/services'

export function ServiceGroup({ title, services, index = 0 }: { title: string; services: Service[]; index?: number }) {
  const noDiscount = services.every((s) => !isDiscountEligible(s))

  return (
    <article
      className="surface flex flex-col rounded-lg transition-colors duration-300 hover:border-primary/30 animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <header className="flex items-baseline justify-between gap-3 border-b border-border px-5 py-3.5">
        <h3 className="font-serif text-base font-semibold tracking-wide text-pretty">{title}</h3>
        {noDiscount && <span className="shrink-0 font-mono text-[11px] text-muted-foreground uppercase">non-promo</span>}
      </header>
      <ul className="flex flex-col px-5 py-2">
        {services.map((s) => (
          <li key={s.id} className="flex flex-col gap-0.5 border-b border-border/60 py-2.5 last:border-b-0">
            <div className="flex items-baseline gap-3">
              <span className="text-sm leading-snug text-foreground">{s.name}</span>
              <span className="dotted-leader min-w-4 flex-1 self-stretch" aria-hidden="true" />
              <span className="shrink-0 text-right font-mono text-sm tabular-nums text-primary">
                {formatIDR(s.price)}
                {s.unit && <span className="text-xs text-muted-foreground">/{s.unit}</span>}
              </span>
            </div>
            {s.note && <span className="text-xs leading-relaxed text-muted-foreground">{s.note}</span>}
          </li>
        ))}
      </ul>
    </article>
  )
}
