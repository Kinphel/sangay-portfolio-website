const items = ['Website Design','User-Centered Design','Interaction Design','UI/UX Design','Startup Strategy','Conversion Design','Research & Testing','Full Stack Dev']
export default function Ticker() {
  const all = [...items, ...items]
  return (
    <div style={{ background: 'var(--sand)', borderTop: '1px solid var(--tan)', borderBottom: '1px solid var(--tan)', padding: '13px 0', overflow: 'hidden' }}>
      <div className="ticker-track">
        {all.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '0 22px', fontFamily: 'var(--font-mono)', fontSize: '.7rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--brown)', whiteSpace: 'nowrap' }}>
            <span style={{ color: 'var(--accent)', fontSize: '.6rem' }}>✦</span> {item}
          </span>
        ))}
      </div>
    </div>
  )
}
