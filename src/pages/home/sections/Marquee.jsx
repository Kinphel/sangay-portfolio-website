const items = ['User-Centered Design','Startup Growth','Conversion Optimization','Research-Driven UX','Wireframing & Prototyping','Design Systems','Interaction Design','Usability Testing','Information Architecture','Journey Mapping']
export default function Marquee() {
  const all = [...items, ...items]
  return (
    <div style={{ background: 'var(--ink)', padding: '16px 0', overflow: 'hidden' }}>
      <div className="marquee-track">
        {all.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 16, padding: '0 28px', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '.95rem', color: 'rgba(250,247,242,.7)', whiteSpace: 'nowrap' }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block', flexShrink: 0 }} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
