import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Renders children at a fixed design size and scales them to fit the
 * container width, so interface previews look identical at every breakpoint.
 */
export function Scaled({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / width)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, height, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
        aria-hidden
      >
        {children}
      </div>
    </div>
  )
}

export function BrowserFrame({
  url,
  children,
  image,
  alt,
  className = '',
}: {
  url: string
  children?: ReactNode
  image?: string
  alt: string
  className?: string
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] bg-[#0E1114] ${className}`}
      style={{ boxShadow: 'var(--shadow-frame)' }}
      role="img"
      aria-label={alt}
    >
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.07] bg-[#13171A] px-3.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-5 max-w-[60%] flex-1 items-center justify-center rounded-md bg-white/[0.05] px-3 font-mono text-[10px] text-white/60">
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px]" />
      </div>
      {image ? (
        <img src={image} alt="" loading="lazy" decoding="async" className="block w-full" />
      ) : (
        <Scaled width={1200} height={750}>
          {children}
        </Scaled>
      )}
    </div>
  )
}

export function PhoneFrame({
  children,
  image,
  alt,
  className = '',
}: {
  children?: ReactNode
  image?: string
  alt: string
  className?: string
}) {
  return (
    <div
      className={`relative rounded-[2.4rem] bg-[#1A1E22] p-[7px] ${className}`}
      style={{ boxShadow: 'var(--shadow-frame), inset 0 0 0 1px rgb(255 255 255 / 0.08)' }}
      role="img"
      aria-label={alt}
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0E1114]">
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        {image ? (
          // Real screenshots usually lack a status bar: leave room for the notch.
          <div className="bg-[#0A0B0A] pt-[11%]">
            <img src={image} alt="" loading="lazy" decoding="async" className="block w-full" />
          </div>
        ) : (
          <Scaled width={390} height={820}>
            {children}
          </Scaled>
        )}
      </div>
    </div>
  )
}
