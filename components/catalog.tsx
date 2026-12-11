import { CATEGORIES, SERVICES, type CategoryId, type Service } from '@/lib/services'
import { MityaFrame } from './mitya-frame'
import { ServiceGroup } from './service-group'
import { Terms } from './terms'

// GANTI GAMBAR MITYA DI SINI — gambar kecil di header tiap kategori, contoh: { endgame: '/images/mitya-abyss.png' }
const MITYA_CATEGORY_IMAGES: Partial<Record<CategoryId, string>> = {}
const DEFAULT_MITYA_IMAGE = '/images/mitya-chibi.jpg'

function groupServices(services: Service[]) {
  const byCategory = new Map<CategoryId, Map<string, Service[]>>()
  for (const s of services) {
    const groups = byCategory.get(s.category) ?? new Map<string, Service[]>()
    groups.set(s.group, [...(groups.get(s.group) ?? []), s])
    byCategory.set(s.category, groups)
  }
  return CATEGORIES.filter((c) => byCategory.has(c.id)).map((c) => ({
    category: c,
    groups: [...byCategory.get(c.id)!.entries()],
  }))
}

const SECTIONS = groupServices(SERVICES)

export function Catalog() {
  return (
    <section aria-label="Pricelist layanan" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-8 md:px-6">
      <div className="flex flex-col gap-14">
        {SECTIONS.map(({ category, groups }) => (
          <div key={category.id} id={category.id} className="flex scroll-mt-6 flex-col gap-5">
            <div className="flex items-end gap-4 border-b border-border pb-4">
              <MityaFrame
                src={MITYA_CATEGORY_IMAGES[category.id] ?? DEFAULT_MITYA_IMAGE}
                variant="sticker"
                alt={`Mitya — ${category.label}`}
                sizes="64px"
                className="aspect-square w-14 shrink-0 p-1 md:w-16"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h2 className="font-serif text-2xl font-semibold tracking-wide text-balance">{category.label}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
              </div>
              <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
                {groups.reduce((n, [, list]) => n + list.length, 0)} layanan
              </span>
            </div>
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {groups.map(([title, list], i) => (
                <ServiceGroup key={`${category.id}-${title}`} title={title} services={list} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-12">
        <Terms />
      </div>
    </section>
  )
}
