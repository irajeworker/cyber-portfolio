"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface CommandResponse {
  command: string;
  response: string[];
}

export default function Terminal() {
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<{command: string; response: string[]}[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  
  // Auto-type help when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    
    if (terminalRef.current) {
      observer.observe(terminalRef.current);
    }
    
    return () => {
      if (terminalRef.current) {
        observer.unobserve(terminalRef.current);
      }
    };
  }, []);
  
  // Auto-type help command when visible
  useEffect(() => {
    if (isVisible && history.length === 0) {
      const helpCommand: CommandResponse = {
        command: "help",
        response: [
          "Available commands:",
          "  help           - Show this help message",
          "  whoami         - Display operator information",
          "  scan           - Scan network for open ports",
          "  status         - Check system status",
          "  projects       - List active operations",
          "  skills         - Show cyber expertise",
          "  contact        - Display contact information",
          "  hack           - Initiate penetration test (simulated)",
          "  clear          - Clear the terminal",
        ]
      };
      
      setHistory([{ command: "help", response: helpCommand.response }]);
      
      // Focus input after typing help
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 500);
    }
  }, [isVisible, history.length]);
  
  const handleCommand = useCallback((command: string) => {
    const responses: Record<string, string[]> = {
      "help": [
        "Available commands:",
        "  help           - Show this help message",
        "  whoami         - Display operator information",
        "  scan           - Scan network for open ports",
        "  status         - Check system status",
        "  projects       - List active operations",
        "  skills         - Show cyber expertise",
        "  contact        - Display contact information",
        "  hack           - Initiate penetration test (simulated)",
        "  clear          - Clear the terminal",
      ],
      "whoami": [
        "Operator: ZR0",
        "Rank: Elite Offensive Security Engineer",
        "Clearance: LEVEL 9",
        "Affiliation: CyberDefense Labs",
        "Status: ONLINE",
      ],
      "scan": [
        "Starting network scan on 192.168.1.0/24...",
        "[+] Host 192.168.1.1 discovered (Router)",
        "[+] Host 192.168.1.10 discovered (Workstation)",
        "[+] Host 192.168.1.15 discovered (Server)",
        "[+] Host 192.168.1.20 discovered (Security Camera)",
        "Scan complete. 4 hosts discovered.",
      ],
      "status": [
        "SYSTEM STATUS REPORT",
        "CPU Usage: 34%",
        "Memory Usage: 42%",
        "Network Status: CONNECTED",
        "Threat Database: UP TO DATE",
        "Firewall: ACTIVE",
        "All systems operational.",
      ],
      "projects": [
        "ACTIVE OPERATIONS:",
        "1. AI Threat Intelligence Platform - ANALYZING",
        "2. Autonomous SOC Dashboard - MONITORING",
        "3. Zero Trust AI Gateway - PROTECTING",
        "4. Cloud Breach Detection Engine - SCANNING",
        "5. Offensive Security Toolkit - READY",
        "6. Quantum-Ready Encryption Suite - SECURING",
      ],
      "skills": [
        "CYBER EXPERTISE:",
        "• Penetration Testing - EXPERT",
        "• Red Teaming - EXPERT",
        "• Malware Analysis - ADVANCED",
        "• Cloud Security - ADVANCED",
        "• Threat Intelligence - PROFICIENT",
        "• DevSecOps - PROFICIENT",
      ],
      "contact": [
        "SECURE CONTACT INFORMATION:",
        "Email: zoro@cyber-ops.dev",
        "Location: CLASSIFIED Remote",
        "Response Time: < 24 hours",
        "Status: ONLINE",
      ],
      "hack": [
        "Initiating penetration test...",
        "[+] Scanning target: target.example.com",
        "[+] Identifying services...",
        "[+] Exploiting vulnerability CVE-2023-12345...",
        "[+] Gaining shell access...",
        "[+] Extracting data...",
        "Penetration test complete. Report generated.",
      ],
      "clear": [],
    };
    
    const response = responses[command.toLowerCase()] || [
      `Command not found: ${command}`, 
      "Type 'help' for available commands"
    ];
    
    if (command.toLowerCase() !== "clear") {
      setHistory(prev => [...prev, { command, response }]);
    } else {
      setHistory([]);
      setInputValue("");
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
    }
  }, [setHistory]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      handleCommand(inputValue.trim());
      setInputValue("");
      
      // Scroll to bottom
      setTimeout(() => {
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
      }, 100);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
      return;
    }
    
    if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      const lastCommand = history[history.length - 1].command;
      setInputValue(lastCommand);
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.setSelectionRange(lastCommand.length, lastCommand.length);
        }
      }, 0);
      return;
    }
  };
  
  return (
    <section id="terminal" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">SECURE SHELL ACCESS</h2>
        
        <div className="glass-panel rounded-xl overflow-hidden border border-white/10" ref={terminalRef}>
          {/* macOS window bar */}
          <div className="flex items-center bg-gray-900/70 px-4 py-2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="ml-4 text-gray-400 text-sm">Secure Shell Terminal</div>
          </div>
          
          {/* Terminal content */}
          <div className="p-4 font-mono text-sm min-h-[400px] max-h-[500px] overflow-y-auto">
            <div className="text-cyber-green mb-2">zoro@cyber-fortress:~$</div>
            
            {/* Command history */}
            {history.map((item, index) => (
              <div key={index}>
                <div className="text-cyber-green">zoro@cyber-fortress:~$ {item.command}</div>
                {item.response.map((line, i) => (
                  <div key={i} className="text-gray-300 ml-4">{line}</div>
                ))}
              </div>
            ))}
            
            {/* Current input */}
            <form onSubmit={handleSubmit} className="flex items-start mt-2">
              <div className="text-cyber-green mr-2">zoro@cyber-fortress:~$</div>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="bg-transparent text-white outline-none w-full font-mono"
                placeholder={isFocused ? "" : "Type a command..."}
              />
              <div className={`w-2 h-4 bg-cyber-green ml-1 ${isFocused ? "animate-blink" : ""}`}></div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
