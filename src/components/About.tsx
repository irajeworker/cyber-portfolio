"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function About() {
  const [inView, setInView] = useState(false);
  const ref = (node: HTMLDivElement | null) => {
    if (node === null) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  };

  const timelineItems = [
    {
      year: "2020",
      title: "Red Team Intern",
      company: "CyberDefense Labs",
      description: "Performed simulated attacks against enterprise networks to identify security weaknesses and improve defensive capabilities.",
    },
    {
      year: "2021",
      title: "Threat Intelligence Analyst",
      company: "Global Security Group",
      description: "Analyzed malware samples and threat actor TTPs to develop actionable intelligence for SOC teams.",
    },
    {
      year: "2022",
      title: "Cloud Security Architect",
      company: "CloudShield Inc",
      description: "Designed and implemented zero-trust security models for AWS and Azure environments.",
    },
    {
      year: "2024",
      title: "Lead Offensive Security Engineer",
      company: "Elite Cyber Operations",
      description: "Directed red team engagements for Fortune 500 clients and developed advanced breach simulation tools.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          CLASSIFIED PERSONNEL FILE
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Profile card */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-cyber-purple to-cyber-cyan rounded-2xl p-8 glass-panel relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMjgiIGZpbGw9InVybCgjZ3JhZGllbnQpIi8+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImdyYWRpZW50IiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzhiNWNmNiIvPgpzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzAwZDlmZiIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPg==')] opacity-20"></div>
              <div className="relative z-10 text-center">
                <div className="text-6xl font-bold text-white mb-2">ZR0</div>
                <div className="text-cyber-green text-xl font-medium mb-6">Offensive Security Engineer</div>
                <div className="flex justify-center space-x-3 mb-6">
                  <span className="px-4 py-2 bg-cyber-purple/20 border border-cyber-purple/30 rounded-full text-cyber-purple font-mono text-sm">OSCP</span>
                  <span className="px-4 py-2 bg-cyber-purple/20 border border-cyber-purple/30 rounded-full text-cyber-purple font-mono text-sm">CEH</span>
                  <span className="px-4 py-2 bg-cyber-purple/20 border border-cyber-purple/30 rounded-full text-cyber-purple font-mono text-sm">AWS-Security</span>
                  <span className="px-4 py-2 bg-cyber-purple/20 border border-cyber-purple/30 rounded-full text-cyber-purple font-mono text-sm">GWAPT</span>
                </div>
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-cyber-purple to-cyber-cyan flex items-center justify-center text-white text-4xl font-bold">
                  ZR0
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right side - Bio and timeline */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-4">
                With over 5 years of experience in offensive security operations, I specialize in identifying and exploiting vulnerabilities across enterprise networks, cloud infrastructure, and application systems. My approach combines deep technical expertise with strategic thinking to simulate real-world adversary behavior.
              </p>
              <p>
                I've led red team engagements for financial institutions, healthcare organizations, and government agencies, helping them strengthen their security posture through rigorous testing and actionable remediation guidance. My work focuses on bridging the gap between theoretical security concepts and practical implementation challenges.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-cyber-green"></div>
              <div className="space-y-8">
                {timelineItems.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -20 }}
                    transition={{ duration: 0.4, delay: 0.2 * index }}
                  >
                    <div className="mr-4 mt-2 w-8 h-8 rounded-full bg-cyber-green flex items-center justify-center text-black font-bold">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-cyber-cyan font-medium">{item.company}</p>
                      <p className="text-gray-400 mt-1">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
