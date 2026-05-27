"use client";
import { useEffect, useRef, useState } from "react";

const TIMELINE = [
  {year:"2020", role:"Red Team Intern", company:"CyberDefense Labs", desc:"Performed simulated attacks against enterprise networks to identify security weaknesses."},
  {year:"2021", role:"Threat Intelligence Analyst", company:"Global Security Group", desc:"Analyzed malware samples and threat actor TTPs to develop actionable intelligence."},
  {year:"2022", role:"Cloud Security Architect", company:"CloudShield Inc", desc:"Designed and implemented zero-trust security models for AWS and Azure environments."},
  {year:"2024", role:"Lead Offensive Security Engineer", company:"Elite Cyber Operations", desc:"Directed red team engagements for Fortune 500 clients and built breach simulation tools."},
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if(e.isIntersecting) setVis(true); }, {threshold:0.1});
    if(ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} style={{
      padding:"6rem 1.5rem", background:"var(--cyber-dark2)",
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)",
      transition:"all 0.7s",
    }}>
      <div style={{maxWidth:"1200px", margin:"0 auto"}}>
        <p className="section-label">[ CLASSIFIED ]</p>
        <h2 className="section-title">CLASSIFIED PERSONNEL FILE</h2>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:"4rem", alignItems:"start"}}>
          {/* Profile card */}
          <div style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
            <div style={{
              width:"180px", height:"180px", marginBottom:"1.5rem",
              clipPath:"polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              background:"linear-gradient(135deg, var(--cyber-purple), var(--cyber-cyan))",
              display:"flex", alignItems:"center", justifyContent:"center",
              position:"relative",
            }}>
              <div style={{
                position:"absolute", inset:"3px",
                clipPath:"polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                background:"var(--cyber-dark2)",
                display:"flex", alignItems:"center", justifyContent:"center",
              }}>
                <span className="mono" style={{color:"var(--cyber-green)", fontSize:"2.5rem", fontWeight:700,
                  textShadow:"0 0 20px rgba(0,255,136,0.5)"}}>ZR0</span>
              </div>
            </div>
            <h3 style={{color:"white", fontWeight:700, fontSize:"1.2rem", marginBottom:"0.25rem"}}>ZR0</h3>
            <p className="mono" style={{color:"var(--cyber-cyan)", fontSize:"0.8rem", marginBottom:"1rem"}}>
              Offensive Security Engineer
            </p>
            <div style={{display:"flex", flexWrap:"wrap", gap:"0.5rem", justifyContent:"center"}}>
              {["OSCP","CEH","AWS Security","GWAPT"].map(c => (
                <span key={c} className="mono" style={{
                  fontSize:"0.65rem", padding:"3px 10px",
                  border:"1px solid var(--cyber-purple)",
                  color:"var(--cyber-purple)",
                }}>{c}</span>
              ))}
            </div>
          </div>

          {/* Bio + timeline */}
          <div>
            <p style={{color:"rgba(255,255,255,0.65)", lineHeight:1.8, marginBottom:"0.75rem", fontSize:"0.95rem"}}>
              With over 5 years of experience in offensive security operations, I specialize in identifying and exploiting vulnerabilities across enterprise networks, cloud infrastructure, and application systems.
            </p>
            <p style={{color:"rgba(255,255,255,0.65)", lineHeight:1.8, marginBottom:"2rem", fontSize:"0.95rem"}}>
              I&apos;ve led red team engagements for financial institutions, healthcare organizations, and government agencies, helping them strengthen their security posture through rigorous testing and actionable remediation guidance.
            </p>

            {/* Timeline */}
            <div style={{borderLeft:"1px solid rgba(0,255,136,0.2)", paddingLeft:"1.5rem", display:"flex", flexDirection:"column", gap:"1.5rem"}}>
              {TIMELINE.map((t, i) => (
                <div key={i} style={{position:"relative"}}>
                  <span style={{
                    position:"absolute", left:"-1.85rem", top:"4px",
                    width:"10px", height:"10px", borderRadius:"50%",
                    background:"var(--cyber-green)",
                    boxShadow:"0 0 8px var(--cyber-green)",
                  }}/>
                  <p className="mono" style={{color:"var(--cyber-green)", fontSize:"0.75rem", marginBottom:"0.2rem"}}>{t.year}</p>
                  <p style={{color:"white", fontWeight:600, fontSize:"0.95rem"}}>{t.role}</p>
                  <p className="mono" style={{color:"rgba(255,255,255,0.35)", fontSize:"0.75rem", marginBottom:"0.25rem"}}>{t.company}</p>
                  <p style={{color:"rgba(255,255,255,0.5)", fontSize:"0.85rem"}}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
