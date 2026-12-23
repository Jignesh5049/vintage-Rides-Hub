import { createContext, useContext, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { lenisEase } from '../utils/motion'

const SmoothScrollContext = createContext({
  stop: () => {},
  start: () => {},
  scrollTo: () => {}
})

export const useSmoothScroll = () => useContext(SmoothScrollContext)

const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 1.15,
      easing: lenisEase,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      autoRaf: true
    })

    lenisRef.current = lenis

    // Smooth-scroll in-page anchor links using the same curved easing
    const handleAnchorClick = (event) => {
      const anchor = event.target.closest?.('a[href^="#"]')
      if (!anchor) return
      const targetId = anchor.getAttribute('href')
      if (!targetId || targetId === '#') return
      const targetEl = document.querySelector(targetId)
      if (!targetEl) return
      event.preventDefault()
      lenis.scrollTo(targetEl, {
        offset: -68,
        duration: 1.25,
        easing: lenisEase
      })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Immediately reset scroll position on route change without jitter
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])

  const api = useRef({
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
    scrollTo: (target, options) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          duration: 1.15,
          easing: lenisEase,
          ...options
        })
      } else if (typeof target === 'object' && target?.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  })

  return (
    <SmoothScrollContext.Provider value={api.current}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export default SmoothScroll
