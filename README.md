# Excellent NEET & IAS Academy

A React Router site built with Vite and Tailwind CSS. The build writes each page to its own HTML file in `build/client`. Enquiries open WhatsApp with a draft for the visitor to send.

## Run locally

Use Node 24 LTS or a newer supported LTS release.

```sh
npm ci
npm run dev
```

To check the production build at the demo path, use two terminals.

```sh
npm run typecheck
BASE_PATH=/excellent-academy/ SITE_URL=https://YOUR-OWNER.github.io/excellent-academy/ npm run build
BASE_PATH=/excellent-academy/ npm run preview
```

Open `http://127.0.0.1:4173/excellent-academy/`. To run the browser checks, install Chrome and stop the manual preview. Playwright starts its own preview server.

```sh
BASE_PATH=/excellent-academy/ SITE_URL=https://YOUR-OWNER.github.io/excellent-academy/ npm test
```

## Deploy a demo with GitHub Pages

Create a public repository named `excellent-academy` using a GitHub Free account. From this folder, replace `YOUR-OWNER` and run these commands.

```sh
git init -b main
git add .
git commit -m "Build Excellent Academy website"
git remote add origin https://github.com/YOUR-OWNER/excellent-academy.git
git push -u origin main
```

In the repository, go to **Settings → Pages → Build and deployment** and choose **GitHub Actions** as the source. In **Actions → Deploy to GitHub Pages**, run the workflow manually if the first push happened before Pages was enabled. With the GitHub CLI installed and signed in, you can run and watch it from the terminal.

```sh
gh workflow run deploy.yml --ref main
gh run list --workflow deploy.yml --limit 1
gh run watch
```

The default demo uses `https://YOUR-OWNER.github.io/excellent-academy/`. The build adds `noindex` when the site URL is on `github.io`.

## Deploy to the client domain

1. In **Settings → Secrets and variables → Actions → Variables**, add `BASE_PATH` with the value `/` and `SITE_URL` with the value `https://www.execellentcoaching.com`. The equivalent CLI commands are below.
2. In **Settings → Pages**, set the custom domain to `www.execellentcoaching.com`.
3. Point the `www` CNAME to `YOUR-OWNER.github.io` (the host without a repository path). Configure the root domain with the current GitHub Pages apex records from [GitHub’s custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Change only website DNS records. **Leave MX and TXT records alone so email to info@execellentcoaching.com keeps working.**
4. Run the deployment workflow. Enable **Enforce HTTPS** in Pages once GitHub makes it available.

```sh
gh variable set BASE_PATH --body /
gh variable set SITE_URL --body https://www.execellentcoaching.com
gh workflow run deploy.yml --ref main
```

## Update content

- Add a course to `app/content/courses.ts`. Use a unique slug and one of the existing group keys. Its URL, course index entry, enquiry option, metadata and sitemap entry are generated during the build.
- Add a teacher to `teachers` in `app/content/site.ts`. Supply a verified name, department and bio.
- Add approved records to `results` or `testimonials` in `app/content/site.ts`. Their sections appear when the respective arrays contain entries.

## Use another static host

Run `BASE_PATH=/ SITE_URL=https://www.execellentcoaching.com npm run build` and upload the contents of `build/client` to the web root. Configure the host to serve directory index files and return `404.html` with status 404 for unknown URLs.
