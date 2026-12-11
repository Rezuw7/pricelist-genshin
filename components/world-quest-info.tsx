import Image from 'next/image'

// GANTI GAMBAR CHIBI WORLD QUEST INFO DI SINI — taruh file di /public/images
const WORLD_QUEST_INFO_IMAGE = '/images/mitya-notes.jpg'

const NOTES = [
  {
    title: 'Minor World Quest (Sekali Jalan / Tanpa Daily Reset)',
    body: 'IDR 5.000 / quest',
    price: true,
  },
  {
    title: 'Quest Time-Gated (Butuh Daily Reset) & Quest Lain di Luar List',
    body: 'Harga menyesuaikan durasi & syarat quest, silakan DM judul quest-nya terlebih dahulu.',
  },
  {
    title: 'Harga dari progres awal (0%)',
    body: 'Seluruh harga yang tertera di kartu region adalah harga untuk pengerjaan dari awal (0%). Jika progres sudah berjalan setengah jalan, silakan DM untuk penyesuaian harga.',
  },
]

export function WorldQuestInfo() {
  return (
    <section id="wq-info" aria-labelledby="wq-info-title" className="scroll-mt-6">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-card/95 shadow-md backdrop-blur">
        <header className="bg-primary px-5 py-3 text-primary-foreground">
          <h2 id="wq-info-title" className="font-serif text-lg font-bold text-balance">
            Catatan &amp; Custom World Quest
          </h2>
        </header>
        <div className="flex flex-col items-center gap-6 p-5 md:flex-row md:p-6">
          <div className="relative aspect-square w-64 shrink-0 overflow-hidden rounded-xl bg-card md:w-72">
            <Image
              src={WORLD_QUEST_INFO_IMAGE}
              alt="Chibi Mitya sedang mencatat"
              fill
              sizes="288px"
              className="object-contain"
            />
          </div>
          <ul className="flex flex-col gap-4">
            {NOTES.map((note) => (
              <li key={note.title} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-bold leading-snug text-foreground">{note.title}</p>
                  <p
                    className={
                      note.price
                        ? 'font-mono text-sm font-bold text-price'
                        : 'text-sm leading-relaxed text-muted-foreground'
                    }
                  >
                    {note.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
