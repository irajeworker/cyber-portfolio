"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: number;
  color: string;
}

export default function Skills() {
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

  const skills: Skill[] = [
    { name: "Penetration Testing", level: 95, color: "cyber-green" },
    { name: "Red Teaming", level: 90, color: "cyber-green" },
    { name: "Malware Analysis", level: 85, color: "cyber-cyan" },
    { name: "Cloud Security", level: 88, color: "cyber-cyan" },
    { name: "Threat Intelligence", level: 82, color: "cyber-purple" },
    { name: "DevSecOps", level: 80, color: "cyber-purple" },
    { name: "Reverse Engineering", level: 78, color: "cyber-purple" },
    { name: "Incident Response", level: 85, color: "cyber-cyan" },
    { name: "Python Scripting", level: 92, color: "cyber-green" },
    { name: "Network Security", level: 88, color: "cyber-cyan" },
    { name: "SIEM SOC", level: 83, color: "cyber-purple" },
    { name: "Zero Trust Architecture", level: 79, color: "cyber-purple" },
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          CYBER EXPERTISE LAB
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              className="glass-panel rounded-xl p-6 hover:border-cyber-green/30 transition-all duration-300 cursor-pointer"
              whileHover={{ y: -2 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-bold text-white mb-4">{skill.name}</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">{skill.level}%</span>
                <span className={`px-3 py-1 rounded-full text-xs font-mono ${skill.color === 'cyber-green' ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30' : skill.color === 'cyber-cyan' ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/30' : 'bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30'}`}>
                  {skill.color === 'cyber-green' ? 'EXPERT' : skill.color === 'cyber-cyan' ? 'ADVANCED' : 'PROFICIENT'}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5">
                <motion.div 
                  className={`h-full rounded-full ${skill.color === 'cyber-green' ? 'bg-cyber-green' : skill.color === 'cyber-cyan' ? 'bg-cyber-cyan' : 'bg-cyber-purple'}`}
                  initial={{ width: "0%" }}
                  animate={{ width: inView ? `${skill.level}%` : "0%" }}
                  transition={{ duration: 1.5, delay: 0.3 + index * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
