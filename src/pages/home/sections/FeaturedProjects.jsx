import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Briefcase, MapPin, UtensilsCrossed, Users, Search, Bell, Star, TrendingUp } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

const projects = [
  { slug:'/projects/inneed', title:'InNeed', subtitle:'Flexible Work Platform', desc:"Connecting freelancers, students & part-time workers with employers in Bhutan's gig economy.", tags:[{label:'UX Design',cls:'tag-accent'},{label:'Full-Stack',cls:'tag-teal'}], emoji:'💼', year:'2024', role:'UI Designer + Frontend Dev', featured:true, imgPos:'top center', accent:'#3B6EF8' },
  { slug:'/projects/project2', title:'Unknown Bhutan', subtitle:'Travel Platform', desc:'Centralising Bhutan tourism into one seamless digital experience — discover, plan, book.', tags:[{label:'UI/UX',cls:'tag-accent'},{label:'Prototyping',cls:'tag-gold'}], emoji:'🏔️', year:'2025', role:'UI/UX + Prototyping', imgPos:'center center', accent:'#22C55E' },
  { slug:'/projects/project3', title:'MealMonkey', subtitle:'Food Delivery App', desc:'Making food ordering instant, intuitive and enjoyable — browse restaurants, order, track delivery live.', tags:[{label:'Mobile',cls:'tag-blue'},{label:'Full-Stack',cls:'tag-teal'}], emoji:'🍔', year:'2025', role:'UI/UX + Research + Dev', imgPos:'center center', accent:'#F97316' },
]

// Mini UI Preview for InNeed
function InNeedPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', padding:20, display:'flex', flexDirection:'column', gap:12, position:'relative', overflow:'hidden' }}>
      {/* Header bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 12px', background:'rgba(255,255,255,0.05)', borderRadius:8, backdropFilter:'blur(8px)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <Briefcase size={16} style={{ color:'#3B6EF8' }} />
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'.7rem', color:'white', fontWeight:600 }}>InNeed</span>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <Search size={14} style={{ color:'rgba(255,255,255,0.5)' }} />
          <Bell size={14} style={{ color:'rgba(255,255,255,0.5)' }} />
        </div>
      </div>
      {/* Job cards */}
      <div style={{ display:'flex', flexDirection:'column', gap:8, flex:1 }}>
        {[
          { title:'UI Designer', company:'Tech Bhutan', salary:'Nu 25k/mo', icon:<Star size={12} style={{ color:'#FFD700' }} />, hot:true },
          { title:'Web Developer', company:'Dragon Apps', salary:'Nu 30k/mo', icon:<TrendingUp size={12} style={{ color:'#22C55E' }} /> },
          { title:'Content Writer', company:'Media Hub', salary:'Nu 15k/mo', icon:<Users size={12} style={{ color:'#3B6EF8' }} /> },
        ].map((job, i) => (
          <div key={i} style={{ 
            background:'rgba(255,255,255,0.08)', 
            borderRadius:10, 
            padding:'12px 14px', 
            border:'1px solid rgba(255,255,255,0.1)',
            display:'flex', alignItems:'center', justifyContent:'space-between',
            animation:`floatY ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay:`${i * 0.3}s`
          }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                <span style={{ fontSize:'.75rem', fontWeight:600, color:'white' }}>{job.title}</span>
                {job.hot && <span style={{ fontSize:'.5rem', background:'#EF4444', color:'white', padding:'2px 6px', borderRadius:100 }}>HOT</span>}
              </div>
              <div style={{ fontSize:'.6rem', color:'rgba(255,255,255,0.5)', marginTop:2 }}>{job.company}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:'.7rem', fontWeight:600, color:'#3B6EF8' }}>{job.salary}</div>
              {job.icon}
            </div>
          </div>
        ))}
      </div>
      {/* Bottom stats */}
      <div style={{ display:'flex', gap:8 }}>
        {[['150+','Jobs'],['50+','Companies'],['2','User Types']].map(([val, label], i) => (
          <div key={i} style={{ flex:1, background:'rgba(59,110,248,0.15)', borderRadius:8, padding:'8px 10px', textAlign:'center', border:'1px solid rgba(59,110,248,0.2)' }}>
            <div style={{ fontSize:'.85rem', fontWeight:700, color:'#3B6EF8' }}>{val}</div>
            <div style={{ fontSize:'.5rem', color:'rgba(255,255,255,0.6)', textTransform:'uppercase', letterSpacing:'.05em' }}>{label}</div>
          </div>
        ))}
      </div>
      {/* Decorative elements */}
      <div style={{ position:'absolute', top:-20, right:-20, width:100, height:100, borderRadius:'50%', background:'radial-gradient(circle, rgba(59,110,248,0.2) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:-30, left:-30, width:120, height:120, borderRadius:'50%', background:'radial-gradient(circle, rgba(45,125,111,0.15) 0%, transparent 70%)', pointerEvents:'none' }} />
    </div>
  )
}

// Mini UI Preview for Unknown Bhutan
function BhutanPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #064e3b 0%, #065f46 100%)', padding:16, display:'flex', flexDirection:'column', gap:10, position:'relative', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 10px', background:'rgba(255,255,255,0.1)', borderRadius:8 }}>
        <MapPin size={14} style={{ color:'#22C55E' }} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'.65rem', color:'white' }}>Explore Bhutan</span>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, flex:1 }}>
        {['🏔️ Paro','🏛️ Punakha','🌸 Thimphu','🎭 Bumthang'].map((place, i) => (
          <div key={i} style={{ 
            background:'rgba(255,255,255,0.1)', 
            borderRadius:8, 
            padding:10, 
            display:'flex', 
            alignItems:'center', 
            justifyContent:'center',
            fontSize:'.7rem',
            color:'white',
            animation:`floatY ${2.5 + i * 0.3}s ease-in-out infinite`,
            animationDelay:`${i * 0.2}s`
          }}>{place}</div>
        ))}
      </div>
    </div>
  )
}

// Mini UI Preview for MealMonkey  
function MealPreview() {
  return (
    <div style={{ width:'100%', height:'100%', background:'linear-gradient(135deg, #7c2d12 0%, #9a3412 100%)', padding:16, display:'flex', flexDirection:'column', gap:10, position:'relative', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 10px', background:'rgba(255,255,255,0.1)', borderRadius:8 }}>
        <UtensilsCrossed size={14} style={{ color:'#F97316' }} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'.65rem', color:'white' }}>MealMonkey</span>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8, flex:1 }}>
        {['🍕 Pizza Palace','🍔 Burger Hub','🍜 Noodle Box'].map((restaurant, i) => (
          <div key={i} style={{ 
            background:'rgba(255,255,255,0.1)', 
            borderRadius:8, 
            padding:'10px 12px', 
            display:'flex', 
            alignItems:'center', 
            justifyContent:'space-between',
            animation:`floatY ${2.5 + i * 0.4}s ease-in-out infinite`,
            animationDelay:`${i * 0.15}s`
          }}>
            <span style={{ fontSize:'.7rem', color:'white' }}>{restaurant}</span>
            <span style={{ fontSize:'.6rem', color:'#F97316' }}>Order →</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const tagStyles = {
  'tag-accent':{bg:'var(--accent-muted)',color:'var(--accent)'},
  'tag-teal':{bg:'var(--teal-light)',color:'var(--teal)'},
  'tag-gold':{bg:'var(--gold-light)',color:'var(--gold)'},
  'tag-blue':{bg:'var(--blue-light)',color:'var(--blue)'}
}

// Get preview component for each project
function getPreviewComponent(slug) {
  const name = slug.split('/').pop()
  if (name === 'inneed') return <InNeedPreview />
  if (name === 'project2') return <BhutanPreview />
  if (name === 'project3') return <MealPreview />
  return null
}

function ProjectCard({ p, delay, featured }) {
  const ref = useReveal({ delay })
  const projectName = p.slug.split('/').pop()
  
  return (
    <Link ref={ref} to={p.slug} className="reveal project-card-link"
      style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:24, overflow:'hidden', display:'block', color:'inherit', textDecoration:'none', transition:'transform .35s ease, box-shadow .35s ease', ...(featured && {gridRow:'span 2'}) }}
      onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.boxShadow='0 32px 80px rgba(26,21,18,.16)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
      {/* Thumbnail with UI Preview Fallback */}
      <div style={{ position:'relative', overflow:'hidden', aspectRatio:featured?'4/3':'16/10', background:'var(--sand)' }}>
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
        {/* Hover overlay */}
        <div className="card-overlay" style={{ position:'absolute', inset:0, background:'rgba(26,21,18,0)', display:'flex', alignItems:'center', justifyContent:'center', transition:'background .3s', zIndex:3 }}
          onMouseEnter={e=>{e.currentTarget.style.background='rgba(26,21,18,.22)'; const btn=e.currentTarget.querySelector('.view-btn'); if(btn){btn.style.opacity='1';btn.style.transform='translateY(0)'}}}
          onMouseLeave={e=>{e.currentTarget.style.background='rgba(26,21,18,0)'; const btn=e.currentTarget.querySelector('.view-btn'); if(btn){btn.style.opacity='0';btn.style.transform='translateY(12px)'}}}>
          <span className="view-btn" style={{ background:'white', color:'var(--ink)', padding:'9px 22px', borderRadius:100, fontSize:'.8rem', fontWeight:500, display:'inline-flex', alignItems:'center', gap:6, opacity:0, transform:'translateY(12px)', transition:'opacity .3s, transform .3s', boxShadow:'0 4px 16px rgba(0,0,0,.12)' }}>
            View Project <ExternalLink size={14}/>
          </span>
        </div>
        {/* Year badge */}
        <div style={{ position:'absolute', top:14, right:14, background:'rgba(0,0,0,.55)', backdropFilter:'blur(8px)', color:'white', fontFamily:'var(--font-mono)', fontSize:'.6rem', letterSpacing:'.1em', padding:'4px 10px', borderRadius:100, zIndex:4 }}>{p.year}</div>
        {/* Accent line */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:p.accent, zIndex:4 }} />
      </div>
      {/* Info */}
      <div style={{ padding:'24px 28px' }}>
        <div style={{ display:'flex', gap:7, flexWrap:'wrap', marginBottom:10 }}>
          {p.tags.map(t=>(
            <span key={t.label} style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 11px', borderRadius:100, ...tagStyles[t.cls] }}>{t.label}</span>
          ))}
        </div>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:featured?'1.3rem':'1.15rem', fontWeight:700, color:'var(--ink)', marginBottom:7 }}>
          {p.title} <span style={{ color:'var(--accent)' }}>—</span> {p.subtitle}
        </h3>
        <p style={{ fontSize:'.84rem', color:'var(--brown-dark)', lineHeight:1.65, marginBottom:16 }}>{p.desc}</p>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:14, borderTop:'1px solid var(--tan)' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'.65rem', color:'var(--brown)', letterSpacing:'.06em' }}>{p.role}</span>
          <span style={{ display:'inline-flex', alignItems:'center', gap:5, fontSize:'.78rem', fontWeight:500, color:'var(--accent)' }}>
            View Project <ArrowRight size={13}/>
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function FeaturedProjects() {
  const hRef = useReveal()
  return (
    <section style={{ background:'var(--warm-white)', padding:'110px 0' }}>
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
        <div ref={hRef} className="reveal" style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:28, marginBottom:64 }}>
          <div>
            <div className="section-label" style={{ marginBottom:10 }}>Portfolio</div>
            <h2 className="section-title">Browse My<br/><em>Recent Projects</em></h2>
          </div>
          <Link to="/projects"
            style={{ display:'inline-flex', alignItems:'center', gap:8, color:'var(--ink)', fontSize:'.88rem', fontWeight:500, borderBottom:'1.5px solid var(--brown-light)', paddingBottom:2, textDecoration:'none', whiteSpace:'nowrap' }}
            onMouseEnter={e=>{e.currentTarget.style.color='var(--accent)';e.currentTarget.style.borderColor='var(--accent)'}}
            onMouseLeave={e=>{e.currentTarget.style.color='var(--ink)';e.currentTarget.style.borderColor='var(--brown-light)'}}>
            View all projects <ArrowRight size={14}/>
          </Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:22 }}>
          {projects.map((p,i) => <ProjectCard key={p.slug} p={p} delay={i*100} featured={i===0}/>)}
        </div>
      </div>
    </section>
  )
}
