# Elevare Technology — Website

**Next.js 14 · Tailwind CSS · TypeScript**
Dark navy theme with calm Indigo/Violet accent — professional, clean, modern.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## 📄 Pages

| Route | Page |
|-------|------|
| `/` | Home (Hero, Stats, Services, Process, Testimonials, Blog, CTA) |
| `/services` | All services overview |
| `/service/[slug]` | Individual service detail (8 pages auto-generated) |
| `/portfolio` | Project case studies |
| `/about` | Team, mission, values |
| `/blog` | Blog listing |
| `/blog/[slug]` | Blog post (6 pages auto-generated) |
| `/contact` | Contact form + booking |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (Navbar + Footer injected here)
│   ├── page.tsx            ← Homepage
│   ├── globals.css         ← All styles, CSS variables, animations
│   ├── services/page.tsx   ← Services overview
│   ├── service/[slug]/     ← Dynamic individual service page
│   ├── portfolio/page.tsx  ← Portfolio
│   ├── about/page.tsx      ← About / Team
│   ├── blog/page.tsx       ← Blog listing
│   ├── blog/[slug]/        ← Dynamic blog post page
│   └── contact/page.tsx    ← Contact form
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← Sticky nav, services dropdown, mobile menu
│   │   └── Footer.tsx      ← Full footer
│   ├── sections/
│   │   ├── HeroSection.tsx       ← Hero + terminal animation
│   │   ├── StatsBar.tsx          ← Animated counters
│   │   ├── ServicesPreview.tsx   ← 8-card service grid (homepage)
│   │   ├── TechMarquee.tsx       ← Infinite scrolling tech stack
│   │   ├── HowWeWork.tsx         ← 6-step process
│   │   ├── Testimonials.tsx      ← Testimonial carousel
│   │   ├── BlogPreview.tsx       ← 3 blog cards (homepage)
│   │   └── CTABanner.tsx         ← Bottom CTA section
│   └── ui/
│       ├── WhatsApp.tsx    ← Floating WhatsApp button
│       └── useReveal.ts    ← Scroll reveal hook
│
└── lib/
    └── data.ts             ← ALL content: services, blog, team, projects, testimonials
```

---

## 🎨 Colour System

All colours defined as CSS variables in `globals.css`:

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg-base` | `#080f1e` | Page background |
| `--bg-surface` | `#0d1628` | Cards |
| `--bg-raised` | `#111e35` | Elevated cards |
| `--accent` | `#6366f1` | Primary indigo accent |
| `--accent-lt` | `#818cf8` | Light indigo (chips, tags) |
| `--accent-dk` | `#4f46e5` | Dark indigo (hover states) |

To change the accent colour globally, replace all `#6366f1 / #818cf8 / #4f46e5` in `globals.css` and `tailwind.config.ts`.

---

## ✏️ Customising Content

**All content lives in one file:** `src/lib/data.ts`

- Edit `services` array → updates Services page, nav dropdown, footer, and all cross-links
- Edit `blogPosts` array → updates Blog listing and homepage preview
- Edit `team` array → updates About page
- Edit `projects` array → updates Portfolio page
- Edit `testimonials` array → updates homepage carousel
- Edit `stats` array → updates homepage and About page counters

---

## 🔧 Before Going Live — Checklist

- [ ] Replace placeholder email (`hello@elevare.technology`) in Footer + Contact
- [ ] Replace placeholder phone (`+91 99999 99999`) in Footer, Contact, WhatsApp button
- [ ] Update WhatsApp number in `src/components/ui/WhatsApp.tsx`
- [ ] Replace project placeholders in `src/lib/data.ts` with real work
- [ ] Replace testimonials with real client feedback
- [ ] Update stats (50+ projects etc.) to actual numbers
- [ ] Add real blog post content in `/blog/[slug]/page.tsx` (connect a CMS or use MDX)
- [ ] Add your real company address in Footer
- [ ] Connect a form handler (Resend, Formspree, or your own API) in Contact page
- [ ] Add a `favicon.ico` to `/public/`
- [ ] Update `metadata` in `layout.tsx` with real description and keywords

---

## 🌐 Deploy on Vercel (Free)

```bash
# Option 1: CLI
npx vercel

# Option 2: Push to GitHub → connect at vercel.com/new
# Vercel auto-detects Next.js — zero config needed
```

---

## 📦 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + custom CSS variables |
| Language | TypeScript |
| Fonts | Instrument Serif (display) + Plus Jakarta Sans (body) |
| Icons | Lucide React |
| Animations | CSS Keyframes + Intersection Observer API |
| Routing | Next.js file-based routing (multi-page) |
