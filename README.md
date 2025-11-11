# AI Engineer Portfolio

A modern, interactive portfolio website showcasing AI/ML projects, Unity development, articles, and video content. Features a unique "Neural HUD Interface" design combining glassmorphism, game-style HUD elements, and neural network visualizations.

## 🎨 Design Features

- **Neural Network Background**: Animated particle system with connecting nodes
- **Glassmorphism UI**: Frosted glass cards with backdrop blur effects
- **HUD-Style Elements**: Game interface inspired navigation and borders
- **Medical/Technical Aesthetic**: Scan lines and precision typography
- **Dual Theme**: "Looking inside models" + "Using models"
- **Fully Responsive**: Works on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see your portfolio.

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page with all sections
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── NeuralBackground.tsx    # Animated particle background
│   ├── Navigation.tsx          # HUD-style navigation
│   ├── HeroSection.tsx         # Landing section
│   ├── ProjectsSection.tsx     # Projects showcase
│   ├── VideosSection.tsx       # Video gallery (MP4)
│   ├── ArticlesSection.tsx     # Blog/articles
│   ├── ToolsSection.tsx        # Interactive tools placeholder
│   └── ContactSection.tsx      # Contact + footer
├── public/
│   └── videos/                 # Place MP4 files here
└── tailwind.config.ts          # Custom color palette
```

## 🎯 Customization

### Update Personal Information

1. **Hero Section** (`components/HeroSection.tsx`):
   - Update name and title
   - Modify tech stack tags
   - Customize description

2. **Projects** (`components/ProjectsSection.tsx`):
   - Edit project details, descriptions, and tags
   - Add project links and demos

3. **Contact Info** (`components/ContactSection.tsx`):
   - Update email, LinkedIn, GitHub, Twitter links
   - Modify availability status

### Add Videos

1. Place MP4 files in `public/videos/`
2. Update video data in `components/VideosSection.tsx`
3. Add thumbnail images to `public/videos/thumbnails/` (optional)

### Add Articles

Update the articles array in `components/ArticlesSection.tsx` with:
- Title, excerpt, date
- Tags and read time
- Link to full article (can integrate with a CMS or Markdown)

### Color Scheme

Edit `tailwind.config.ts` to customize colors:
```typescript
colors: {
  'neural-dark': '#0a0e27',
  'neural-blue': '#00d4ff',
  'neural-cyan': '#00ffff',
  'neural-purple': '#a855f7',
  // ... customize as needed
}
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter, JetBrains Mono (Google Fonts)
- **Animation**: CSS animations + Canvas API
- **Deployment**: Vercel (recommended)

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms

```bash
npm run build
npm start
```

Or use Docker, AWS, Netlify, etc.

## 🎥 Adding Video Content

Videos should be in MP4 format (H.264 codec recommended):

```bash
# Place videos in public directory
public/
  videos/
    ├── conceptmri-demo.mp4
    ├── spatial-reasoning.mp4
    └── thumbnails/
        ├── conceptmri.jpg
        └── spatial.jpg
```

## ✨ Features to Add Later

- Blog with Markdown support (MDX)
- CMS integration (Contentful, Sanity)
- Unity WebGL demos in Tools section
- Dark/Light mode toggle
- Analytics (Google Analytics, Plausible)
- Contact form with email integration
- Project detail pages
- Search functionality

## 📝 SEO Optimization

The site includes:
- Semantic HTML
- Meta tags and Open Graph
- Optimized images (next/image)
- Fast loading times
- Mobile responsive

## 🐛 Troubleshooting

**Build errors?**
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

**Videos not playing?**
- Ensure MP4 format with H.264 codec
- Check file paths in `public/videos/`
- Verify browser compatibility

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contributing

This is a personal portfolio, but suggestions and improvements are welcome via issues or pull requests.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

*Featuring Neural HUD Interface Design • Glassmorphism • Particle Networks*