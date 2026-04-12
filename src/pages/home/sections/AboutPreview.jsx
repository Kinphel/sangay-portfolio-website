import { Link } from 'react-router-dom'
import { MapPin, Lightbulb, Heart, Check, Download, ArrowRight } from 'lucide-react'
import useReveal from '../../../components/ui/useReveal'

export default function AboutPreview() {
  const photoRef = useReveal()
  const contentRef = useReveal({ delay: 200 })
  return (
    <section style={{ background: 'var(--ink)', padding: '110px 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 90, alignItems: 'center' }}>
          {/* Photo */}
          <div ref={photoRef} className="reveal-right" style={{ position: 'relative' }}>
            <div style={{ width: '100%', maxWidth: 380, aspectRatio: '3/4', borderRadius: 32, overflow: 'hidden', background: 'linear-gradient(145deg,#2D3748,#1A202C)', border: '1px solid rgba(255,255,255,.07)', position: 'relative' }}>
              <img src="/assets/profile-photo.jpg" alt="Sangay Chophel" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top center'}} onError={(e)=>{e.target.style.display='none';e.target.nextSibling.style.display='flex'}} />
              <div style={{ position: 'absolute', inset: 0, display: 'none', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, color: 'rgba(255,255,255,.2)', fontFamily: 'var(--font-mono)', fontSize: '.72rem', textAlign: 'center' }}>
                <div style={{ fontSize: 64 }}>🧑‍💻</div>
                <span>[ Add profile-photo.jpg ]</span>
              </div>
            </div>
            {/* Badge */}
            <div style={{ position: 'absolute', bottom: -18, right: -18, background: 'var(--accent)', borderRadius: 16, padding: '16px 22px', color: 'white', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, letterSpacing: '-.04em', lineHeight: 1 }}>3+</div>
              <div style={{ fontSize: '.7rem', opacity: .9, marginTop: 2 }}>Years in Design</div>
            </div>
            {/* Location badge */}
            <div style={{ position: 'absolute', top: 22, left: -22, background: 'rgba(255,255,255,.09)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.14)', color: 'rgba(250,247,242,.9)', borderRadius: 100, padding: '8px 15px', fontSize: '.76rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={14} /> Thimphu, Bhutan 🇧🇹
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="reveal-left">
            <div className="section-label" style={{ color: 'var(--accent-light)', marginBottom: 10 }}>About Your Designer</div>
            <h2 className="section-title" style={{ color: 'var(--cream)', marginBottom: 16 }}>Nice to meet you!<br />I'm <em style={{ color: 'var(--accent-light)' }}>Sangay Chophel</em></h2>
            <p style={{ fontSize: '.95rem', color: 'rgba(250,247,242,.68)', lineHeight: 1.76, marginBottom: 22, fontWeight: 300 }}>
              I'm a UI/UX designer and Full Stack Developer working in design since late 2022, specialising in helping startups create and design websites based on user-centric, UX-driven principles — turning complex user needs into elegant digital experiences.
            </p>
            {/* Valuable fact */}
            <div style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.09)', borderLeft: '3px solid var(--accent)', borderRadius: '0 8px 8px 0', padding: '16px 20px', marginBottom: 22 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--accent-light)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Lightbulb size={13} style={{ color: 'var(--gold)' }} /> Valuable Background
              </div>
              <p style={{ fontSize: '.87rem', color: 'rgba(250,247,242,.74)', lineHeight: 1.68 }}>I bring a unique analytical perspective from years in financial auditing — working across dozens of companies from factories to small organisations. Diving into any unfamiliar niche is a skill refined from that specialty.</p>
            </div>
            {/* Approach */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '.65rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(250,247,242,.38)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Heart size={12} style={{ color: 'var(--accent)' }} /> Approach to work
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['I wrap my clients in care and understanding, like a warm blanket.','I only quote prices after I understand the problem — not thoughtlessly.','I do everything as if for my own mother — with love and meticulousness.'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '.88rem', color: 'rgba(250,247,242,.76)', lineHeight: 1.6 }}>
                    <Check size={13} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--accent)', color: 'white', padding: '13px 30px', borderRadius: 100, fontSize: '.88rem', fontWeight: 500, textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-light)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}>
                Let's Work Together <ArrowRight size={15} />
              </Link>
              <a href="/resume.pdf" download style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'rgba(250,247,242,.7)', fontSize: '.88rem', fontWeight: 500, borderBottom: '1.5px solid rgba(250,247,242,.25)', paddingBottom: 2, textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--cream)'; e.currentTarget.style.borderColor = 'var(--cream)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(250,247,242,.7)'; e.currentTarget.style.borderColor = 'rgba(250,247,242,.25)' }}>
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
