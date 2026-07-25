# Tshepang Baloyi's Portfolio

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, and **TailwindCSS**.

## Features

- Dark/light theme with system preference detection
- Typing hero animation and scroll-reveal sections
- Project covers generated from the logos of each project's tech stack
- Every project includes a "Problem it solves" write-up
- Fully responsive with a mobile slide-in menu

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Deploying on Vercel

This project is set up for [Vercel](https://vercel.com), which is built for Next.js and needs no extra config.

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import `tshepang-hub/bootstrap-portfolio` from GitHub (live at [tshepang-baloyis-portfolio.vercel.app](https://tshepang-baloyis-portfolio.vercel.app))
3. Leave all build settings as default (Vercel auto-detects Next.js)
4. Click **Deploy**

Every push to your main branch will redeploy automatically.

If your custom domain was on Netlify, update DNS in your domain provider to point to Vercel instead (Vercel shows the exact records under Project Settings → Domains).

## Contact form setup

The contact form sends messages directly to your inbox via [Web3Forms](https://web3forms.com) (free).

1. Go to [web3forms.com](https://web3forms.com) and create an access key using **Tshepangbaloyi26@gmail.com**
2. Copy `.env.example` to `.env.local` and paste your key:
   ```bash
   cp .env.example .env.local
   ```
3. On Vercel, add the same key under **Project Settings → Environment Variables**:
   - Name: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
   - Value: your access key from step 1
4. Redeploy the site

Without this key, the form will show a configuration error when someone tries to send a message.

## Project Structure

```
app/            # Next.js App Router pages, layout, global styles
components/     # React components (Navbar, Hero, Projects, etc.)
lib/            # Data: projects, skills, tech icon mappings
public/         # Static assets
```

## Editing Content

- **Projects**: edit `lib/projects.ts` (title, description, problem statement, technologies, links)
- **Skills**: edit `lib/skills.ts`
- **Tech logos/colors**: edit `lib/tech-icons.ts`
