---
description: Deploy Sequoia Web to Vercel production
---

## Pre-deploy checklist

1. Confirm build is clean:
```bash
npm run build
```
Expected: 26/26 pages, 0 errors.

2. Set environment variables in Vercel dashboard (Settings → Environment Variables):
   - `RESEND_API_KEY` — from resend.com (enables contact form email delivery)

## First-time deploy

// turbo
3. Run the Vercel CLI from the project root:
```bash
vercel --prod
```
Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Choose your account
- Link to existing project? **N** (first deploy)
- Project name: `sequoia-web` (or your preferred name)
- Directory: `.` (current)
- Override settings? **N** (Next.js auto-detected)

Vercel will output a production URL like `https://sequoia-web.vercel.app`.

## Re-deploy (after changes)

// turbo
4. For subsequent deploys:
```bash
vercel --prod --yes
```

## Custom domain

5. In the Vercel dashboard → Project → Domains, add:
   - `sequoialandscapesolutions.com`
   - `www.sequoialandscapesolutions.com`

6. Update DNS at your registrar:
   - **A record**: `@` → `76.76.21.21`
   - **CNAME record**: `www` → `cname.vercel-dns.com`

## Post-deploy

7. Verify the following on the live URL:
   - `/` — homepage loads with hero animation
   - `/contact` — form submits (check Vercel function logs for submission log if no email yet)
   - `/portfolio` — filter tabs work
   - `/sitemap.xml` — returns valid XML
   - `/robots.txt` — returns valid robots file
   - Open Graph image visible when sharing URL on social media
