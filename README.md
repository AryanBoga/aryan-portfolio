# Aryan Boga | Personal Portfolio Website

A modern, professional, and visually impressive personal portfolio website built for **Aryan Boga**, a Computer Engineering student specializing in Data Analytics, Power BI Dashboards, and Web Development.

Developed with a premium, tech-focused design inspired by Apple and Vercel. It incorporates glassmorphism, glowing gradients, particle fields, and smooth, responsive layouts.

---

## 🚀 Key Features

* **Interactive Hero Section**: Greeting card animation, responsive call-to-actions, and dynamic floating tech badges.
* **Custom Typing Loop**: Animated loop cycle highlighting roles: *Computer Engineering Student*, *Data Analytics Enthusiast*, *Power BI Developer*, *Frontend & Backend Developer*.
* **Interactive Particle Field**: Performance-tuned `<canvas>` background that draws delicate connections between nodes, reacting dynamically to mouse movements.
* **Animated Skills Categories**: Organized grid card stacks with smooth layout transitions and scroll-triggered progress bars.
* **CDAC Intern Highlights**: Specialized timeline detailing research internship achievements, virtual labs, SVG assets, and optimization metrics.
* **Project Gallery Mockups**: Visual representations of dashboards, codebases, physics pendulums, and ML charts built directly in JSX/CSS.
* **circular Language Meters**: SVG radial progress indicators displaying fluency in Telugu, English, Hindi, and Marathi.
* **Client-Side Form Validation**: Glassmorphic contact form featuring animated status states, submit loader icons, and feedback toasts.
* **Dual Theme Engine**: Persistent Dark/Light mode theme system utilizing Tailwind's class strategy.

---

## 🛠️ Technology Stack

* **Front-end Framework**: [React](https://reactjs.org/) + [Vite](https://vite.dev/) (Vite delivers lightning-fast hot module reloading)
* **Styling Engine**: [Tailwind CSS v3](https://tailwindcss.com/)
* **Animations**: [Framer Motion](https://www.framer.com/motion/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Typography**: Inter (Body font) & Outfit (Display/Heading font)

---

## 📂 Folder Structure

```
aryan-portfolio/
├── public/
│   └── favicon.svg (Data-URI emoji configured inside index.html)
├── src/
│   ├── assets/
│   │   └── avatar-placeholder.svg (Glowing developer SVG avatar graphic)
│   ├── components/
│   │   ├── Navbar.jsx (Responsive glassmorphic navigation header)
│   │   ├── Hero.jsx (Typing headers, profile, CTAs)
│   │   ├── About.jsx (Biography details and stats numbers)
│   │   ├── Skills.jsx (Tab filters & skill meter grids)
│   │   ├── Experience.jsx (CDAC intern vertical timeline layout)
│   │   ├── Projects.jsx (Grid cards for projects, Power BI feature showcase, tags)
│   │   ├── Education.jsx ( Shah & Anchor academic path and coursework badges)
│   │   ├── Languages.jsx (Circular radial level meters)
│   │   ├── Contact.jsx (Validated glassmorphic form with submit loader)
│   │   ├── Footer.jsx (Copyright and social links footer)
│   │   ├── ParticleBackground.jsx (Interactive canvas particle backdrop)
│   │   └── ScrollProgress.jsx (Scroll status line at top of viewport)
│   ├── hooks/
│   │   └── useLocalStorage.js (Persistent theme state custom hook)
│   ├── App.jsx (Orchestrator setting up theme providers)
│   ├── App.css (Cleared unused default styling)
│   ├── index.css (Tailwind directives + glassmorphism utilities)
│   └── main.jsx (React renderer entry point)
├── tailwind.config.js (Tailwind themes, animations, & keyframe config)
├── postcss.config.js (PostCSS compile rules)
├── index.html (SEO metadata, Open Graph labels, and google fonts)
└── package.json (Dependency configurations)
```

---

## 💻 Local Development Setup

To run this project locally, ensure you have [Node.js](https://nodejs.org/) installed, and follow these commands:

1. **Clone/Navigate to the folder**:
   ```bash
   cd C:\Users\LENOVO\.gemini\antigravity\scratch\aryan-portfolio
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   *The server will start, typically at `http://localhost:5173`. Open this URL in your browser.*

4. **Build the production bundle**:
   ```bash
   npm run build
   ```
   *This compiles the optimized production build into the `dist/` directory.*

---

## 📦 Deployment to Vercel

Vercel is the recommended hosting platform for Vite-built applications. You can deploy this portfolio in minutes using either of the following two methods:

### Method A: Deploy via Vercel CLI (Command Line)

1. **Install Vercel CLI globally**:
   ```bash
   npm install -g vercel
   ```

2. **Log in to your Vercel account**:
   ```bash
   vercel login
   ```
   *Follow the browser prompt to authenticate.*

3. **Deploy from the project root**:
   Run the deploy command:
   ```bash
   vercel
   ```
   *Answer the prompts:*
   * *Set up and deploy? **Yes***
   * *Which scope? **(Select your account)***
   * *Link to existing project? **No***
   * *What's your project's name? **aryan-portfolio***
   * *In which directory is your code located? **./***
   * *Vercel will auto-detect Vite. Want to modify settings? **No***

4. **Deploy to production**:
   Once the preview deployment completes, run:
   ```bash
   vercel --prod
   ```
   *Vercel will build and output your live production URL (e.g. `https://aryan-portfolio.vercel.app`).*

### Method B: Deploy via Vercel Web Dashboard (GitHub Sync)

This is the recommended method for continuous deployment:

1. **Create a GitHub Repository** and push your local repository:
   ```bash
   git init
   git add .
   git commit -m "Initialize portfolio website"
   # Create a repository on GitHub, then link and push:
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

2. **Log in to [Vercel](https://vercel.com/)** using your GitHub account.

3. **Import Project**:
   * Click **"Add New"** > **"Project"** on your dashboard.
   * Under "Import Git Repository", find your newly created repository and click **"Import"**.

4. **Configure Settings**:
   * Vercel will automatically detect **Vite** as the framework preset.
   * Root Directory: `./` (default).
   * Build and Output Settings: Vercel will auto-configure `npm run build` and `dist` as the output directory.

5. **Deploy**:
   * Click **"Deploy"**. Vercel will clone, build, and deploy your site in under a minute.
   * Every time you push changes to your `main` branch, Vercel will automatically rebuild and deploy your site!
