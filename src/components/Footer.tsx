export default function Footer() {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <footer style={{
      background:"var(--cyber-dark)", borderTop:"1px solid rgba(0,255,136,0.08)",
      padding:"3rem 1.5rem 1.5rem",
    }}>
      <div style={{maxWidth:"1200px", margin:"0 auto"}}>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"2rem", marginBottom:"2rem"}}>
          <div>
            <span className="mono" style={{
              fontSize:"1.5rem", fontWeight:700,
              color:"var(--cyber-green)",
              textShadow:"0 0 15px rgba(0,255,136,0.5)",
              display:"block", marginBottom:"0.5rem",
            }}>ZR0</span>
            <p className="mono" style={{color:"rgba(255,255,255,0.3)", fontSize:"0.75rem"}}>
              Securing the digital frontier
            </p>
          </div>
          <div style={{display:"flex", flexDirection:"column", gap:"0.5rem"}}>
            {["home","about","skills","projects","terminal","contact"].map(l => (
              <button key={l} onClick={() => go(l)} className="mono" style={{
                background:"none", border:"none", cursor:"pointer", textAlign:"left",
                color:"rgba(255,255,255,0.35)", fontSize:"0.8rem", letterSpacing:"0.1em",
                textTransform:"uppercase", transition:"color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = "var(--cyber-green)"}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)"}>
                {l}
              </button>
            ))}
          </div>
          <div style={{display:"flex", gap:"0.75rem", alignItems:"flex-start", justifyContent:"flex-end"}}>
            {[["GH","https://github.com"],["LI","https://linkedin.com"],["TW","https://twitter.com"]].map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="mono"
                style={{
                  padding:"6px 12px", border:"1px solid rgba(255,255,255,0.12)",
                  color:"rgba(255,255,255,0.4)", fontSize:"0.75rem", textDecoration:"none",
                  transition:"all 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--cyber-green)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--cyber-green)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)";
                }}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div style={{
          borderTop:"1px solid rgba(255,255,255,0.05)", paddingTop:"1.5rem",
          display:"flex", alignItems:"center", gap:"0.75rem",
        }}>
          <span className="animate-pulse-glow" style={{
            width:"8px", height:"8px", borderRadius:"50%",
            background:"var(--cyber-green)", display:"inline-block",
          }}/>
          <span className="mono" style={{color:"rgba(255,255,255,0.3)", fontSize:"0.7rem", letterSpacing:"0.15em"}}>
            SYSTEM STATUS: ALL SYSTEMS OPERATIONAL — © 2024 ZR0
          </span>
        </div>
      </div>
    </footer>
  );
}
