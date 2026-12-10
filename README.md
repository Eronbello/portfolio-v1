# eron.vercel.app

Portfolio of Eron Bello, senior full-stack engineer. It holds case studies of the AI products I built: what each one does, how it works and what it measured.

**Live:** https://eron.vercel.app

| Case study | About |
| --- | --- |
| [Meu Sócio](https://eron.vercel.app/work/meu-socio) | AI assistant for small businesses over WhatsApp, web and mobile; RAG with an evaluation set |
| [Kamly](https://eron.vercel.app/work/kamly) | Product link to vertical video ad, on serverless GPU |
| [Clipa](https://eron.vercel.app/work/clipa) | Long videos to vertical clips that keep the speaker in frame |
| [Agent queue](https://eron.vercel.app/work/agent-queue) | Coding agents that take a GitHub issue to a deployed change |

## Stack

Nuxt 3 and Nuxt Content (case studies are Markdown in `content/work`), three.js, GSAP and Lenis for motion, native view transitions between a project card and its case study. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev
```

Case studies live in `content/work/*.md`; profile, experience and SEO data in `data/`.
