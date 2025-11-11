'use client';

export default function ArticlesSection() {
  // Placeholder articles - user will add real content
  const articles = [
    {
      id: 1,
      title: 'Understanding LLM Mechanistic Interpretability',
      excerpt: 'A deep dive into how we can understand what\'s happening inside large language models by analyzing activation patterns and internal representations.',
      date: 'Coming Soon',
      readTime: '8 min read',
      tags: ['AI', 'LLM', 'Research'],
      status: 'draft',
    },
    {
      id: 2,
      title: 'Building Spatial Reasoning Systems in Unity',
      excerpt: 'Exploring how to create 3D environments that test and train AI agents for spatial understanding and navigation tasks.',
      date: 'Coming Soon',
      readTime: '6 min read',
      tags: ['Unity', 'AI', 'Game Dev'],
      status: 'draft',
    },
    {
      id: 3,
      title: 'Combining Neural Networks with Game Engines',
      excerpt: 'Practical approaches to integrating machine learning models with Unity for intelligent gameplay and procedural content generation.',
      date: 'Coming Soon',
      readTime: '10 min read',
      tags: ['Unity', 'ML', 'Integration'],
      status: 'draft',
    },
    {
      id: 4,
      title: 'The Future of AI-Driven Game Design',
      excerpt: 'Thoughts on how AI will transform game development, from adaptive difficulty to emergent narratives and procedural content.',
      date: 'Coming Soon',
      readTime: '7 min read',
      tags: ['AI', 'Game Design', 'Opinion'],
      status: 'draft',
    },
  ];

  return (
    <section id="articles" className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-medical-blue" />
            <h2 className="font-mono text-medical-blue uppercase tracking-wider">Technical Writing</h2>
          </div>
          <h3 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Articles</span>
          </h3>
          <p className="text-xl text-white/60 max-w-2xl">
            Insights, tutorials, and thoughts on AI engineering, game development, and the future of intelligent systems.
          </p>
        </div>

        {/* Articles List */}
        <div className="space-y-6">
          {articles.map((article, index) => (
            <article
              key={article.id}
              className="glass-card p-8 hover:scale-[1.01] transition-all group cursor-pointer"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                {/* Date and Read Time */}
                <div className="flex items-center gap-4 font-mono text-sm text-white/40">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                  {article.status === 'draft' && (
                    <>
                      <span>•</span>
                      <span className="text-neural-purple">DRAFT</span>
                    </>
                  )}
                </div>

                {/* Tags */}
                <div className="flex gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-medical-blue/10 border border-medical-blue/30
                                 text-medical-blue text-xs font-mono rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <h4 className="text-2xl font-bold mb-3 text-white group-hover:text-medical-blue
                             transition-colors">
                {article.title}
              </h4>

              {/* Excerpt */}
              <p className="text-white/60 leading-relaxed mb-4">
                {article.excerpt}
              </p>

              {/* Read More Link */}
              <div className="flex items-center gap-2 text-medical-blue font-mono text-sm
                              group-hover:gap-4 transition-all">
                <span>{article.status === 'draft' ? 'Coming Soon' : 'Read Article'}</span>
                <span className="text-xl">→</span>
              </div>

              {/* Progress bar for drafts */}
              {article.status === 'draft' && (
                <div className="mt-4 h-1 bg-neural-darker rounded-full overflow-hidden">
                  <div className="h-full bg-neural-purple/50 w-1/3 rounded-full" />
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Placeholder info */}
        <div className="mt-12 glass-card p-6 border-l-4 border-medical-blue">
          <div className="flex items-start gap-4">
            <div className="text-2xl">📝</div>
            <div>
              <h5 className="font-bold text-medical-blue mb-2">Articles Coming Soon</h5>
              <p className="text-white/60 text-sm leading-relaxed">
                Technical articles and tutorials are currently in development. Check back soon for
                in-depth content on AI engineering, mechanistic interpretability, Unity development,
                and more. You can add Markdown-based blog posts or integrate with a CMS later.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
