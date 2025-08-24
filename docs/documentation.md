# 📚 **TheLProject Components**

This document describes the **main components**, **their required and optional props**, and **customization instructions** for replicating or adapting the project.

---
# 📝 **General customization instructions:**

## 🏗️ **Project Structure**

The project follows a **feature/domain‑based modular structure**, using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

```
/src
 ├── /app
 ├── /components
 │    ├── /Hero
 │    ├── /HeroTwoColumns
 │    ├── /NavBar
 │    ├── ... [other components]
 ├── /api/send/route.ts
/globals.css
/layout.tsx
/page.tsx
```

Each component folder contains:
- `ComponentName.tsx`: Main component
- `index.ts`: Simplified export
- `types.ts`: Prop type definitions

✅ Domain‑based modularization makes maintenance and scaling easier.

---

## ✨ **Components and their props:**

### 1. **HeroSection**

`src/components/Hero/HeroSection.tsx`

| Prop            | Type                 | Required? | Description                                  |
|:----------------|:---------------------|:----------|:---------------------------------------------|
| `title`         | `string`             | ✅         | Main title displayed in the Hero.            |
| `subtitle`      | `string`             | ✅         | Hero subtitle.                                |
| `imageLight`    | `string`             | ✅         | Image path for light theme.                  |
| `imageDark`     | `string`             | ✅         | Image path for dark theme.                   |
| `videoId`       | `string`             | ❌         | YouTube video ID (optional).                 |
| `startAt`       | `number`             | ❌         | Initial second of the video (default: 0).    |
| `disableCaptions`| `boolean`           | ❌         | Hide video captions.                          |

📌 **Usage example:**
```tsx
<HeroSection
  title="Welcome to TheLProject"
  subtitle="Reusable components and beautiful styles"
  ctaLabel="Learn more"
  onCtaClick={() => console.log("CTA clicked!")}
/>
```

---

### 2. **HighlightSection**

`src/components/Highlight/HighlightSection.tsx`

| Prop       | Type     | Required? | Description                    |
|:-----------|:---------|:----------|:-------------------------------|
| `title`    | `string` | ✅        | Section title.                 |
| `subtitle` | `string` | ✅        | Subtitle.                      |
| `imageUrl` | `string` | ✅        | Path to the illustrative image.|
| `content`  | `string` | ✅        | Descriptive text.              |
| `ctaLabel` | `string` | ✅        | Call‑to‑action button text.    |

👉 **Customization:** change texts, images, and label in `page.tsx`.

---

### 3. **ShowcaseSection**

`src/components/Showcase/ShowcaseSection.tsx`

| Prop        | Type            | Required? | Description                  |
|:------------|:----------------|:----------|:-----------------------------|
| `title`     | `string`        | ✅        | Section title.               |
| `subtitle`  | `string`        | ✅        | Subtitle.                    |
| `cases`     | `Case[]`        | ✅        | List of `Case` objects.      |

**`Case` (object):**

| Prop                | Type     | Required? | Description                 |
|:--------------------|:---------|:----------|:----------------------------|
| `name`              | `string` | ✅        | Display name of the case.   |
| `imageBefore`       | `string` | ✅        | Path to the “Before” image. |
| `imageAfter`        | `string` | ✅        | Path to the “After” image.  |
| `shortDescription`  | `string` | ❌        | Short descriptive text.     |

👉 **Customization:** add/remove cases in the `cases` array passed via props.

---

### 4. **PlansSection**

`src/components/Plans/PlansSection.tsx`

| Prop       | Type         | Required? | Description         |
|:-----------|:-------------|:----------|:--------------------|
| `title`    | `string`     | ✅        | Section title.      |
| `subtitle` | `string`     | ✅        | Subtitle.           |
| `cards`    | `PlanCard[]` | ✅        | List of plans.      |

**`PlanCard` (object):**

| Prop          | Type         | Required? | Description               |
|:--------------|:-------------|:----------|:--------------------------|
| `title`       | `string`     | ✅        | Plan name.                |
| `subtitle`    | `string`     | ✅        | Subtitle.                 |
| `description` | `string`     | ✅        | Plan description.         |
| `newPrice`    | `string`     | ✅        | New price.                |
| `oldPrice`    | `string`     | ❌        | Old price (optional).     |
| `ctaLabel`    | `string`     | ✅        | Button label.             |
| `onCtaClick`  | `() => void` | ✅        | Function executed on click.|

👉 **Customization:** adjust each plan’s content via props in `page.tsx`.

---

### 5. **FeedbackSection**

`src/components/Feedback/FeedbackSection.tsx`

| Prop          | Type            | Required? | Description           |
|:--------------|:----------------|:----------|:----------------------|
| `title`       | `string`        | ✅        | Section title.        |
| `subtitle`    | `string`        | ✅        | Subtitle.             |
| `testimonials`| `Testimonial[]` | ✅        | List of testimonials. |

**`Testimonial` (object):**

| Prop        | Type      | Required? | Description            |
|:------------|:----------|:----------|:-----------------------|
| `name`      | `string`  | ✅        | Person’s name.         |
| `message`   | `string`  | ✅        | Testimonial message.   |
| `avatarUrl` | `string`  | ❌        | Avatar image path.     |
| `stars`     | `number`  | ✅        | Star rating.           |

---

#### **RatingStars**

`src/components/RatingStars/RatingStars.tsx`

| Prop     | Type     | Required? | Description                             |
|:---------|:---------|:----------|:----------------------------------------|
| `value`  | `number` | ✅        | Number of stars (1 to 5).               |

👉 Useful for displaying ratings.

---

### 6. **AudienceSection**

`src/components/Audience/AudienceSection.tsx`

| Prop      | Type        | Required? | Description            |
|:----------|:------------|:----------|:-----------------------|
| `title`   | `string`    | ✅        | Section title.         |
| `subtitle`| `string`    | ✅        | Subtitle.              |
| `targets` | `Target[]`  | ✅        | List of target audiences. |

**`Target` (object):**

| Prop          | Type      | Required? | Description        |
|:--------------|:----------|:----------|:-------------------|
| `description` | `string`  | ✅        | Descriptive text.  |

---

### 7. **FAQSection**

`src/components/Faq/FaqSection.tsx`

| Prop      | Type     | Required? | Description     |
|:----------|:---------|:----------|:----------------|
| `title`   | `string` | ✅        | Section title.  |
| `subtitle`| `string` | ✅        | Subtitle.       |
| `faqs`    | `Faq[]`  | ✅        | List of FAQs.   |

**`Faq` (object):**

| Prop        | Type      | Required? | Description |
|:------------|:----------|:----------|:------------|
| `question`  | `string`  | ✅        | Question.   |
| `answer`    | `string`  | ✅        | Answer.     |

---

### 8. **ContactForm**

`src/components/ContactForm/ContactForm.tsx`

⚠️ This component **does not receive direct props**.  
Its content can be adjusted directly in the `.tsx` file.

👉 Customize by editing the component or the embedded HTML form.

---

### 9. **HeroTwoColumnsSection**

`src/components/HeroTwoColumns/HeroTwoColumns.tsx`

| Prop      | Type    | Required? | Description            |
|:----------|:--------|:----------|:-----------------------|
| `title`   | `string`| ✅        | Main title.            |
| `subtitle`| `string`| ✅        | Subtitle.              |
| `label`   | `string`| ✅        | Scroll button text.    |
| `targetId`| `string`| ✅        | ID of the scroll target.|
| `image`   | `string`| ✅        | Image path.            |
| `alt`     | `string`| ✅        | Image alt text.        |

👉 **Usage example:**
```tsx
<HeroTwoColumns
  title="Powerful design"
  subtitle="Scalable and modular"
  label="Explore"
  targetId="#features"
  image="/hero-img.png"
  alt="Illustrative image"
/>
```
---

### 10. **PortfolioSection**

`src/components/Portfolio/PortfolioSection.tsx`

| Prop      | Type                | Required? | Description        |
|:----------|:--------------------|:----------|:-------------------|
| `title`   | `string`            | ✅        | Section title.     |
| `subtitle`| `string`            | ✅        | Subtitle.          |
| `projects`| `PortfolioItem[]`   | ✅        | List of projects.  |

**`PortfolioItem` (object):**

| Prop          | Type      | Required? | Description             |
|:--------------|:----------|:----------|:------------------------|
| `name`        | `string`  | ✅        | Project name.           |
| `image`       | `string`  | ✅        | Image path.             |
| `description` | `string`  | ❌        | Optional description.   |
| `url`         | `string`  | ❌        | Link to the live project.|

👉 **Usage example:**

---

```tsx
<PortfolioSection
  title="Our projects"
  subtitle="See some of our work"
  projects={[
    { name: "Project A", image: "/portfolio/a.jpg", url: "https://site-a.com" },
    { name: "Project B", image: "/portfolio/b.jpg", description: "Corporate website", url: "https://site-b.com" }
  ]}
/>
```

---

### 11. **ColumnsSection**

`src/components/Columns/ColumnsSection.tsx`

| Prop      | Type       | Required? | Description      |
|:----------|:-----------|:----------|:-----------------|
| `columns` | `Column[]` | ✅        | List of columns. |

**`Column` (object):**
| Prop          | Type      | Required? | Description         |
|:--------------|:----------|:----------|:--------------------|
| `title`       | `string`  | ✅        | Column title.       |
| `description` | `string`  | ✅        | Column description. |
| `icon`        | `string`  | ❌        | Icon or image path. |


### 12. **WarrantySection**

`src/components/Warranty/Warranty.tsx`

| Prop      | Type     | Required? | Description     |
|:----------|:---------|:----------|:----------------|
| `title`   | `string` | ✅        | Section title.  |
| `content` | `string` | ✅        | Descriptive text.|

---

### 13. **VideoSection**

`src/components/Video/VideoSection.tsx`

| Prop      | Type     | Required? | Description        |
|:----------|:---------|:----------|:-------------------|
| `videoId` | `string` | ✅        | YouTube video ID.  |
| `title`   | `string` | ✅        | Video title.       |

---

### 14. **TopBar**

`src/components/TopBar/TopBar.tsx`

| Prop    | Type     | Required? | Description                   |
|:--------|:---------|:----------|:------------------------------|
| `label` | `string` | ✅        | Text displayed in the top bar.|

---

### 15. **FinalCtaSection**
`src/components/FurtherQuestions/FinalCtaSection.tsx`

| Prop      | Type     | Required? | Description                     |
|:----------|:---------|:----------|:--------------------------------|
| `title`   | `string` | ✅        | Section title.                  |
| `subtitle`| `string` | ✅        | Complementary subtitle/question.|

---

## 🧱 Utility Components

### 16. Typography

`src/components/Typography/SectionTitle.tsx`

| Component     | Main props                 | Description                                                                 |
|---------------|----------------------------|-----------------------------------------------------------------------------|
| `SectionTitle`| `as`, `className`, `dataAOS`| Renders a semantic heading (`h1` to `h6`) with standardized styles.         |

📌 Use `as="h1"` through `as="h6"` according to content hierarchy.
---

### 17. **Providers**

`src/components/Providers/Providers.tsx`

This component provides **global contexts** such as theme or other React context configurations.

✅ It does not require direct props.

---

# 📝 **General customization instructions:**

✅ All content **is passed via props in `page.tsx`**.  
✅ For a new project/client, **copy the existing `page.tsx` and adjust the prop values**.  
✅ Images should be replaced directly in the `/public/` folder, keeping the names or updating the references in the props.  
✅ For titles and subtitles, use `SectionTitle` and `SectionSubtitle` with `as="..."` to ensure HTML semantics, visual consistency, and time savings.

---

## ✨ Recent optimizations

Standardizing components like `SectionTitle` using the `as` prop enables:

- Reduction of duplicated code by up to 30%.
- Average savings of 30 to 60 minutes per project.
- Less need for visual refactoring.
- Shorter build times and lower risk of inconsistencies.

✅ This directly contributes to productivity and energy efficiency in development, aligning the project with TheLProject’s digital sustainability principles.

---

## ⚙️ **How to add a new section?**

1. Create a new folder in `/components/NewSection/`
2. Create `NewSection.tsx`, `types.ts`, `index.ts`
3. Add the import in `page.tsx`:

```tsx
import NewSection from '@/components/NewSection';
```
4. Use it in JSX:
<NewSection {...props} />

✅ The template easily supports adding/removing sections by importing into `page.tsx`.


## 🎬 Animation Customization (AOS):
The project uses AOS (Animate On Scroll) for scroll‑based animations.

### 🔍 Base configuration:
- Config file: src/components/AosAnimate/AnimationConfig.ts

- Init script: src/components/AosAnimate/AosInit.tsx

### 👉 To customize globally:

- Edit the parameters in AnimationConfig.ts (e.g., duration, easing, offset).

- Animations are applied via `data-aos` on elements.

### ✏️ Customize animation in a specific component:
Add/modify `data-aos` directly in the JSX.

#### Example:
```bash
<div data-aos="fade-up">
  Animated content
</div>
```

✅ AOS is lazy‑loaded in `page.tsx` via `AosInit`.



## 🚀 Summary:
The project already has a modular, scalable architecture that is easy to replicate.  
Customization is done directly via props in `page.tsx`, keeping components decoupled and reusable.

🎯 Ideal for fast production of custom landing pages with a consistent layout.



---


## 🎨 **Theme Customization (Tailwind CSS):**

To add or change default colors, edit `tailwind.config.js`:

```js
extend: {
  colors: {
    primary: 'var(--color-primary)',
    background: 'var(--color-bg)',
    text: 'var(--color-text)',
  }
}
```

➡️ Adjust `globals.css` to define the CSS variables used in the themes.

## 🔐 **Environment Variables Setup:**

If the project uses `EMAILJS` or other API integrations, create a `.env.local` file at the project root:

```
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
```

⚠️ Make sure to add `.env.local` to `.gitignore`.


---

## 🧩 Starting a new project based on TheLProject

To create a new project from the original TheLProject repository on GitHub, follow the steps below:

### 1. Clone the original repository

```bash
git clone https://github.com/allrox/thelproject.git
```

### 2. Rename the project directory, if desired

```bash
mv thelproject new-project-name
cd new-project-name
```

### 3. Remove the link to the original repository

```bash
rm -rf .git
```

### 4. Initialize a new Git repository

```bash
git init
git add .
git commit -m "Initialize new project based on TheLProject"
```

### 5. (Optional) Connect to a new remote repository

```bash
git remote add origin https://github.com/your-username/your-new-repo.git
git push -u origin main
```

✅ Done! You now have an independent project based on TheLProject, ready for customization and publication.

---

## 📢 Attribution

This project was created and is maintained by **Alexandre Rocha (AllRox)**.  
Any derivative work or redistribution **must** keep the attribution to the author in documentation, LICENSE, and NOTICE files.