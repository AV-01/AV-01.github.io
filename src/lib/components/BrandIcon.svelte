<script>
  import icons from "$lib/brand-icons.json";

  /** @type {string} */
  export let name;
</script>

<svg
  viewBox="0 0 24 24"
  class="mr-2 h-4 w-4 shrink-0 fill-current text-[color:var(--link)]"
  aria-hidden="true"
><path d={icons[name]} /></svg>
