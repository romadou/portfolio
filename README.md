# Rocío Madou — Portfolio (`RM.DEV`)

Personal portfolio website for **Rocío Madou**, Senior Full-Stack Engineer. Built as a static single-page application (SPA) showcasing professional background, core technologies, downloadable EN/ES resumes, social links, and a contact form connected to an external email API.

## Features

- **Single-Page Layout:** `Hero`, `About`, and `Contact` sections with smooth anchor navigation and active-section tracking (`useScrollSpy`).
- **Internationalization (EN/ES):** Zero-dependency, type-safe bilingual content (`Localized<T>`) with automatic browser locale detection, `localStorage` persistence, a `LanguageSwitcher` popover in the navbar and mobile menu, and dynamic `<html lang>`, `<title>`, and `<meta name="description">` syncing.
- **WebGL Shader Background:** Custom GLSL animated grid background (`ShaderBackground`) that caps device pixel ratio, pauses when the browser tab is hidden, and renders a static frame when `prefers-reduced-motion` is enabled.
- **Bilingual Resume Downloads:** Direct PDF resume downloads in English and Spanish from the navigation bar.
- **Contact Form & Privacy:** Client-side validated contact form protected by invisible Cloudflare Turnstile (`TurnstileWidget`) with an accessible `PrivacyPolicyModal`, submitting directly to a configurable email API endpoint.
- **Accessible & Responsive UI:** Semantic landmarks, keyboard-friendly navigation, ARIA labels/states, and responsive Tailwind CSS styling.

## Tech Stack

- **Frontend:** React 19, TypeScript 6, Vite 8 (with React Compiler), Tailwind CSS 4
- **Graphics:** WebGL & GLSL shaders
- **Tooling:** ESLint 10

## Getting Started

### Prerequisites

- **Node.js 22+** and **npm**

### Installation & Local Development

1. Copy `.env.example` to `.env` and set your email API URL:

   ```bash
   cp .env.example .env
   ```

2. Install dependencies and start the Vite dev server:

   ```bash
   npm ci
   npm run dev
   ```

### Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes (for contact form) | Base URL of the API (contact form sends `POST` requests to `${VITE_API_URL}/email`). |
| `VITE_TURNSTILE_SITE_KEY` | Yes (for contact form) | Public Cloudflare Turnstile site key used to verify human submissions. |

> **Security note:** Because `VITE_*` variables are embedded into the client bundle at build time, never place secrets or API tokens in them. Protect the email endpoint server-side using CORS, rate limiting, and spam filtering.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript type-checking (`tsc -b`) and build production assets to `dist/` |
| `npm run lint` | Lint the codebase with ESLint |
| `npm run preview` | Preview the production build from `dist/` locally |

## Project Structure

```text
.
├── public/
│   ├── documents/              # Downloadable PDF resumes (EN / ES)
│   └── images/                 # Static brand assets served from root
├── src/
│   ├── assets/images/          # Bundled images processed by Vite
│   ├── components/
│   │   ├── effects/            # WebGL ShaderBackground and GLSL shaders
│   │   ├── features/           # Feature components (LanguageSwitcher, PrivacyPolicyModal, ProfilePhoto, StatusBadge, TerminalBox, TurnstileWidget)
│   │   ├── layout/             # Navbar, MobileMenu, Footer, Section wrapper
│   │   └── ui/                 # Reusable UI primitives (Button, Icons, SectionLabel, Tag)
│   ├── config/
│   │   └── site.ts             # Global site branding, localized UI labels, and resume options
│   ├── context/                # LanguageContext provider and context value
│   ├── data/                   # Localized content (about, contact, hero, metadata, navigation, privacy, skills, socials)
│   ├── hooks/                  # Custom hooks (useLanguage, useScrollSpy)
│   ├── i18n/
│   │   └── language.ts         # Browser locale detection and localStorage persistence
│   ├── sections/               # Page sections (Hero, About, Contact)
│   ├── types/                  # Shared TypeScript interfaces
│   ├── utils/                  # Utility helpers (cn)
│   ├── App.tsx                 # Root page composition
│   ├── index.css               # Tailwind theme tokens, base styles, and utilities
│   └── main.tsx                # React entry point (wraps App in LanguageProvider)
├── .env.example                # Example environment variables
├── eslint.config.js            # ESLint 10 flat configuration
├── index.html                  # HTML shell, SEO/OpenGraph metadata, Google Fonts
├── LICENSE                     # MIT License
├── package.json                # Dependencies and npm scripts
├── tsconfig*.json              # TypeScript project references (app and node)
└── vite.config.ts              # Vite, React Compiler, Tailwind, and `@` path alias config
```

## Contact API Contract

The contact form sends a `POST` request to `${VITE_API_URL}/email` with `Content-Type: application/json`:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "Hello, I would like to connect regarding a role.",
  "turnstileToken": "<cloudflare-turnstile-token>"
}
```

- `turnstileToken` is generated via Cloudflare Turnstile when `VITE_TURNSTILE_SITE_KEY` is configured and should be verified server-side.
- Any **2xx** response is treated as success.
- Any **non-2xx** response or network error displays a user-friendly error message.
- The receiving email service should enable CORS for the portfolio origin and enforce server-side validation, rate limiting, and spam protection.

## Deployment

This project builds into a static site in `dist/` and can be deployed to any static host (**Cloudflare Pages**, **Netlify**, **Vercel**, **GitHub Pages**, etc.):

1. Set the build command to `npm run build` and output directory to `dist`.
2. Configure `VITE_API_URL` and `VITE_TURNSTILE_SITE_KEY` as build-time environment variables in your hosting provider.
3. Deploy `dist/`.

> **Note:** If deploying under a subpath instead of the domain root, configure `base` in `vite.config.ts` and update absolute asset paths under `public/`.

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
