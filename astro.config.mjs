import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import icon from 'astro-icon';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://www.sohostudio.it',
    trailingSlash: 'never',
    integrations: [react(), tailwind(), sitemap({ customPages: ['https://www.sohostudio.it/'], filter: (page) => !page.includes('/new') }), icon()],
});