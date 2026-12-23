# Tshepang Baloyi's Portfolio

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, and **TailwindCSS**.

## Features

- Dark/light theme with a squash toggle and system preference detection
- High-craft micro-interactions: magnetic buttons, gliding nav pill, expanding search, origin-aware menu
- Typing hero animation and scroll-reveal sections
- Project covers generated from the logos of each project's tech stack
- Every project includes a "Problem it solves" write-up
- Project search from the navbar
- Hold-to-send contact form with a button-to-progress submit state
- Groq-powered assistant that answers questions about Tshepang
- Fully responsive layout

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

## Portfolio assistant setup

The chat widget answers questions about Tshepang using [Groq](https://console.groq.com). The API key stays on the server.

1. Create a free API key at [console.groq.com](https://console.groq.com)
2. Add it to `.env.local`:
   ```bash
   GROQ_API_KEY=your_groq_api_key_here
   ```
3. On Vercel, add the same value as `GROQ_API_KEY` under **Project Settings → Environment Variables**
4. Redeploy the site

Optional: set `GROQ_MODEL` if you want a different Groq chat model. The default is `openai/gpt-oss-20b`.

Without this key, the widget stays visible and explains that the assistant is not configured yet.

The assistant is limited to reduce abuse and protect the Groq quota: short questions, a small number of turns per chat, per-visitor rate limits, and a site-wide daily cap. Visitors who hit a limit are pointed to the contact form.

## Project Structure

```
app/            # Next.js App Router pages, API routes, global styles
components/     # React components (Navbar, Hero, Projects, chat, etc.)
components/micro/  # High-craft interaction components
lib/            # Profile, projects, skills, and search state
public/         # Static assets
```

## Editing Content

- **Profile / assistant knowledge**: edit `lib/profile.ts`
- **Projects**: edit `lib/projects.ts` (title, problem, solution, details, technologies, links)
- **Assistant limits**: edit `lib/chat-limits.ts`
- **Skills**: edit `lib/skills.ts`
- **Tech logos/colors**: edit `lib/tech-icons.ts`
