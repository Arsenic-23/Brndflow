# Brndflow — High-Converting Websites for Small Businesses & Trades

A modern, high-performance, AI-assisted subscription website engine engineered for local trade businesses, medical aesthetics, and high-ticket service companies.

---

## ⚡ Quick Start (Local Development)

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Dev Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173/` (or the port shown in terminal).

3. **Build for Production**:
   ```bash
   npm run build
   ```
   Generates optimized assets in the `/dist` directory.

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 🚀 One-Click Deployment

### Deploy to Vercel:
1. Push this repository to GitHub or upload the project folder.
2. In [Vercel Dashboard](https://vercel.com/new), select **Import Project**.
3. Vercel automatically detects the Vite framework:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

---

## 🛠️ Tech Stack & Features

* **Vite 6** — Ultra-fast frontend tooling and bundler.
* **GSAP 3 & ScrollTrigger** — Hardware-accelerated cinematic animations, scroll-scrub timelines, and micro-interactions.
* **Modern Vanilla CSS & Glassmorphism** — Custom dark-mode design system with responsive layouts.
* **Interactive Tools**:
  - Live ROI & Revenue Lead Calculator with dynamic sliders.
  - Interactive AEO (Answer Engine Optimization) ChatGPT Simulator.
  - Interactive Filterable & Searchable FAQ Accordion.
  - Live Social Proof Milestone Notification Toast.
  - Dynamic Interactive Schedule / Discovery Modal.
* **SEO & AEO Ready** — Pre-configured with structured JSON-LD schemas for search engines and AI models (ChatGPT, Siri, Perplexity).

---

## 📁 Project Structure

```
├── index.html          # Semantic HTML5 architecture & UI markup
├── styles.css          # Design system, tokens, glassmorphism & responsive CSS
├── app.js              # GSAP animations, interactive calculators & app logic
├── vercel.json         # Vercel deployment configuration
├── package.json        # Project metadata, dependencies & scripts
└── README.md           # Documentation & setup guide
```
