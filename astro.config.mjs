// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';

// GitHub Pages serves public/<folder>/<name>/index.html at /<folder>/<name>/.
// The dev server doesn't, so rewrite folder URLs to their index.html.
/** @type {import('vite').Plugin} */
const publicFolderIndex = {
	name: 'public-folder-index',
	enforce: 'pre',
	configureServer(server) {
		server.middlewares.use((req, _res, next) => {
			const path = req.url?.split('?')[0];
			if (path?.endsWith('/') && path !== '/' && existsSync(`public${path}index.html`)) {
				req.url = `${path}index.html`;
			}
			next();
		});
	},
};

const site = 'https://thamiah.com';

// Plain HTML pages in public/. Astro doesn't see them, so list new ones here for the sitemap.
const staticPages = [
	'/workshops/agent-building/',
	'/workshops/ai-fluency/',
	'/examples/ask-for-ten/',
	'/examples/leaving-the-editor/',
	'/examples/mcp-vs-fastapi/',
	'/examples/own-your-remote/',
	'/examples/steer-the-artifact/',
];

// https://astro.build/config
export default defineConfig({
	site,
	// Short links: thamiah.com/<name> sends people to the address on the right.
	redirects: {
		'/github': 'https://github.com/JRiesgo-05',
		'/linkedin': 'https://www.linkedin.com/in/jerimiah-riesgo-598070190/',
	},
	integrations: [mdx(), sitemap({ customPages: staticPages.map((path) => site + path) })],
	vite: { plugins: [publicFolderIndex] },
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Instrument Serif',
			cssVariable: '--font-serif',
			weights: [400],
			styles: ['normal', 'italic'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Instrument Sans',
			cssVariable: '--font-sans',
			weights: [400, 500],
			styles: ['normal'],
			fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
		},
	],
});
