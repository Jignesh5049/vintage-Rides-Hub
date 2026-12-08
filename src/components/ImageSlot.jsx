import { ImageIcon } from './Icons'
import './ImageSlot.css'

const ImageSlot = ({
  label = 'Image Placeholder',
  hint = 'Drop photograph here',
  ratio = '16 / 10',
  tone = 'light',
  compact = false
}) => {
  return (
    <div
      className={`image-slot tone-${tone} ${compact ? 'is-compact' : ''}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`${label} (${ratio.replace(/\s+/g, '')})`}
    >
      <div className="slot-inner">
        <span className="slot-icon">
          <ImageIcon size={compact ? 22 : 28} />
        </span>
        <span className="slot-label mono">{label}</span>
        {!compact && <span className="slot-hint">{hint}</span>}
        <span className="slot-ratio mono">{ratio.replace(/\s+/g, '')}</span>
      </div>
    </div>
  )
}

export default ImageSlot
