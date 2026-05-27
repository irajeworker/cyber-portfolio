"use client";
import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {name:"AI Threat Intelligence Platform", desc:"Real-time AI-powered threat detection and classification system that processes malware samples and IOCs.", tech:["Python","FastAPI","TensorFlow","Elasticsearch"], stat:"10K+ IOCs/day", color:"var(--cyber-purple)"},
  {name:"Autonomous SOC Dashboard", desc:"Self-healing security operations center dashboard with automated incident triage and response workflows.", tech:["React","Elasticsearch","Kafka","Python"], stat:"99.9% uptime", color:"var(--cyber-cyan)"},
  {name:"Zero Trust AI Gateway", desc:"Intelligent network gateway that enforces zero trust principles using behavioral AI analysis.", tech:["Go","Kubernetes","mTLS","Envoy"], stat:"500K auth/day", color:"var(--cyber-green)"},
  {name:"Cloud Breach Detection Engine", desc:"Multi-cloud breach detection system that identifies lateral movement and data exfiltration patterns.", tech:["AWS","Terraform","Python","CloudTrail"], stat:"< 2min MTTD", color:"var(--cyber-green)"},
  {name:"Offensive Security Toolkit", desc:"Comprehensive red team toolkit for penetration testing, post-exploitation, and adversary simulation.", tech:["C","Python","Assembly","Bash"], stat:"50+ modules", color:"var(--cyber-red)"},
  {name:"Quantum-Ready Encryption Suite", desc:"Post-quantum cryptography implementation supporting NIST-approved algorithms for secure communications.", tech:["Rust","OpenSSL","NIST PQC","WebAssembly"], stat:"PQC compliant", color:"var(--cyber-cyan)"},
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if(e.isIntersecting) setVis(true); }, {threshold:0.1});
    if(ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} style={{padding:"6rem 1.5rem", background:"var(--cyber-dark2)"}}>
      <div style={{maxWidth:"1200px", margin:"0 auto"}}>
        <p className="section-label">[ OPERATIONS ]</p>
        <h2 className="section-title">CLASSIFIED OPERATIONS</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(340px, 1fr))", gap:"1.25rem"}}>
          {PROJECTS.map((p, i) => (
            <div key={i} className="glass-panel" style={{
              borderTop:`2px solid ${p.color}`,
              border:`1px solid rgba(255,255,255,0.06)`,
              borderTop:`2px solid ${p.color}`,
              transition:"all 0.3s",
              transitionDelay:`${i*80}ms`,
              opacity: vis ? 1 : 0,
              transform: vis ? "translateY(0)" : "translateY(30px)",
              overflow:"hidden",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 30px ${p.color}22`;
              (e.currentTarget as HTMLDivElement).style.borderColor = p.color;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
            }}>
              <div style={{height:"3px", background:`linear-gradient(90deg, ${p.color}, transparent)`, marginBottom:"0"}}/>
              <div style={{padding:"1.5rem"}}>
                <h3 style={{color:"white", fontWeight:600, fontSize:"1rem", marginBottom:"0.5rem"}}>{p.name}</h3>
                <p style={{color:"rgba(255,255,255,0.5)", fontSize:"0.85rem", lineHeight:1.6, marginBottom:"1rem"}}>{p.desc}</p>
                <div style={{display:"flex", flexWrap:"wrap", gap:"0.4rem", marginBottom:"1rem"}}>
                  {p.tech.map(t => (
                    <span key={t} className="mono" style={{
                      fontSize:"0.65rem", padding:"2px 8px",
                      border:"1px solid rgba(255,255,255,0.12)",
                      color:"rgba(255,255,255,0.5)",
                    }}>{t}</span>
                  ))}
                </div>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                  <span className="mono" style={{color:p.color, fontSize:"0.8rem"}}>{p.stat}</span>
                  <button className="mono" style={{
                    background:"none", border:"none", color:"rgba(255,255,255,0.3)",
                    fontSize:"0.7rem", cursor:"pointer", letterSpacing:"0.05em",
                    transition:"color 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = p.color}
                  onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.3)"}>
                    VIEW CLASSIFIED FILES →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
