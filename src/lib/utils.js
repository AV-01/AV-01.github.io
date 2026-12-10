export async function getAllPosts() {
    const posts = [];
    const metas = import.meta.glob('/src/posts/*.md', { eager: true, import: 'metadata' });

    for (const path in metas) {
        const metadata = metas[path];
        const slug = path.split('/').at(-1)?.replace('.md', '');

        if (!metadata || !slug) continue;
        if (metadata.publish === false) continue;
        // Unlisted posts stay accessible via direct URL but are hidden from the list.
        if (metadata.unlisted === true) continue;

        posts.push({ metadata, slug });
    }

    return posts.sort((a, b) => {
        const dateA = new Date(a.metadata.date).getTime();
        const dateB = new Date(b.metadata.date).getTime();
        return dateB - dateA;
    });
} 