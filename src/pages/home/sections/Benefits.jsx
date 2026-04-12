import { Link } from 'react-router-dom'
import { Target, FlaskConical, TrendingUp, Handshake, Rocket, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

const items = [
  { n:'01', icon:<Target size={20} style={{color:'var(--accent)'}}/>, bg:'var(--accent-muted)', title:'User-Centered Design', desc:"Websites built around your users' real needs and behaviors — ensuring every interaction is intuitive and enjoyable, driving higher engagement and retention." },
  { n:'02', icon:<FlaskConical size={20} style={{color:'var(--gold)'}}/>, bg:'#FFF8E8', title:'Research-Driven Insights', desc:"Every decision backed by real data — so your website aligns with actual user expectations and maximizes meaningful engagement at every touchpoint." },
  { n:'03', icon:<TrendingUp size={20} style={{color:'var(--teal)'}}/>, bg:'var(--teal-light)', title:'Conversion-Focused Results', desc:"Design with your business goals front and centre — helping you turn visitors into loyal users through optimized flows, persuasive UI, and clear CTAs." },
  { n:'04', icon:<Handshake size={20} style={{color:'#5B6ABA'}}/>, bg:'#EEF0F8', title:'Clear & Collaborative Process', desc:"I guide you through every step — keeping things simple, transparent, and aligned with your vision from brief to launch and beyond." },
  { n:'05', icon:<Rocket size={20} style={{color:'var(--accent)'}}/>, bg:'var(--accent-muted)', title:'Startup Growth Mindset', desc:"I create digital experiences that support your growth — helping you stand out in a competitive market with scalable, future-ready design." },
]

// Each item is its own component so hooks aren't called inside a loop
function BenefitItem({ item, delay }) {
  const ref = useReveal({ delay })
  return (
    <div ref={ref} className="reveal" style={{ display:'grid', gridTemplateColumns:'32px 46px 1fr', gap:18, alignItems:'start', padding:'28px 0', borderBottom:'1px solid var(--tan)', borderTop: delay===0 ? '1px solid var(--tan)' : 'none', transition:'padding-left .3s' }}
      onMouseEnter={e=>e.currentTarget.style.paddingLeft='10px'}
      onMouseLeave={e=>e.currentTarget.style.paddingLeft='0'}>
      <span style={{ fontFamily:'var(--font-mono)', fontSize:'.66rem', color:'var(--brown-light)', paddingTop:3, letterSpacing:'.08em' }}>{item.n}</span>
      <div style={{ width:46, height:46, borderRadius:12, background:item.bg, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>{item.icon}</div>
      <div>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', fontWeight:700, color:'var(--ink)', marginBottom:7 }}>{item.title}</h3>
        <p style={{ fontSize:'.85rem', color:'var(--brown-dark)', lineHeight:1.68 }}>{item.desc}</p>
      </div>
    </div>
  )
}

export default function Benefits() {
  const leftRef = useReveal()
  return (
    <section style={{ background:'var(--cream)', padding:'110px 0' }}>
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
        <div className="two-col-sticky" style={{ display:'grid', gridTemplateColumns:'1fr 1.7fr', gap:90, alignItems:'start' }}>
          <div ref={leftRef} className="reveal-right sticky-left" style={{ position:'sticky', top:90 }}>
            <div className="section-label" style={{ marginBottom:10 }}>Why Work With Me</div>
            <h2 className="section-title" style={{ marginBottom:12 }}>The benefits of<br /><em>working with me</em></h2>
            <p style={{ fontSize:'.97rem', color:'var(--brown-dark)', lineHeight:1.78, fontWeight:300, marginBottom:40, maxWidth:400 }}>Every engagement is built on research, collaboration, and a relentless focus on outcomes — not just outputs.</p>
            <Link to="/contact" style={{ display:'inline-flex', alignItems:'center', gap:9, background:'var(--ink)', color:'var(--cream)', padding:'13px 30px', borderRadius:100, fontSize:'.88rem', fontWeight:500, textDecoration:'none', transition:'background .25s' }}
              onMouseEnter={e=>e.currentTarget.style.background='var(--accent)'}
              onMouseLeave={e=>e.currentTarget.style.background='var(--ink)'}>
              Start a Project <ArrowRight size={15} />
            </Link>
          </div>
          <div>
            {items.map((item, i) => <BenefitItem key={i} item={item} delay={i * 80} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
