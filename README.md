# Om Makwana — Data Analyst Portfolio Website

A modern, responsive, animated personal portfolio website built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Recharts, and jsPDF**.

## Features

- **Hero Section**: Animated typing roles, Om Makwana's HD/4K portrait (`/images/om-makwana-4k.jpg` & `/images/om-makwana-hd.webp`), animated SVG data backdrop, Download Resume PDF, Explore Projects, Contact CTA, and social links.
- **About Me**: Factual portfolio counters, education card (`IAR University, Gandhinagar`), professional interests, and career goals.
- **Interactive Technical Skills Dashboard**: 7 expandable skill domains (SQL & Database, Python Programming, Excel Mastery, Statistics & Mathematics, Power BI & BI, Data Analytics & Engineering, AI & Modern Tools) + Developer Tools (`Git`, `GitHub`, `Jupyter Notebook`, `VS Code`, `Google Colab`). Includes search, level filters, and live editable skill stages (`Core Focus`, `Practicing`, `Learning`, `Exploring`) without fabricated percentages.
- **5 Featured Project Templates**: Sales Performance Analysis, Customer Segmentation Analysis (RFM), Financial & Expense Analysis Dashboard, Data Cleaning & Exploratory Data Analysis, and Business Intelligence Dashboard—with technology filtering, custom visual thumbnails, and an interactive detail modal.
- **Interactive Analytics Lab**: Powered by Recharts with quarter filtering and 5 interactive visualizations (Sales Trend Line Chart, Revenue Bar Chart, Customer Segmentation Pie Chart, Profit vs. Cost Comparison, and Monthly Performance Composed Dashboard), clearly labeled as **Sample Demo Data**.
- **Learning Journey & Capabilities**: 8 editable learning milestones in an animated timeline + 8 capability cards.
- **Contact Form**: Validated contact form supporting **Web3Forms** or **Formspree** via `.env`, with a direct `mailto:` fallback when no API key is configured.
- **Extra Polish**: Dark/Light mode toggle, desktop custom cursor, animated loading screen, custom 404 page, PDF resume generator, SEO meta tags & JSON-LD, keyboard accessibility, and `prefers-reduced-motion` support.

## Quick Setup & Installation

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Your Information

All personal details, social links, skill levels, projects, learning milestones, and demo chart data live in one central file:

- `src/data/portfolioData.ts`

Update:
1. `PORTFOLIO_CONFIG.personal.email`, `linkedinUrl`, and `githubUrl` (and set `isEmailPlaceholder: false` / `isSocialPlaceholder: false`).
2. `FEATURED_PROJECTS` with your real `githubUrl`, `liveDemoUrl`, and observed project results.
3. `INITIAL_SKILL_CATEGORIES` and `LEARNING_JOURNEY` as your skills grow.

## Enabling Live Contact Form Delivery

Copy `.env.example` to `.env` and add either:
- **Web3Forms**: `VITE_WEB3FORMS_ACCESS_KEY=your_access_key`
- **Formspree**: `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id`

## Deploying to Vercel or Netlify

Both `vercel.json` and `netlify.toml` are included for seamless SPA routing:
- **Vercel**: Connect the repository (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
- **Netlify**: Connect the repository (`Build command: npm run build`, `Publish directory: dist`).
