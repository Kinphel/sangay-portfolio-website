import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import NetworkCanvas from './NetworkCanvas'
import useReveal from './useReveal'
import Footer from '../footer/Footer'

function Modal({ item, onClose }) {
  if (!item) return null
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:24, background:'rgba(26,21,18,.65)', backdropFilter:'blur(10px)' }}>
      <div onClick={e=>e.stopPropagation()} style={{ position:'relative', width:'100%', maxWidth:580, maxHeight:'88vh', overflowY:'auto', borderRadius:24, padding:36, background:'var(--warm-white)', border:'1px solid var(--tan)', boxShadow:'0 40px 100px rgba(26,21,18,.25)' }}>
        <button onClick={onClose} style={{ position:'absolute', top:16, right:16, width:32, height:32, borderRadius:'50%', background:'var(--sand)', border:'none', cursor:'none', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--ink)' }}>
          <X size={14} />
        </button>
        <div style={{ fontSize:32, marginBottom:12 }}>{item.icon}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.14em', textTransform:'uppercase', color:item.accent, marginBottom:6 }}>{item.number}</div>
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.6rem', fontWeight:700, color:'var(--ink)', marginBottom:12 }}>{item.title}</h3>
        <p style={{ fontSize:'.9rem', color:'var(--brown-dark)', lineHeight:1.76, marginBottom:18 }}>{item.detail}</p>
        {item.bullets && (
          <ul style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:20 }}>
            {item.bullets.map((b,i) => {
              const bulletColors = [item.accent, 'var(--teal)', 'var(--gold)', 'var(--blue)', 'var(--accent)']
              const bulletColor = bulletColors[i % bulletColors.length]
              return (
                <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:'.87rem', color:'var(--brown-dark)' }}>
                  <span style={{ color:bulletColor, flexShrink:0, marginTop:1, fontWeight:600 }}>—</span> 
                  <span style={{ color:'var(--brown-dark)' }}>{b}</span>
                </li>
              )
            })}
          </ul>
        )}
        {/* Image placeholder */}
        <div style={{ width:'100%', height:180, borderRadius:16, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:8, border:`1.5px dashed ${item.accent}40`, background:`${item.accent}05`, position:'relative', overflow:'hidden' }}>
          <img src={`/assets/${item.title.toLowerCase().replace(/\s+/g,'-')}.jpg`} alt={item.title} style={{width:'100%',height:'100%',objectFit:'cover',position:'absolute',inset:0}} onError={(e)=>{e.target.style.display='none';e.target.parentElement.querySelector('.placeholder').style.display='flex'}} />
          <div className="placeholder" style={{ display:'none', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:8 }}>
            <span style={{ fontSize:32 }}>🖼️</span>
            <span style={{ fontFamily:'var(--font-mono)', fontSize:'.72rem', color:'var(--brown-light)' }}>[ Add {item.title.toLowerCase().replace(/\s+/g,'-')}.jpg ]</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function Reveal({ children, dir='up', delay=0, style={} }) {
  const ref = useReveal({ delay })
  const cls = dir==='right'?'reveal-right':dir==='left'?'reveal-left':'reveal'
  return <div ref={ref} className={cls} style={style}>{children}</div>
}

export default function ProjectPage({ project }) {
  const [modal, setModal] = useState(null)
  const { accent, name, tagline, year, role, platform, description,
    emoji, problem, solution, contributions, process, screens, outcomes, ctaText, prevProject, nextProject } = project

  return (
    <div style={{ paddingTop:'var(--nav-h)' }}>
      {/* Hero */}
      <section className="hero-section" style={{ position:'relative', overflow:'hidden', padding:'120px 0 100px', minHeight:420, display:'flex', alignItems:'center' }}>
        <NetworkCanvas />
        <div style={{ position:'absolute', inset:0, zIndex:1, pointerEvents:'none', opacity:.015, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize:'200px' }} />
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)', position:'relative', zIndex:2, width:'100%' }}>
          <Reveal>
            <Link to="/projects" style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:'.85rem', color:'var(--brown)', textDecoration:'none', marginBottom:24, transition:'color .2s' }}
              onMouseEnter={e=>e.currentTarget.style.color='var(--accent)'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--brown)'}>
              <ArrowLeft size={14} /> Back to Projects
            </Link>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'6px 14px', borderRadius:100, fontFamily:'var(--font-mono)', fontSize:'.62rem', letterSpacing:'.12em', textTransform:'uppercase', background:`${accent}15`, color:accent, border:`1px solid ${accent}30`, marginBottom:20, marginLeft:8 }}>
              PROJECT — {year}
            </div>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(3rem,5vw,5.5rem)', fontWeight:700, lineHeight:1.05, letterSpacing:'-.04em', color:'var(--ink)', marginBottom:16 }}>
              <span style={{ color:accent }}>{name}</span><br />
              <span style={{ fontStyle:'italic', fontWeight:400, fontSize:'.65em', color:'var(--brown-dark)' }}>{tagline}</span>
            </h1>
            <p style={{ fontSize:'1rem', color:'var(--brown-dark)', lineHeight:1.76, maxWidth:600, fontWeight:300, marginBottom:24 }}>{description}</p>
            <div style={{ display:'flex', gap:32, flexWrap:'wrap', paddingTop:20, borderTop:'1px solid var(--tan)' }}>
              {[['YEAR',year],['ROLE',role],['PLATFORM',platform]].map(([l,v]) => (
                <div key={l}>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'.6rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--brown)', marginBottom:4 }}>{l}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:700, color:'var(--ink)' }}>{v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hero image */}
      <div style={{ background:'var(--warm-white)', padding:'0 0 0' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'48px var(--container-pad) 0' }}>
          <Reveal>
            <div style={{ width:'100%', height:400, borderRadius:24, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'var(--sand)', border:'1px solid var(--tan)', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', inset:0, opacity:.12, background:`radial-gradient(circle, ${accent}, transparent 70%)` }} />
              <img src={`/assets/${name.toLowerCase().replace(/\s+/g,'-')}-hero.jpg`} alt={name} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top',position:'absolute',inset:0,zIndex:1,transition:'transform .6s ease'}} onMouseEnter={e=>e.target.style.transform='scale(1.02)'} onMouseLeave={e=>e.target.style.transform='scale(1)'} onError={(e)=>{e.target.style.display='none';e.target.parentElement.querySelector('.placeholder').style.display='flex'}} />
              <div className="placeholder" style={{ display:'none', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:2 }}>
                <div style={{ fontSize:72, marginBottom:8 }}>{emoji}</div>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'.72rem', color:'var(--brown-light)' }}>[ Add {name.toLowerCase().replace(/\s+/g,'-')}-hero.jpg ]</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div style={{ background:'var(--warm-white)', padding:'80px 0' }}>
        <div style={{ maxWidth:'var(--container-max)', margin:'0 auto', padding:'0 var(--container-pad)' }}>

          {/* Problem & Solution */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              THE CORE CHALLENGE<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:16 }}>{problem.headline}</h2>
            <p style={{ fontSize:'.97rem', color:'var(--brown-dark)', lineHeight:1.76, marginBottom:32, fontWeight:300 }}>{problem.context}</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
              {/* Problem card */}
              <div style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:20, padding:24 }}>
                <div style={{ width:42, height:42, borderRadius:12, background:`${accent}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, marginBottom:14 }}>⚡</div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', fontWeight:700, color:'var(--ink)', marginBottom:10 }}>The Problem</h3>
                <p style={{ fontSize:'.85rem', color:'var(--brown-dark)', lineHeight:1.68, marginBottom:14 }}>{problem.desc}</p>
                <ul style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  {problem.bullets.map((b,i) => (
                    <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:8, fontSize:'.83rem', color:'var(--brown-dark)' }}>
                      <span style={{ width:6, height:6, borderRadius:'50%', background:'#EF4444', flexShrink:0, marginTop:6 }} />{b}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Solution card */}
              <div style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:20, padding:24 }}>
                <div style={{ width:42, height:42, borderRadius:12, background:`${accent}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, marginBottom:14 }}>🎯</div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', fontWeight:700, color:'var(--ink)', marginBottom:10 }}>The Solution</h3>
                <p style={{ fontSize:'.85rem', color:'var(--brown-dark)', lineHeight:1.68, marginBottom:14 }}>{solution.desc}</p>
                <ul style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  {solution.bullets.map((b,i) => (
                    <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:8, fontSize:'.83rem', color:'var(--brown-dark)' }}>
                      <span style={{ width:6, height:6, borderRadius:'50%', background:accent, flexShrink:0, marginTop:6 }} />{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Contributions — clickable */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              MY CONTRIBUTIONS<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:8 }}>What I Built &<br />How I Built It</h2>
            <p style={{ fontSize:'.9rem', color:'var(--brown-dark)', marginBottom:28, fontWeight:300 }}>Click any card to explore details and deliverables.</p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {contributions.map((c,i) => (
                <button key={i} onClick={() => setModal({ ...c, accent })}
                  style={{ width:'100%', textAlign:'left', background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:20, padding:'20px 24px', cursor:'none', transition:'all .2s', display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16 }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=accent; e.currentTarget.style.boxShadow=`0 8px 32px ${accent}20`; e.currentTarget.style.transform='translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--tan)'; e.currentTarget.style.boxShadow=''; e.currentTarget.style.transform='' }}>
                  <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
                    <div style={{ width:44, height:44, borderRadius:14, background:`${accent}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontFamily:'var(--font-mono)', fontSize:'.6rem', letterSpacing:'.12em', color:accent, marginBottom:4 }}>{c.number}</div>
                      <h4 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', fontWeight:700, color:'var(--ink)', marginBottom:4 }}>{c.title}</h4>
                      <p style={{ fontSize:'.84rem', color:'var(--brown-dark)' }}>{c.desc}</p>
                      <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:10 }}>
                        {c.bullets?.slice(0,3).map((b,j) => {
                          const tagColors = [
                            { bg:`${accent}12`, color:accent },
                            { bg:'var(--teal-light)', color:'var(--teal)' },
                            { bg:'var(--gold-light)', color:'var(--gold)' },
                            { bg:'var(--blue-light)', color:'var(--blue)' }
                          ]
                          const tc = tagColors[j % tagColors.length]
                          return <span key={j} style={{ fontSize:'.65rem', padding:'3px 10px', borderRadius:100, background:tc.bg, color:tc.color, fontFamily:'var(--font-mono)' }}>{b}</span>
                        })}
                      </div>
                    </div>
                  </div>
                  <div style={{ width:32, height:32, borderRadius:'50%', background:`${accent}15`, display:'flex', alignItems:'center', justifyContent:'center', color:accent, flexShrink:0 }}>
                    <ArrowRight size={14} />
                  </div>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Workflow Animation */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              WORKFLOW<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:28 }}>How It All Connects</h2>
            <div style={{ 
              width:'100%', 
              minHeight:280, 
              borderRadius:20, 
              border:`1.5px dashed ${accent}40`, 
              background:`linear-gradient(135deg, ${accent}05, var(--teal-light), ${accent}08)`,
              display:'flex', 
              flexDirection:'column',
              alignItems:'center', 
              justifyContent:'center', 
              gap:16,
              padding:40,
              position:'relative',
              overflow:'hidden'
            }}>
              {/* Animated workflow nodes */}
              <div style={{ display:'flex', alignItems:'center', gap:20, zIndex:1 }}>
                {['Research', 'Design', 'Develop', 'Deploy'].map((step, i) => (
                  <div key={step} style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <div style={{ 
                      width:60, height:60, borderRadius:'50%', 
                      background:`linear-gradient(135deg, ${i % 2 === 0 ? accent : 'var(--teal)'}, ${i % 2 === 0 ? 'var(--accent-light)' : 'var(--blue)'})`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'white', fontWeight:700, fontSize:14,
                      boxShadow:`0 8px 32px ${i % 2 === 0 ? accent : 'var(--teal)'}40`,
                      animation:`floatY ${2 + i * 0.3}s ease-in-out infinite`,
                      animationDelay:`${i * 0.2}s`
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    {i < 3 && (
                      <div style={{ 
                        width:40, height:2, 
                        background:`linear-gradient(90deg, ${accent}, var(--teal))`,
                        borderRadius:1,
                        position:'relative',
                        overflow:'hidden'
                      }}>
                        <div style={{
                          position:'absolute', left:0, top:0, width:'30%', height:'100%',
                          background:'white',
                          animation:'ticker 1.5s linear infinite',
                          opacity:0.6
                        }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:32, marginTop:8, zIndex:1 }}>
                {['Research', 'Design', 'Develop', 'Deploy'].map((step, i) => (
                  <span key={step} style={{ 
                    fontFamily:'var(--font-mono)', 
                    fontSize:'.7rem', 
                    letterSpacing:'.1em',
                    color: i % 2 === 0 ? accent : 'var(--teal)',
                    fontWeight:600
                  }}>{step}</span>
                ))}
              </div>
              {/* Background decorative elements */}
              <div style={{ position:'absolute', top:20, left:30, width:80, height:80, borderRadius:'50%', border:`1px solid ${accent}15`, opacity:0.5 }} />
              <div style={{ position:'absolute', bottom:30, right:40, width:120, height:120, borderRadius:'50%', border:`1px solid var(--teal)`, opacity:0.15 }} />
            </div>
          </Reveal>

          {/* Process */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              DESIGN PROCESS<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:32 }}>How I Approached This Project</h2>
            <div style={{ display:'flex', gap:0, alignItems:'flex-start' }}>
              {process.map((step, i) => (
                <div key={i} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', position:'relative' }}>
                  {i < process.length-1 && <div style={{ position:'absolute', top:20, left:'50%', width:'100%', height:1, background:`linear-gradient(to right,${accent},${accent}40)`, zIndex:0 }} />}
                  <div style={{ width:40, height:40, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, color:'white', background:accent, border:`3px solid var(--warm-white)`, zIndex:1, marginBottom:12 }}>
                    {String(i+1).padStart(2,'0')}
                  </div>
                  <h4 style={{ fontFamily:'var(--font-display)', fontSize:'.95rem', fontWeight:700, color:'var(--ink)', marginBottom:6 }}>{step.title}</h4>
                  <p style={{ fontSize:'.75rem', color:'var(--brown-dark)', lineHeight:1.55, padding:'0 8px' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Screens */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              KEY SCREENS<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:28 }}>Every Screen I Built</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              {screens.map((s,i) => (
                <div key={i} style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:18, padding:22 }}>
                  <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
                    <div style={{ width:32, height:32, borderRadius:'50%', background:accent, color:'white', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, flexShrink:0 }}>{i+1}</div>
                    <div style={{ flex:1 }}>
                      <h4 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:700, color:'var(--ink)', marginBottom:4 }}>{s.title}</h4>
                      <p style={{ fontSize:'.84rem', color:'var(--brown-dark)', marginBottom:14 }}>{s.desc}</p>
                      <div style={{ width:'100%', borderRadius:12, overflow:'hidden', border:`1px solid ${accent}20`, background:'var(--sand)', position:'relative' }}>
                        <img
                          src={`/assets/${name.toLowerCase().replace(/\s+/g,'-')}-screen-${i+1}.jpg`}
                          alt={s.title}
                          style={{ width:'100%', height:'auto', display:'block', maxHeight:520, objectFit:'contain' }}
                          onError={e=>{e.target.style.display='none'; const fb=e.target.nextSibling; if(fb)fb.style.display='flex'}}
                        />
                        <div style={{ display:'none', width:'100%', height:220, alignItems:'center', justifyContent:'center', flexDirection:'column', gap:8 }}>
                          <span style={{ fontSize:32 }}>🖼️</span>
                          <span style={{ fontFamily:'var(--font-mono)', fontSize:'.7rem', color:'var(--brown-light)' }}>[ {name.toLowerCase().replace(/\s+/g,'-')}-screen-{i+1}.jpg ]</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Outcomes */}
          <Reveal style={{ marginBottom:64 }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'.67rem', letterSpacing:'.2em', textTransform:'uppercase', color:accent, display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
              PROJECT OUTCOMES<span style={{ width:36, height:1, background:accent, display:'inline-block' }} />
            </div>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,2.8rem)', fontWeight:700, letterSpacing:'-.03em', color:'var(--ink)', marginBottom:28 }}>Results & Impact</h2>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {outcomes.map((o,i) => (
                <div key={i} style={{ background:'var(--cream)', border:'1px solid var(--tan)', borderRadius:20, padding:'28px 32px', textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(3rem,6vw,5rem)', fontWeight:700, color:accent, lineHeight:1, marginBottom:8 }}>{o.value}</div>
                  <div style={{ fontSize:'.9rem', color:'var(--brown-dark)' }}>{o.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* CTA */}
          <Reveal>
            <div style={{ background:'var(--ink)', borderRadius:24, padding:'48px 40px', textAlign:'center', marginBottom:40 }}>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.6rem,3vw,2.4rem)', fontWeight:700, color:'var(--cream)', marginBottom:20, letterSpacing:'-.03em' }}>
                {ctaText} <em style={{ color:accent }}>meaningful?</em>
              </h2>
              <Link to="/contact" style={{ display:'inline-flex', alignItems:'center', gap:9, background:accent, color:'white', padding:'14px 32px', borderRadius:100, fontSize:'.92rem', fontWeight:500, textDecoration:'none' }}>
                Get in Touch →
              </Link>
            </div>

            {/* Prev / Next */}
            <div style={{ display:'flex', justifyContent:'space-between', paddingTop:24, borderTop:'1px solid var(--tan)' }}>
              {prevProject ? (
                <Link to={prevProject.slug} style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:'.85rem', color:'var(--brown)', textDecoration:'none', transition:'color .2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--accent)'}
                  onMouseLeave={e=>e.currentTarget.style.color='var(--brown)'}>
                  <ArrowLeft size={14} /> {prevProject.name}
                </Link>
              ) : <div />}
              {nextProject && (
                <Link to={nextProject.slug} style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:'.85rem', color:'var(--brown)', textDecoration:'none', transition:'color .2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='var(--accent)'}
                  onMouseLeave={e=>e.currentTarget.style.color='var(--brown)'}>
                  {nextProject.name} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <Modal item={modal} onClose={() => setModal(null)} />

      <Footer />
    </div>
  )
}
