import { Link } from 'react-router-dom'
import { Mail, Linkedin, MapPin, Send, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'
import { useState } from 'react'

export default function ContactCTA() {
  const hRef = useReveal()
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)
  const handle = (e) => {
    e.preventDefault()
    const link = `mailto:sangaychophelk@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.open(link)
    setSent(true)
    setTimeout(() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }, 4000)
  }
  const inputStyle = { background: 'var(--cream)', border: '1.5px solid var(--tan)', borderRadius: 8, padding: '12px 14px', fontFamily: 'var(--font-body)', fontSize: '.9rem', color: 'var(--ink)', outline: 'none', width: '100%', transition: 'border-color .25s' }

  return (
    <section style={{ background: 'var(--cream)', padding: '110px 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div ref={hRef} className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center', display: 'inline-flex', marginBottom: 10 }}>Get In Touch</div>
          <h2 className="section-title">Let's build something<br /><em>remarkable</em> together</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 90, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <p style={{ fontSize: '.95rem', color: 'var(--brown-dark)', lineHeight: 1.76, marginBottom: 32, fontWeight: 300 }}>Whether you're a startup launching your first website, or an established business wanting to improve UX — I'm here to help.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 30 }}>
              {[
                { href:'mailto:sangaychophelk@gmail.com', icon:<Mail size={18} style={{color:'var(--accent)'}}/>, label:'Email', value:'sangaychophelk@gmail.com' },
                { href:'https://www.linkedin.com/in/sangay-chophel/', icon:<Linkedin size={18} style={{color:'#0A66C2'}}/>, label:'LinkedIn', value:'linkedin.com/in/sangay-chophel', target:'_blank' },
                { href:null, icon:<MapPin size={18} style={{color:'var(--teal)'}}/>, label:'Location', value:'Thimphu, Bhutan 🇧🇹' },
              ].map((item) => {
                const El = item.href ? 'a' : 'div'
                return (
                  <El key={item.label} href={item.href} target={item.target} rel={item.target ? 'noopener noreferrer' : undefined}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', color: 'var(--ink)', padding: '12px 14px', borderRadius: 8, transition: 'background .25s' }}
                    onMouseEnter={item.href ? e => e.currentTarget.style.background = 'var(--sand)' : undefined}
                    onMouseLeave={item.href ? e => e.currentTarget.style.background = '' : undefined}>
                    <div style={{ width: 44, height: 44, borderRadius: 8, background: 'var(--sand)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '.68rem', color: 'var(--brown)', textTransform: 'uppercase', letterSpacing: '.1em' }}>{item.label}</div>
                      <div style={{ fontSize: '.9rem', fontWeight: 500, marginTop: 2 }}>{item.value}</div>
                    </div>
                  </El>
                )
              })}
            </div>

          </div>
          {/* Form */}
          <div style={{ background: 'var(--warm-white)', border: '1px solid var(--tan)', borderRadius: 32, padding: '44px 40px' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: 'var(--brown-dark)' }}>Your email client has opened. I'll reply within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handle}>
                {[
                  { id:'name', label:'Your Name', type:'text', placeholder:"What's your name?", required:true },
                  { id:'email', label:'Email Address', type:'email', placeholder:'your@email.com', required:true },
                ].map(f => (
                  <div key={f.id} style={{ marginBottom: 18 }}>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '.67rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--brown)', display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input type={f.type} required={f.required} placeholder={f.placeholder} value={form[f.id]} onChange={e => setForm(p => ({...p, [f.id]: e.target.value}))}
                      style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue)'} onBlur={e => e.target.style.borderColor = 'var(--tan)'} />
                  </div>
                ))}
                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '.67rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--brown)', display: 'block', marginBottom: 6 }}>Subject</label>
                  <select value={form.subject} onChange={e => setForm(p => ({...p, subject: e.target.value}))} style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                    <option value="">— Select a topic —</option>
                    {['New Website Project','UX Audit / Redesign','UX Research','Design System','Full Stack Development','Other'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '.67rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--brown)', display: 'block', marginBottom: 6 }}>Your Message</label>
                  <textarea required rows={5} placeholder="Tell me about your project…" value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))}
                    style={{ ...inputStyle, height: 120, resize: 'none' }} onFocus={e => e.target.style.borderColor = 'var(--blue)'} onBlur={e => e.target.style.borderColor = 'var(--tan)'} />
                </div>
                <button type="submit" style={{ width: '100%', background: 'var(--ink)', color: 'var(--cream)', padding: 14, borderRadius: 100, fontFamily: 'var(--font-body)', fontSize: '.92rem', fontWeight: 500, cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background .25s', marginTop: 8, border: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}>
                  Send Message <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
