import { ArrowUpRight } from 'lucide-react'
import { Catalog } from '@/components/catalog'
import { Hero } from '@/components/hero'
import { Snowfall } from '@/components/snowfall'
import { X_HANDLE, X_PROFILE_URL } from '@/lib/services'

export default function Page() {
  return (
    <div className="relative isolate">
      <Snowfall />
      <Hero />
      <main>
        <Catalog />
        <section aria-labelledby="order-cta" className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex flex-col gap-2">
              <h2 id="order-cta" className="font-serif text-3xl font-semibold tracking-wide text-balance">
                Siap dipilotkan?
              </h2>
              <p className="max-w-lg leading-relaxed text-muted-foreground text-pretty">
                Kirim daftar layanan & UID kamu via DM. Harga final dikonfirmasi sesuai progres akun.
              </p>
            </div>
            <a
              href={X_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              DM @{X_HANDLE} di X
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-4 py-8 text-center font-mono text-xs text-muted-foreground">
        {'© 2026 Rez Piloting Service · Asia Server'}
      </footer>
    </div>
  )
}
