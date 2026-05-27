"use client";
import { useState, useEffect } from "react";

const LINKS = ["Home","About","Skills","Projects","Terminal","Contact"];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"});
    setActive(id); setOpen(false);
  };

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:1000,
      transition:"all 0.3s",
      background: scrolled ? "rgba(3,3,3,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,255,136,0.15)" : "1px solid transparent",
    }}>
      <div style={{maxWidth:"1200px", margin:"0 auto", padding:"0 1.5rem", height:"64px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        {/* Logo */}
        <span className="mono" style={{
          fontSize:"1.4rem", fontWeight:700,
          color:"var(--cyber-green)",
          textShadow:"0 0 15px rgba(0,255,136,0.7)",
          cursor:"pointer",
        }} onClick={() => go("Home")}>ZR0</span>

        {/* Desktop links */}
        <ul style={{display:"flex", gap:"2rem", listStyle:"none", margin:0, padding:0}}>
          {LINKS.map(l => (
            <li key={l} style={{display:"none"}} className="desktop-nav-item">
              <button onClick={() => go(l)} className="mono" style={{
                background:"none", border:"none", cursor:"pointer",
                fontSize:"0.8rem", letterSpacing:"0.1em",
                color: active===l ? "var(--cyber-green)" : "rgba(255,255,255,0.5)",
                transition:"color 0.2s",
                position:"relative", padding:"4px 0",
              }}>
                {l.toUpperCase()}
                {active===l && <span style={{
                  position:"absolute", bottom:0, left:0, right:0,
                  height:"1px", background:"var(--cyber-green)",
                  boxShadow:"0 0 6px var(--cyber-green)",
                }}/>}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="mono" style={{
          background:"none", border:"1px solid rgba(0,255,136,0.3)", color:"var(--cyber-green)",
          padding:"0.4rem 0.8rem", cursor:"pointer", fontSize:"1rem",
        }}>{open ? "✕" : "☰"}</button>
      </div>

      {/* Nav links row (works on all screens) */}
      <div style={{
        display:"flex", gap:"0", borderTop:"1px solid rgba(0,255,136,0.08)",
        background:"rgba(3,3,3,0.95)",
      }}>
        {LINKS.map(l => (
          <button key={l} onClick={() => go(l)} className="mono" style={{
            flex:1, background:"none", border:"none", cursor:"pointer",
            fontSize:"0.7rem", letterSpacing:"0.15em",
            color: active===l ? "var(--cyber-green)" : "rgba(255,255,255,0.4)",
            padding:"0.6rem 0",
            borderBottom: active===l ? "2px solid var(--cyber-green)" : "2px solid transparent",
            transition:"all 0.2s",
          }}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}
