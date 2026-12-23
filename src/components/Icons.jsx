const IconBase = ({ size = 16, name, className = '', children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    data-icon={name}
    className={className}
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    {children}
  </svg>
)

export const ArrowRightIcon = (props) => (
  <IconBase name="arrow-right" {...props}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </IconBase>
)

export const ArrowLeftIcon = (props) => (
  <IconBase name="arrow-left" {...props}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </IconBase>
)

export const ArrowDownIcon = (props) => (
  <IconBase name="arrow-down" {...props}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </IconBase>
)

export const SearchIcon = (props) => (
  <IconBase name="search" {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </IconBase>
)

export const SlidersIcon = (props) => (
  <IconBase name="sliders" {...props}>
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
    <circle cx="9" cy="6" r="2" fill="currentColor" />
    <circle cx="15" cy="12" r="2" fill="currentColor" />
    <circle cx="10" cy="18" r="2" fill="currentColor" />
  </IconBase>
)

export const XIcon = (props) => (
  <IconBase name="x" {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconBase>
)

export const GaugeIcon = (props) => (
  <IconBase name="gauge" {...props}>
    <path className="icon-needle" d="M12 14l4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </IconBase>
)

export const FuelIcon = (props) => (
  <IconBase name="fuel" {...props}>
    <path d="M3 22h12" />
    <path d="M4 9h10" />
    <path d="M5 22V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v18" />
    <path d="M13 10h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.5a2 2 0 0 0-.6-1.4L18 6" />
  </IconBase>
)

export const TransmissionIcon = (props) => (
  <IconBase name="transmission" {...props}>
    <circle cx="6" cy="6" r="2" />
    <circle cx="12" cy="6" r="2" />
    <circle cx="18" cy="6" r="2" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="12" cy="18" r="2" />
    <path d="M6 8v8" />
    <path d="M12 8v8" />
    <path d="M18 8v3a1 1 0 0 1-1 1H6" />
  </IconBase>
)

export const CalendarIcon = (props) => (
  <IconBase name="calendar" {...props}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="8" y1="3" x2="8" y2="7" />
    <line x1="16" y1="3" x2="16" y2="7" />
  </IconBase>
)

export const PaletteIcon = (props) => (
  <IconBase name="palette" {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="9" cy="10" r="1" fill="currentColor" />
    <circle cx="14" cy="9" r="1" fill="currentColor" />
    <circle cx="16" cy="13.5" r="1" fill="currentColor" />
    <circle cx="10.5" cy="15.5" r="1" fill="currentColor" />
  </IconBase>
)

export const TagIcon = (props) => (
  <IconBase name="tag" {...props}>
    <path d="M12 2H4a2 2 0 0 0-2 2v8l9.5 9.5a2 2 0 0 0 2.8 0l7.2-7.2a2 2 0 0 0 0-2.8L12 2Z" />
    <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" />
  </IconBase>
)

export const CarIcon = (props) => (
  <IconBase name="car" {...props}>
    <path d="M5 17H3v-5l2-5h14l2 5v5h-2" />
    <circle cx="7.5" cy="17" r="2" />
    <circle cx="16.5" cy="17" r="2" />
    <path d="M9.5 17h5" />
    <path d="M3 12h18" />
  </IconBase>
)

export const CalculatorIcon = (props) => (
  <IconBase name="calc" {...props}>
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="8" y1="6" x2="16" y2="6" />
    <line x1="8" y1="11" x2="8.01" y2="11" />
    <line x1="12" y1="11" x2="12.01" y2="11" />
    <line x1="16" y1="11" x2="16.01" y2="11" />
    <line x1="8" y1="15" x2="8.01" y2="15" />
    <line x1="12" y1="15" x2="12.01" y2="15" />
    <line x1="16" y1="15" x2="16" y2="18" />
    <line x1="8" y1="18" x2="12" y2="18" />
  </IconBase>
)

export const ImageIcon = (props) => (
  <IconBase name="image" {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m21 15-4.5-4.5L7 20" />
  </IconBase>
)

export const PlusIcon = (props) => (
  <IconBase name="plus" {...props}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </IconBase>
)

export const InfoIcon = (props) => (
  <IconBase name="info" {...props}>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="11" x2="12" y2="16" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </IconBase>
)

export const UserIcon = (props) => (
  <IconBase name="user" {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20a8 8 0 0 1 16 0" />
  </IconBase>
)

export const CheckIcon = (props) => (
  <IconBase name="check" {...props}>
    <path d="m5 12 5 5 9-9" />
  </IconBase>
)

export const CompassIcon = (props) => (
  <IconBase name="compass" {...props}>
    <circle cx="12" cy="12" r="9" />
    <polygon className="icon-needle" points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
  </IconBase>
)

export const LayersIcon = (props) => (
  <IconBase name="layers" {...props}>
    <polygon points="12 3 2 8 12 13 22 8 12 3" />
    <polyline points="2 13 12 18 22 13" />
    <polyline points="2 17.5 12 22 22 17.5" />
  </IconBase>
)
