# UMind Channel — Website

Marketing website for the **UMind Channel** YouTube channel network.

- Built with **Vite**
- UI with native **Web Components** (Custom Elements)
- Components styled/implemented with **Shoelace**
- Deploy target: **Cloudflare Pages** + custom domain **umindchannel.com**

## Local development

- Install: `pnpm install`
- Run dev server: `pnpm dev`
- Build: `pnpm build`
- Preview build: `pnpm preview`

### Shoelace assets

Shoelace loads icons and other assets from `/shoelace-assets`.

- The `postinstall` script copies Shoelace assets into `public/shoelace-assets`
- If you ever need to rerun it: `pnpm run postinstall`

## Customize links

Edit `src/components/u-site.js`:

- YouTube link: https://www.youtube.com/@UMind-Puzzles
- Contact email: `umindchannel@gmail.com`

## Pages

- Home: `/`
- Contact: `/contact/`

## GitHub setup

From this folder:

1. `git init`
2. `git add -A`
3. `git commit -m "Initial UMind Channel site"`
4. Create a new GitHub repo (e.g. `umindchannel.com`)
5. `git remote add origin <YOUR_REPO_URL>`
6. `git push -u origin main`

### Connect to GitHub org `umindchannel-webs`

If you want a quick helper that sets/updates your `origin` remote:

- Default (uses `umindchannel-webs/umindchannel`): `pnpm gh:connect`
- Specify repo slug: `pnpm gh:connect -- --repo umindchannel-webs/<repo-name>`
- Or pass a full URL: `pnpm gh:connect -- --repo https://github.com/umindchannel-webs/<repo-name>.git`

## Deploy to Cloudflare Pages (umindchannel.com)

1. In Cloudflare dashboard: **Workers & Pages → Create application → Pages → Connect to Git**
2. Pick your GitHub repo.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: `pnpm build`
   - Build output directory: `dist`
4. Environment (recommended):
   - Set `NODE_VERSION` to an LTS version (e.g. `20`)

### Deploy via GitHub Actions (optional)

This repo includes a workflow at `.github/workflows/cloudflare-pages.yml`.

1. Create a Cloudflare Pages project named `umindchannel` (or update `projectName` in the workflow to match).
2. In GitHub repo settings → **Secrets and variables → Actions**, add:
   - `CLOUDFLARE_ACCOUNT_ID`
   - `CLOUDFLARE_API_TOKEN` (token with permission to deploy to Pages)
3. Push to `main` to trigger deploy.

### Custom domain

1. In your Pages project: **Custom domains → Set up a custom domain**
2. Add:
   - `umindchannel.com`
   - `www.umindchannel.com`
3. Cloudflare will show the required DNS records.

If `umindchannel.com` is not using Cloudflare DNS yet, you’ll first need to change your registrar nameservers to Cloudflare so you can add the required records.

If your DNS is hosted on Cloudflare, it typically ends up as:

- `CNAME` `www` → `<your-project>.pages.dev`
- `CNAME` `@` → `<your-project>.pages.dev` (Cloudflare supports CNAME flattening at apex)

## Notes

- `pnpm-workspace.yaml` includes `onlyBuiltDependencies: [esbuild]` so Vite/esbuild can run during installs in CI/CD safely.

## Cloudflare (local)

These scripts use `wrangler` for Cloudflare Pages:

- Local Pages preview: `pnpm cf:dev`
- Deploy from your machine: `pnpm cf:deploy`

Optional environment variables:

- `CF_PAGES_PROJECT` (defaults to `package.json` name)
- `CF_COMPAT_DATE` (defaults to `2025-12-01`)
