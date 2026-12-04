<script>
    import { page } from '$app/stores';

    /** @type {{ title: string, description?: string, type?: string }} */
    export let meta = {
        title: 'AV Mishra',
        description: "AV Mishra's personal website",
    };

    // canonical url
    $: url = `https://av-01.github.io${$page.url.pathname}`;

    // sharing url
    $: socialUrl = url;
</script>

<svelte:head>
    <!-- Basic Meta -->
    <title>{meta.title}</title>
    <meta name="description" content={meta.description} />
    
    <!-- Canonical URL -->
    <link rel="canonical" href={url} />
    
    <!-- Additional SEO Meta Tags -->
    <meta name="robots" content="index, follow" />
    <meta name="author" content="AV Mishra" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content={meta.title} />
    <meta property="og:description" content={meta.description} />
    <meta property="og:url" content={socialUrl} />
    <meta property="og:site_name" content="AV Mishra" />
</svelte:head> 