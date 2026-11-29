# Krupal Upadhyay — Portfolio

A dark, responsive Next.js portfolio for AI/ML, software engineering, RADAR and LiDAR research.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Add your current résumé PDF at `public/Krupal_Upadhyay_Resume.pdf` (the button currently expects this filename).
2. Replace the ActionLens placeholder copy in `data/content.ts` with its verified description, stack and exact repository URL.
3. Replace each featured project's GitHub profile link with its exact repository URL.
4. Confirm whether you want your phone number displayed publicly. It is intentionally not shown on the page by default.
5. Review the current RADAR research wording and update it to match your final research scope and completed experiments.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel with GitHub and choose **Add New → Project**.
3. Import the repository. Vercel detects Next.js automatically.
4. Keep the default build settings and click **Deploy**.
5. Vercel will provide a `*.vercel.app` URL. Later, add a custom domain if desired.

The Vercel Hobby plan is free for personal, non-commercial projects, subject to its usage limits and terms.
