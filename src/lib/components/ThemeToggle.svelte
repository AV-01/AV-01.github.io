<script>
    import { onMount } from 'svelte';

    let dark = false;
    let ready = false;
    let flowing = false;
    let preference = null;
    let settleTimer;

    function applyTheme(nextDark) {
        dark = nextDark;
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    }

    function toggleTheme() {
        preference = dark ? 'light' : 'dark';
        applyTheme(!dark);
        try {
            localStorage.setItem('theme', preference);
        } catch {
            // The theme still works for this visit when storage is unavailable.
        }
        clearTimeout(settleTimer);
        flowing = true;
        settleTimer = setTimeout(() => { flowing = false; }, 160);
    }

    onMount(() => {
        const system = window.matchMedia('(prefers-color-scheme: dark)');
        try {
            const saved = localStorage.getItem('theme');
            preference = saved === 'dark' || saved === 'light' ? saved : null;
        } catch {
            preference = null;
        }
        applyTheme(preference ? preference === 'dark' : system.matches);
        ready = true;
        const frame = requestAnimationFrame(() => {
            document.documentElement.dataset.themeReady = '';
        });

        function followSystem(event) {
            if (!preference) applyTheme(event.matches);
        }
        function syncTabs(event) {
            if (event.key !== 'theme' && event.key !== null) return;
            preference = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
            applyTheme(preference ? preference === 'dark' : system.matches);
        }
        system.addEventListener('change', followSystem);
        window.addEventListener('storage', syncTabs);
        return () => {
            clearTimeout(settleTimer);
            cancelAnimationFrame(frame);
            system.removeEventListener('change', followSystem);
            window.removeEventListener('storage', syncTabs);
        };
    });
</script>

<button
    type="button"
    class="theme-switch"
    class:flowing
    role="switch"
    aria-label="dark mode"
    aria-checked={dark}
    title={dark ? 'switch to light mode' : 'switch to dark mode'}
    disabled={!ready}
    on:click={toggleTheme}
>
    <span class="track" aria-hidden="true">
        <span class="thumb"><span class="droplet"></span></span>
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.5 14.2A8.7 8.7 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7Z" />
        </svg>
    </span>
</button>

<style>
    .theme-switch {
        --thumb-x: 0px;
        display: inline-grid;
        place-items: center;
        width: 72px;
        height: 44px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--foreground);
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .theme-switch:focus-visible {
        outline: 2px solid var(--focus);
        outline-offset: 3px;
    }
    .track {
        position: relative;
        display: block;
        width: 64px;
        height: 34px;
        border: 1px solid var(--border);
        border-radius: 999px;
        background: var(--surface-hover);
        box-shadow: inset 0 1px 3px rgb(0 0 0 / 8%);
        overflow: hidden;
        transition: background-color 180ms ease, border-color 180ms ease;
    }
    .thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 26px;
        height: 26px;
        transform: translateX(var(--thumb-x));
        transition: transform 380ms cubic-bezier(0.22, 1.15, 0.36, 1);
    }
    .droplet {
        display: block;
        width: 100%;
        height: 100%;
        border: 1px solid rgb(255 255 255 / 55%);
        border-radius: 50%;
        background: linear-gradient(145deg, #fffef8 10%, #ede7d9 100%);
        box-shadow: 0 2px 5px rgb(0 0 0 / 15%), inset 0 1px 2px rgb(255 255 255 / 80%);
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), background 180ms ease;
    }
    .flowing .droplet,
    .theme-switch:active .droplet {
        transform: scaleX(1.18) scaleY(0.88);
    }
    svg {
        position: absolute;
        top: 8px;
        width: 16px;
        height: 16px;
        pointer-events: none;
        transition: color 180ms ease, opacity 180ms ease;
    }
    .sun { left: 8px; color: #705212; }
    .moon { right: 8px; color: var(--muted); opacity: 0.75; }
    :global(html[data-theme='dark']) .theme-switch { --thumb-x: 30px; }
    :global(html[data-theme='dark']) .droplet {
        background: linear-gradient(145deg, #676b7c, #393c4b);
        border-color: rgb(255 255 255 / 20%);
        box-shadow: 0 2px 6px rgb(0 0 0 / 35%), inset 0 1px 2px rgb(255 255 255 / 15%);
    }
    :global(html[data-theme='dark']) .sun { color: var(--muted); opacity: 0.75; }
    :global(html[data-theme='dark']) .moon { color: #f3efff; opacity: 1; }
    @media (prefers-reduced-motion: reduce) {
        .track, .thumb, .droplet, svg { transition: none; }
        .flowing .droplet, .theme-switch:active .droplet { transform: none; }
    }
</style>
