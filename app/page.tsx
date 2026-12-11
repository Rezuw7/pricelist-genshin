// GANTI BACKGROUND FULLSCREEN DI SINI — taruh file di /public/images lalu isi path-nya.
const PAGE_BACKGROUND_URL = '/images/winter-village-bg.png'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Catalog } from '@/components/catalog'
import { Hero } from '@/components/hero'
import { Snowfall } from '@/components/snowfall'
import { X_HANDLE, X_PROFILE_URL } from '@/lib/services'

export default function Page() {
  return (
    <div className="relative isolate min-h-dvh">
      <div aria-hidden="true" className="fixed inset-0 -z-30">
        <Image src={PAGE_BACKGROUND_URL} alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </div>
      <div aria-hidden="true" className="fixed inset-0 -z-20 bg-sky-900/15" />
      <Snowfall />
      <Hero />
      <main>
        <Catalog />
        <section aria-labelledby="order-cta" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
          <div className="surface flex flex-col items-start gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
            <div className="flex flex-col gap-2">
              <h2 id="order-cta" className="font-serif text-3xl font-bold text-balance">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-blue-900/20 transition hover:bg-price focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              DM @{X_HANDLE} di X
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="px-4 pb-8 text-center">
        <p className="inline-block rounded-full bg-white/85 px-4 py-1.5 font-mono text-xs text-muted-foreground shadow-sm backdrop-blur-sm">
          {'© 2026 Rez Piloting Service · Asia Server'}
        </p>
      </footer>
    </div>
  )
}
