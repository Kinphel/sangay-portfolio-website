import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Briefcase, MapPin, UtensilsCrossed, Users, Search, Bell, Star, TrendingUp } from 'lucide-react'
import NetworkCanvas from '../../components/ui/NetworkCanvas'
import useReveal from '../../components/ui/useReveal'
import Footer from '../../components/footer/Footer'

// Mini UI Preview for InNeed
function InNeedPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', padding:16, display:'flex', flexDirection:'column', gap:10, position:'relative', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'6px 10px', background:'rgba(255,255,255,0.05)', borderRadius:6, backdropFilter:'blur(8px)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <Briefcase size={14} style={{ color:'#3B6EF8' }} />
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'.6rem', color:'white', fontWeight:600 }}>InNeed</span>
        </div>
        <div style={{ display:'flex', gap:6 }}>
          <Search size={12} style={{ color:'rgba(255,255,255,0.5)' }} />
          <Bell size={12} style={{ color:'rgba(255,255,255,0.5)' }} />
        </div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:6, flex:1 }}>
        {[
          { title:'UI Designer', company:'Tech Bhutan', hot:true },
          { title:'Web Developer', company:'Dragon Apps' },
        ].map((job, i) => (
          <div key={i} style={{ background:'rgba(255,255,255,0.08)', borderRadius:8, padding:'10px 12px', border:'1px solid rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'space-between', animation:`floatY ${3 + i * 0.5}s ease-in-out infinite`, animationDelay:`${i * 0.3}s` }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:'.65rem', fontWeight:600, color:'white' }}>{job.title}</span>
                {job.hot && <span style={{ fontSize:'.45rem', background:'#EF4444', color:'white', padding:'1px 4px', borderRadius:100 }}>HOT</span>}
              </div>
              <div style={{ fontSize:'.5rem', color:'rgba(255,255,255,0.5)', marginTop:1 }}>{job.company}</div>
            </div>
            <Star size={10} style={{ color:'#FFD700' }} />
          </div>
        ))}
      </div>
      <div style={{ display:'flex', gap:6 }}>
        {[['150+','Jobs'],['50+','Companies']].map(([val, label], i) => (
          <div key={i} style={{ flex:1, background:'rgba(59,110,248,0.15)', borderRadius:6, padding:'6px 8px', textAlign:'center', border:'1px solid rgba(59,110,248,0.2)' }}>
            <div style={{ fontSize:'.7rem', fontWeight:700, color:'#3B6EF8' }}>{val}</div>
            <div style={{ fontSize:'.4rem', color:'rgba(255,255,255,0.6)', textTransform:'uppercase' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Mini UI Preview for Unknown Bhutan
function BhutanPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #064e3b 0%, #065f46 100%)', padding:14, display:'flex', flexDirection:'column', gap:8, position:'relative', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 8px', background:'rgba(255,255,255,0.1)', borderRadius:6 }}>
        <MapPin size={12} style={{ color:'#22C55E' }} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'.55rem', color:'white' }}>Explore Bhutan</span>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, flex:1 }}>
        {['Paro','Punakha','Thimphu','Bumthang'].map((place, i) => (
          <div key={i} style={{ background:'rgba(255,255,255,0.1)', borderRadius:6, padding:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.55rem', color:'white', animation:`floatY ${2.5 + i * 0.3}s ease-in-out infinite`, animationDelay:`${i * 0.2}s` }}>{place}</div>
        ))}
      </div>
    </div>
  )
}

// Mini UI Preview for MealMonkey  
function MealPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #7c2d12 0%, #9a3412 100%)', padding:14, display:'flex', flexDirection:'column', gap:8, position:'relative', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 8px', background:'rgba(255,255,255,0.1)', borderRadius:6 }}>
        <UtensilsCrossed size={12} style={{ color:'#F97316' }} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'.55rem', color:'white' }}>MealMonkey</span>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:6, flex:1 }}>
        {['Pizza Palace','Burger Hub'].map((restaurant, i) => (
          <div key={i} style={{ background:'rgba(255,255,255,0.1)', borderRadius:6, padding:'8px 10px', display:'flex', alignItems:'center', justifyContent:'space-between', animation:`floatY ${2.5 + i * 0.4}s ease-in-out infinite`, animationDelay:`${i * 0.15}s` }}>
            <span style={{ fontSize:'.6rem', color:'white' }}>{restaurant}</span>
            <span style={{ fontSize:'.5rem', color:'#F97316' }}>Order</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getPreviewComponent(slug) {
  const name = slug.split('/').pop()
  if (name === 'inneed') return <InNeedPreview />
  if (name === 'project2') return <BhutanPreview />
  if (name === 'project3') return <MealPreview />
  return null
}

const projects = [
  { slug:'/projects/inneed', title:'InNeed', subtitle:'Flexible Work Platform', year:'2024', role:'UI Designer + Frontend Dev', platform:'Web Application', desc:"A web application connecting freelancers, students, and part-time workers with employers in Bhutan's gig economy.", tags:[{label:'UX Design',bg:'var(--accent-muted)',color:'var(--accent)'},{label:'Full-Stack',bg:'var(--teal-light)',color:'var(--teal)'}], emoji:'💼', accent:'#3B6EF8', imgPos:'top center', stats:[['3×','Faster job discovery'],['100%','End-to-end ownership'],['2','User types served']], featured:true },
  { slug:'/projects/project2', title:'Unknown Bhutan', subtitle:'Travel Platform', year:'2025', role:'UI/UX + Prototyping', platform:'Web Application', desc:'A web-based travel booking platform — centralising destinations, tours, and booking in one seamless experience.', tags:[{label:'UI/UX',bg:'var(--accent-muted)',color:'var(--accent)'},{label:'Prototyping',bg:'var(--gold-light)',color:'var(--gold)'}], emoji:'🏔️', accent:'#22C55E', imgPos:'center center', stats:[['5+','Screens designed'],['100%','End-to-end ownership'],['1','Centralised platform']] },
  { slug:'/projects/project3', title:'MealMonkey', subtitle:'Food Delivery App', year:'2025', role:'UI/UX + Research + Dev', platform:'Mobile Application', desc:'A mobile application making food ordering instant and enjoyable — browse restaurants, order, and track delivery live.', tags:[{label:'Mobile',bg:'var(--blue-light)',color:'var(--blue)'},{label:'Full-Stack',bg:'var(--teal-light)',color:'var(--teal)'}], emoji:'🍔', accent:'#F97316', imgPos:'center center', stats:[['3×','Faster ordering'],['100%','End-to-end ownership'],['4+','Screens built']] },
]

function ProjectCard({ p, delay }) {
  const ref = useReveal({ delay })
  const projectName = p.slug.split('/').pop()
  return (
    <Link ref={ref} to={p.slug} className="reveal hover-lift"
      style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:24, overflow:'hidden', display:'block', color:'inherit', textDecoration:'none', ...(p.featured && {gridRow:'span 2'}) }}>
      {/* Image with UI Preview Fallback */}
      <div style={{ position:'relative', overflow:'hidden', aspectRatio:p.featured?'4/3':'16/10', background:'var(--sand)' }}>
        {/* Show UI Preview by default */}
        <div style={{ position:'absolute', inset:0, zIndex:1 }}>
          {getPreviewComponent(p.slug)}
        </div>
        {/* Actual image on top if it loads */}
        <img
          src={`/assets/${projectName}-thumb.jpg`}
          alt={p.title}
          style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:p.imgPos, position:'absolute', inset:0, transition:'transform .55s ease', zIndex:2 }}
          onMouseEnter={e=>e.target.style.transform='scale(1.04)'}
          onMouseLeave={e=>e.target.style.transform='scale(1)'}
          onError={e=>{e.target.style.display='none'}}
        />
        <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:p.accent, zIndex:3 }} />
        <div style={{ position:'absolute', top:14, left:14, background:'rgba(0,0,0,.55)', backdropFilter:'blur(8px)', color:'white', fontFamily:'var(--font-mono)', fontSize:'.6rem', letterSpacing:'.1em', padding:'4px 10px', borderRadius:100, zIndex:3 }}>{p.year}</div>
      </div>
      {/* Info */}
      <div style={{ padding:'24px 28px' }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'.6rem', color:'var(--brown)', letterSpacing:'.1em', marginBottom:10 }}>{p.role} · {p.platform}</div>
        <div style={{ display:'flex', gap:7, flexWrap:'wrap', marginBottom:12 }}>
          {p.tags.map(t=><span key={t.label} style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 11px', borderRadius:100, background:t.bg, color:t.color }}>{t.label}</span>)}
        </div>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:p.featured?'1.4rem':'1.15rem', fontWeight:700, color:'var(--ink)', marginBottom:8 }}>
          {p.title} <em style={{ fontStyle:'italic', color:'var(--accent)' }}>— {p.subtitle}</em>
        </h3>
        <p style={{ fontSize:'.84rem', color:'var(--brown-dark)', lineHeight:1.65, marginBottom:16 }}>{p.desc}</p>
        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:16, padding:14, borderRadius:14, background:'var(--sand)' }}>
          {p.stats.map(([val,lbl])=>(
            <div key={lbl} style={{ textAlign:'center' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', fontWeight:700, color:p.accent }}>{val}</div>
              <div style={{ fontSize:'.6rem', fontFamily:'var(--font-mono)', color:'var(--brown)', marginTop:2 }}>{lbl}</div>
            </div>
          ))}
        </div>
        <span style={{ display:'inline-flex', alignItems:'center', gap:6, fontFamily:'var(--font-mono)', fontSize:'.72rem', letterSpacing:'.06em', color:p.accent }}>
          View Project <ArrowRight size={12}/>
        </span>
      </div>
    </Link>
  )
}

export default function Projects() {
  const hRef = useReveal()
  return (
    <div style={{ paddingTop:'var(--nav-h)' }}>
      <section className="hero-section" style={{ position:'relative', overflow:'hidden', padding:'120px 0 100px', minHeight:380, display:'flex', alignItems:'center' }}>
        <NetworkCanvas/>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)', position:'relative', zIndex:2, width:'100%' }}>
          <div ref={hRef} className="reveal">
            <div className="section-label" style={{ marginBottom:12 }}>Portfolio</div>
            <h1 className="section-title hero-title-text" style={{ marginBottom:16 }}>Browse My <em>Recent Projects</em></h1>
            <p className="hero-sub-text" style={{ fontSize:'1.05rem', maxWidth:520, lineHeight:1.76, fontWeight:300 }}>Real-world projects I've researched, designed, and built — each solving a specific problem for real users.</p>
          </div>
        </div>
      </section>
      <section style={{ background:'var(--warm-white)', padding:'90px 0' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:22 }}>
            {projects.map((p,i)=><ProjectCard key={p.slug} p={p} delay={i*120}/>)}
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  )
}
