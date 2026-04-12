import { useEffect, useRef, useState, useCallback } from 'react'

const WORDS = ['UI Design','UX Research','React','Figma','Node.js','MongoDB','Wireframe','Prototype','Design System','User Flow','Interaction','Typography','Bhutan','Full Stack','Frontend','Backend','Accessibility','Animation','API','Branding']
const WORD_COLORS = [
  { bg:'rgba(59,110,248,.15)', border:'rgba(59,110,248,.5)', color:'#3B6EF8' },
  { bg:'rgba(196,75,43,.12)', border:'rgba(196,75,43,.45)', color:'#C44B2B' },
  { bg:'rgba(45,125,111,.12)', border:'rgba(45,125,111,.45)', color:'#2D7D6F' },
  { bg:'rgba(184,134,11,.12)', border:'rgba(184,134,11,.45)', color:'#B8860B' },
  { bg:'rgba(107,95,186,.12)', border:'rgba(107,95,186,.45)', color:'#6B5FBA' },
]

export default function NetworkCanvas() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const stateRef = useRef({ nodes:[], edges:[], particles:[], dragging:null })
  const rafRef = useRef(null)
  const [bubbles, setBubbles] = useState([])
  const bubbleDrag = useRef(null)
  const wordIdx = useRef(0)

  // ── BUBBLE DRAG ──
  const startBubbleDrag = useCallback((e, id) => {
    e.preventDefault()
    const el = document.getElementById('bubble-' + id)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const containerRect = containerRef.current?.getBoundingClientRect() || { left:0, top:0 }
    bubbleDrag.current = {
      id,
      offsetX: (e.clientX || e.touches?.[0]?.clientX) - rect.left,
      offsetY: (e.clientY || e.touches?.[0]?.clientY) - rect.top,
      containerLeft: containerRect.left,
      containerTop: containerRect.top,
    }
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      if (!bubbleDrag.current) return
      const { id, offsetX, offsetY, containerLeft, containerTop } = bubbleDrag.current
      const cx = e.clientX ?? e.touches?.[0]?.clientX
      const cy = e.clientY ?? e.touches?.[0]?.clientY
      setBubbles(prev => prev.map(b => b.id === id
        ? { ...b, x: cx - containerLeft - offsetX, y: cy - containerTop - offsetY }
        : b
      ))
    }
    const onUp = () => { bubbleDrag.current = null }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [])

  // ── CANVAS ──
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const state = stateRef.current

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initNodes()
    }

    function initNodes() {
      const W = canvas.width, H = canvas.height
      const N = 9
      state.nodes = Array.from({ length: N }, () => ({
        x: W * (.1 + Math.random() * .8),
        y: H * (.1 + Math.random() * .8),
        vx: (Math.random()-.5)*.28,
        vy: (Math.random()-.5)*.28,
        r: 20 + Math.random()*14,
        phase: Math.random()*Math.PI*2,
        color: Math.random()>.5 ? [59,110,248] : [45,125,111],
      }))
      state.edges = []
      for (let i=0;i<N;i++) for (let j=i+1;j<N;j++) if (Math.random()<.42) state.edges.push([i,j])
      state.particles = Array.from({ length: 55 }, () => ({
        x:Math.random()*W, y:Math.random()*H,
        vx:(Math.random()-.5)*.18, vy:(Math.random()-.5)*.18,
        r:Math.random()*1.3+.3, a:Math.random()*.15+.04, p:Math.random()*Math.PI*2
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect()
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      return { x: cx-rect.left, y: cy-rect.top }
    }

    // click → spawn word bubble
    const onClick = (e) => {
      if (bubbleDrag.current) return
      const { x, y } = getPos(e)
      const word = WORDS[wordIdx.current % WORDS.length]
      wordIdx.current++
      const colors = WORD_COLORS[Math.floor(Math.random()*WORD_COLORS.length)]
      const containerRect = containerRef.current?.getBoundingClientRect() || { left:0, top:0 }
      const rect = canvas.getBoundingClientRect()
      setBubbles(prev => [
        ...prev.slice(-18),
        { id: Date.now()+Math.random(), word, x: x + (rect.left - containerRect.left), y: y + (rect.top - containerRect.top), ...colors }
      ])
      // ripple on canvas
      const rip = { x, y, r: 0, a: 0.7 }
      const ripAnim = () => {
        rip.r += 3; rip.a -= 0.05
        if (rip.a <= 0) return
        ctx.strokeStyle = `rgba(59,110,248,${rip.a})`
        ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI*2); ctx.stroke()
        requestAnimationFrame(ripAnim)
      }
      ripAnim()
    }

    // node drag - expanded hit area for easier grabbing
    let nodeDragging = null
    let lastDragPos = null
    const onDown = (e) => {
      const { x, y } = getPos(e)
      let closest = null, minD = 80 // expanded from 44 to 80 for easier grabbing
      state.nodes.forEach((n,i) => {
        const d = Math.hypot(n.x-x, n.y-y)
        if (d < Math.max(n.r+30, minD)) { closest=i; minD=d } // expanded from +14 to +30
      })
      if (closest !== null) { 
        nodeDragging = closest
        lastDragPos = { x, y }
        canvas.style.cursor='grabbing' 
      }
    }
    const onMove = (e) => {
      if (nodeDragging === null) return
      const { x, y } = getPos(e)
      // Allow free movement anywhere on canvas without restrictions
      state.nodes[nodeDragging].x = x
      state.nodes[nodeDragging].y = y
      state.nodes[nodeDragging].vx = 0
      state.nodes[nodeDragging].vy = 0
      lastDragPos = { x, y }
    }
    const onUp = () => { 
      nodeDragging=null
      lastDragPos = null
      canvas.style.cursor='pointer' 
    }

    canvas.addEventListener('click', onClick)
    canvas.addEventListener('mousedown', onDown)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseup', onUp)
    canvas.addEventListener('mouseleave', onUp)
    canvas.addEventListener('touchstart', onDown, {passive:true})
    canvas.addEventListener('touchmove', onMove, {passive:true})
    canvas.addEventListener('touchend', onUp)
    canvas.style.cursor = 'pointer'

    let t = 0
    const loop = () => {
      const W=canvas.width, H=canvas.height
      ctx.clearRect(0,0,W,H)
      const isDark = document.documentElement.classList.contains('dark')

      // Orbs
      ;[[.15,.4,180,[59,110,248]],[.85,.35,160,[45,125,111]],[.5,.8,140,[107,159,255]]].forEach(([fx,fy,r,[rv,gv,bv]])=>{
        const g=ctx.createRadialGradient(fx*W,fy*H,0,fx*W,fy*H,r)
        g.addColorStop(0,`rgba(${rv},${gv},${bv},${isDark?.05:.06})`)
        g.addColorStop(1,`rgba(${rv},${gv},${bv},0)`)
        ctx.fillStyle=g; ctx.fillRect(0,0,W,H)
      })

      // Particles
      state.particles.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy; p.p+=.02
        if(p.x<0)p.x=W; if(p.x>W)p.x=0
        if(p.y<0)p.y=H; if(p.y>H)p.y=0
        const a=p.a*(0.5+0.5*Math.sin(p.p))
        ctx.fillStyle=`rgba(59,110,248,${a})`
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill()
      })
      for(let i=0;i<state.particles.length;i++){
        for(let j=i+1;j<state.particles.length;j++){
          const dx=(state.particles[i].x-state.particles[j].x)
          const dy=(state.particles[i].y-state.particles[j].y)
          const d=Math.sqrt(dx*dx+dy*dy)
          if(d<70){
            ctx.strokeStyle=`rgba(59,110,248,${.04*(1-d/70)})`
            ctx.lineWidth=.4
            ctx.beginPath(); ctx.moveTo(state.particles[i].x,state.particles[i].y)
            ctx.lineTo(state.particles[j].x,state.particles[j].y); ctx.stroke()
          }
        }
      }

      const flow=(t*35)%50
      // Edges
      state.edges.forEach(([i,j])=>{
        const a=state.nodes[i], b=state.nodes[j]
        ctx.strokeStyle=`rgba(59,110,248,${isDark?.12:.07})`
        ctx.lineWidth=.7; ctx.setLineDash([])
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke()
        ctx.strokeStyle=`rgba(59,110,248,${isDark?.2:.14})`
        ctx.lineWidth=.7; ctx.setLineDash([5,9]); ctx.lineDashOffset=-flow
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke()
        ctx.setLineDash([])
        const prog=((t*.2+i*.17)%1)
        ctx.fillStyle=`rgba(59,110,248,${isDark?.7:.55})`
        ctx.beginPath(); ctx.arc(a.x+(b.x-a.x)*prog, a.y+(b.y-a.y)*prog, 2.2, 0, Math.PI*2); ctx.fill()
      })

      // Nodes - expanded movement boundaries for more freedom
      state.nodes.forEach((n,idx)=>{
        if(idx!==nodeDragging){
          n.x+=n.vx; n.y+=n.vy
          // Allow nodes to move within expanded boundaries (can go slightly off-screen)
          const padding = -50 // negative padding allows movement beyond visible area
          if(n.x<padding){n.x=padding;n.vx=Math.abs(n.vx)*.8}
          if(n.x>W-padding){n.x=W-padding;n.vx=-Math.abs(n.vx)*.8}
          if(n.y<padding){n.y=padding;n.vy=Math.abs(n.vy)*.8}
          if(n.y>H-padding){n.y=H-padding;n.vy=-Math.abs(n.vy)*.8}
        }
        n.phase+=.018
        const[rv,gv,bv]=n.color
        const pulse=0.5+0.5*Math.sin(n.phase)
        const r=n.r*(0.96+0.08*pulse)
        const dragged=idx===nodeDragging
        ctx.strokeStyle=`rgba(${rv},${gv},${bv},${dragged?.25:.08+.06*pulse})`
        ctx.lineWidth=dragged?2:1
        ctx.beginPath(); ctx.arc(n.x,n.y,r+(dragged?14:8),0,Math.PI*2); ctx.stroke()
        ctx.strokeStyle=`rgba(${rv},${gv},${bv},${dragged?.7:.3+.15*pulse})`
        ctx.lineWidth=dragged?2:1.4
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2); ctx.stroke()
        ctx.fillStyle=`rgba(${rv},${gv},${bv},${isDark?.1:.07+.04*pulse})`
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2); ctx.fill()
        const ir=r*.55
        ctx.strokeStyle=`rgba(${rv},${gv},${bv},${.25+.1*pulse})`
        ctx.lineWidth=1
        ctx.beginPath(); ctx.arc(n.x,n.y,ir,0,Math.PI*2); ctx.stroke()
        ctx.fillStyle=`rgba(${rv},${gv},${bv},${.35+.1*pulse})`
        ctx.beginPath(); ctx.arc(n.x,n.y-ir*.15,ir*.32,0,Math.PI*2); ctx.fill()
        ctx.strokeStyle=`rgba(${rv},${gv},${bv},${.35+.1*pulse})`
        ctx.lineWidth=1.2
        ctx.beginPath(); ctx.arc(n.x,n.y+ir*.28,ir*.38,Math.PI,0,false); ctx.stroke()
      })

      t+=.006
      rafRef.current=requestAnimationFrame(loop)
    }
    loop()

    return ()=>{
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('mousedown', onDown)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseup', onUp)
      canvas.removeEventListener('mouseleave', onUp)
      canvas.removeEventListener('touchstart', onDown)
      canvas.removeEventListener('touchmove', onMove)
      canvas.removeEventListener('touchend', onUp)
    }
  }, [])

  return (
    <div ref={containerRef} style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', zIndex:0 }} />
      {/* Word bubbles */}
      {bubbles.map(b => (
        <div
          key={b.id}
          id={`bubble-${b.id}`}
          className="word-bubble"
          style={{ left:b.x, top:b.y, background:b.bg, borderColor:b.border, color:b.color }}
          onMouseDown={e => startBubbleDrag(e, b.id)}
          onTouchStart={e => startBubbleDrag(e, b.id)}
        >
          {b.word}
        </div>
      ))}
      {/* Click hint - shows briefly */}
      <div style={{ position:'absolute', bottom:16, left:'50%', transform:'translateX(-50%)', fontFamily:'var(--font-mono)', fontSize:'.6rem', color:'rgba(59,110,248,.45)', letterSpacing:'.12em', textTransform:'uppercase', pointerEvents:'none', zIndex:5 }}>
        click anywhere to spawn words
      </div>
    </div>
  )
}
