'use client';

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: 'ConceptMRI',
      category: 'LLM Mechanistic Interpretability',
      description: 'Advanced tool for scanning and visualizing internal representations of large language models. Enables researchers to peer inside AI systems and understand how concepts are encoded in neural networks.',
      tags: ['Python', 'PyTorch', 'Transformers', 'Visualization'],
      status: 'Active Development',
      theme: 'neural-blue',
      icon: '🧠',
    },
    {
      id: 2,
      title: 'Unity Spatial Reasoning Tool',
      category: 'AI + Game Development',
      description: 'Interactive 3D environment for testing and training spatial reasoning capabilities in AI agents. Combines Unity\'s powerful rendering with custom ML algorithms to explore embodied AI.',
      tags: ['Unity', 'C#', 'ML-Agents', '3D'],
      status: 'Active Development',
      theme: 'neural-purple',
      icon: '🎮',
    },
    {
      id: 3,
      title: 'Game Project',
      category: 'Unity Game Development',
      description: 'An evolving game project exploring innovative mechanics and AI-driven gameplay elements. Features procedural generation and adaptive difficulty systems.',
      tags: ['Unity', 'C#', 'Game Design', 'AI'],
      status: 'In Progress',
      theme: 'medical-blue',
      icon: '🎯',
    },
    {
      id: 4,
      title: 'Unity Development Clips',
      category: 'Technical Demonstrations',
      description: 'Collection of technical demos, experiments, and development insights showcasing various Unity techniques, shaders, and interactive systems.',
      tags: ['Unity', 'Shaders', 'VFX', 'Animation'],
      status: 'Ongoing',
      theme: 'neural-cyan',
      icon: '✨',
    },
  ];

  return (
    <section id="projects" className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-neural-blue" />
            <h2 className="font-mono text-neural-blue uppercase tracking-wider">Featured Work</h2>
          </div>
          <h3 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h3>
          <p className="text-xl text-white/60 max-w-2xl">
            Exploring the intersection of AI and interactive systems. Two main themes:
            <span className="text-neural-blue"> looking inside models</span> and
            <span className="text-neural-purple"> using models</span> to build intelligent experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="glass-card p-8 hover:scale-[1.02] transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{project.icon}</div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-mono border
                    ${project.status === 'Active Development'
                      ? 'border-neural-green text-neural-green bg-neural-green/5'
                      : 'border-neural-blue text-neural-blue bg-neural-blue/5'
                    }`}
                >
                  {project.status}
                </div>
              </div>

              {/* Category */}
              <div className="text-sm font-mono text-white/40 mb-2 uppercase tracking-wider">
                {project.category}
              </div>

              {/* Title */}
              <h4 className={`text-2xl font-bold mb-3 text-${project.theme} glow-text`}>
                {project.title}
              </h4>

              {/* Description */}
              <p className="text-white/70 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-white/5 border border-white/10 text-xs font-mono
                               text-white/60 rounded hover:border-neural-blue/50 transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              <div className="flex items-center gap-2 text-neural-blue font-mono text-sm
                              group-hover:gap-4 transition-all cursor-pointer">
                <span>Explore Project</span>
                <span className="text-xl">→</span>
              </div>

              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-${project.theme}/5 blur-3xl
                              opacity-0 group-hover:opacity-100 transition-opacity`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
