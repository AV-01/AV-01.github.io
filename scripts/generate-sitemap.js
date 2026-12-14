// Generates build/sitemap.xml from the prerendered HTML files.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://av-01.github.io';
const BUILD_DIR = 'build';

/** @param {string} dir @returns {string[]} */
function walk(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : [full];
    });
}

const urls = walk(BUILD_DIR)
    .filter((file) => file.endsWith('.html'))
    .map((file) => relative(BUILD_DIR, file).split('\\').join('/'))
    .filter((file) => file !== '404.html')
    .map((file) => {
        // blog/post.html -> /blog/post ; index.html -> /
        const path = file.replace(/index\.html$/, '').replace(/\.html$/, '');
        return path === '' ? `${SITE}/` : `${SITE}/${path}`;
    })
    .sort();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n')}
</urlset>
`;

writeFileSync(join(BUILD_DIR, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} urls`);
