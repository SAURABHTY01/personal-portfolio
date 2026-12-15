# Saurabh Tyagi — React Portfolio

A component-based portfolio built with React and Vite. It includes seven sections, a fixed desktop sidebar, responsive mobile navigation, keyboard navigation, scroll-wheel section navigation, and directional page transitions.

## Requirements

- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    About.jsx
    Contact.jsx
    Education.jsx
    Experience.jsx
    Home.jsx
    PageHeading.jsx
    Projects.jsx
    SectionShell.jsx
    Sidebar.jsx
    Skills.jsx
  App.jsx
  index.css
  main.jsx
```

## Customize

- Update the profile, experience, project, skills, education, and contact content in the matching component.
- Update the email, phone, and portfolio links in `src/components/Contact.jsx`.
- Global styles, responsive breakpoints, cards, and transition animations are in `src/index.css`.
- The hero illustration is CSS-based, so the project works without a separate profile image asset.
