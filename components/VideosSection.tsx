'use client';

import { useState } from 'react';

export default function VideosSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Placeholder videos - user will add their own MP4s
  const videos = [
    {
      id: 1,
      title: 'ConceptMRI Demo',
      description: 'Walkthrough of the ConceptMRI tool visualizing LLM internal representations',
      thumbnail: '/videos/thumbnails/conceptmri.jpg', // User will add
      videoUrl: '/videos/conceptmri-demo.mp4', // User will add
      duration: '5:23',
      category: 'AI Research',
    },
    {
      id: 2,
      title: 'Unity Spatial Reasoning',
      description: 'Demonstration of spatial reasoning AI agents in Unity environment',
      thumbnail: '/videos/thumbnails/spatial.jpg',
      videoUrl: '/videos/spatial-reasoning.mp4',
      duration: '3:45',
      category: 'Unity',
    },
    {
      id: 3,
      title: 'Game Development Progress',
      description: 'Latest gameplay footage and mechanics showcase',
      thumbnail: '/videos/thumbnails/game.jpg',
      videoUrl: '/videos/game-progress.mp4',
      duration: '4:12',
      category: 'Game Dev',
    },
    {
      id: 4,
      title: 'Unity Shader Techniques',
      description: 'Custom shader implementations and visual effects',
      thumbnail: '/videos/thumbnails/shaders.jpg',
      videoUrl: '/videos/shader-techniques.mp4',
      duration: '6:30',
      category: 'Unity',
    },
  ];

  return (
    <section id="videos" className="min-h-screen py-24 px-4 bg-neural-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[2px] bg-neural-purple" />
            <h2 className="font-mono text-neural-purple uppercase tracking-wider">Video Gallery</h2>
          </div>
          <h3 className="text-5xl font-bold mb-4">
            <span className="text-gradient">Demonstrations</span>
          </h3>
          <p className="text-xl text-white/60 max-w-2xl">
            Technical demos, project walkthroughs, and development insights.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="glass-card overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all"
              onClick={() => setActiveVideo(activeVideo === video.videoUrl ? null : video.videoUrl)}
            >
              {/* Video Player or Thumbnail */}
              {activeVideo === video.videoUrl ? (
                <div className="aspect-video bg-black">
                  <video
                    controls
                    autoPlay
                    className="w-full h-full"
                    src={video.videoUrl}
                  >
                    <source src={video.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : (
                <div className="aspect-video bg-neural-darker relative overflow-hidden">
                  {/* Placeholder gradient since thumbnails aren't added yet */}
                  <div className="absolute inset-0 bg-gradient-to-br from-neural-blue/20 to-neural-purple/20 flex items-center justify-center">
                    <div className="text-6xl opacity-50">▶️</div>
                  </div>

                  {/* Duration badge */}
                  <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 rounded font-mono text-xs">
                    {video.duration}
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-neural-blue/20 border border-neural-blue/50
                                  rounded font-mono text-xs text-neural-blue">
                    {video.category}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-neural-blue/20 opacity-0 group-hover:opacity-100
                                  transition-opacity flex items-center justify-center">
                    <div className="text-4xl">▶️</div>
                  </div>
                </div>
              )}

              {/* Video Info */}
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 text-neural-blue group-hover:glow-text transition-all">
                  {video.title}
                </h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Info box */}
        <div className="mt-12 glass-card p-6 border-l-4 border-neural-purple">
          <p className="text-white/60 font-mono text-sm">
            <span className="text-neural-purple">NOTE:</span> Video files should be placed in
            <code className="mx-2 px-2 py-1 bg-neural-darker rounded">public/videos/</code>
            directory. Supported format: MP4 (H.264)
          </p>
        </div>
      </div>
    </section>
  );
}
