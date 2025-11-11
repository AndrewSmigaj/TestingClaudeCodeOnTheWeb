'use client';

export default function ContactSection() {
  const contactMethods = [
    {
      icon: '📧',
      label: 'Email',
      value: 'your.email@example.com',
      link: 'mailto:your.email@example.com',
      color: 'neural-blue',
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      link: 'https://linkedin.com/in/yourprofile',
      color: 'medical-blue',
    },
    {
      icon: '💻',
      label: 'GitHub',
      value: 'github.com/yourusername',
      link: 'https://github.com/yourusername',
      color: 'neural-purple',
    },
    {
      icon: '🐦',
      label: 'Twitter/X',
      value: '@yourhandle',
      link: 'https://twitter.com/yourhandle',
      color: 'neural-cyan',
    },
  ];

  return (
    <section id="contact" className="min-h-screen py-24 px-4 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-neural-green" />
            <h2 className="font-mono text-neural-green uppercase tracking-wider">Get In Touch</h2>
            <div className="w-12 h-[2px] bg-neural-green" />
          </div>
          <h3 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Contact</span>
          </h3>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Interested in collaborating on AI projects, discussing research, or just want to chat
            about technology? Feel free to reach out!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <a
              key={method.label}
              href={method.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 text-center hover:scale-105 transition-all group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{method.icon}</div>
              <div className="font-mono text-sm text-white/40 mb-2 uppercase tracking-wider">
                {method.label}
              </div>
              <div className={`text-${method.color} text-sm font-mono break-all group-hover:glow-text transition-all`}>
                {method.value}
              </div>
            </a>
          ))}
        </div>

        {/* CTA Card */}
        <div className="glass-card p-12 hud-border relative overflow-hidden">
          <div className="relative z-10 text-center">
            {/* Status */}
            <div className="flex items-center justify-center gap-2 mb-6 font-mono text-sm">
              <div className="w-2 h-2 bg-neural-green rounded-full animate-pulse" />
              <span className="text-neural-green">AVAILABLE FOR OPPORTUNITIES</span>
            </div>

            <h4 className="text-3xl font-bold mb-4">
              Let's Build Something <span className="text-gradient">Amazing</span>
            </h4>

            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              I'm currently open to AI Engineer roles, research collaborations, and consulting
              opportunities. If you're working on innovative projects at the intersection of
              AI and interactive systems, I'd love to hear from you.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="mailto:your.email@example.com"
                className="btn-primary"
              >
                Send Message
              </a>
              <a
                href="/resume.pdf"
                className="px-6 py-3 border border-white/20 text-white hover:border-neural-purple
                           hover:text-neural-purple transition-all duration-300 font-mono text-sm
                           tracking-wider uppercase"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-neural-green/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-neural-blue/10 blur-3xl" />
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-white/40 text-sm">
              © 2025 Andrew Smigaj. Built with Next.js + TypeScript + Tailwind CSS
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 font-mono text-xs text-white/40">
                <div className="w-2 h-2 bg-neural-green rounded-full animate-pulse" />
                <span>SYSTEM ONLINE</span>
              </div>
            </div>
          </div>

          {/* Tech Stack Credits */}
          <div className="mt-8 text-center">
            <p className="font-mono text-white/30 text-xs">
              Featuring Neural HUD Interface Design • Glassmorphism • Particle Networks
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
