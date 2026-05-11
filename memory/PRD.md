# Portfolio — Carlos Alberto Catacora

## Problem Statement
Build a professional, modern, responsive landing-page portfolio for Carlos Alberto Catacora (Java Full Stack Developer) using React + Tailwind. Dark mode, tech-focused aesthetic.

## Architecture
- Frontend-only React SPA (CRA + craco)
- Tailwind CSS with custom neon-green terminal theme
- JetBrains Mono + Inter fonts
- Lucide-react icons
- BrowserRouter with single `/` route
- No backend usage (FastAPI template untouched)

## User Persona
Visitors of the portfolio: recruiters, tech leads, potential clients evaluating Carlos for Java/full-stack roles.

## Core Requirements (static)
- Hero with name + role + summary + LinkedIn/email
- About: Java/Spring expertise, microservices
- Experience: Bridgenext, IBM, Agnostic, Prisma + 9 more (13 total)
- Skills: backend, frontend, devops, testing, databases, soft
- Education: UNLP + Liceo Víctor Mercante
- Contact: email (catacorac@gmail.com), phone (+54 221 511-3693), LinkedIn

## What's been implemented (2025-12)
- ✅ Navbar (desktop + mobile hamburger, smooth scroll)
- ✅ Hero with terminal `profile.json` card + typed role effect
- ✅ About (3 paragraphs + 4 highlight cards)
- ✅ Experience timeline (5 visible by default, `show_all(13)` toggle)
- ✅ Skills (6 categorized groups)
- ✅ Education (2 cards)
- ✅ Contact (terminal block, copy email, mailto, tel, LinkedIn)
- ✅ Footer
- ✅ Fully responsive (1920 / 768 / 390 tested)
- ✅ data-testid coverage 100%
- ✅ Test report: iteration_1.json → 100% pass

## Prioritized backlog
- P1: Add downloadable PDF resume button in Hero/Contact
- P1: Add contact form with backend (FastAPI + email via Resend/SendGrid)
- P2: Light mode toggle
- P2: Projects/Case studies section with screenshots
- P2: i18n EN/ES toggle
- P3: Blog/Articles section
- P3: SEO metadata + Open Graph image

## Next tasks
- Decide whether to add a working contact form (would require email integration)
- Provide profile photo to replace initials/avatar if desired
- Optional: GitHub link if available
