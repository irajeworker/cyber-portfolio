"use client";
import { useEffect, useState, useRef } from "react";

const ROLES = ["Red Team Operations","Threat Intelligence","Cloud Security Architecture","Malware Research","Zero Trust Engineering","Adversary Simulation"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [stats, setStats] = useState({ threats: 0, systems: 0 });
  const CMD = "scan --network 192.168.1.0/24";

  useEffect(() => {
    const iv = setInterval(() => setRoleIdx(i => (i+1) % ROLES.length), 2800);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      setTyped(CMD.slice(0, i));
      i++;
      if (i > CMD.length) clearInterval(iv);
    }, 80);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    let t = 0, s = 0;
    const iv = setInterval(() => {
      t = Math.min(t + 10923, 847293);
      s = Math.min(s + 17, 1337);
      setStats({ threats: t, systems: s });
      if (t >= 847293) clearInterval(iv);
    }, 20);
    return () => clearInterval(iv);
  }, []);

  const particles = Array.from({length: 22}, (_, i) => ({
    id: i, top: `${5 + Math.random()*90}%`, left: `${5 + Math.random()*90}%`,
    delay: `${Math.random()*4}s`, size: Math.random() > 0.5 ? "2px" : "3px",
    opacity: 0.3 + Math.random() * 0.4,
  }));

  return (
    <section id="home" style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      position:"relative", overflow:"hidden",
      background:"radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,255,136,0.03) 0%, #030303 70%)",
      backgroundImage:"linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)",
      backgroundSize:"40px 40px",
    }}>
      {/* Particles */}
      {particles.map(p => (
        <span key={p.id} className="animate-float" style={{
          position:"absolute", borderRadius:"50%",
          background:"var(--cyber-green)", width:p.size, height:p.size,
          top:p.top, left:p.left, animationDelay:p.delay, opacity:p.opacity,
          pointerEvents:"none",
        }}/>
      ))}

      {/* Center radial glow */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        background:"radial-gradient(ellipse 40% 30% at 50% 50%, rgba(0,255,136,0.06) 0%, transparent 70%)",
      }}/>

      {/* Main content */}
      <div style={{position:"relative", zIndex:10, textAlign:"center", padding:"0 1.5rem", maxWidth:"900px"}}>
        <p className="mono" style={{color:"var(--cyber-green)", fontSize:"0.75rem", letterSpacing:"0.3em", marginBottom:"1.5rem"}}>
          [ SYSTEM ONLINE — SECURE CONNECTION ESTABLISHED ]
        </p>

        <h1 style={{
          fontSize:"clamp(2.5rem, 7vw, 5.5rem)", fontWeight:800, color:"white",
          lineHeight:1.1, marginBottom:"1.5rem", letterSpacing:"-0.02em",
          textShadow:"0 0 40px rgba(0,255,136,0.1)",
          cursor:"default",
        }}
          onMouseEnter={e => e.currentTarget.style.animation="glitch 0.5s ease"}
          onMouseLeave={e => e.currentTarget.style.animation="none"}>
          SECURING<br/>
          <span style={{color:"var(--cyber-green)", textShadow:"0 0 30px rgba(0,255,136,0.5)"}}>
            DIGITAL CIVILIZATION
          </span>
        </h1>

        {/* Typewriter */}
        <div style={{height:"2rem", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"2.5rem"}}>
          <span className="mono" style={{color:"var(--cyber-cyan)", fontSize:"1.1rem"}}>
            &gt; {ROLES[roleIdx]}
          </span>
          <span className="animate-blink mono" style={{color:"var(--cyber-cyan)", marginLeft:"2px"}}>_</span>
        </div>

        {/* CTAs */}
        <div style={{display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap"}}>
          <button className="cyber-btn filled"
            onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>
            INITIATE CONTACT
          </button>
          <button className="cyber-btn"
            onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}>
            VIEW ARSENAL
          </button>
        </div>
      </div>

      {/* Stats — bottom left */}
      <div className="glass-panel" style={{
        position:"absolute", bottom:"2rem", left:"2rem",
        padding:"1.25rem 1.5rem", display:"flex", flexDirection:"column", gap:"0.75rem",
        borderLeft:"2px solid var(--cyber-green)",
      }}>
        <div>
          <p className="mono" style={{color:"var(--cyber-green)", fontSize:"1.1rem", fontWeight:700}}>
            {stats.threats.toLocaleString()}
          </p>
          <p className="mono" style={{color:"rgba(255,255,255,0.4)", fontSize:"0.65rem", letterSpacing:"0.2em"}}>THREATS BLOCKED</p>
        </div>
        <div>
          <p className="mono" style={{color:"var(--cyber-cyan)", fontSize:"1.1rem", fontWeight:700}}>
            {stats.systems.toLocaleString()}
          </p>
          <p className="mono" style={{color:"rgba(255,255,255,0.4)", fontSize:"0.65rem", letterSpacing:"0.2em"}}>SYSTEMS MONITORED</p>
        </div>
        <div>
          <p className="mono" style={{color:"var(--cyber-purple)", fontSize:"1.1rem", fontWeight:700}}>99.97%</p>
          <p className="mono" style={{color:"rgba(255,255,255,0.4)", fontSize:"0.65rem", letterSpacing:"0.2em"}}>UPTIME</p>
        </div>
      </div>

      {/* Fake terminal — bottom right */}
      <div className="glass-panel mono" style={{
        position:"absolute", bottom:"2rem", right:"2rem",
        padding:"1rem 1.25rem", fontSize:"0.75rem", maxWidth:"280px",
        borderLeft:"2px solid var(--cyber-cyan)",
      }}>
        <p style={{color:"rgba(255,255,255,0.4)", marginBottom:"0.5rem"}}>zoro@cyber-fortress:~$</p>
        <p style={{color:"var(--cyber-green)"}}>{typed}<span className="animate-blink">█</span></p>
        {typed === CMD && <p style={{color:"rgba(255,255,255,0.5)", marginTop:"0.25rem"}}>Starting network scan...</p>}
      </div>

      {/* Bottom gradient fade */}
      <div style={{
        position:"absolute", bottom:0, left:0, right:0, height:"120px",
        background:"linear-gradient(transparent, #030303)", pointerEvents:"none",
      }}/>
    </section>
  );
}
