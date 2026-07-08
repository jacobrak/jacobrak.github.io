// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

const [githubOwner, githubRepo] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const isUserPage =
  githubOwner &&
  githubRepo &&
  githubRepo.toLowerCase() === `${githubOwner.toLowerCase()}.github.io`;
const inferredBase = githubOwner && githubRepo && !isUserPage ? `/${githubRepo}` : '';
const basePath = process.env.BASE_PATH ?? inferredBase;

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE ?? (githubOwner ? `https://${githubOwner}.github.io` : 'https://example.github.io'),
  base: basePath || undefined,

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [mdx()]
});