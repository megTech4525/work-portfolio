# Portfolio

Personal portfolio built with Next.js 15 (App Router), React 19 and TypeScript. No UI libraries, so it ships very little JavaScript.

## Edit your content

Everything is in **`src/data/profile.ts`**: name, links, experience, skills, projects. Search that file for `TODO`.

- Résumé: put `resume.pdf` in `public/` and set `resumeUrl: "/resume.pdf"`.
- Accent colour: change `--accent` in `src/app/globals.css`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Contact form

Messages are sent to Gmail via Nodemailer. Copy `.env.local.example` to `.env.local` and set:

- `GMAIL_USER`: the Gmail address that sends the mail
- `GMAIL_APP_PASSWORD`: a Google App Password (https://myaccount.google.com/apppasswords)
- `CONTACT_TO`: where messages are delivered

## Deploy (Vercel)

1. On https://vercel.com, sign in with GitHub and click **Add New → Project**.
2. Import this repository. Vercel detects Next.js automatically.
3. Under **Environment Variables**, add `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `CONTACT_TO`.
4. Click **Deploy**. Every push to `main` redeploys automatically.

Set `siteUrl` in `profile.ts` to your live URL so the SEO / Open Graph tags are correct.
