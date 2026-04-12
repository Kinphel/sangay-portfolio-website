import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const dot = dotRef.current, ring = ringRef.current
    if (!dot || !ring) return

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`
    }
    const tick = () => {
      rx += (mx - rx) * .12; ry += (my - ry) * .12
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      requestAnimationFrame(tick)
    }
    const hov = 'a,button,.project-card,.pain-card,.process-card,.service-item,.skill-pill,.ux-mc,.ux-step,[role=button]'
    const onOver = (e) => { if (e.target.closest(hov)) document.body.classList.add('cursor-hover') }
    const onOut = (e) => { if (e.target.closest(hov)) document.body.classList.remove('cursor-hover') }
    const onLeave = () => { dot.style.opacity = '0'; ring.style.opacity = '0' }
    const onEnter = () => { dot.style.opacity = ''; ring.style.opacity = '' }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
