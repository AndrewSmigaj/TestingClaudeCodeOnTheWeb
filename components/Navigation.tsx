'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'videos', label: 'VIDEOS' },
    { id: 'articles', label: 'ARTICLES' },
    { id: 'tools', label: 'TOOLS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top HUD bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neural-blue to-transparent opacity-50 z-50" />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-40 glass-card px-8 py-4">
        <div className="flex items-center gap-8">
          {/* Logo/Brand */}
          <div className="font-mono text-neural-blue border-r border-neural-blue/30 pr-8">
            <span className="text-lg glow-text">AS</span>
          </div>

          {/* Nav Items */}
          <ul className="flex gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`
                    font-mono text-sm tracking-wider transition-all duration-300
                    ${activeSection === item.id
                      ? 'text-neural-blue glow-text'
                      : 'text-white/60 hover:text-neural-blue'
                    }
                  `}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="h-0.5 bg-neural-blue mt-1 animate-pulse" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neural-blue" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-neural-blue" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-neural-blue" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neural-blue" />
      </nav>
    </>
  );
}
