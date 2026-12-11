const TERMS = [
  {
    title: 'Pengerjaan 100% manual',
    body: 'Seluruh order dikerjakan manual tanpa cheat, script, maupun third-party app. Akun terjamin aman.',
  },
  {
    title: 'Harga dari progres awal (0%)',
    body: 'Seluruh harga quest adalah tarif dari progres awal (0%). Jika progres sudah berjalan, silakan konsultasikan via DM untuk penyesuaian harga.',
  },
  {
    title: 'Promo Grand Opening 30%',
    body: 'Berlaku 11–18 Desember 2026. Min. order IDR 15.000 dan maks. potongan IDR 25.000 untuk order s.d. IDR 350.000 (order di atas IDR 350.000 mendapat potongan 30% penuh).',
  },
  {
    title: 'Pengecualian promo',
    body: 'Promo tidak berlaku untuk Rawat Akun & Mini Event ≤ IDR 60.000, serta tidak dapat digabung dengan diskon Bulk Order. Jika order berisi Rawat Akun, layanan lain tetap mendapat potongan.',
  },
]

export function Terms() {
  return (
    <div className="flex flex-col gap-5" id="syarat-ketentuan">
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-2xl font-semibold tracking-wide">{'Syarat & Ketentuan'}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">Mohon dibaca sebelum melakukan order.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {TERMS.map((t) => (
          <article key={t.title} className="surface flex h-full flex-col gap-2 rounded-lg px-5 py-4">
            <h3 className="font-medium">{t.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{t.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
