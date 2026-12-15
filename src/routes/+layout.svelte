<script>
    import "../app.css";
    import { page } from '$app/stores';
    import { base } from '$app/paths';
    import { beforeNavigate, afterNavigate } from '$app/navigation';
    import { onMount } from 'svelte';
    import ThemeToggle from '$lib/components/ThemeToggle.svelte';

    let contentEl;
    let ready = false;
    let entering = false;

    function hideContent() {
        entering = false;
        if (contentEl) contentEl.style.opacity = '0';
    }

    function showContent() {
        entering = false;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            if (contentEl) contentEl.style.opacity = '1';
            return;
        }
        requestAnimationFrame(() => { entering = true; });
    }

    function handleAnimationEnd() {
        entering = false;
        if (contentEl) contentEl.style.opacity = '1';
    }

    onMount(() => {
        document.body.classList.add('ready');
        showContent();
        ready = true;

        // bfcache restore (back/forward): the page comes back exactly as it was
        // frozen, possibly with content hidden. No navigate events fire on
        // restore, so re-show it here.
        const onPageShow = (event) => {
            if (event.persisted && contentEl && contentEl.style.opacity === '0') {
                showContent();
            }
        };
        window.addEventListener('pageshow', onPageShow);
        return () => window.removeEventListener('pageshow', onPageShow);
    });

    // Unload-bound navigations (external links, tab close) never trigger a
    // matching afterNavigate. Hiding content for them would freeze the page
    // hidden when the browser restores it from bfcache.
    beforeNavigate((navigation) => {
        if (ready && !navigation.willUnload) hideContent();
    });

    afterNavigate(() => {
        if (ready) showContent();
    });
</script>

<div class="container mx-auto max-w-2xl p-4 pb-48">
    <header class="site-header mt-8">
        <a href="{base}/" class="font-display text-3xl font-semibold">av mishra</a>
        <nav class="site-nav font-sans text-base" aria-label="main navigation">
            <div class="text-right min-[480px]:text-center">
                <a 
                    href="{base}/blog" 
                    class="link-highlight"
                    class:font-bold={$page.url.pathname.startsWith('/blog')}
                >blog</a>
            </div>
            <div class="text-right min-[480px]:text-center">
                <a 
                    href="{base}/notes" 
                    class="link-highlight"
                    class:font-bold={$page.url.pathname.startsWith('/notes')}
                >notes</a>
            </div>
            <div class="text-right min-[480px]:text-center">
                <a 
                    href="{base}/misc" 
                    class="link-highlight"
                    class:font-bold={$page.url.pathname === '/misc'}
                >misc</a>
            </div>
        </nav>
        <div class="theme-control"><ThemeToggle /></div>
    </header>

    <div bind:this={contentEl} class="page-content" class:enter={entering} on:animationend={handleAnimationEnd}>
        <slot />
    </div>
</div>

<style>
    .site-header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 1rem;
    }

    .site-nav {
        grid-column: 1 / -1;
        grid-row: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem;
    }

    .theme-control {
        grid-column: 2;
        grid-row: 1;
    }

    @media (min-width: 640px) {
        .site-header { grid-template-columns: auto minmax(0, 1fr) auto; }
        .site-nav { grid-column: 2; grid-row: 1; justify-self: end; }
        .theme-control { grid-column: 3; }
    }


    .page-content {
        opacity: 0;
    }

    .page-content.enter {
        animation: pageSlideIn 0.3s ease-out;
    }

    @keyframes pageSlideIn {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: none;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .page-content.enter { animation: none; opacity: 1; }
    }
</style>
