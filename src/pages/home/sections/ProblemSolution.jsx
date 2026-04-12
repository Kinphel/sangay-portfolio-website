import { Link } from 'react-router-dom'
import { XCircle, BarChart2, Search, Frown, Compass, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

const pains = [
  { icon: <XCircle size={22} style={{color:'var(--accent)'}}/>, bg:'var(--accent-muted)', title:'No website yet?', desc:"Building from scratch isn't scary. I'll walk you through every step in plain language — from idea to live website — so the process feels empowering, not overwhelming." },
  { icon: <BarChart2 size={22} style={{color:'var(--gold)'}}/>, bg:'#FFF8E8', title:'Visitors not converting?', desc:"I'll optimize your flows with research-driven UX design so users engage, take action, and return — turning passive browsers into paying customers." },
]
const painsRight = [
  { icon: <Search size={22} style={{color:'var(--teal)'}}/>, bg:'var(--teal-light)', title:'Struggling to understand users?', desc:"I use research-driven insights — interviews, testing, analytics — to build a website that truly reflects your users' behaviors and needs." },
  { icon: <Frown size={22} style={{color:'#6B5FBA'}}/>, bg:'#F0EEF8', title:'Poor experience on-site?', desc:"I'll audit your current UX, identify friction points, and redesign flows that feel effortless — turning frustrated visitors into loyal customers." },
]

function PainCard({ card, delay }) {
  const ref = useReveal({ delay })
  return (
    <div ref={ref} className="reveal" style={{ background: 'var(--cream)', border: '1px solid var(--tan)', borderRadius: 16, padding: '26px 28px', display: 'flex', gap: 16, transition: 'transform .3s, box-shadow .3s', transitionDelay: delay + 'ms', cursor: 'default' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(26,21,18,.1)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}>
      <div style={{ width: 46, height: 46, flexShrink: 0, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{card.icon}</div>
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 7 }}>{card.title}</h3>
        <p style={{ fontSize: '.85rem', color: 'var(--brown-dark)', lineHeight: 1.68 }}>{card.desc}</p>
      </div>
    </div>
  )
}

export default function ProblemSolution() {
  const hRef = useReveal()
  return (
    <section style={{ background: 'var(--warm-white)', padding: '110px 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: 500, height: 500, background: 'radial-gradient(ellipse,rgba(59,110,248,.05) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding:'0 var(--container-pad)' }}>
        <div ref={hRef} className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 10, display: 'inline-flex' }}>Problem & Solution</div>
          <h2 className="section-title">Are you looking for a website?<br /><em>And worried there's a problem with yours?</em></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px 1fr', gap: 36, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {pains.map((c, i) => <PainCard key={i} card={c} delay={i * 100} />)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, paddingTop: 24 }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'var(--blue)', boxShadow: '0 0 0 16px rgba(59,110,248,.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-display)', fontSize: '.78rem', fontWeight: 700, textAlign: 'center', lineHeight: 1.3, animation: 'floatY 3.5s ease-in-out infinite' }}>
              Let's<br />find out.
            </div>
            <div style={{ background: 'var(--warm-white)', border: '1px solid var(--tan)', borderRadius: 16, padding: '22px 20px', textAlign: 'center', boxShadow: '0 2px 12px rgba(26,21,18,.06)' }}>
              <Compass size={24} style={{ color: 'var(--accent)', margin: '0 auto 10px' }} />
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 8 }}>Unsure where to start?</h4>
              <p style={{ fontSize: '.82rem', color: 'var(--brown-dark)', lineHeight: 1.65 }}>I guide you through simple, easy-to-follow steps — creating a website that matches what your users actually need.</p>
            </div>
            <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--ink)', color: 'var(--cream)', padding: '13px 24px', borderRadius: 100, fontSize: '.85rem', fontWeight: 500, textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}>
              Looking for a solution? <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {painsRight.map((c, i) => <PainCard key={i} card={c} delay={i * 100} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
