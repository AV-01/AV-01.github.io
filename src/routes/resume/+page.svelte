<script>
    import Metadata from "$lib/components/Metadata.svelte";
    import { base } from '$app/paths';

    const pdf = `${base}/Aryavrat_Mishra_Resume_2028.pdf`;
</script>

<Metadata
    meta={{
        title: "AV Mishra - Resume",
        description: "AV Mishra's resume",
    }}
/>

<main>
    <p class="font-serif text-base text-left mt-12">
        <a href={pdf} class="link-highlight" target="_blank" rel="noopener noreferrer">
            Aryavrat_Mishra_Resume_2028.pdf
        </a>
    </p>

    <iframe
        src={pdf}
        title="AV Mishra's resume"
        class="mt-8 h-[80vh] w-full border border-gray-200"
    ></iframe>
</main>
