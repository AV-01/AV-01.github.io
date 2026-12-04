<script>
    import Metadata from "$lib/components/Metadata.svelte";
    import { base } from "$app/paths";
</script>

<Metadata
    meta={{
        title: "av mishra - misc",
        description: "misc",
    }}
/>

<main>
    <p class="font-serif text-base text-left mt-12">tbd</p>

    <section class="mt-8">
        <h2 class="font-serif text-2xl font-semibold text-left">fun</h2>

        <p class="font-serif text-base text-left mt-4">
            (minigames from the original site, made by
            <a href="https://kylehe.com" class="link-highlight">Kyle He</a>)
        </p>

        <p class="font-serif text-base text-left mt-4">
            <a href="{base}/qwe/index.html" class="link-highlight">qwe</a>
            - aaronson oracle but with three buttons
        </p>

        <p class="font-serif text-base text-left mt-4">
            <a href="{base}/whackabot/index.html" class="link-highlight">whackabot</a>
            - whack-a-bot
        </p>

        <p class="font-serif text-base text-left mt-4">
            <a href="{base}/paintball/index.html" class="link-highlight">paintball</a>
            - paintball duel
        </p>

        <p class="font-serif text-base text-left mt-4">
            <a href="{base}/love/index.html" class="link-highlight">love</a>
            - you are loved :D
        </p>
    </section>
</main>
