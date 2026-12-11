import Image from 'next/image'
import { Snowflake } from 'lucide-react'
import { cn } from '@/lib/utils'

type MityaFrameProps = {
  src?: string
  alt?: string
  caption?: string
  className?: string
  sizes?: string
  priority?: boolean
  /** "sticker" = artwork on a white background: shown whole on a frosty light panel. */
  variant?: 'cover' | 'sticker'
}

/**
 * Framed character slot. Pass `src` (e.g. "/images/mitya.png" placed in /public/images)
 * to show the artwork; without it a labelled empty frame is rendered.
 */
export function MityaFrame({ src, alt = 'Ilustrasi karakter Mitya', caption, className, sizes = '400px', priority, variant = 'cover' }: MityaFrameProps) {
  const sticker = Boolean(src) && variant === 'sticker'
  return (
    <figure className={cn('surface relative flex flex-col overflow-hidden rounded-lg p-1.5', className)}>
      <div
        className={cn(
          'relative min-h-0 w-full flex-1 overflow-hidden rounded-md border border-border',
          sticker ? 'bg-[#ffffff]' : 'bg-background',
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={sticker ? 'object-contain' : 'object-cover'}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <Snowflake className="size-5 text-primary/60" aria-hidden="true" />
            <span className="font-serif text-xs tracking-[0.2em] text-muted-foreground uppercase">Mitya</span>
            <span className="sr-only">Slot gambar karakter Mitya</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="flex items-center justify-between px-1.5 pt-2 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
