# Krishna Yadav — Personal Brand Portfolio

Ultra-premium personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **6 pages**: Home, About, Projects, Skills, Resume, Contact
- **Premium dark luxury design** — gold & electric blue accents
- **Framer Motion animations** — scroll reveals, staggered cards, page transitions
- **Custom cursor** with hover effects (desktop only)
- **Scroll progress bar**
- **Loading screen** with animated logo
- **Back to top** button
- **Easter egg** — click the KY logo 3 times
- **Projects filter** with animated layout transitions
- **Animated skill bars** triggered on scroll
- **Animated stat counters**
- **Contact form** with success animation
- **Mobile-first** responsive design
- **SEO optimized** — metadata for all pages
- **TypeScript** throughout

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🗂 Project Structure

```
krishna-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with fonts, Navbar, Footer
│   ├── page.tsx            # Home page
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── skills/page.tsx
│   ├── resume/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Navbar.tsx          # Sticky navbar + mobile menu + easter egg
│   ├── Footer.tsx
│   ├── ui/
│   │   ├── AnimatedCounter.tsx
│   │   ├── BackToTop.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── PageHeader.tsx
│   │   └── ScrollProgress.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── AboutSnapshot.tsx
│       ├── FeaturedProjects.tsx
│       ├── QuoteSection.tsx
│       ├── CtaSection.tsx
│       ├── AboutContent.tsx
│       ├── ProjectsGrid.tsx
│       ├── SkillsDisplay.tsx
│       ├── ResumeContent.tsx
│       └── ContactContent.tsx
├── lib/
│   └── utils.ts            # cn(), projects data, skills data, timeline
├── styles/
│   └── globals.css         # Tailwind + global CSS vars + utilities
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Customization

All data lives in `lib/utils.ts`:
- Edit `projects` array to update your projects
- Edit `skills` object to update skill levels
- Edit `timeline` array to update your story

Update contact links in `components/sections/ContactContent.tsx` and `components/Footer.tsx`.

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Google Fonts | Playfair Display + DM Sans + DM Mono |

## 📄 Deployment

Deploy instantly on [Vercel](https://vercel.com):

```bash
npx vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.
