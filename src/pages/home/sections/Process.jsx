import { Link } from 'react-router-dom'
import { MessageCircle, Search, LayoutTemplate, Figma, Rocket, ShieldCheck, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

const steps = [
  { n:'01', icon:<MessageCircle size={24} style={{color:'var(--accent)'}}/>, bg:'var(--accent-muted)', title:'Introduction & Briefing', desc:"I start by really listening. You share your wishes, I ask the right questions, and we define clear goals. Great ideas emerge early when both sides are heard." },
  { n:'02', icon:<Search size={24} style={{color:'var(--gold)'}}/>, bg:'#FFF8E8', title:'Analysis & Audit', desc:"I analyse your audience and competitors to help your business stand out, improve your site, and provide a clear marketing report to boost promotion." },
  { n:'03', icon:<LayoutTemplate size={24} style={{color:'var(--teal)'}}/>, bg:'var(--teal-light)', title:'Structure & Strategy', desc:"Logical site architecture, deep business understanding, sales-driven content, and website designs that delight both you and your customers." },
  { n:'04', icon:<Figma size={24} style={{color:'#6B5FBA'}}/>, bg:'#F0EEF8', title:'Design & Transfer', desc:"I design and transfer to your platform, ensure cross-device compatibility, and add engaging animations that keep visitors coming back." },
  { n:'05', icon:<Rocket size={24} style={{color:'var(--accent)'}}/>, bg:'var(--accent-muted)', title:'Setup, Tests & Launch', desc:"Professional SEO setup, form and payment integration, analytics connection, then a thorough pre-launch test before handing it over to you." },
  { n:'06', icon:<ShieldCheck size={24} style={{color:'var(--teal)'}}/>, bg:'var(--teal-light)', title:'Support & Training', desc:"One month of free support, admin panel guidance, and a website management video your team can always refer back to — you're never left stranded." },
]

function ProcessCard({ step, delay }) {
  const ref = useReveal({ delay })
  return (
    <div ref={ref} className="reveal" style={{ background: 'var(--warm-white)', border: '1px solid var(--tan)', borderRadius: 24, padding: '32px 28px', position: 'relative', overflow: 'hidden', transition: 'transform .3s, box-shadow .3s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(26,21,18,.13)'; e.currentTarget.querySelector('.proc-line').style.transform = 'scaleX(1)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.querySelector('.proc-line').style.transform = 'scaleX(0)' }}>
      <div className="proc-line" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--blue)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform .4s ease' }} />
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', fontWeight: 900, color: 'var(--tan)', letterSpacing: '-.06em', lineHeight: 1, marginBottom: 14 }}>{step.n}</div>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: step.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>{step.icon}</div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>{step.title}</h3>
      <p style={{ fontSize: '.84rem', color: 'var(--brown-dark)', lineHeight: 1.7 }}>{step.desc}</p>
    </div>
  )
}

export default function Process() {
  const hRef = useReveal()
  return (
    <section style={{ background: 'var(--cream)', padding: '110px 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div ref={hRef} className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center', display: 'inline-flex', marginBottom: 10 }}>How It Works</div>
          <h2 className="section-title">This is how a<br /><em>website is born</em></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
          {steps.map((s, i) => <ProcessCard key={i} step={s} delay={i * 80} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--ink)', color: 'var(--cream)', padding: '13px 30px', borderRadius: 100, fontSize: '.88rem', fontWeight: 500, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}>
            Wanna Learn More? <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
