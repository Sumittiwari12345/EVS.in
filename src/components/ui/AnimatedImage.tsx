import { useEffect, useState } from 'react'
import { Shield } from 'lucide-react'
import { LOCAL_FALLBACK } from '../../data/images'

type Props = {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  priority?: boolean
  fallbackSrc?: string
}

function AnimatedImageInner({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  priority = false,
  fallbackSrc,
}: Props) {
  const [loaded, setLoaded] = useState(false)
  const [activeSrc, setActiveSrc] = useState(src)

  useEffect(() => {
    let cancelled = false

    const tryLoad = (url: string, onFail: () => void) => {
      const img = new Image()
      img.onload = () => {
        if (!cancelled) {
          setActiveSrc(url)
          setLoaded(true)
        }
      }
      img.onerror = onFail
      img.src = url
      if (img.complete && img.naturalWidth > 0) {
        if (!cancelled) {
          setActiveSrc(url)
          setLoaded(true)
        }
      }
    }

    tryLoad(src, () => {
      if (cancelled) return
      if (fallbackSrc && fallbackSrc !== src) {
        tryLoad(fallbackSrc, () => {
          if (!cancelled) tryLoad(LOCAL_FALLBACK, () => {
            if (!cancelled) setLoaded(true)
          })
        })
      } else {
        tryLoad(LOCAL_FALLBACK, () => {
          if (!cancelled) setLoaded(true)
        })
      }
    })

    return () => {
      cancelled = true
    }
  }, [src, fallbackSrc])

  const imgClass =
    `w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`.trim()

  return (
    <div className={`relative overflow-hidden bg-slate-200 ${wrapperClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100">
          <div className="absolute inset-0 image-shimmer" />
          <Shield className="w-10 h-10 text-evs-gold/40 animate-pulse relative z-10" aria-hidden />
        </div>
      )}

      <img
        src={activeSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (activeSrc !== LOCAL_FALLBACK) setActiveSrc(LOCAL_FALLBACK)
          else setLoaded(true)
        }}
        className={imgClass}
      />
    </div>
  )
}

/** Remount on src change so load state resets cleanly */
export function AnimatedImage(props: Props) {
  return <AnimatedImageInner key={`${props.src}-${props.fallbackSrc ?? ''}`} {...props} />
}
