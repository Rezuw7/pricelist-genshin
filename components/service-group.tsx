import Image from 'next/image'
import { formatIDR, isDiscountEligible, type CategoryId, type Service } from '@/lib/services'

const BANNER_CATEGORIES: CategoryId[] = ['archon', 'wq-main', 'wq-sub']

export function ServiceGroup({ title, services, index = 0 }: { title: string; services: Service[]; index?: number }) {
  const noDiscount = services.every((s) => !isDiscountEligible(s))
  const image = services.find((s) => s.image)?.image
  const showBanner = Boolean(image) || BANNER_CATEGORIES.includes(services[0]?.category)

  return (
    <article
      className="surface flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <header className="flex items-center justify-between gap-3 bg-primary px-5 py-3.5">
        <h3 className="font-serif text-base font-bold text-primary-foreground text-pretty">{title}</h3>
        {noDiscount && (
          <span className="shrink-0 rounded-full bg-primary-foreground/20 px-2 py-0.5 font-mono text-[11px] text-primary-foreground uppercase">
            non-promo
          </span>
        )}
      </header>
      {showBanner && (
        <div className="px-4 pt-4">
          {image ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-secondary">
              <Image
                src={image}
                alt={`Banner ${title}`}
                fill
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-primary/30 bg-secondary/40">
              <span className="font-mono text-[11px] uppercase tracking-widest text-price/70">Slot gambar</span>
            </div>
          )}
        </div>
      )}
      <ul className="flex flex-col px-5 py-2">
        {services.map((s) => (
          <li key={s.id} className="flex flex-col gap-0.5 border-b border-border py-2.5 last:border-b-0">
            <div className="flex items-baseline gap-3">
              <span className="text-sm leading-snug text-foreground">{s.name}</span>
              <span className="dotted-leader min-w-4 flex-1 self-stretch" aria-hidden="true" />
              <span className="shrink-0 text-right font-mono text-sm font-semibold tabular-nums text-price">
                {formatIDR(s.price)}
                {s.unit && <span className="text-xs font-normal text-muted-foreground">/{s.unit}</span>}
              </span>
            </div>
            {s.note && <span className="text-xs leading-relaxed text-muted-foreground">{s.note}</span>}
          </li>
        ))}
      </ul>
    </article>
  )
}
