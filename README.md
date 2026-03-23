# FuturePilot

FuturePilot is a futuristic career simulation platform that helps users explore, predict, and navigate their career paths using intelligent insights and interactive visualizations.

---

## 🚀 1. Project Overview

FuturePilot is built as a modern career control system, not a basic portfolio website. The product experience is inspired by professional tool interfaces and provides a structured, panel-driven workspace for career planning.

The platform enables users to run guided onboarding, simulate outcomes, inspect skill gaps, and work through roadmap actions with interactive data visualizations.

This project is currently frontend-only and uses mock/static data for all modules.

---

## ✨ 2. Key Features

- Career trajectory prediction (UI-based)
- Future timeline simulator
- Skill gap analysis
- Personalized roadmap (Flight Plan)
- Market insights dashboard
- AI Mentor (mock chat UI)
- Resume analyzer (UI-based)
- Career comparison tool
- Digital twin profile
- Route-level back navigation for smooth user flow
- Fixed sidebar + top toolbar workspace navigation

---

## 🎨 3. UI/UX Highlights

- Professional dark workspace theme with cool cyan-indigo accents
- Panel-based interface inspired by software tools (control-room feel)
- Fixed sidebar, top toolbar, and dense but readable panel layout
- Subtle motion and transitions using Framer Motion
- Fully responsive behavior (desktop-first, tablet/mobile adapted)

---

## 🛠️ 4. Tech Stack

- React.js (functional components with hooks)
- React Router DOM (multi-page navigation)
- Tailwind CSS (styling and design system)
- Framer Motion (animations and transitions)
- Recharts (data visualization and charts)
- Vite (build tool and dev server)
- HTML5 + CSS3

---

## 📁 5. Project Structure

### Root Level

- `package.json`: scripts and dependencies
- `vite.config.js`: Vite configuration
- `tailwind.config.js`: Tailwind theme setup
- `postcss.config.js`: PostCSS pipeline
- `index.html`: entry HTML

### Source Structure

- `src/main.jsx`: app entry point
- `src/App.jsx`: routing and layout control
- `src/layouts`: shared workspace shell (fixed sidebar + top toolbar)
- `src/components`: reusable UI primitives (panel/card, button, input, progress, modal, nav)
- `src/pages`: feature pages (landing, onboarding, dashboard, mentor, resume, compare, profile)
- `src/data`: mock/static data
- `src/assets`: images/icons

---

## ⚙️ 6. Installation & Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 🌐 7. Usage

1. Open the landing page and launch the simulation flow.
2. Complete onboarding to configure your profile context.
3. Navigate the workspace using the fixed sidebar and top toolbar.
4. Explore modules such as Flight Deck, Trajectory, Skills, Roadmap, Insights, Mentor, Resume, Compare, and Profile.

---

## 📸 8. Screenshots

> Add screenshots here

---

## 🚧 9. Future Improvements

- Backend integration
- Real AI model integration
- Authentication system
- Live data APIs
- Data persistence and personalized saved simulations
- Role-based dashboards and team collaboration mode

---

## 🤝 10. Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit with clear messages
4. Open a pull request with a concise summary and screenshots (if UI changes)

---

## 📄 11. License

This project is licensed under the MIT License.
