# Young — Portfolio

React + Vite portfolio with a black-and-gold design, light mode by default and a dark-mode toggle.
Multi-page (Home, About, Skills, Projects, Case Studies, Experience, Education, Testimonials, Blog, Personal Life, Contact, Privacy).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run check      # lists everything still marked TODO
```

## Where to edit your content

| What | File |
| --- | --- |
| Name, email, phone, links, hero text, the pre-written Gmail/WhatsApp messages | `src/data/siteConfig.js` |
| Skill rings and levels | `src/data/skills.js` |
| Projects | `src/data/projects.js` (images in `public/images/`) |
| Case studies | `src/data/caseStudies.js` |
| Experience | `src/data/experience.js` |
| Education, attachment, certifications | `src/data/education.js` |
| Testimonials (drafts: get each person's OK first) | `src/data/testimonials.js` |
| Blog | `src/data/blog.js` |
| Hobbies | `src/data/personal.js` |
| Colours, fonts, spacing | `src/styles/variables.css` |
| Résumé | `public/resume.pdf` |

## Contact (no form)

The Contact page and the floating button open apps with a message already written:

- **WhatsApp** uses `whatsapp://send?phone=...`, which opens the WhatsApp app directly. A web fallback link is shown under the buttons.
- **Gmail** opens a Gmail compose window on computers, and the default mail app (Gmail on most phones) on mobile.

Edit the message text and phone number in `src/data/siteConfig.js`.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this project to the `main` branch.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes automatically on every push.
4. Set `siteUrl` in `src/data/siteConfig.js` to your final address, for example `https://youngtxx.github.io/your-repo` (or `https://youngtxx.github.io` if the repo is named `youngtxx.github.io`).

Refreshing a page works because the build also writes a `404.html` copy of the site.

## Deploy to Vercel (alternative)

Import the repo in Vercel (preset: Vite). `vercel.json` handles page refreshes. Vercel Analytics turns on automatically there.

## Before you publish

- Run `npm run check` and fill what it lists (university and years, your role at Magna Coders, the Magna Coders CEO's name, attachment dates).
- Testimonials are draft wording. Get each person's OK or replace with their own words, then set `approved: true`.
- Replace the illustrations in `public/images/` with real photos or screenshots when you have them.
- Your photo: save it as `public/profile.jpg`. It appears in the hero automatically (the YT logo shows until the file exists). A different name or a png? Change `photo` in `siteConfig.js`.
- Projects: add the real Live demo link (`demoUrl`) and GitHub repo link (`repoUrl`) to each project in `src/data/projects.js`. Until then the demo button reads "Demo coming soon" and the GitHub button opens your profile.
- The browser tab shows "Deavan" (`tabName` in `siteConfig.js`); the site itself keeps "Young".