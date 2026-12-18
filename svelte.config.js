import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import remarkMath from 'remark-math';
import remarkKatex from './scripts/remark-katex.js';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    extensions: ['.svelte', '.md'],
    preprocess: [
        vitePreprocess(),
        mdsvex({
            extensions: ['.md'],
            remarkPlugins: [remarkMath, remarkKatex],
            highlight: {
                // Fence tags Prism does not ship an alias for. Everything else
                // Prism supports (py, js, ts, bash, rust, zig, ...) resolves
                // through its own component aliases.
                alias: {
                    'c++': 'cpp',
                    'c#': 'csharp',
                    'f#': 'fsharp',
                    cx: 'cpp',
                    golang: 'go',
                    rs: 'rust',
                    ps1: 'powershell'
                }
            }
        })
    ],

    kit: {
        adapter: adapter({
            fallback: '404.html',  // GitHub Pages serves this for unknown routes
            strict: false  // Set to false to bypass the dynamic route restriction if needed
        }),
        prerender: {
            entries: ['*'],  // Tries to prerender all routes
            // Blog tangents use Nutshell links like [:term](#Heading). JS
            // intercepts them and matches headings by text, so they don't
            // need a matching DOM id in the prerendered HTML.
            handleMissingId: ({ path, message }) => {
                if (!path.startsWith('/blog/')) throw new Error(message);
            }
        }
    }
};

export default config;
