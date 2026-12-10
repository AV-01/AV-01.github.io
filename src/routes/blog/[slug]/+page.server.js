export function entries() {
    const metas = import.meta.glob('/src/posts/*.md', { eager: true, import: 'metadata' });

    return Object.entries(metas)
        .filter(([, metadata]) => metadata?.publish !== false)
        .map(([path]) => ({
            slug: path.split('/').at(-1).replace(/\.md$/, '')
        }));
} 