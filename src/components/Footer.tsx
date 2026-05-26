import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-cyber-green/10 text-white py-8">
      <div className="container mx-auto flex justify-between items-center px-4">
        <div className="flex items-center space-x-4">
          <img src="/path-to-your-logo.png" alt="ZR0 Logo" className="w-16 h-16 filter drop-shadow-neon-green-glow" />
          <div>
            <p className="text-neon-green font-bold">ZR0</p>
            <p className="text-sm">Securing the digital frontier</p>
          </div>
        </div>
        <nav className="space-x-6">
          <Link href="#home" className="smooth-scroll-button">Home</Link>
          <Link href="#about" className="smooth-scroll-button">About</Link>
          <Link href="#skills" className="smooth-scroll-button">Skills</Link>
          <Link href="#projects" className="smooth-scroll-button">Projects</Link>
          <Link href="#terminal" className="smooth-scroll-button">Terminal</Link>
          <Link href="#contact" className="smooth-scroll-button">Contact</Link>
        </nav>
        <div className="flex space-x-4">
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-badge hover:text-neon-green-glow">GH</a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-badge hover:text-neon-green-glow">LI</a>
          <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-badge hover:text-neon-green-glow">TW</a>
        </div>
      </div>
      <div className="container mx-auto flex justify-between items-center px-4 mt-8">
        <div className="flex items-center space-x-2">
          <span className="blinking-dot"></span>
          <p>SYSTEM STATUS: ALL SYSTEMS OPERATIONAL</p>
        </div>
        <p className="text-sm">© 2024 ZR0</p>
      </div>
    </footer>
  );
};

export default Footer;

// Add these styles to your global stylesheet or within a styled-components block
/*
.smooth-scroll-button {
  @apply text-gray-300 hover:text-neon-green-glow transition-colors duration-300;
}

.text-badge {
  @apply text-gray-500 hover:text-neon-green-glow transition-colors duration-300;
}

.filter.drop-shadow-neon-green-glow {
  filter: drop-shadow(0 0 5px #39ff14) drop-shadow(0 0 10px #39ff14) drop-shadow(0 0 15px #39ff14);
}

.blinking-dot {
  width: 10px;
  height: 10px;
  background-color: #39ff14;
  border-radius: 50%;
  animation: blink 1s infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
*/
