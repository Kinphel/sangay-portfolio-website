import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import NetworkCanvas from '../../../components/ui/NetworkCanvas'

function UXCard() {
  const arcRef = useRef(null)
  const scoreRef = useRef(null)
  const b1=useRef(null),b2=useRef(null),b3=useRef(null),b4=useRef(null)

  useEffect(()=>{
    const t=setTimeout(()=>{
      const bars=[{ref:b1,v:82,bg:'linear-gradient(90deg,#3B6EF8,#6B9FFF)'},{ref:b2,v:61,bg:'linear-gradient(90deg,#B8860B,#FFD07A)'},{ref:b3,v:76,bg:'linear-gradient(90deg,#2D7D6F,#6BFFD4)'},{ref:b4,v:44,bg:'linear-gradient(90deg,#C44B2B,#FF8FA0)'}]
      bars.forEach(b=>{if(b.ref.current){b.ref.current.style.width=b.v+'%';b.ref.current.style.background=b.bg}})
      const overall=66; let n=0
      const iv=setInterval(()=>{
        n=Math.min(n+2,overall)
        if(scoreRef.current)scoreRef.current.textContent=n
        if(arcRef.current)arcRef.current.style.strokeDashoffset=226*(1-n/100)
        if(n>=overall)clearInterval(iv)
      },20)
    },800)
    return ()=>clearTimeout(t)
  },[])

  const card = {background:'rgba(255,255,255,0.82)',backdropFilter:'blur(20px)',border:'1px solid rgba(59,110,248,.14)',borderRadius:24,padding:28,boxShadow:'0 24px 64px rgba(59,110,248,.1), 0 8px 24px rgba(26,21,18,.06)',position:'relative',overflow:'hidden'}

  return (
    <div style={card}>
      <div style={{position:'absolute',top:0,left:0,right:0,height:3,background:'linear-gradient(90deg,#3B6EF8,#a78bfa,#2D7D6F)'}} />
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:22}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'.65rem',letterSpacing:'.14em',textTransform:'uppercase',color:'#8B6F47'}}>UX Health Score</span>
        <div style={{display:'flex',alignItems:'center',gap:5,fontFamily:'var(--font-mono)',fontSize:'.6rem',letterSpacing:'.1em',color:'#2D7D6F',textTransform:'uppercase'}}>
          <span style={{width:5,height:5,borderRadius:'50%',background:'#2D7D6F',animation:'dotPulse 2s infinite',display:'inline-block'}}/>Live Audit
        </div>
      </div>
      {/* Score ring */}
      <div style={{display:'flex',gap:20,alignItems:'center',marginBottom:20}}>
        <div style={{position:'relative',width:88,height:88,flexShrink:0}}>
          <svg viewBox="0 0 88 88" width="88" height="88">
            <defs><linearGradient id="uxG" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#3B6EF8"/><stop offset="100%" stopColor="#2D7D6F"/></linearGradient></defs>
            <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(0,0,0,.06)" strokeWidth="7"/>
            <circle ref={arcRef} cx="44" cy="44" r="36" fill="none" stroke="url(#uxG)" strokeWidth="7" strokeLinecap="round" strokeDasharray="226" strokeDashoffset="226" transform="rotate(-90 44 44)" style={{transition:'stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)'}}/>
          </svg>
          <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
            <span ref={scoreRef} style={{fontFamily:'var(--font-display)',fontSize:'1.7rem',fontWeight:700,color:'#1A1512',lineHeight:1}}>0</span>
            <span style={{fontSize:'.55rem',fontFamily:'var(--font-mono)',letterSpacing:'.1em',textTransform:'uppercase',color:'#8B6F47'}}>/ 100</span>
          </div>
        </div>
        <div style={{flex:1,display:'flex',flexDirection:'column',gap:7}}>
          {[['Clarity',b1],['Speed',b2],['Trust',b3],['CTA',b4]].map(([lbl,ref])=>(
            <div key={lbl} style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontSize:'.62rem',fontFamily:'var(--font-mono)',color:'#8B6F47',width:58,textAlign:'right',letterSpacing:'.04em'}}>{lbl}</span>
              <div style={{flex:1,height:5,background:'rgba(0,0,0,.06)',borderRadius:3,overflow:'hidden'}}>
                <div ref={ref} style={{height:'100%',width:0,borderRadius:3,transition:'width 1.4s cubic-bezier(.4,0,.2,1)'}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Metrics */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10,marginBottom:18}}>
        {[['📈','4.7%','Conversion','↑ +2.1%','#2D7D6F'],['⏱','31%','Bounce Rate','↓ −18%','#C44B2B'],['🎯','3m 24s','Retention','↑ +1m 8s','#2D7D6F']].map(([icon,val,lbl,delta,dc])=>(
          <div key={lbl} style={{background:'rgba(255,255,255,.6)',border:'1px solid rgba(0,0,0,.06)',borderRadius:14,padding:'12px 14px'}}>
            <div style={{fontSize:14,marginBottom:6}}>{icon}</div>
            <div style={{fontFamily:'var(--font-display)',fontSize:'1.3rem',fontWeight:700,color:'#1A1512',lineHeight:1}}>{val}</div>
            <div style={{fontSize:'.58rem',fontFamily:'var(--font-mono)',letterSpacing:'.08em',textTransform:'uppercase',color:'#8B6F47',marginTop:3}}>{lbl}</div>
            <div style={{fontSize:'.62rem',fontFamily:'var(--font-mono)',fontWeight:500,marginTop:5,color:dc}}>{delta}</div>
          </div>
        ))}
      </div>
      {/* Steps */}
      <div style={{display:'flex',alignItems:'center',paddingTop:16,borderTop:'1px solid rgba(0,0,0,.06)'}}>
        {[{l:'Research',done:true,n:'✓',c:'#3B6EF8'},{l:'Strategy',done:true,n:'✓',c:'#2D7D6F'},{l:'Design',active:true,n:'→',c:'#3B6EF8'},{l:'Test',n:'4',c:'#8B6F47'},{l:'Launch',n:'5',c:'#8B6F47'}].map((s,i)=>(
          <>
            <div key={s.l} style={{flex:1,textAlign:'center',padding:'6px 2px'}}>
              <div style={{width:26,height:26,borderRadius:'50%',margin:'0 auto 5px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:600,background:s.active?'#3B6EF8':s.done?`rgba(59,110,248,.1)`:'rgba(0,0,0,.04)',border:`1.5px solid ${s.done||s.active?s.c:'#E2D9CC'}`,color:s.active?'#fff':s.c}}>{s.n}</div>
              <div style={{fontSize:'.58rem',fontFamily:'var(--font-mono)',letterSpacing:'.06em',textTransform:'uppercase',color:'#8B6F47',lineHeight:1.3}}>{s.l}</div>
            </div>
            {i<4&&<div style={{width:20,height:1,background:'#E2D9CC',flexShrink:0}}/>}
          </>
        ))}
      </div>
      {/* Float cards */}
      <div style={{position:'absolute',bottom:-10,left:-40,background:'rgba(255,255,255,.9)',backdropFilter:'blur(12px)',border:'1px solid rgba(59,110,248,.12)',borderRadius:14,padding:'12px 16px',boxShadow:'0 8px 32px rgba(26,21,18,.1)',display:'flex',alignItems:'center',gap:10,animation:'floatY 5s ease-in-out infinite'}}>
        <div style={{width:34,height:34,borderRadius:10,background:'#FFF0EB',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14}}>📊</div>
        <div><div style={{fontFamily:'var(--font-display)',fontSize:'1.2rem',fontWeight:700,color:'#1A1512',lineHeight:1}}>+47%</div><div style={{fontSize:'.6rem',fontFamily:'var(--font-mono)',letterSpacing:'.08em',textTransform:'uppercase',color:'#8B6F47'}}>Avg Conversion Lift</div></div>
      </div>
      <div style={{position:'absolute',top:-14,right:-30,background:'rgba(255,255,255,.9)',backdropFilter:'blur(12px)',border:'1px solid rgba(59,110,248,.12)',borderRadius:14,padding:'12px 16px',boxShadow:'0 8px 32px rgba(26,21,18,.1)',display:'flex',alignItems:'center',gap:10,animation:'floatY 5s ease-in-out infinite',animationDelay:'-2.5s'}}>
        <div style={{width:34,height:34,borderRadius:10,background:'#E6F4F1',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14}}>👥</div>
        <div><div style={{fontFamily:'var(--font-display)',fontSize:'1.2rem',fontWeight:700,color:'#1A1512',lineHeight:1}}>+62%</div><div style={{fontSize:'.6rem',fontFamily:'var(--font-mono)',letterSpacing:'.08em',textTransform:'uppercase',color:'#8B6F47'}}>User Retention</div></div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero-section" style={{minHeight:'100vh',position:'relative',overflow:'hidden',display:'flex',alignItems:'center'}}>
      <NetworkCanvas />
      {/* Dark mode overlay */}
      <div className="dark-hero-overlay" style={{position:'absolute',inset:0,zIndex:1,pointerEvents:'none',opacity:0,transition:'opacity .4s'}} />

      <div style={{maxWidth:'var(--container-max)',margin:'0 auto',padding:`0 var(--container-pad)`,paddingTop:70,paddingBottom:48,width:'100%',position:'relative',zIndex:2}}>
        <div style={{display:'grid',gridTemplateColumns:'1.05fr .95fr',gap:72,alignItems:'center'}}>
          {/* LEFT */}
          <div>
            <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(59,110,248,.08)',border:'1px solid rgba(59,110,248,.22)',color:'#3B6EF8',fontFamily:'var(--font-mono)',fontSize:'.67rem',letterSpacing:'.14em',textTransform:'uppercase',padding:'6px 15px',borderRadius:100,marginBottom:22}}>
              <span style={{width:6,height:6,borderRadius:'50%',background:'#3B6EF8',animation:'dotPulse 2.2s ease infinite',display:'inline-block'}}/>
              Available for projects · 24/7
            </div>
            <p className="hero-greeting" style={{fontFamily:'var(--font-mono)',fontSize:'.8rem',color:'var(--brown)',letterSpacing:'.1em',marginBottom:12}}>Hello There! 👋</p>
            <h1 className="hero-title-text" style={{fontFamily:'var(--font-display)',fontSize:'clamp(3rem,5vw,5.8rem)',fontWeight:700,lineHeight:1.05,letterSpacing:'-.04em',marginBottom:24}}>
              <span className="hero-title-line">I Engineer</span><br/>
              <em className="hero-accent-text" style={{fontStyle:'italic',color:'var(--accent)'}}>Conversion-Focused UX</em><br/>
              <span className="hero-title-line"> That Accelerates</span><br/>
              <span className="hero-title-line">Startup Growth</span>
            </h1>
            <p className="hero-sub-text" style={{fontSize:'1.02rem',maxWidth:480,lineHeight:1.76,fontWeight:300,marginBottom:36}}>
            UI/UX Designer & Full Stack Developer — specialising in creating user-centred digital products through research-driven design and clean, scalable code.
            </p>
            <div style={{display:'flex',alignItems:'center',gap:18,marginBottom:48}}>
              <Link to="/projects" style={{display:'inline-flex',alignItems:'center',gap:9,background:'var(--ink)',color:'var(--cream)',padding:'13px 30px',borderRadius:100,fontSize:'.88rem',fontWeight:500,textDecoration:'none',boxShadow:'0 4px 18px rgba(26,21,18,.14)',transition:'background .25s'}}
                onMouseEnter={e=>e.currentTarget.style.background='var(--accent)'}
                onMouseLeave={e=>e.currentTarget.style.background='var(--ink)'}>
                See My Work <ArrowRight size={16}/>
              </Link>
              <a href="/resume.pdf" download style={{display:'inline-flex',alignItems:'center',gap:8,color:'var(--ink)',fontSize:'.88rem',fontWeight:500,borderBottom:'1.5px solid var(--brown-light)',paddingBottom:2,textDecoration:'none',transition:'color .25s'}}
                onMouseEnter={e=>{e.currentTarget.style.color='var(--accent)';e.currentTarget.style.borderColor='var(--accent)'}}
                onMouseLeave={e=>{e.currentTarget.style.color='var(--ink)';e.currentTarget.style.borderColor='var(--brown-light)'}}>
                <Download size={15}/> Download CV
              </a>
            </div>
            {/* Stats */}
            <div style={{display:'flex',alignItems:'center',paddingTop:32,borderTop:'1px solid var(--tan)'}}>
              {[['3+','Years Designing'],['3','Projects Shipped'],['100%','End-to-End']].map((s,i)=>(
                <>
                  <div key={s[0]} style={{flex:1}}>
                    <div style={{fontFamily:'var(--font-display)',fontSize:'2.4rem',fontWeight:700,color:'var(--ink)',letterSpacing:'-.05em',lineHeight:1}}>
                      {s[0].replace('+','').replace('%','')}<span style={{color:'var(--blue)'}}>{s[0].includes('+')?'+':s[0].includes('%')?'%':''}</span>
                    </div>
                    <span style={{display:'block',fontSize:'.68rem',color:'var(--brown)',textTransform:'uppercase',letterSpacing:'.1em',marginTop:4}}>{s[1]}</span>
                  </div>
                  {i<2&&<div style={{width:1,height:46,background:'var(--tan)',margin:'0 4px'}}/>}
                </>
              ))}
            </div>
          </div>
          {/* RIGHT — UX card */}
          <div style={{position:'relative',padding:'20px 20px 20px 0'}}><UXCard/></div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{position:'absolute',bottom:32,left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:8,zIndex:3,opacity:.4}}>
        <div style={{width:1,height:48,background:'linear-gradient(to bottom,var(--blue),transparent)',animation:'scrollLine 2.2s ease-in-out infinite'}}/>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'.6rem',letterSpacing:'.18em',textTransform:'uppercase',color:'var(--brown)'}}>Scroll</span>
      </div>
    </section>
  )
}
