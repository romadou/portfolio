# Rocío Madou — Portfolio (`RM.DEV`)

Personal portfolio website for **Rocío Madou** — Senior Full-Stack Engineer.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Background:** Custom WebGL fragment shader (`ShaderBackground`)

## Project Structure

```text
public/
  documents/       # Downloadable resumes (EN / ES PDFs)
  images/          # Brand SVG & public static assets
src/
  assets/images/   # Bundled images (portrait)
  components/
    effects/       # WebGL shader background & GLSL sources
    features/      # Domain UI (ProfilePhoto, StatusBadge, TerminalBox)
    layout/        # Navbar, MobileMenu, Section, Footer
    ui/            # Reusable primitives (Button, Icons, SectionLabel, Tag)
  config/          # Site-wide constants & metadata
  data/            # Section copy, skills, navigation, and social links
  hooks/           # Custom hooks (useScrollSpy)
  sections/        # Page sections (Hero, About)
  types/           # Shared TypeScript interfaces
  utils/           # Class name helper (cn)
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run ESLint
npm run lint
```
