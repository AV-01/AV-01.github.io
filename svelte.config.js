import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    extensions: ['.svelte', '.md'],
    preprocess: [
        vitePreprocess(),
        mdsvex({
            extensions: ['.md']
        })
    ],

    kit: {
        adapter: adapter({
            fallback: '404.html',  // GitHub Pages serves this for unknown routes
            strict: false  // Set to false to bypass the dynamic route restriction if needed
        }),
        prerender: {
            entries: ['*']  // Tries to prerender all routes
        }
    }
};

export default config;
