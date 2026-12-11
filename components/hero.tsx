import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { X_HANDLE, X_PROFILE_URL } from '@/lib/services'
import { MityaFrame } from './mitya-frame'

// GANTI GAMBAR MITYA DI SINI — isi path gambar, contoh: '/images/mitya-hero.png'
const MITYA_HERO_IMAGE = '/images/mitya-chibi.jpg'
// GANTI BACKGROUND HERO DI SINI
const HERO_BACKGROUND_IMAGE = '/images/snow-village.png'

export const CREDENTIALS = ['Asia Server', 'AR 60', '1.801 Achievements', '100% Manual']

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden border-b border-border">
      <Image
        src={HERO_BACKGROUND_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/30"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-background to-transparent" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 md:px-6 md:pt-16 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-16 lg:pb-20">
        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">Pricelist · Genshin Impact</p>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-wide text-balance md:text-6xl">
              Rez Piloting Service
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Fast, Safe, 100% Manual Piloting — Asia Server. Cek harga di bawah, lalu konsultasi & order langsung lewat DM.
            </p>
          </div>

          <ul aria-label="Kredibilitas akun" className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-foreground">
            {CREDENTIALS.map((c, i) => (
              <li key={c} className="flex items-center gap-3">
                {i > 0 && <span className="text-muted-foreground" aria-hidden="true">•</span>}
                {c}
              </li>
            ))}
          </ul>

          <div className="surface flex max-w-xl flex-col gap-1 rounded-lg border-l-0 p-4">
            <p className="font-serif text-sm font-semibold tracking-wider text-gold">Grand Opening · Disc. 30%</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              11 – 18 Des 2026 · Min. order <span className="font-mono text-foreground">IDR 15.000</span> · Maks. potongan{' '}
              <span className="font-mono text-foreground">IDR 25.000</span>
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={X_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Konsultasi & Order via DM X
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={X_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground underline decoration-border underline-offset-4 transition hover:text-foreground hover:decoration-primary"
            >
              Thread proof & testimoni @{X_HANDLE}
            </a>
          </div>
        </div>

        <MityaFrame
          src={MITYA_HERO_IMAGE || undefined}
          caption="Pilot · Mitya"
          alt="Mitya versi chibi tersenyum sambil memberi tanda peace"
          variant="sticker"
          priority
          sizes="340px"
          className="hidden aspect-[4/5] lg:flex animate-in fade-in duration-1000"
        />
      </div>
    </header>
  )
}
