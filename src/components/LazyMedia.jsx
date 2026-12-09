import { useState, useEffect } from 'react'
import ImageSlot from './ImageSlot'
import './LazyMedia.css'

/**
 * Zero-CLS lazy image loader with a curved-ease drafting shimmer skeleton
 * and smooth blur-to-sharp settle reveal on load.
 */
const LazyMedia = ({
  src,
  alt,
  ratio = '4 / 3',
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  placeholderLabel = 'Photo Slot',
  placeholderHint = 'Drop photograph here',
  placeholderTone = 'light',
  className = ''
}) => {
  const [status, setStatus] = useState(src ? 'loading' : 'error')

  useEffect(() => {
    setStatus(src ? 'loading' : 'error')
  }, [src])

  return (
    <div
      className={`lazy-media ${className}`}
      style={{ aspectRatio: ratio }}
      data-status={status}
    >
      {status === 'error' ? (
        <ImageSlot
          compact
          ratio={ratio}
          label={placeholderLabel}
          hint={placeholderHint}
          tone={placeholderTone}
        />
      ) : (
        <>
          <div className={`lazy-skeleton ${status === 'loaded' ? 'is-hidden' : ''}`} aria-hidden="true" />
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            className={`lazy-img ${status === 'loaded' ? 'is-loaded' : ''}`}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
          />
        </>
      )}
    </div>
  )
}

export default LazyMedia
