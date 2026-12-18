<script>
    import Metadata from '$lib/components/Metadata.svelte';
    import { afterNavigate } from '$app/navigation';
    import { onMount, onDestroy } from 'svelte';
    import { startNutshell, stopNutshell } from '$lib/nutshell';
    import 'katex/dist/katex.min.css';
    
    export let data;

    let contentEl;

    function formatDate(dateString) {
        const date = new Date(dateString);
        const timezoneOffset = date.getTimezoneOffset() * 60000;
        const localDate = new Date(date.getTime() + timezoneOffset);
        return localDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long', 
            day: 'numeric'
        });
    }

    async function copyText(text) {
        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return;
            } catch {
                // fall through to the selection-based copy
            }
        }

        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        if (!copied) throw new Error('copy failed');
    }

    function addLanguageBar(pre) {
        if (pre.parentElement?.classList.contains('code-block')) return;

        const code = pre.querySelector('code');
        const tag = (code?.className || pre.className).match(/language-([^\s]+)/)?.[1];
        const lang = !tag || tag === 'undefined' ? 'text' : tag;

        const figure = document.createElement('figure');
        figure.className = 'code-block';

        const bar = document.createElement('figcaption');
        bar.className = 'code-block-bar';

        const label = document.createElement('span');
        label.className = 'code-block-lang';
        label.textContent = lang;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'code-block-copy';
        button.textContent = 'copy';
        button.setAttribute('aria-label', `copy ${lang} code`);

        let reset;
        button.addEventListener('click', async () => {
            try {
                await copyText(code ? code.textContent : pre.textContent);
                button.textContent = 'copied';
            } catch {
                button.textContent = 'copy failed';
            }
            clearTimeout(reset);
            reset = setTimeout(() => { button.textContent = 'copy'; }, 1500);
        });

        bar.append(label, button);
        pre.replaceWith(figure);
        figure.append(bar, pre);
    }

    function addHeadingAnchor(h2) {
        if (h2.querySelector('.header-anchor')) return;

        h2.classList.add('group');
        
        const id = h2.textContent
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        h2.id = id;
        
        const link = document.createElement('a');
        link.href = `#${id}`;
        link.className = 'header-anchor';
        link.setAttribute('aria-hidden', 'true');
        h2.appendChild(link);
    }

    function enhanceArticle(root) {
        if (!root) return;

        // Svelte replaces the rendered markdown when the slug changes; drop
        // wrappers whose <pre> was destroyed with the old post.
        root.querySelectorAll('.code-block').forEach((figure) => {
            if (!figure.querySelector('pre')) figure.remove();
        });

        root.querySelectorAll('pre').forEach(addLanguageBar);
        root.querySelectorAll('h2').forEach(addHeadingAnchor);

        startNutshell(root, location.pathname).catch((error) => {
            console.error('nutshell failed to start:', error);
        });
    }

    // Nutshell calls preventDefault but not stopPropagation, so SvelteKit's
    // router would still see expandable links and push their #hash to history.
    function guardNutshellClicks(event) {
        if (event.target.closest?.('a.nutshell-expandable')) event.stopPropagation();
    }

    onMount(() => {
        contentEl?.addEventListener('click', guardNutshellClicks);
        enhanceArticle(contentEl);
        return () => contentEl?.removeEventListener('click', guardNutshellClicks);
    });

    onDestroy(stopNutshell);

    afterNavigate(() => enhanceArticle(contentEl));
</script>

<Metadata meta={{
    title: `av mishra - ${data.metadata.title}`,
    description: data.metadata.description || `${data.metadata.title} - by av mishra`,
}} />

<main>
    <article class="font-sans mt-12 mb-24">
        <h1 class="font-display text-[2.5rem] font-bold leading-tight">{data.metadata.title}</h1>
        
        <div class="mt-6 pl-4 border-l-2 border-[color:var(--border)] py-3 bg-[var(--surface)]">
            <div class="text-[color:var(--muted)] text-base">
                {formatDate(data.metadata.date)}
            </div>
            {#if data.metadata.description}
                <div class="mt-2 text-[color:var(--muted)] text-base">{data.metadata.description}</div>
            {/if}
        </div>

        <div class="markdown mt-12 leading-relaxed" bind:this={contentEl}>
            <svelte:component this={data.content} />
        </div>
    </article>
</main>

<style>
    :global(.markdown) {
        @apply text-[1.125rem] leading-[1.6];
    }

    :global(.markdown .katex-display) {
        overflow-x: auto;
        overflow-y: hidden;
        padding: 0.25em 0;
    }

    :global(.markdown h2) {
        @apply font-display text-[1.75rem] font-bold mt-10 mb-4 relative;
        line-height: 1.2;
    }

    :global(.markdown h2 .header-anchor) {
        @apply ml-2 opacity-0 text-[color:var(--link)] no-underline transition-opacity duration-100;
        font-weight: normal;
    }

    :global(.markdown h2:hover .header-anchor) {
        @apply opacity-100;
    }

    :global(.markdown h2 .header-anchor::before) {
        content: "#";
    }

    :global(.markdown h3) {
        @apply font-display text-[1.3rem] font-semibold mt-6 mb-3;
        line-height: 1.3;
    }

    :global(.markdown p) {
        @apply my-4;
    }

    :global(.markdown ul) {
        @apply my-4 list-disc;
    }

    :global(.markdown ol) {
        @apply my-4 list-decimal;
    }

    :global(.markdown li) {
        @apply my-2;
    }

    :global(.markdown a) {
        @apply text-[color:var(--link)] hover:text-[color:var(--link-hover)] transition-colors duration-100;
    }

    :global(.markdown blockquote) {
        @apply my-6 pl-5 border-l-4 border-[color:var(--border)] italic text-[color:var(--muted)];
    }
</style> 