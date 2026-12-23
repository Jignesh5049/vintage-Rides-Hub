// Shared non-linear easing curves (no linear transitions anywhere)
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
export const EASE_IN_OUT_QUINT = [0.83, 0, 0.17, 1]
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1]

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 400,
  damping: 32,
  mass: 0.75
}

export const SPRING_SCROLL = {
  stiffness: 180,
  damping: 30,
  restDelta: 0.001
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15
}

// Exponential ease-out curve for Lenis inertia scrolling
export const lenisEase = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
