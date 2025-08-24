# Tecnologias

## 📌 Current Version

**v2.0** – Refactor with animation support and feature improvements

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Phosphor Icons](https://img.shields.io/badge/Phosphor%20Icons-Module-80EEC0?style=for-the-badge)](https://phosphoricons.com/)

# Deploy

[![Deployment](https://img.shields.io/badge/Deploy-Live-success?style=for-the-badge&logo=vercel)](https://the-l-project.vercel.app)

# Lighthouse Score

[![Lighthouse Performance](https://img.shields.io/badge/Performance-100%25-brightgreen?style=for-the-badge)](#)
[![Lighthouse Accessibility](https://img.shields.io/badge/Accessibility-100%25-brightgreen?style=for-the-badge)](#)
[![Lighthouse Best Practices](https://img.shields.io/badge/Best%20Practices-100%25-brightgreen?style=for-the-badge)](#)
[![Lighthouse SEO](https://img.shields.io/badge/SEO-100%25-brightgreen?style=for-the-badge)](#)

## 📃 License

Licensed under the **Apache License 2.0**.  
See the [LICENSE](./LICENSE) file for details.

[![License](https://img.shields.io/badge/License-Apache%202.0-green?style=for-the-badge)](./LICENSE)

## 📖 Overview

**TheLProject** is a modular and scalable web architecture focused on delivering high-performance, well-structured landing pages and digital experiences.

Designed for maintainability, scalability, and future-proof development.

---

## 🎯 Why Open Source

The market for landing pages is often driven by price, and many solutions end up competing only on how cheap they can be. Recently, a client asked if The LProject could be delivered "at a lower cost." That question sparked an important reflection: if the only variable is price, the real value gets lost.

The truth is, the value of The LProject is not just in the source code — it is in the architecture, the performance, the sustainability, and the strategic guidance behind it. By opening the code as open source, the community can evolve the framework freely, while the premium value remains in what cannot be commoditized: design expertise, consulting, and the official sustainability seal of The LProject.

Open sourcing this project is not about lowering its value — it is about showing clearly where the value truly lies.

---

## 🚀 Technologies

- [Next.js 15](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS 3.4](https://tailwindcss.com/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Phosphor Icons](https://phosphoricons.com/)
- ESLint + Prettier (optional)

---

## 📦 Project Structure
```
/src/
  ├── app/              # App Router structure
  ├── components/       # Shared UI blocks
  ├── common/           # Reusable utilities and UI patterns
  ├── public/           # Static public files
  ├── docs/             # Documentation
  ├── ...
```

---

## 📚 Documentation
- [Contributing Guide](./docs/CONTRIBUTING.md)
- [Technical Documentation](./docs/documentation.md)
- [Deployment Checklist](./docs/checklist.md)
- [Sustainability Notes](./docs/SustainabilityNotes.md)

---

## 📚 Best Practices

- **Feature-based separation**: Organized by functionality.
- **Type co-location**: Types placed alongside components.
- **Default + Named Exports**: Cleaner import paths across the app.
- **Minimal CSS usage**: Styling managed by Tailwind CSS.
- **Smooth internal navigation**: Powered by the custom `ScrollButton`.

---

## 🛠️ How to Run Locally

1. Install dependencies:

```bash
npm install
```
2. Run the development server:
```bash
npm run dev
```
3. Open your browser:
```bash
http://localhost:3000
```

## ✨ Future Improvements

- Expand `/common/` with additional reusable components.
- Organize images or other static files under /public/ if they grow.
- Introduce `/hooks/` and `/contexts/` for shared logic.
- Improve `ScrollButton` to handle both internal scroll and external links intelligently.
- Build primary and secondary `Button` variants if necessary for the design system.

---

## 🧠 Starting a New Project with GitHub CLI

If you're using this framework as a base for new landing pages, here's the easiest way to start a new project:

### 1. Make sure you have GitHub CLI installed

https://cli.github.com/

### 2. Authenticate with your GitHub account

```bash
gh auth login
```

### 3. Create a new repository from this one

From inside the `TheLProject` folder or after cloning it locally:

```bash
gh repo create my-new-landing --private --source=. --remote=origin --push
```

This will initialize a new clean repository on GitHub based on the current content and push it as a new project, without copying the original Git history.

---

## 💬 Author

Made with passion by **AllRox** 🚀
[![LinkedIn](https://img.shields.io/badge/LinkedIn-AllRox-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/allrox/)


## 📢 Attribution

This project was created and is maintained by **Alexandre Rocha (AllRox)**.  
Any derivative work or redistribution **must** keep the attribution to the author in documentation, LICENSE, and NOTICE files.


