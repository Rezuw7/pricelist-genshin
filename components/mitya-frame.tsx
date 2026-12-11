import Image from 'next/image'
import { cn } from '@/lib/utils'

type MityaFrameProps = {
  src?: string
  alt?: string
  /** Text shown inside the empty dashed slot, e.g. "SLOT GAMBAR HERO" or "ICON". */
  placeholderLabel?: string
  caption?: string
  className?: string
  sizes?: string
  priority?: boolean
}

/**
 * Image slot. Pass a non-empty `src` (e.g. "/images/mitya.png" placed in /public/images)
 * to show the artwork; with an empty `src` a dashed placeholder frame is rendered.
 */
export function MityaFrame({
  src,
  alt = 'Ilustrasi karakter Mitya',
  placeholderLabel = 'SLOT GAMBAR',
  caption,
  className,
  sizes = '400px',
  priority,
}: MityaFrameProps) {
  return (
    <figure className={cn('relative flex flex-col gap-2', className)}>
      {src ? (
        <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-md border border-border">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`Slot gambar kosong: ${placeholderLabel}`}
          className="flex min-h-0 w-full flex-1 items-center justify-center rounded-md border border-dashed border-muted-foreground/40 bg-card/30 p-2 text-center"
        >
          <span className="font-mono text-[10px] leading-tight tracking-widest text-muted-foreground uppercase">
            {placeholderLabel}
          </span>
        </div>
      )}
      {caption && (
        <figcaption className="px-0.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{caption}</figcaption>
      )}
    </figure>
  )
}
