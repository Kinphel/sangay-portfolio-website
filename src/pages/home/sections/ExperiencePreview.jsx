import { Link } from 'react-router-dom'
import { Monitor, Microscope, Palette, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

const skills = [
  {t:'UX Research',c:'primary'},{t:'User Testing',c:'teal'},{t:'Figma',c:'gold'},{t:'Wireframing',c:'neutral'},
  {t:'Prototyping',c:'primary'},{t:'Design Systems',c:'teal'},{t:'Journey Mapping',c:'neutral'},
  {t:'React.js',c:'blue'},{t:'Node.js',c:'teal'},{t:'MongoDB',c:'neutral'},{t:'Tailwind CSS',c:'blue'},
  {t:'HTML/CSS',c:'blue'},{t:'Interaction Design',c:'primary'},{t:'A/B Testing',c:'gold'},
]
const clsMap = { primary:'skill-primary', teal:'skill-teal', gold:'skill-gold', blue:'skill-blue', neutral:'skill-neutral' }

const roles = [
  { icon:<Monitor size={24} style={{color:'var(--accent)'}}/>, title:'UI/UX Designer', type:'Responsibility', items:['Conduct user research to understand user needs.','Design user-centered website interfaces.','Create wireframes and interactive prototypes.','Collaborate with developers to implement designs.'] },
  { icon:<Microscope size={24} style={{color:'var(--teal)'}}/>, title:'UX Researcher', type:'Responsibility', items:['Conduct usability testing and user interviews.','Analyse insights to improve user experience.','Create user personas and journey maps.'] },
  { icon:<Palette size={24} style={{color:'var(--gold)'}}/>, title:'Full Stack Developer', type:'Responsibility', items:['Build scalable React frontends with clean component architecture.','Develop Node.js & Express.js backend APIs.','Manage MongoDB databases and REST API integrations.'] },
]

// Sub-component so hooks aren't called inside .map()
function RoleItem({ role, index, isLast }) {
  const ref = useReveal({ delay: index * 120 })
  return (
    <div ref={ref} className="reveal-left" style={{ display:'grid', gridTemplateColumns:'66px 1fr', gap:22, paddingBottom:42, position:'relative' }}>
      {!isLast && <div style={{ position:'absolute', left:33, top:68, bottom:16, width:1, background:'linear-gradient(to bottom,var(--tan),transparent)' }} />}
      <div style={{ width:66, height:66, borderRadius:18, border:'1.5px solid var(--tan)', background:'var(--cream)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, position:'relative', zIndex:1, transition:'border-color .3s' }}
        onMouseEnter={e=>e.currentTarget.style.borderColor='var(--blue)'}
        onMouseLeave={e=>e.currentTarget.style.borderColor='var(--tan)'}>
        {role.icon}
      </div>
      <div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:'1.15rem', fontWeight:700, color:'var(--ink)', marginBottom:2 }}>{role.title}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'.65rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--blue)', marginBottom:10 }}>{role.type}</div>
        <ul style={{ display:'flex', flexDirection:'column', gap:6 }}>
          {role.items.map((item, j) => (
            <li key={j} style={{ fontSize:'.84rem', color:'var(--brown-dark)', lineHeight:1.55, display:'flex', gap:8 }}>
              <span style={{ color:'var(--blue)', flexShrink:0, fontSize:'.74rem', marginTop:2 }}>→</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function ExperiencePreview() {
  const lRef = useReveal()
  return (
    <section style={{ background:'var(--warm-white)', padding:'110px 0' }}>
      <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
        <div className="two-col-sticky exp-2col" style={{ display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:90, alignItems:'start' }}>
          <div ref={lRef} className="reveal-right sticky-left" style={{ position:'sticky', top:90 }}>
            <div className="section-label" style={{ marginBottom:10 }}>Background</div>
            <h2 className="section-title" style={{ marginBottom:12 }}>Explore My<br /><em>Experience</em></h2>
            <p style={{ fontSize:'.97rem', color:'var(--brown-dark)', lineHeight:1.78, fontWeight:300, marginBottom:28 }}>A blend of design craft, research rigour, and full-stack development — building products that actually work.</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:9, background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:24, padding:28 }}>
              {skills.map(s => <span key={s.t} className={`skill-pill ${clsMap[s.c]}`}>{s.t}</span>)}
            </div>
            <Link to="/experience" style={{ display:'inline-flex', alignItems:'center', gap:8, marginTop:24, color:'var(--ink)', fontSize:'.88rem', fontWeight:500, borderBottom:'1.5px solid var(--brown-light)', paddingBottom:2, textDecoration:'none', transition:'color .25s' }}
              onMouseEnter={e=>{e.currentTarget.style.color='var(--accent)';e.currentTarget.style.borderColor='var(--accent)'}}
              onMouseLeave={e=>{e.currentTarget.style.color='var(--ink)';e.currentTarget.style.borderColor='var(--brown-light)'}}>
              Full Timeline <ArrowRight size={14} />
            </Link>
          </div>
          <div>
            {roles.map((r, i) => <RoleItem key={i} role={r} index={i} isLast={i === roles.length - 1} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
