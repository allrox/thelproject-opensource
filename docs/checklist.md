# Checklist: Cloning and Deploying a New Website

### 1. Clone the repository:

```bash
git clone <repo-url> nome-do-projeto
cd nome-do-projeto
```

### 2. Install dependencies:
```bash
npm install
```

### 3. Create a new branch (optional):
```bash
git checkout -b new-customer
```

### 4. Customize the content:

- Edit /src/app/page.tsx with new texts and props.
- Replace images in the /public/ folder.
- Adjust tailwind.config.js if necessary.

### 5. Adjust animations:

- Global: AnimationConfig.ts
- Local: data-aos in the JSX.

### 6. Run locally for testing:
```bash
npm run dev
```

### 7. Adjust SEO/metadata in /src/app/layout.tsx.

### 8. Production build:
```bash
npm run build
```

### 9. Deploy (example with Vercel):
```bash
npx vercel deploy
```

### 10. ✅ Validate the published website: 
SEO, performance, responsiveness.