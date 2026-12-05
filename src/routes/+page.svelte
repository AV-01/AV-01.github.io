<script>
  import Metadata from "$lib/components/Metadata.svelte";
  import BrandIcon from "$lib/components/BrandIcon.svelte";
</script>

<Metadata
  meta={{
    title: "av mishra",
    description: "av mishra's personal website",
  }}
/>

<main>
  <p class="font-sans text-base text-left mt-12">
    hello, i'm av mishra. a cs student at uiuc. 
    i grew up in california, and before that i lived in india.
  </p>

  <section class="mt-8">
    <h2 class="font-display text-2xl font-semibold text-left">find me here</h2>
    <ul class="font-sans text-base text-left mt-4">
      <li class="mt-2 flex items-center">
        <BrandIcon name="github" />
        <a href="https://github.com/AV-01" class="link-highlight"
          >github (AV-01)</a
        >
      </li>
      <li class="mt-2 flex items-center">
        <BrandIcon name="linkedin" />
        <a href="https://linkedin.com/in/aryavratmishra" class="link-highlight"
          >linkedin (aryavratmishra)</a
        >
      </li>
      <li class="mt-2 flex items-center">
        <BrandIcon name="instagram" />
        <a href="https://instagram.com/avmishra08" class="link-highlight"
          >instagram (avmishra08)</a
        >
      </li>
      <li class="mt-2 flex items-center">
        <BrandIcon name="codeforces" />
        <a href="https://codeforces.com/profile/avcoding" class="link-highlight"
          >codeforces (avcoding)</a
        >
      </li>
      <!-- <li class="mt-2 flex items-center">
        <BrandIcon name="chess" />
        <a href="https://www.chess.com/member/your-handle" class="link-highlight"
          >chess (your-handle)</a
        >
      </li> -->

      <!-- <li class="mt-2 flex items-center">
        <BrandIcon name="spotify" />
        <a href="https://open.spotify.com/user/your-user-id" class="link-highlight"
          >spotify (your name)</a
        >
      </li> -->
    </ul>
  </section>

  <section class="mt-8">
    <h2 class="font-display text-2xl font-semibold text-left">contact</h2>
    <p class="font-sans text-base text-left mt-4">
      email me:
      <a href="mailto:avm8@illinois.edu" class="link-highlight">avm8 [at] illinois [dot] edu</a>
      <br>
      discord me: <a href="https://discord.gg/8j7TtYnyx7" class="link-highlight" target="_blank" rel="noopener noreferrer">av fan club!</a>
    </p>
  </section>
</main>
