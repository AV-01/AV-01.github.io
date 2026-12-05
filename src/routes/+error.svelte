<script>
    import { page } from '$app/stores';
    import { base } from '$app/paths';
</script>

<main>
    <article class="font-serif mt-12">
        <p class="text-6xl font-semibold text-[color:var(--muted)]">{$page.status}</p>
        <p class="mt-4 text-[color:var(--muted)]">
            {#if $page.status === 404}
                the page you're looking for doesn't exist.
            {:else}
                {$page.error?.message || 'something went wrong.'}
            {/if}
        </p>
        <p class="mt-8">
            <a href="{base}/" class="link-highlight">go home</a>
        </p>
    </article>
</main>
