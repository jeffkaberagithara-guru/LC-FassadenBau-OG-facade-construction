import { useState, useEffect, useCallback, useRef } from 'react'

export function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(mql.matches)
    const handler = (e) => setPrefersReduced(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  return prefersReduced
}

export function usePointerFine() {
  const [isFine, setIsFine] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(pointer: fine)')
    setIsFine(mql.matches)
    const handler = (e) => setIsFine(e.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  return isFine
}

export function useMouseParallax(ref, { intensity = 20, smoothing = 0.08 } = {}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      target.current = {
        x: ((e.clientX - centerX) / (rect.width / 2)) * intensity,
        y: ((e.clientY - centerY) / (rect.height / 2)) * intensity,
      }
    }

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * smoothing
      current.current.y += (target.current.y - current.current.y) * smoothing
      setOffset({ x: current.current.x, y: current.current.y })
      raf.current = requestAnimationFrame(animate)
    }

    el.addEventListener('mousemove', handleMouseMove)
    raf.current = requestAnimationFrame(animate)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [ref, intensity, smoothing])

  return offset
}

export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return scrollY
}

export function useInView(ref, { threshold = 0.1, once = true } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold, once])

  return inView
}
