'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'AI Engineer & Systems Builder';

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-6xl w-full grid-pattern rounded-2xl p-1">
        <div className="glass-card p-12 hud-border">
          {/* Status indicator */}
          <div className="flex items-center gap-2 mb-8 font-mono text-sm">
            <div className="w-2 h-2 bg-neural-green rounded-full animate-pulse" />
            <span className="text-neural-green">SYSTEM ONLINE</span>
            <span className="text-white/40 ml-4">STATUS: AVAILABLE FOR HIRE</span>
          </div>

          {/* Main heading */}
          <h1 className="text-7xl font-bold mb-4">
            Andrew <span className="text-gradient">Smigaj</span>
          </h1>

          {/* Typing effect subtitle */}
          <div className="font-mono text-2xl text-neural-blue mb-8 h-8">
            {displayText}
            <span className="animate-pulse">_</span>
          </div>

          {/* Description */}
          <p className="text-xl text-white/70 mb-12 max-w-2xl leading-relaxed">
            Building intelligent systems that peer inside AI models and create interactive experiences.
            Specializing in <span className="text-neural-cyan">LLM interpretability</span>,
            <span className="text-neural-purple"> spatial reasoning</span>, and
            <span className="text-medical-blue"> Unity development</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View Projects
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 border border-white/20 text-white hover:border-neural-purple
                         hover:text-neural-purple transition-all duration-300 font-mono text-sm
                         tracking-wider uppercase"
            >
              Get in Touch
            </button>
          </div>

          {/* Tech stack tags */}
          <div className="mt-12 flex flex-wrap gap-3">
            {['Python', 'PyTorch', 'TensorFlow', 'Unity', 'C#', 'React', 'TypeScript', 'LLMs'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-neural-blue/5 border border-neural-blue/30 text-neural-blue
                           text-xs font-mono rounded hover:bg-neural-blue/10 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Medical scan line effect */}
          <div className="scan-line" />
        </div>
      </div>
    </section>
  );
}
