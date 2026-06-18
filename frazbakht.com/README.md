# Fraz — MERN Developer Portfolio

A modern, animated single-page portfolio built to showcase work and convert visitors
into clients. Gradient‑glass aesthetic, smooth motion, fully responsive, with a working
contact form.

![Built with React + Vite + Tailwind + Framer Motion](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)

---

## ✨ Features

- **Animated gradient‑glass UI** — drifting aurora background, frosted‑glass cards, subtle grain.
- **Smooth scrolling** via Lenis, with motion that respects `prefers-reduced-motion`.
- **Hero** with availability badge, animated stats counters, and Fiverr/Upwork badges.
- **About** — bio, quick facts, services, and a categorized tech toolbox.
- **Projects** — filterable bento grid with 3D tilt cards, opening a rich detail modal:
  - Overview (problem → solution → result, metrics, key features, tech stack)
  - Screenshot gallery with thumbnails
  - Live preview embedded in a browser frame (where applicable)
- **Contact** — functional form powered by **EmailJS** (with a graceful `mailto:` fallback
  until you add your keys), honeypot spam protection, and loading/success/error states.
- **Responsive** for laptop and mobile, custom scrollbar, SEO/social meta tags.

## 🧱 Tech stack

| Area        | Choice                                   |
| ----------- | ---------------------------------------- |
| Framework   | React 19 + Vite 8                        |
| Styling     | Tailwind CSS v4 (`@tailwindcss/vite`)    |
| Animation   | Framer Motion 12                         |
| Smooth scroll | Lenis                                  |
| Icons       | react-icons                              |
| Contact     | @emailjs/browser                         |

---

## 🚀 Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build locally
npm run preview
```

---

## 🎨 Make it yours

Almost everything lives in two files:

| What                                    | Where                          |
| --------------------------------------- | ------------------------------ |
| Name, role, bio, stats, profile links, skills, services | [src/data/site.js](src/data/site.js) |
| Projects, case studies, screenshots, live/repo URLs     | [src/data/projects.js](src/data/projects.js) |
| Brand colors & fonts                    | `@theme` block in [src/index.css](src/index.css) |
| Page `<title>`, meta description, fonts | [index.html](index.html)       |

**Replace these placeholders before going live:**

- [ ] Name / email / location in `src/data/site.js`
- [ ] `links.fiverr`, `links.upwork`, `links.github`, `links.linkedin`
- [ ] Profile photo — swap the gradient initials avatar in
      [src/components/Hero.jsx](src/components/Hero.jsx) for `<img src="/avatar.jpg" />`
      (drop the image in `/public`)
- [ ] Project content + real screenshots (currently on‑brand `placehold.co` placeholders).
      Put real images in `/public/projects/` and update the `screenshots` paths.
- [ ] Live / repo URLs per project (placeholders point to `example.com`)

### Changing the color theme

The whole palette is driven by CSS variables in the `@theme` block of `src/index.css`:

```css
--color-brand:   #8b5cf6; /* violet */
--color-brand-2: #22d3ee; /* cyan   */
--color-brand-3: #ec4899; /* pink   */
```

Change these three and the gradients, buttons, glows and accents update everywhere.

---

## 📬 Contact form (EmailJS) setup

The form works out of the box as a `mailto:` link. To receive messages **directly in your
inbox** (no backend required):

1. Create a free account at **[emailjs.com](https://www.emailjs.com/)** (200 emails/month free).
2. Add an **Email Service** (e.g. Gmail) → note the **Service ID**.
3. Create an **Email Template** that uses these variables (they match the form field names):
   `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`.
   Note the **Template ID**.
4. Copy your **Public Key** from *Account → General*.
5. Copy `.env.example` to `.env` and fill in:

   ```bash
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
   VITE_CONTACT_EMAIL=you@example.com
   ```

6. Restart `npm run dev`.

### 🔒 Security

- The `VITE_*` values are bundled into the client — **that is expected**. The EmailJS
  **Public Key** is designed to be public.
- **Never** put your EmailJS *Private Key* or any SMTP password in this project.
- Lock the form down in the EmailJS dashboard: enable the **allowed‑domains** list and
  turn on **reCAPTCHA**. The form also includes a hidden honeypot field to deter bots.

---

## ☁️ Deploy

Works on any static host. For **Vercel** or **Netlify**:

1. Push to a Git repo and import the project.
2. Build command: `npm run build` — output directory: `dist`.
3. Add the four `VITE_EMAILJS_*` / `VITE_CONTACT_EMAIL` environment variables in the
   dashboard (same names as `.env`).

---

## 📁 Structure

```
src/
├─ components/
│  ├─ ui/            # Reveal, GlassCard, Button, SectionHeading, Marquee, TiltCard, Counter, ProfileBadges
│  ├─ Background.jsx Navbar.jsx Hero.jsx About.jsx
│  ├─ Projects.jsx ProjectCard.jsx ProjectModal.jsx
│  └─ Contact.jsx Footer.jsx
├─ data/             # site.js (you) + projects.js (your work)
├─ lib/              # smoothScroll.jsx (Lenis provider)
├─ index.css         # theme tokens + glass/aurora/animation utilities
├─ App.jsx  main.jsx
```

---

Built with React, Tailwind CSS & Framer Motion.
