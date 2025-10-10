# Portfolio Website Setup Guide

## Overview

This is a professional, modern portfolio website built with Next.js 13, TypeScript, Tailwind CSS, and Framer Motion. The website features a responsive design, dark/light mode toggle, smooth animations, and SEO optimization.

## Project Structure

```
project/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx            # Root layout with metadata and theme provider
│   └── page.tsx              # Main page component
├── components/
│   ├── Navigation.tsx        # Navigation bar with theme toggle
│   ├── Hero.tsx              # Hero section with profile image
│   ├── About.tsx             # About section (from Markdown)
│   ├── Education.tsx         # Education section (from Markdown)
│   ├── Experience.tsx        # Professional experience section
│   ├── Skills.tsx            # Skills categorized by type
│   ├── Projects.tsx          # Featured projects with links
│   ├── Contact.tsx           # Contact information section
│   ├── Footer.tsx            # Footer with social links
│   └── ThemeProvider.tsx     # Theme context provider
├── data/
│   ├── skills.json           # Skills data
│   ├── projects.json         # Projects data
│   ├── experience.json       # Professional experience data
│   └── contact.json          # Contact information
├── content/
│   ├── about.md              # About me content in Markdown
│   └── education.md          # Education content in Markdown
├── lib/
│   ├── data-loader.ts        # Utility functions to load data
│   ├── markdown.ts           # Markdown processing utilities
│   └── utils.ts              # General utility functions
├── types/
│   └── index.ts              # TypeScript type definitions
└── public/
    └── images/
        └── profile.jpg       # Your profile image (REPLACE THIS)
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Replace Profile Image

Replace the placeholder file at `/public/images/profile.jpg` with your actual profile photo. The image should be:
- Square or circular crop
- High resolution (at least 800x800px)
- JPG or PNG format
- Professional headshot

### 3. Update Data Files

#### Contact Information (`data/contact.json`)
Update the placeholder URLs:
```json
{
  "github": "YOUR_ACTUAL_GITHUB_URL",
  "portfolio": "YOUR_ACTUAL_PORTFOLIO_URL"
}
```

#### Projects (`data/projects.json`)
Update the placeholder project links:
- Replace `liveLink` URLs with actual deployed project URLs
- Replace `frontendRepo` URLs with actual GitHub repository URLs
- Replace `backendRepo` URLs with actual GitHub repository URLs

### 4. Customize Content (Optional)

You can modify the content in these files:

**Markdown Files:**
- `/content/about.md` - About me section
- `/content/education.md` - Education details

**JSON Data Files:**
- `/data/skills.json` - Add or remove skills
- `/data/projects.json` - Update project details
- `/data/experience.json` - Modify work experience

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` directory.

## Features

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly navigation on mobile

### Dark/Light Mode
- System preference detection
- Manual toggle in navigation
- Smooth transitions between themes

### Smooth Animations
- Framer Motion for page transitions
- Scroll-triggered animations
- Hover and tap interactions

### SEO Optimized
- Semantic HTML structure
- Meta tags for search engines
- Open Graph tags for social sharing
- Proper heading hierarchy
- Accessible ARIA labels

### Performance
- Static site generation
- Optimized images
- Code splitting
- Minimal dependencies

## Customization Tips

### Colors
The color scheme uses blue and cyan gradients. To change:
1. Open components and search for `from-blue-600 to-cyan-600`
2. Replace with your preferred Tailwind colors
3. Update gradient classes throughout

### Fonts
Currently uses Inter font. To change:
1. Open `app/layout.tsx`
2. Import your preferred Google Font
3. Update the font variable

### Sections
To add/remove sections:
1. Create/delete component in `/components`
2. Import/remove in `app/page.tsx`
3. Update navigation items in `Navigation.tsx`

### Data Structure
All data is type-safe. TypeScript interfaces are defined in `/types/index.ts`.

## Technologies Used

- **Next.js 13** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **next-themes** - Theme management
- **gray-matter** - Markdown frontmatter parsing
- **marked** - Markdown to HTML conversion
- **Lucide React** - Icon library

## Deployment

This project is configured for static export and can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting service

For Vercel deployment:
```bash
npm install -g vercel
vercel
```

## Support

For issues or questions about the portfolio structure, refer to:
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

## License

This portfolio template is free to use for personal projects.
