import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://2027-vision-board.vercel.app',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
