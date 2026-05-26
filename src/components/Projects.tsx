"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: number;
  name: string;
  description: string;
  tech: string[];
  metric: string;
  color: string;
}

export default function Projects() {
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

  const projects: Project[] = [
    {
      id: 1,
      name: "AI Threat Intelligence Platform",
      description: "Real-time AI-powered threat detection and classification system that processes malware samples and IOCs.",
      tech: ["Python", "FastAPI", "TensorFlow", "Elasticsearch"],
      metric: "10K+ IOCs/day",
      color: "cyber-purple"
    },
    {
      id: 2,
      name: "Autonomous SOC Dashboard",
      description: "Self-healing security operations center dashboard with automated incident triage and response workflows.",
      tech: ["React", "Elasticsearch", "Kafka", "Python"],
      metric: "99.9% uptime",
      color: "cyber-cyan"
    },
    {
      id: 3,
      name: "Zero Trust AI Gateway",
      description: "Intelligent network gateway that enforces zero trust principles using behavioral AI analysis.",
      tech: ["Go", "Kubernetes", "mTLS", "Envoy"],
      metric: "500K auth/day",
      color: "cyber-green"
    },
    {
      id: 4,
      name: "Cloud Breach Detection Engine",
      description: "Multi-cloud breach detection system that identifies lateral movement and data exfiltration patterns.",
      tech: ["AWS", "Terraform", "Python", "CloudTrail"],
      metric: "< 2min MTTD",
      color: "cyber-green"
    },
    {
      id: 5,
      name: "Offensive Security Toolkit",
      description: "Comprehensive red team toolkit for penetration testing, post-exploitation, and adversary simulation.",
      tech: ["C", "Python", "Assembly", "Bash"],
      metric: "50+ modules",
      color: "cyber-red"
    },
    {
      id: 6,
      name: "Quantum-Ready Encryption Suite",
      description: "Post-quantum cryptography implementation supporting NIST-approved algorithms for secure communications.",
      tech: ["Rust", "OpenSSL", "NIST PQC", "WebAssembly"],
      metric: "PQC compliant",
      color: "cyber-cyan"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          CLASSIFIED OPERATIONS
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                className="glass-panel rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: `0 15px 35px rgba(0, 255, 136, 0.2)` }}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${project.color === 'cyber-green' ? 'from-cyber-green to-cyber-green' : project.color === 'cyber-cyan' ? 'from-cyber-cyan to-cyber-cyan' : project.color === 'cyber-purple' ? 'from-cyber-purple to-cyber-purple' : 'from-cyber-red to-cyber-red'}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-full text-xs text-gray-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-cyber-green font-mono text-sm">{project.metric}</span>
                  </div>
                  
                  <button className="cyber-btn w-full px-4 py-2 text-center text-white border-cyber-green hover:border-cyber-green/50">
                    VIEW CLASSIFIED FILES
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
