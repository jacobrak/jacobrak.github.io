# Jacob Rak Portfolio

A sleek, static portfolio for a Stockholm-based Data Scientist / ML Engineer. It is built with Astro 7, Tailwind CSS 4, Markdown/MDX content collections, and a GitHub Pages deployment workflow.

## Local development

```sh
npm install
npm run dev
```

## Edit content

- Profile, contact links, metrics, and grouped skills: `src/data/profile.ts`
- Featured case studies: `src/content/projects/*.md`
- Writing notes: `src/content/writing/*.md`
- Case-study route template: `src/pages/projects/[slug].astro`
- Homepage layout: `src/pages/index.astro`

The project and writing collections accept both `.md` and `.mdx` files. Frontmatter is validated in `src/content.config.ts`.

## GitHub Pages

1. Push this repository to GitHub.
2. In repository settings, open Pages and set Source to GitHub Actions.
3. Push to `main`, or run the workflow manually from the Actions tab.

The workflow in `.github/workflows/deploy.yml` uses Astro's GitHub Action. `astro.config.mjs` infers the correct GitHub Pages `base` path from `GITHUB_REPOSITORY`, which supports both user pages and project pages.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site |
| `npm run preview` | Preview the production build |
