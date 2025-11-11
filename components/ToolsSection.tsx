'use client';

export default function ToolsSection() {
  return (
    <section id="tools" className="min-h-screen py-24 px-4 bg-neural-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-neural-cyan" />
            <h2 className="font-mono text-neural-cyan uppercase tracking-wider">Interactive Tools</h2>
          </div>
          <h3 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Experiments</span>
          </h3>
          <p className="text-xl text-white/60 max-w-2xl">
            Interactive demos and tools for exploring AI concepts and visualizations.
          </p>
        </div>

        {/* Main Tool Placeholder */}
        <div className="glass-card p-12 hud-border relative overflow-hidden">
          {/* Background grid pattern */}
          <div className="absolute inset-0 grid-pattern opacity-20" />

          <div className="relative z-10">
            {/* Status indicator */}
            <div className="flex items-center gap-2 mb-6 font-mono text-sm">
              <div className="w-2 h-2 bg-neural-cyan rounded-full animate-pulse" />
              <span className="text-neural-cyan">INTERACTIVE TOOL</span>
              <span className="text-white/40 ml-4">STATUS: IN DEVELOPMENT</span>
            </div>

            {/* Title */}
            <h4 className="text-4xl font-bold mb-6 text-neural-cyan glow-text">
              Coming Soon: Interactive Visualization Tool
            </h4>

            {/* Description */}
            <p className="text-white/70 text-lg mb-8 max-w-3xl leading-relaxed">
              This section will host an interactive tool for exploring AI concepts in real-time.
              Possible implementations include:
            </p>

            {/* Feature Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-neural-darker/50 p-6 rounded-lg border border-neural-cyan/20">
                <div className="text-2xl mb-3">🧠</div>
                <h5 className="font-bold text-lg mb-2 text-neural-cyan">Neural Network Visualizer</h5>
                <p className="text-white/60 text-sm">
                  Interactive visualization of neural network architectures and activations
                </p>
              </div>

              <div className="bg-neural-darker/50 p-6 rounded-lg border border-neural-blue/20">
                <div className="text-2xl mb-3">🔍</div>
                <h5 className="font-bold text-lg mb-2 text-neural-blue">Concept Explorer</h5>
                <p className="text-white/60 text-sm">
                  Explore how concepts are represented inside language models
                </p>
              </div>

              <div className="bg-neural-darker/50 p-6 rounded-lg border border-neural-purple/20">
                <div className="text-2xl mb-3">📊</div>
                <h5 className="font-bold text-lg mb-2 text-neural-purple">Data Playground</h5>
                <p className="text-white/60 text-sm">
                  Interactive ML model training and experimentation environment
                </p>
              </div>

              <div className="bg-neural-darker/50 p-6 rounded-lg border border-medical-blue/20">
                <div className="text-2xl mb-3">🎮</div>
                <h5 className="font-bold text-lg mb-2 text-medical-blue">Unity Web Demo</h5>
                <p className="text-white/60 text-sm">
                  Embedded Unity WebGL demonstrations of spatial reasoning systems
                </p>
              </div>
            </div>

            {/* Technical Note */}
            <div className="bg-neural-darker/80 p-6 rounded-lg border-l-4 border-neural-cyan">
              <div className="flex items-start gap-4">
                <div className="text-2xl">⚡</div>
                <div>
                  <h6 className="font-mono text-neural-cyan mb-2">TECHNICAL IMPLEMENTATION</h6>
                  <p className="text-white/60 text-sm leading-relaxed">
                    This section is designed to support React components, Three.js visualizations,
                    Unity WebGL builds, or any other interactive web-based tools. The flexible
                    architecture allows for embedding custom interactive experiences.
                  </p>
                </div>
              </div>
            </div>

            {/* Placeholder UI mockup */}
            <div className="mt-8 aspect-video bg-neural-darker rounded-lg border border-neural-cyan/30
                           flex items-center justify-center relative overflow-hidden">
              {/* Simulated interface elements */}
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <div className="flex gap-2">
                  <div className="w-16 h-2 bg-neural-cyan/30 rounded" />
                  <div className="w-16 h-2 bg-neural-cyan/20 rounded" />
                  <div className="w-16 h-2 bg-neural-cyan/20 rounded" />
                </div>
                <div className="w-8 h-2 bg-hud-red/30 rounded" />
              </div>

              <div className="text-center">
                <div className="text-6xl mb-4 opacity-30">🚧</div>
                <p className="font-mono text-neural-cyan text-sm">INTERACTIVE TOOL COMING SOON</p>
                <p className="font-mono text-white/40 text-xs mt-2">PLACEHOLDER INTERFACE</p>
              </div>

              {/* Animated border scan */}
              <div className="absolute inset-0 border-2 border-neural-cyan/20 rounded-lg" />
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neural-cyan" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neural-cyan" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neural-cyan" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neural-cyan" />
        </div>
      </div>
    </section>
  );
}
