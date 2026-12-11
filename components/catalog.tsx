// GANTI GAMBAR CHIBI PER KATEGORI DI SINI — taruh file di /public/images, contoh: { endgame: '/images/chibi-abyss.png' }
const CATEGORY_CHIBI_URLS: Partial<Record<CategoryId, string>> = {}
// Chibi default untuk kategori yang tidak diisi di atas. Kosong = slot.
const DEFAULT_CATEGORY_CHIBI_URL = ''

import { CATEGORIES, SERVICES, type CategoryId, type Service } from '@/lib/services'
import { MityaFrame } from './mitya-frame'
import { ServiceGroup } from './service-group'
import { Terms } from './terms'
import { WorldQuestInfo } from './world-quest-info'
import { Fragment } from 'react'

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
    <section aria-label="Pricelist layanan" className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-12 pt-6 md:px-6">
      <div className="flex flex-col gap-12">
        {SECTIONS.map(({ category, groups }) => (
          <Fragment key={category.id}>
          {category.id === 'wq-main' && <WorldQuestInfo />}
          <div id={category.id} className="flex scroll-mt-6 flex-col gap-4">
            <div className="surface flex items-center gap-4 px-4 py-3 md:px-5">
              <MityaFrame
                src={CATEGORY_CHIBI_URLS[category.id] || DEFAULT_CATEGORY_CHIBI_URL || undefined}
                placeholderLabel="SLOT CHIBI"
                alt={`Chibi kategori ${category.label}`}
                sizes="64px"
                className="aspect-square w-14 shrink-0 md:w-16"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <h2 className="font-serif text-2xl font-bold text-balance">{category.label}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
              </div>
              <span className="hidden shrink-0 rounded-full bg-secondary px-3 py-1 font-mono text-xs text-price sm:block">
                {groups.reduce((n, [, list]) => n + list.length, 0)} layanan
              </span>
            </div>
            <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {groups.map(([title, list], i) => (
                <ServiceGroup key={`${category.id}-${title}`} title={title} services={list} index={i} />
              ))}
            </div>
          </div>
          </Fragment>
        ))}
      </div>

      <Terms />
    </section>
  )
}
