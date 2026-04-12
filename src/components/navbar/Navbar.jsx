import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Sun, Moon, Mail, Menu, X } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const navItems = [
  { label:'Home', to:'/' },
  { label:'About', to:'/about' },
  { label:'Experience', to:'/experience' },
  { label:'Projects', to:'/projects' },
  { label:'Contact', to:'/contact' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>50)
    window.addEventListener('scroll',fn,{passive:true})
    return ()=>window.removeEventListener('scroll',fn)
  },[])
  useEffect(()=>setOpen(false),[location])

  const navBg = scrolled
    ? isDark ? 'rgba(15,13,11,.95)' : 'rgba(250,247,242,.95)'
    : 'transparent'

  return (
    <header style={{position:'fixed',top:0,left:0,right:0,zIndex:500,background:navBg,backdropFilter:scrolled?'blur(22px)':'none',borderBottom:scrolled?`1px solid var(--tan)`:'1px solid transparent',boxShadow:scrolled?'0 2px 12px rgba(26,21,18,.06)':'none',transition:'all .3s ease'}}>
      <div style={{maxWidth:'var(--container-max)',margin:'0 auto',padding:'0 var(--container-pad)',height:'var(--nav-h)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        {/* Logo */}
        <Link to="/" style={{fontFamily:'var(--font-display)',fontSize:'1.35rem',fontWeight:300,color:'var(--ink)',letterSpacing:'.08em',textDecoration:'none'}}>
          SC—<em style={{fontStyle:'italic',color:'var(--accent)',fontWeight:700}}>design</em>
        </Link>
        {/* Desktop nav */}
        <nav style={{display:'flex',gap:36}}>
          {navItems.map(item=>(
            <NavLink key={item.to} to={item.to} end={item.to==='/'}
              style={({isActive})=>({fontFamily:'var(--font-body)',fontSize:'.78rem',fontWeight:500,letterSpacing:'.1em',textTransform:'uppercase',color:isActive?'var(--accent)':isDark?'var(--brown-dark)':'var(--charcoal)',textDecoration:'none',paddingBottom:4,borderBottom:isActive?'1.5px solid var(--accent)':'1.5px solid transparent',transition:'color .25s, border-color .25s'})}
              onMouseEnter={e=>{if(!e.currentTarget.classList.contains('active'))e.currentTarget.style.color='var(--accent)'}}
              onMouseLeave={e=>{if(!e.currentTarget.getAttribute('aria-current'))e.currentTarget.style.color=isDark?'var(--brown-dark)':'var(--charcoal)'}}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        {/* Right */}
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <div style={{display:'flex',alignItems:'center',gap:7,fontFamily:'var(--font-mono)',fontSize:'.62rem',letterSpacing:'.1em',color:'var(--teal)',textTransform:'uppercase'}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'var(--teal)',animation:'pulse 2.2s ease infinite',display:'inline-block'}}/>
            Available · 24/7
          </div>
          <button onClick={toggle} style={{width:36,height:36,borderRadius:'50%',background:'var(--sand)',border:'1px solid var(--tan)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'none',color:'var(--ink)',transition:'background .2s'}} aria-label="Toggle theme">
            {isDark?<Sun size={15}/>:<Moon size={15}/>}
          </button>
          <Link to="/contact" style={{display:'inline-flex',alignItems:'center',gap:7,background:'var(--ink)',color:'var(--cream)',padding:'10px 22px',borderRadius:100,fontFamily:'var(--font-body)',fontSize:'.78rem',fontWeight:500,textDecoration:'none',transition:'background .25s',cursor:'none'}}
            onMouseEnter={e=>e.currentTarget.style.background='var(--accent)'}
            onMouseLeave={e=>e.currentTarget.style.background='var(--ink)'}>
            <Mail size={14}/> Let's talk
          </Link>
          <button onClick={()=>setOpen(p=>!p)} style={{display:'none',width:36,height:36,borderRadius:'50%',background:'var(--sand)',border:'1px solid var(--tan)',alignItems:'center',justifyContent:'center',cursor:'none',color:'var(--ink)'}} className="flex md:hidden">
            {open?<X size={16}/>:<Menu size={16}/>}
          </button>
        </div>
      </div>
      {open&&(
        <div style={{background:'var(--cream)',borderTop:'1px solid var(--tan)',padding:'20px 24px'}}>
          {navItems.map(item=>(
            <NavLink key={item.to} to={item.to} end={item.to==='/'}
              style={{display:'block',padding:'12px 0',fontFamily:'var(--font-body)',fontSize:'.9rem',fontWeight:500,color:'var(--ink)',textDecoration:'none',borderBottom:'1px solid var(--tan)'}}>
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
