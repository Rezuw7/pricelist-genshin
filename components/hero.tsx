// GANTI GAMBAR CHIBI HERO DI SINI — taruh file di /public/images lalu isi path, contoh: '/images/mitya-hero.png'. Kosong = slot.
const HERO_CHIBI_URL = ''

import { ArrowUpRight } from 'lucide-react'
import { X_HANDLE, X_PROFILE_URL } from '@/lib/services'
import { MityaFrame } from './mitya-frame'

export const CREDENTIALS = ['Asia Server', 'AR 60', '1.801 Achievements', '100% Manual']

export function Hero() {
  return (
    <header className="mx-auto max-w-6xl px-4 pb-6 pt-8 md:px-6 md:pt-14">
      <div className="surface grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_300px] lg:items-center lg:gap-14 animate-in fade-in slide-in-from-bottom-2 duration-700">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs font-medium tracking-[0.25em] text-primary uppercase">Pricelist · Genshin Impact</p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-balance md:text-6xl">Rez Piloting Service</h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Fast, Safe, 100% Manual Piloting — Asia Server. Cek harga di bawah, lalu konsultasi & order langsung lewat DM.
            </p>
          </div>

          <ul aria-label="Kredibilitas akun" className="flex flex-wrap items-center gap-2">
            {CREDENTIALS.map((c) => (
              <li key={c} className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-price">
                {c}
              </li>
            ))}
          </ul>

          <div className="flex max-w-xl flex-col gap-1 rounded-2xl border border-dashed border-sky-300 bg-secondary p-4">
            <p className="font-serif text-sm font-bold tracking-wide text-gold">Grand Opening · Disc. 30%</p>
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
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-blue-900/20 transition hover:bg-price focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Konsultasi & Order via DM X
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={X_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground underline decoration-sky-300 underline-offset-4 transition hover:text-primary hover:decoration-primary"
            >
              Thread proof & testimoni @{X_HANDLE}
            </a>
          </div>
        </div>

        <MityaFrame
          src={HERO_CHIBI_URL || undefined}
          placeholderLabel="SLOT CHIBI"
          caption="Pilot · Mitya"
          alt="Mitya versi chibi tersenyum sambil memberi tanda peace"
          priority
          sizes="300px"
          className="hidden aspect-[4/5] lg:flex"
        />
      </div>
    </header>
  )
}
