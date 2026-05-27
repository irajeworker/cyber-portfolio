"use client";
import { useEffect, useRef, useState } from "react";

const SKILLS = [
  {name:"Penetration Testing", pct:95}, {name:"Red Teaming", pct:90},
  {name:"Malware Analysis", pct:85}, {name:"Cloud Security", pct:88},
  {name:"Threat Intelligence", pct:82}, {name:"DevSecOps", pct:80},
  {name:"Reverse Engineering", pct:78}, {name:"Incident Response", pct:85},
  {name:"Python / Scripting", pct:92}, {name:"Network Security", pct:88},
  {name:"SIEM / SOC", pct:83}, {name:"Zero Trust", pct:79},
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if(e.isIntersecting) setVis(true); }, {threshold:0.1});
    if(ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{padding:"6rem 1.5rem", background:"var(--cyber-dark)"}}>
      <div style={{maxWidth:"1200px", margin:"0 auto"}}>
        <p className="section-label">[ EXPERTISE ]</p>
        <h2 className="section-title">CYBER EXPERTISE LAB</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))", gap:"1rem"}}>
          {SKILLS.map((s, i) => {
            const color = s.pct >= 90 ? "var(--cyber-green)" : s.pct >= 80 ? "var(--cyber-cyan)" : "var(--cyber-purple)";
            const label = s.pct >= 90 ? "EXPERT" : s.pct >= 80 ? "ADVANCED" : "PROFICIENT";
            return (
              <div key={i} className="glass-panel" style={{
                padding:"1.25rem 1.5rem",
                border:"1px solid rgba(255,255,255,0.06)",
                transition:"all 0.3s",
                transitionDelay:`${i*40}ms`,
                opacity: vis ? 1 : 0,
                transform: vis ? "translateY(0)" : "translateY(20px)",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = color;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${color}22`;
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}>
                <div style={{display:"flex", justifyContent:"space-between", marginBottom:"0.75rem"}}>
                  <span className="mono" style={{color:"white", fontSize:"0.85rem"}}>{s.name}</span>
                  <span className="mono" style={{color, fontSize:"0.7rem", border:`1px solid ${color}`, padding:"1px 6px"}}>{label}</span>
                </div>
                <div style={{display:"flex", alignItems:"center", gap:"0.75rem"}}>
                  <div style={{flex:1, height:"3px", background:"rgba(255,255,255,0.08)", borderRadius:"2px"}}>
                    <div style={{
                      height:"3px", borderRadius:"2px", background:color,
                      width: vis ? `${s.pct}%` : "0%",
                      transition:`width 1s ease ${i*60}ms`,
                      boxShadow:`0 0 6px ${color}`,
                    }}/>
                  </div>
                  <span className="mono" style={{color, fontSize:"0.8rem", minWidth:"2.5rem"}}>{s.pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
