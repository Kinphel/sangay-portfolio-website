import { useState } from 'react'
import { Mail, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react'
import NetworkCanvas from '../../components/ui/NetworkCanvas'
import useReveal from '../../components/ui/useReveal'
import Footer from '../../components/footer/Footer'

export default function Contact() {
  const hRef = useReveal()
  const leftRef = useReveal({ delay: 100 })
  const formRef = useReveal({ delay: 200 })
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const inputStyle = { background:'var(--cream)', border:'1.5px solid var(--tan)', borderRadius:8, padding:'12px 14px', fontFamily:'var(--font-body)', fontSize:'.9rem', color:'var(--ink)', outline:'none', width:'100%', transition:'border-color .25s, box-shadow .25s' }

  const handle = (e) => {
    e.preventDefault()
    const link = `mailto:sangaychophelk@gmail.com?subject=${encodeURIComponent(form.subject||'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.open(link)
    setSent(true)
    setTimeout(() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }, 5000)
  }

  return (
    <div style={{ paddingTop:'var(--nav-h)' }}>
      {/* Hero */}
      <section className="hero-section" style={{ position:'relative', overflow:'hidden', padding:'120px 0 100px', minHeight:420, display:'flex', alignItems:'center' }}>
        <NetworkCanvas />
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)', position:'relative', zIndex:2, width:'100%' }}>
          <div ref={hRef} className="reveal" style={{ textAlign:'center' }}>
            <div className="section-label" style={{ justifyContent:'center', display:'inline-flex', marginBottom:12 }}>Get In Touch</div>
            <h1 className="section-title hero-title-text" style={{ marginBottom:16 }}>Let's build something<br /><em>remarkable</em> together</h1>
            <p className="hero-sub-text" style={{ fontSize:'1.05rem', maxWidth:560, lineHeight:1.76, fontWeight:300, margin:'0 auto' }}>Whether you're a startup launching your first website, or an established business wanting to improve UX — I'm here to help.</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ background:'var(--warm-white)', padding:'90px 0' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:90, alignItems:'start' }}>
            {/* Left info */}
            <div ref={leftRef} className="reveal-right">
              <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:32 }}>
                {[
                  { href:'mailto:sangaychophelk@gmail.com', icon:<Mail size={18} style={{color:'var(--accent)'}}/>, iconBg:'var(--accent-muted)', label:'Email', value:'sangaychophelk@gmail.com' },
                  { href:'https://www.linkedin.com/in/sangay-chophel/', icon:<Linkedin size={18} style={{color:'#0A66C2'}}/>, iconBg:'#EEF3FF', label:'LinkedIn', value:'linkedin.com/in/sangay-chophel', target:'_blank' },
                  { href:null, icon:<MapPin size={18} style={{color:'var(--teal)'}}/>, iconBg:'var(--teal-light)', label:'Location', value:'Thimphu, Bhutan 🇧🇹' },
                ].map(item => {
                  const El = item.href ? 'a' : 'div'
                  return (
                    <El key={item.label} href={item.href} target={item.target} rel={item.target?'noopener noreferrer':undefined}
                      style={{ display:'flex', alignItems:'center', gap:14, textDecoration:'none', color:'var(--ink)', padding:'12px 14px', borderRadius:12, transition:'background .25s' }}
                      onMouseEnter={item.href ? e=>e.currentTarget.style.background='var(--sand)' : undefined}
                      onMouseLeave={item.href ? e=>e.currentTarget.style.background='' : undefined}>
                      <div style={{ width:44, height:44, borderRadius:10, background:item.iconBg, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>{item.icon}</div>
                      <div>
                        <div style={{ fontSize:'.68rem', color:'var(--brown)', textTransform:'uppercase', letterSpacing:'.1em', fontFamily:'var(--font-mono)' }}>{item.label}</div>
                        <div style={{ fontSize:'.9rem', fontWeight:500, marginTop:2 }}>{item.value}</div>
                      </div>
                    </El>
                  )
                })}
              </div>

              {/* Availability */}
              <div style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:16, padding:20, marginBottom:24 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background:'#22C55E', animation:'dotPulse 2s ease infinite', display:'inline-block' }} />
                  <span style={{ fontWeight:500, color:'var(--ink)', fontSize:'.9rem' }}>Currently Available</span>
                </div>
                <p style={{ fontSize:'.84rem', color:'var(--brown-dark)', lineHeight:1.65 }}>Open to freelance projects, collaborations, and full-time opportunities in UI/UX design or full-stack development.</p>
              </div>


            </div>

            {/* Form */}
            <div ref={formRef} className="reveal" style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:32, padding:'44px 40px' }}>
              {sent ? (
                <div style={{ textAlign:'center', padding:'40px 0' }}>
                  <CheckCircle size={56} style={{ color:'var(--teal)', margin:'0 auto 16px' }} />
                  <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:700, color:'var(--ink)', marginBottom:8 }}>Message Sent!</h3>
                  <p style={{ color:'var(--brown-dark)' }}>Your email client has opened. I'll reply within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handle}>
                  <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:700, color:'var(--ink)', marginBottom:24 }}>Send me a message</h2>
                  {[
                    { id:'name', label:"Your Name", type:'text', placeholder:"What's your name?", req:true },
                    { id:'email', label:'Email Address', type:'email', placeholder:'your@email.com', req:true },
                  ].map(f => (
                    <div key={f.id} style={{ marginBottom:18 }}>
                      <label style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--brown)', display:'block', marginBottom:6 }}>{f.label}</label>
                      <input type={f.type} required={f.req} placeholder={f.placeholder} value={form[f.id]} onChange={e=>setForm(p=>({...p,[f.id]:e.target.value}))}
                        style={inputStyle} onFocus={e=>e.target.style.borderColor='var(--blue)'} onBlur={e=>e.target.style.borderColor='var(--tan)'} />
                    </div>
                  ))}
                  <div style={{ marginBottom:18 }}>
                    <label style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--brown)', display:'block', marginBottom:6 }}>Subject</label>
                    <select value={form.subject} onChange={e=>setForm(p=>({...p,subject:e.target.value}))} style={{ ...inputStyle, cursor:'pointer', appearance:'none' }}>
                      <option value="">— Select a topic —</option>
                      {['New Website Project','UX Audit / Redesign','UX Research','Design System','Full Stack Development','Other'].map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom:18 }}>
                    <label style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--brown)', display:'block', marginBottom:6 }}>Your Message</label>
                    <textarea required rows={5} placeholder="Tell me about your project…" value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))}
                      style={{ ...inputStyle, height:120, resize:'none' }} onFocus={e=>e.target.style.borderColor='var(--blue)'} onBlur={e=>e.target.style.borderColor='var(--tan)'} />
                  </div>
                  <button type="submit" style={{ width:'100%', background:'var(--ink)', color:'var(--cream)', padding:14, borderRadius:100, fontFamily:'var(--font-body)', fontSize:'.92rem', fontWeight:500, cursor:'none', display:'flex', alignItems:'center', justifyContent:'center', gap:8, transition:'background .25s', border:'none' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--accent)'}
                    onMouseLeave={e=>e.currentTarget.style.background='var(--ink)'}>
                    Send Message <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
