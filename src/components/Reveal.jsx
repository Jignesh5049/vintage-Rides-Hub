import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_OUT_EXPO, EASE_IN_OUT_QUINT, VIEWPORT_ONCE } from '../utils/motion'

/**
 * Masked baseline text reveal — observes the OUTER unclipped line box so
 * the inner translated span can never fail IntersectionObserver checks.
 * Zero layout shift (CLS = 0).
 */
export const MaskedLine = ({
  children,
  delay = 0,
  duration = 0.78,
  immediate = false,
  className = ''
}) => {
  const wrapperRef = useRef(null)
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 })
  const shouldShow = immediate || inView

  return (
    <span ref={wrapperRef} className={`mask-line ${className}`}>
      <motion.span
        className="mask-line-inner"
        initial={{ y: '108%' }}
        animate={{ y: shouldShow ? '0%' : '108%' }}
        transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Soft curved-ease opacity + translate reveal for text blocks and components.
 */
export const RevealBlock = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 20,
  immediate = false,
  className = '',
  as = 'div'
}) => {
  const MotionTag = motion[as] || motion.div
  const animProps = immediate
    ? { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: VIEWPORT_ONCE
      }

  return (
    <MotionTag
      className={className}
      {...animProps}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * Full-width edge-to-edge rule that draws smoothly from left to right on view.
 */
export const DrawRule = ({ className = 'hr-full', delay = 0 }) => (
  <motion.hr
    className={className}
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={VIEWPORT_ONCE}
    transition={{ duration: 0.9, delay, ease: EASE_IN_OUT_QUINT }}
    style={{ transformOrigin: 'left center' }}
  />
)
