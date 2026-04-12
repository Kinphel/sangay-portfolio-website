import { Link } from 'react-router-dom'
import { Monitor, Microscope, Palette, Code2, ArrowRight } from 'lucide-react'
import NetworkCanvas from '../../components/ui/NetworkCanvas'
import useReveal from '../../components/ui/useReveal'
import Footer from '../../components/footer/Footer'

const experiences = [
  { emoji:'💼', color:'var(--blue)', accentRgb:'59,110,248', title:'UI/UX Designer & Frontend Developer', project:'InNeed — Flexible Work Platform', period:'Feb 2023 – June 2023', desc:"Designed a user-friendly minimalist web app connecting freelancers with employers in Bhutan's gig economy.", responsibilities:['Conducted user research to understand worker and employer needs','Designed user-centered interfaces from wireframes to hi-fi','Built responsive React frontend with Tailwind CSS','Collaborated across design and development to ship the product'], tags:['React','Figma','UI/UX','User Research'] },
  { emoji:'🏔️', color:'var(--teal)', accentRgb:'45,125,111', title:'Frontend Developer', project:"Unveil Bhutan — Tourist Booking Platform", period:'Feb 2024 – June 2024', desc:"Developed a tourist booking web app enabling users to explore Bhutan's destinations and book tourism services online.", responsibilities:['Developed full responsive frontend for the travel platform','Implemented booking flows and destination explorer UI','Integrated RESTful APIs for tour data and booking services','Optimised for cross-browser compatibility and mobile'], tags:['React','JavaScript','REST APIs','Responsive Design'] },
  { emoji:'🍔', color:'#F97316', accentRgb:'249,115,22', title:'UI/UX Designer & Backend Developer', project:'MealMonkey — Food Delivery Mobile App', period:'Feb 2024 – June 2024', desc:'Led end-to-end UI/UX design and built the backend for a food delivery app with live tracking.', responsibilities:['Led end-to-end UI/UX design from research to hi-fi Figma screens','Designed full mobile UI: home, browse, cart, tracking screens','Built backend with Node.js, Express.js, and MongoDB','Implemented restaurant listing, menu, and order management APIs'], tags:['Node.js','MongoDB','Figma','Mobile UI'] },
  { emoji:'🌐', color:'var(--accent)', accentRgb:'196,75,43', title:'UI/UX Designer & Frontend Developer', project:'Portfolio Website — Personal Branding', period:'Feb 2024 – June 2024', desc:'Designed and developed a personal portfolio with project showcase, dark/light mode, draggable canvas, and contact form.', responsibilities:['Designed full portfolio UI system in Figma','Developed React + Vite + Tailwind CSS frontend','Built project case study pages with interactive modals','Implemented dark/light mode, smooth animations, and SEO'], tags:['React','Vite','Tailwind CSS','Figma'] },
]

const skills = [
  {t:'UX Research',c:'primary'},{t:'User Testing',c:'teal'},{t:'Figma',c:'gold'},{t:'Wireframing',c:'neutral'},
  {t:'Prototyping',c:'primary'},{t:'Design Systems',c:'teal'},{t:'Journey Mapping',c:'neutral'},
  {t:'React.js',c:'blue'},{t:'Node.js',c:'teal'},{t:'MongoDB',c:'neutral'},{t:'Tailwind CSS',c:'blue'},
  {t:'HTML/CSS',c:'blue'},{t:'Interaction Design',c:'primary'},{t:'A/B Testing',c:'gold'},
]
const clsMap = { primary:'skill-primary', teal:'skill-teal', gold:'skill-gold', blue:'skill-blue', neutral:'skill-neutral' }

// Sub-component — hooks not inside .map()
function ExpCard({ exp, index }) {
  const ref = useReveal({ delay: index * 120 })
  return (
    <div ref={ref} className="reveal" style={{ display:'grid', gridTemplateColumns:'66px 1fr', gap:22, paddingBottom:42, position:'relative' }}>
      {index < experiences.length - 1 && (
        <div style={{ position:'absolute', left:33, top:68, bottom:16, width:1, background:`linear-gradient(to bottom,rgba(${exp.accentRgb},.3),transparent)` }} />
      )}
      <div style={{ width:66, height:66, borderRadius:18, border:'1.5px solid var(--tan)', background:'var(--cream)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, flexShrink:0, position:'relative', zIndex:1, transition:'border-color .3s, transform .3s' }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor=exp.color;e.currentTarget.style.transform='scale(1.06)'}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--tan)';e.currentTarget.style.transform=''}}>
        {exp.emoji}
      </div>
      <div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', color:'var(--brown)', letterSpacing:'.1em', marginBottom:4 }}>{exp.period}</div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:'1.18rem', fontWeight:700, color:'var(--ink)', marginBottom:2 }}>{exp.title}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'.66rem', letterSpacing:'.14em', textTransform:'uppercase', color:exp.color, marginBottom:10 }}>{exp.project}</div>
        <p style={{ fontSize:'.87rem', color:'var(--brown-dark)', lineHeight:1.65, marginBottom:14 }}>{exp.desc}</p>
        <ul style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:14 }}>
          {exp.responsibilities.map((r,i) => (
            <li key={i} style={{ fontSize:'.84rem', color:'var(--brown-dark)', lineHeight:1.55, display:'flex', gap:8 }}>
              <span style={{ color:exp.color, flexShrink:0, fontSize:'.74rem', marginTop:2 }}>→</span> {r}
            </li>
          ))}
        </ul>
        <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
          {exp.tags.map(t => (
            <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.1em', textTransform:'uppercase', padding:'4px 12px', borderRadius:100, background:'var(--sand)', color:'var(--brown)', border:'1px solid var(--tan)' }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const hRef = useReveal()
  const lRef = useReveal()

  return (
    <div style={{ paddingTop:'var(--nav-h)' }}>
      {/* Hero */}
      <section className="hero-section" style={{ position:'relative', overflow:'hidden', padding:'120px 0 100px', minHeight:420, display:'flex', alignItems:'center' }}>
        <NetworkCanvas />
        <div style={{ position:'absolute', inset:0, zIndex:1, pointerEvents:'none', opacity:.015, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize:'200px' }} />
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)', position:'relative', zIndex:2, width:'100%' }}>
          <div ref={hRef} className="reveal">
            <div className="section-label" style={{ marginBottom:12 }}>My Journey</div>
            <h1 className="section-title hero-title-text" style={{ marginBottom:16 }}>Explore My<br/><em>Experience</em></h1>
            <p className="hero-sub-text" style={{ fontSize:'1.05rem', maxWidth:560, lineHeight:1.76, fontWeight:300 }}>A timeline of projects and roles where I've grown as a designer and full-stack developer.</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ background:'var(--warm-white)', padding:'90px 0' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
          <div className="two-col-sticky exp-2col" style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:90, alignItems:'start' }}>
            <div ref={lRef} className="reveal-right sticky-left" style={{ position:'sticky', top:90 }}>
              <div className="section-label" style={{ marginBottom:10 }}>Background</div>
              <h2 className="section-title" style={{ marginBottom:12 }}>Explore My<br /><em>Experience</em></h2>
              <p style={{ fontSize:'.97rem', color:'var(--brown-dark)', lineHeight:1.78, fontWeight:300, marginBottom:28 }}>A blend of design craft, research rigour, and a deep understanding of how full-stack products are built and shipped.</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:9, background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:24, padding:28 }}>
                {skills.map(s => <span key={s.t} className={`skill-pill ${clsMap[s.c]}`}>{s.t}</span>)}
              </div>
            </div>
            <div>
              {experiences.map((exp, i) => <ExpCard key={i} exp={exp} index={i} />)}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
