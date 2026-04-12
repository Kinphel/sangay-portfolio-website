import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Linkedin, Mail, Github, ArrowUp } from 'lucide-react'

export default function Footer() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const socials = [
    { icon:<Linkedin size={16}/>, href:'https://www.linkedin.com/in/sangay-chophel/', label:'LinkedIn' },
    { icon:<Mail size={16}/>, href:'mailto:sangaychophelk@gmail.com', label:'Email' },
    { icon:<Github size={16}/>, href:'https://github.com/', label:'GitHub' },
  ]

  const navGroups = [
    { title:'Navigation', links:[['/','Home'],['/about','About'],['/experience','Experience'],['/projects','Projects'],['/contact','Contact']] },
    { title:'Projects', links:[['/projects/inneed','InNeed'],['/projects/project2','Unknown Bhutan'],['/projects/project3','MealMonkey']] },
    { title:'Contact', plain:['sangaychophelk@gmail.com','Thimphu, Bhutan BT','Available for work'] },
  ]

  const iconStyle = { 
    width:38, 
    height:38, 
    borderRadius:8, 
    background:'rgba(255,255,255,.06)', 
    border:'1px solid rgba(255,255,255,.1)', 
    color:'rgba(250,247,242,.65)', 
    display:'flex', 
    alignItems:'center', 
    justifyContent:'center', 
    textDecoration:'none', 
    transition:'background .25s, transform .2s, color .25s',
    boxShadow:'none',
    outline:'none'
  }

  const linkStyle = { 
    fontSize:'.85rem', 
    color:'rgba(250,247,242,.54)', 
    textDecoration:'none', 
    transition:'color .25s',
    background:'transparent',
    boxShadow:'none',
    outline:'none',
    display:'inline-block'
  }

  return (
    <>
      <footer style={{ background:'#1A1512', color:'#FAF7F2', padding:'72px 0 36px' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
          <div className="footer-4col" style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:60, marginBottom:48 }}>
            {/* Brand */}
            <div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:300, letterSpacing:'.1em', marginBottom:14, color:'#FAF7F2' }}>
                SC—<em style={{ fontStyle:'italic', color:'#E8755A', fontWeight:700 }}>design</em>
              </div>
              <p style={{ fontSize:'.85rem', color:'rgba(250,247,242,.48)', lineHeight:1.7, maxWidth:280, marginBottom:20 }}>
                Full Stack Developer & UI/UX Designer — building conversion-focused, user-centered digital experiences from Bhutan.
              </p>
              <div style={{ display:'flex', gap:9 }}>
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={iconStyle}
                    onMouseEnter={e=>{e.currentTarget.style.background='#E8755A';e.currentTarget.style.color='white';e.currentTarget.style.transform='translateY(-2px)'}}
                    onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.06)';e.currentTarget.style.color='rgba(250,247,242,.65)';e.currentTarget.style.transform=''}}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Nav groups */}
            {navGroups.map(group => (
              <div key={group.title}>
                <h4 style={{ fontFamily:'var(--font-mono)', fontSize:'.64rem', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(250,247,242,.32)', marginBottom:16 }}>{group.title}</h4>
                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
                  {group.links ? group.links.map(([to,label]) => (
                    <li key={to}>
                      <Link to={to} style={linkStyle}
                        onMouseEnter={e=>e.currentTarget.style.color='#FAF7F2'}
                        onMouseLeave={e=>e.currentTarget.style.color='rgba(250,247,242,.54)'}>
                        {label}
                      </Link>
                    </li>
                  )) : group.plain?.map(item => (
                    <li key={item} style={{ fontSize:'.85rem', color:'rgba(250,247,242,.54)' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', borderTop:'1px solid rgba(255,255,255,.07)', paddingTop:28, flexWrap:'wrap', gap:12 }}>
            <p style={{ fontSize:'.76rem', color:'rgba(250,247,242,.28)' }}>© 2026 Sangay Chophel. All rights reserved. · Thimphu, Bhutan BT</p>
            <div style={{ display:'flex', gap:20 }}>
              {['Terms & Conditions','Privacy Policy'].map(l => (
                <a key={l} href="#" style={{ fontSize:'.76rem', color:'rgba(250,247,242,.28)', textDecoration:'none', transition:'color .25s', background:'transparent' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#FAF7F2'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgba(250,247,242,.28)'}>
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
        className={`back-top-btn${visible?' visible':''}`}
        aria-label="Back to top">
        <ArrowUp size={16} />
      </button>
    </>
  )
}
