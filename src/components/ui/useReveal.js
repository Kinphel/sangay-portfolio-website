import { useEffect, useRef } from 'react'

export default function useReveal(options = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    // Set initial styles for smoother animation
    el.style.willChange = 'transform, opacity'
    
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          el.classList.add('revealed')
          // Clean up will-change after animation
          setTimeout(() => {
            el.style.willChange = 'auto'
          }, 1000)
        }, options.delay || 0)
        obs.unobserve(el)
      }
    }, { 
      threshold: options.threshold || 0.1, 
      rootMargin: options.rootMargin || '0px 0px -40px 0px' 
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [options.delay, options.threshold, options.rootMargin])
  return ref
}

// Hook for staggered children animations
export function useStaggerReveal(options = {}) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          el.classList.add('revealed')
        }, options.delay || 0)
        obs.unobserve(el)
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [options.delay])
  return ref
}
