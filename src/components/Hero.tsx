"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isBlinking, setIsBlinking] = useState(true);
  
  const texts = [
    "Red Team Operations",
    "Threat Intelligence",
    "Cloud Security Architecture",
    "Malware Research",
    "Zero Trust Engineering",
    "Adversary Simulation",
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      setIsBlinking(false);
      setTimeout(() => setIsBlinking(true), 500);
    }, 2500);
    
    return () => clearInterval(interval);
  }, [texts.length]);
  
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Cyber grid background */}
      <div 
        className="absolute inset-0 cyber-grid-bg"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, #00ff88, #00ff88 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #00ff88, #00ff88 1px, transparent 1px, transparent 40px)",
          backgroundSize: "40px 40px",
        }}
      />
      
      {/* Radial green glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-green/10 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-green/10 to-transparent"></div>
      
      {/* Floating particles */}
      {Array.from({ length: 22 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 bg-cyber-green rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ animation: "glitch 0.5s infinite" }}
        >
          SECURING DIGITAL CIVILIZATION
        </motion.h1>
        
        <motion.div 
          className="text-2xl md:text-3xl font-medium text-white mb-8 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block">
            {texts[currentTextIndex]}
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentTextIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>
          <span className={`inline-block ml-1 ${isBlinking ? "opacity-100" : "opacity-0"}`}>|</span>
        </motion.div>
        
        {/* Stats panel */}
        <motion.div 
          className="glass-panel rounded-xl p-6 mb-12 max-w-2xl w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-cyber-green">847,293</div>
              <div className="text-gray-300">THREATS BLOCKED</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyber-cyan">1,337</div>
              <div className="text-gray-300">SYSTEMS MONITORED</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyber-purple">99.97%</div>
              <div className="text-gray-300">UPTIME</div>
            </div>
          </div>
        </motion.div>
        
        {/* Terminal */}
        <motion.div 
          className="glass-panel rounded-xl p-4 mb-12 max-w-2xl w-full font-mono text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex space-x-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="text-cyber-green">zoro@cyber-fortress:~$ scan --network 192.168.1.0/24</div>
          <div className="text-gray-400 mt-1">Starting network scan...</div>
        </motion.div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <motion.button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="cyber-btn px-8 py-3 text-lg font-medium text-cyber-green border-cyber-green hover:border-cyber-green/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            INITIATE CONTACT
          </motion.button>
          <motion.button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="cyber-btn px-8 py-3 text-lg font-medium text-white border-cyber-green hover:border-cyber-green/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            VIEW ARSENAL
          </motion.button>
        </div>
      </div>
    </section>
  );
}
