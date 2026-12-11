// @ts-check
import { defineConfig } from 'astro/config';

// For GitHub Pages: "site" is your GitHub Pages address,
// and "base" is the repository name.
export default defineConfig({
  site: process.env.SITE_URL || 'https://golnazsafari4-rgb.github.io',
  base: process.env.BASE_PATH || '/the-clue',
});
