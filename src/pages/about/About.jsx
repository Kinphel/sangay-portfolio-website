import { MapPin, GraduationCap, Globe, Code2, Palette, Heart, Check, Lightbulb, Download, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import NetworkCanvas from '../../components/ui/NetworkCanvas'
import useReveal from '../../components/ui/useReveal'
import Footer from '../../components/footer/Footer'

const W = { maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }
const tagStyles = { primary:{bg:'var(--accent-muted)',border:'var(--accent)',color:'var(--accent)'}, teal:{bg:'var(--teal-light)',border:'var(--teal)',color:'var(--teal)'}, gold:{bg:'var(--gold-light)',border:'var(--gold)',color:'var(--gold)'}, blue:{bg:'var(--blue-light)',border:'rgba(59,110,248,.3)',color:'var(--blue)'}, neutral:{bg:'var(--sand)',border:'var(--tan)',color:'var(--charcoal)'} }

function Reveal({children,dir='up',delay=0,style={}}){
  const ref=useReveal({delay}); const cls=dir==='right'?'reveal-right':dir==='left'?'reveal-left':'reveal'
  return <div ref={ref} className={cls} style={style}>{children}</div>
}

export default function About() {
  const skills = {
    technical:['HTML & CSS','JavaScript (ES6+)','React.js','Node.js & Express.js','MongoDB','RESTful APIs','Git & Version Control','Figma','Tailwind CSS'],
    soft:['Empathy for Users','Creativity','Problem Solving','Communication','Collaboration','Time Management'],
    languages:['English','Dzongkha','Sharchop'],
  }
  const tsCats=[['React.js','Node.js','MongoDB','Express.js','REST APIs','Git'].map(s=>({t:s,c:'blue'})),['Figma','Wireframing','Prototyping','Design Systems','User Research'].map(s=>({t:s,c:'primary'})),['HTML/CSS','JavaScript','Tailwind CSS'].map(s=>({t:s,c:'teal'}))].flat()

  return (
    <div style={{paddingTop:'var(--nav-h)'}}>
      {/* Hero */}
      <section className="hero-section" style={{position:'relative',overflow:'hidden',padding:'120px 0 100px',minHeight:420,display:'flex',alignItems:'center'}}>
        <NetworkCanvas/>
        <div style={{...W,position:'relative',zIndex:2,width:'100%'}}>
          <Reveal>
            <div className="section-label" style={{marginBottom:12}}>About Your Designer</div>
            <h1 className="section-title hero-title-text" style={{marginBottom:16}}>Nice to meet you!<br/>I'm <em>Sangay Chophel</em></h1>
            <p className="hero-sub-text" style={{fontSize:'1.05rem',maxWidth:560,lineHeight:1.76,fontWeight:300}}>Full Stack Developer & UI/UX Designer from Bhutan — building meaningful digital experiences since 2022.</p>
          </Reveal>
        </div>
      </section>

      {/* Bio + Photo */}
      <section style={{background:'var(--warm-white)',padding:'90px 0'}}>
        <div style={W}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1.4fr',gap:80,alignItems:'start'}}>
            <Reveal dir="right">
              <div style={{position:'relative'}}>
                <div style={{width:'100%',maxWidth:380,aspectRatio:'3/4',borderRadius:32,overflow:'hidden',background:'var(--sand)',border:'1px solid var(--tan)',position:'relative'}}>
                  {/* Replace: <img src="/sangay-photo.jpg" alt="Sangay Chophel" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/> */}
                  <img src="/assets/profile-photo.jpg" alt="Sangay Chophel" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}} onError={(e)=>{e.target.style.display='none';e.target.nextSibling.style.display='flex'}}/>
                  <div style={{position:'absolute',inset:0,display:'none',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:12,color:'var(--brown-light)',fontFamily:'var(--font-mono)',fontSize:'.72rem',textAlign:'center'}}>
                    <div style={{fontSize:72}}>🧑‍💻</div><span>[ Add profile-photo.jpg ]</span>
                  </div>
                </div>
                <div style={{position:'absolute',bottom:-18,right:-18,background:'var(--accent)',borderRadius:16,padding:'16px 22px',color:'white',textAlign:'center'}}>
                  <div style={{fontFamily:'var(--font-display)',fontSize:'2rem',fontWeight:700,letterSpacing:'-.04em',lineHeight:1}}>3+</div>
                  <div style={{fontSize:'.7rem',opacity:.9,marginTop:2}}>Years in Design</div>
                </div>
                <div style={{position:'absolute',top:22,left:-22,background:'var(--cream)',backdropFilter:'blur(12px)',border:'1px solid var(--tan)',borderRadius:100,padding:'8px 15px',fontSize:'.76rem',display:'flex',alignItems:'center',gap:6,color:'var(--ink)'}}>
                  <MapPin size={14} style={{color:'var(--teal)'}}/> Thimphu, Bhutan 🇧🇹
                </div>
              </div>
            </Reveal>
            <div style={{display:'flex',flexDirection:'column',gap:20}}>
              {[
                <div style={{background:'var(--cream)',border:'1px solid var(--tan)',borderRadius:16,padding:24}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}><Heart size={18} style={{color:'var(--accent)'}}/><h3 style={{fontFamily:'var(--font-display)',fontSize:'1.1rem',fontWeight:700,color:'var(--ink)'}}>Professional Summary</h3></div>
                  <p style={{fontSize:'.88rem',color:'var(--brown-dark)',lineHeight:1.76,marginBottom:10}}>Driven Information Technology student specialising in full-stack web development, with hands-on expertise in React, Node.js, Express.js, and MongoDB.</p>
                  <p style={{fontSize:'.88rem',color:'var(--brown-dark)',lineHeight:1.76}}>Passionate about leveraging technology to solve real-world challenges, enhance user experiences, and make a meaningful impact.</p>
                </div>,
                <div style={{background:'var(--cream)',border:'1px solid var(--tan)',borderLeft:'3px solid var(--accent)',borderRadius:'0 16px 16px 0',padding:20}}>
                  <div style={{fontFamily:'var(--font-mono)',fontSize:'.65rem',letterSpacing:'.14em',textTransform:'uppercase',color:'var(--accent)',marginBottom:10,display:'flex',alignItems:'center',gap:6}}><Lightbulb size={13} style={{color:'var(--gold)'}}/> Valuable Background</div>
                  <p style={{fontSize:'.87rem',color:'var(--brown-dark)',lineHeight:1.68}}>As a college student, I have actively worked on numerous projects, gaining hands-on experience and strengthening my ability to manage tasks effectively. Working with different teams has improved my adaptability and understanding of diverse working environments.</p>
                </div>,
                <div style={{background:'var(--cream)',border:'1px solid var(--tan)',borderRadius:16,padding:24}}>
                  <div style={{fontFamily:'var(--font-mono)',fontSize:'.65rem',letterSpacing:'.14em',textTransform:'uppercase',color:'var(--brown)',marginBottom:14,display:'flex',alignItems:'center',gap:6}}><Heart size={12} style={{color:'var(--accent)'}}/> Approach to Work</div>
                  <ul style={{display:'flex',flexDirection:'column',gap:10}}>
                    {['I wrap my clients in care and understanding, like a warm blanket.','I only quote prices after I understand the problem — not thoughtlessly.','I do everything as if for my own mother — with love and meticulousness.'].map((item,i)=>(
                      <li key={i} style={{display:'flex',alignItems:'flex-start',gap:10,fontSize:'.88rem',color:'var(--brown-dark)',lineHeight:1.6}}>
                        <Check size={13} style={{color:'var(--accent)',flexShrink:0,marginTop:3}}/> {item}
                      </li>
                    ))}
                  </ul>
                </div>,
                <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
                  {[['📍','Location','Thimphu, Bhutan'],['🎓','College','Gyelpozhing IT'],['📅','Since','2022']].map(([icon,label,value])=>(
                    <div key={label} style={{background:'var(--cream)',border:'1px solid var(--tan)',borderRadius:12,padding:'14px 16px'}}>
                      <div style={{fontSize:18,marginBottom:6}}>{icon}</div>
                      <div style={{fontFamily:'var(--font-mono)',fontSize:'.6rem',color:'var(--brown)',textTransform:'uppercase',letterSpacing:'.1em',marginBottom:4}}>{label}</div>
                      <div style={{fontSize:'.82rem',fontWeight:500,color:'var(--ink)'}}>{value}</div>
                    </div>
                  ))}
                </div>
              ].map((child,i)=><Reveal key={i} delay={i*100}>{child}</Reveal>)}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section style={{background:'var(--cream)',padding:'90px 0'}}>
        <div style={W}>
          <Reveal><div className="section-label" style={{marginBottom:10}}>Education</div><h2 className="section-title" style={{marginBottom:48}}>Academic <em>Background</em></h2></Reveal>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
            {[{icon:'🎓',school:'Gyelpozhing College of IT',degree:'Bachelor in School of Interactive Design and Development',period:'2023 – 2027',type:"Bachelor's Degree"},{icon:'📚',school:'Karma Academy',degree:'Higher Secondary Education',period:'2021 – 2022',type:'Secondary Education'}].map((edu,i)=>{
              const ref=useReveal({delay:i*120})
              return(
                <div ref={ref} key={i} className="reveal" style={{background:'var(--warm-white)',border:'1px solid var(--tan)',borderRadius:20,padding:28,display:'flex',gap:20,transition:'transform .3s,box-shadow .3s'}}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 12px 40px rgba(26,21,18,.08)'}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
                  <div style={{fontSize:40,flexShrink:0}}>{edu.icon}</div>
                  <div>
                    <div style={{fontFamily:'var(--font-mono)',fontSize:'.62rem',color:'var(--accent)',textTransform:'uppercase',letterSpacing:'.1em',marginBottom:6}}>{edu.type}</div>
                    <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.1rem',fontWeight:700,color:'var(--ink)',marginBottom:6}}>{edu.school}</h3>
                    <p style={{fontSize:'.85rem',color:'var(--brown-dark)',marginBottom:8}}>{edu.degree}</p>
                    <span style={{fontFamily:'var(--font-mono)',fontSize:'.65rem',color:'var(--blue)'}}>{edu.period}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section style={{background:'var(--warm-white)',padding:'90px 0'}}>
        <div style={W}>
          <Reveal><div className="section-label" style={{marginBottom:10}}>Skills & Expertise</div><h2 className="section-title" style={{marginBottom:48}}>What I <em>Work With</em></h2></Reveal>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
            {[
              {icon:<Code2 size={18} style={{color:'var(--blue)'}}/>,title:'Technical Skills',items:skills.technical,colors:['blue','teal','neutral']},
              {icon:<Palette size={18} style={{color:'var(--accent)'}}/>,title:'Soft Skills',items:skills.soft,colors:['primary','gold','neutral']},
              {icon:<Globe size={18} style={{color:'var(--teal)'}}/>,title:'Languages',items:skills.languages,colors:['teal','primary','gold']},
            ].map((group,i)=>{
              const ref=useReveal({delay:i*100})
              const ts=tagStyles
              return(
                <div ref={ref} key={i} className="reveal" style={{background:'var(--cream)',border:'1px solid var(--tan)',borderRadius:20,padding:28}}>
                  <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20}}>{group.icon}<h3 style={{fontFamily:'var(--font-display)',fontSize:'1.05rem',fontWeight:700,color:'var(--ink)'}}>{group.title}</h3></div>
                  <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                    {group.items.map((s,j)=>{const c=group.colors[j%group.colors.length];const t=ts[c];return<span key={s} style={{padding:'6px 14px',borderRadius:100,fontSize:'.78rem',fontWeight:500,border:`1.5px solid ${t.border}`,background:t.bg,color:t.color,display:'inline-block'}}>{s}</span>})}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* References */}
      <section style={{background:'var(--cream)',padding:'90px 0'}}>
        <div style={W}>
          <Reveal><div className="section-label" style={{marginBottom:10}}>References</div><h2 className="section-title" style={{marginBottom:48}}>Who Can <em>Vouch For Me</em></h2></Reveal>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
            {[{name:'Ms. Chimi Dema',role:'Associate Lecturer',org:'GCIT',phone:'+975 17356526',email:'chimi.gcit@rub.edu.bt',emoji:'👩‍🏫'},{name:'Mr. Jigme Tshewang',role:'Project Supervisor',org:'GCIT',phone:'+975 17336792',email:'jigmetshewang.gcit@rub.edu.bt',emoji:'👨‍💼'}].map((r,i)=>{
              const ref=useReveal({delay:i*120})
              return(
                <div ref={ref} key={i} className="reveal" style={{background:'var(--warm-white)',border:'1px solid var(--tan)',borderRadius:20,padding:28}}>
                  <div style={{display:'flex',gap:16,alignItems:'flex-start'}}>
                    <div style={{width:56,height:56,borderRadius:16,background:'var(--sand)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,flexShrink:0}}>{r.emoji}</div>
                    <div>
                      <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.1rem',fontWeight:700,color:'var(--ink)',marginBottom:2}}>{r.name}</h3>
                      <div style={{fontFamily:'var(--font-mono)',fontSize:'.65rem',color:'var(--blue)',textTransform:'uppercase',letterSpacing:'.1em',marginBottom:12}}>{r.role} | {r.org}</div>
                      <div style={{fontSize:'.85rem',color:'var(--brown-dark)',lineHeight:1.8}}>
                        <div>📞 {r.phone}</div>
                        <div>✉️ <a href={`mailto:${r.email}`} style={{color:'var(--blue)',textDecoration:'none'}}>{r.email}</a></div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{background:'var(--ink)',padding:'80px 0',textAlign:'center'}}>
        <div style={{maxWidth:800,margin:'0 auto',padding:'0 var(--container-pad)'}}>
          <Reveal>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,3vw,3rem)',fontWeight:700,color:'var(--cream)',marginBottom:16,letterSpacing:'-.03em'}}>
              Ready to work together<br/>on something <em style={{color:'var(--accent-light)'}}>remarkable?</em>
            </h2>
            <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap',marginTop:32}}>
              <Link to="/contact" style={{display:'inline-flex',alignItems:'center',gap:9,background:'var(--accent)',color:'white',padding:'14px 32px',borderRadius:100,fontSize:'.92rem',fontWeight:500,textDecoration:'none'}}
                onMouseEnter={e=>e.currentTarget.style.background='var(--accent-light)'}
                onMouseLeave={e=>e.currentTarget.style.background='var(--accent)'}>
                Let's Talk <ArrowRight size={15}/>
              </Link>
              <a href="/resume.pdf" download style={{display:'inline-flex',alignItems:'center',gap:8,color:'rgba(250,247,242,.7)',fontSize:'.92rem',fontWeight:500,borderBottom:'1.5px solid rgba(250,247,242,.25)',paddingBottom:2,textDecoration:'none'}}
                onMouseEnter={e=>{e.currentTarget.style.color='var(--cream)';e.currentTarget.style.borderColor='var(--cream)'}}
                onMouseLeave={e=>{e.currentTarget.style.color='rgba(250,247,242,.7)';e.currentTarget.style.borderColor='rgba(250,247,242,.25)'}}>
                <Download size={14}/> Download CV
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
