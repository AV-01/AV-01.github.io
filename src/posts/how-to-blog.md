---
title: how to blog
date: '2026-12-04'
description: or, how to write, illustrate, and publish posts
unlisted: True
---

# a message from AV

hey there! i had deepseek v4.1 flash(thanks, ncsa) go through this repo and explain how to write blog posts in the .md format. since forking this from kyle he's repo, i've added a way to write latex. every now and then when i'm writing a blog and i need to remember a formatting issue, i come back here and consult. aside from this page, every other blog post is written by me! i hope you enjoy reading this page, since you certainly must have searched my repo to find it.

# Manual for bog

This page is the manual for the blog. It is unlisted, so it does not show up on
`/blog`, but it is still built and reachable at `/blog/how-to-blog`.

## Writing a post

Every post is one markdown file in `src/posts/`. The filename becomes the URL:

```
src/posts/my-trip.md  ->  /blog/my-trip
```

Start the file with frontmatter:

```md
---
title: My trip
date: '2026-12-04'
description: one line shown under the title on /blog
publish: True
---
```

| Field | What it does |
| --- | --- |
| `title` | heading on the post and on `/blog` |
| `date` | `YYYY-MM-DD`; the list sorts newest first |
| `description` | optional; shown under the title in the list |
| `publish` | `False` skips the post at build time: no page at `/blog/<slug>` |
| `unlisted` | `True` builds the page but hides it from `/blog`; reachable by URL |

`publish: False` is enforced by the build, not just by the listing: the slug is
not prerendered and `/blog/<slug>` returns 404. `unlisted: True` still builds
the page, so it stays shareable by link. Omit both fields for a normal listed
post.

Neither flag hides the source. This repo is public, so every markdown file in
`src/posts/` is readable on GitHub whether or not it is deployed. Treat
`publish: False` as "not on the site", not "private".

## Previewing

```bash
npm run dev
```

Open `http://localhost:5173/blog`. The Firestore emulator is only needed for
`/notes`, never for the blog.

## Images

Put image files in `static/blog/` (create the folder if it is missing). Anything
inside `static/` is served from the site root, so a file at
`static/blog/sunset.jpg` is available at `/blog/sunset.jpg`.

Markdown syntax:

```md
![sunset over the bay](/blog/sunset.jpg)
```

Use a leading slash. If you write a relative path instead, the browser resolves
it against `/blog/`, which usually works for posts but breaks as soon as you link
with a trailing slash or move the post.

Raw HTML works too, which is how you control size, framing, and video:

```html
<img src="/blog/sunset.jpg" alt="sunset" style="width: 100%; max-width: 500px;" />

<video controls src="/blog/demo.mp4" style="width: 100%; max-width: 640px;"></video>
```

Keep images reasonably small (a few hundred KB); they are committed to the
repo and shipped with the site.

### theme-aware drawings

Drawings should be SVG, not PNG, and should take their colors from CSS
variables so they flip with the site theme. The site exposes five illustration
tokens (defined in `src/app.css`, light and dark values):

| token | use |
| --- | --- |
| `--art-ink` | outlines and text |
| `--art-paper` | fills that should match the page background |
| `--art-muted` | secondary lines, hatching |
| `--art-accent` | the one color that should pop |
| `--art-accent-2` | an optional second color |

**Inline SVG (preferred).** Paste the SVG straight into the markdown and use
those tokens in `fill` / `stroke`. It inherits the page's variables, so the
toggle updates it instantly and there is no second file to keep in sync:

```html
<svg viewBox="0 0 360 140" role="img" aria-label="sketch of a curve with a marked point"
     style="display: block; width: 100%; max-width: 420px; margin: 1.5rem auto;">
  <rect x="4" y="4" width="352" height="132" rx="12"
        fill="var(--art-paper)" stroke="var(--art-ink)" stroke-width="2" />
  <path d="M28 112 H332 M28 112 V18" fill="none"
        stroke="var(--art-ink)" stroke-width="2.5" stroke-linecap="round" />
  <path d="M32 100 C 80 96, 92 30, 140 40 S 210 118, 256 70 S 300 28, 326 36"
        fill="none" stroke="var(--art-ink)" stroke-width="3" stroke-linecap="round" />
  <circle cx="256" cy="70" r="7" fill="var(--art-accent)" />
  <path d="M256 70 V112" fill="none" stroke="var(--art-accent-2)"
        stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round" />
</svg>
```

That renders as:

<svg viewBox="0 0 360 140" role="img" aria-label="sketch of a curve with a marked point" style="display: block; width: 100%; max-width: 420px; margin: 1.5rem auto;">
  <rect x="4" y="4" width="352" height="132" rx="12" fill="var(--art-paper)" stroke="var(--art-ink)" stroke-width="2" />
  <path d="M28 112 H332 M28 112 V18" fill="none" stroke="var(--art-ink)" stroke-width="2.5" stroke-linecap="round" />
  <path d="M32 100 C 80 96, 92 30, 140 40 S 210 118, 256 70 S 300 28, 326 36" fill="none" stroke="var(--art-ink)" stroke-width="3" stroke-linecap="round" />
  <circle cx="256" cy="70" r="7" fill="var(--art-accent)" />
  <path d="M256 70 V112" fill="none" stroke="var(--art-accent-2)" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round" />
</svg>

Switch the site theme: the lines invert, the accent swaps to its dark value.

**Two exported files.** If a drawing cannot be inline (a raster, or a traced
illustration), export a light and a dark copy and wrap them in `.theme-pair`.
Only the one matching `html[data-theme]` is shown:

```html
<div class="theme-pair">
  <img class="theme-light" src="/blog/foo-light.svg" alt="description">
  <img class="theme-dark" src="/blog/foo-dark.svg" alt="description">
</div>
```

**Single black-ink drawing.** Draw black lines on transparent, export one
file, and add `class="art-invert"` to the `<img>`. In dark mode CSS inverts it
to white ink. Works for PNG and SVG; don't use it when the drawing has colors
to preserve.

```html
<img class="art-invert" src="/blog/sketch.png" alt="description">
```

Note: an SVG loaded through `<img src="...">` is isolated from the page, so it
cannot read `--art-*` or `html[data-theme]`. Only inline SVG gets the live
theme switch; inside an `<img>` SVG you would have to rely on
`prefers-color-scheme`, which ignores the site's manual toggle.

#### how to draw them

- **Pure line art / diagrams:** write the SVG by hand or generate it (this
  curve demo is ~8 lines). Best control, tiny files, theme-aware for free.
- **Sketchy illustrations:** draw in Excalidraw (rough, hand-drawn look) or
  Krita / Procreate, export SVG (Excalidraw: "Export to SVG"), then replace the
  colors with `var(--art-*)` tokens. In Inkscape select an object and set its
  fill/stroke to a token; Figma can do the same in dev mode or you can find and
  replace the hex values.
- **Raster:** use two exports with `.theme-pair`, or black ink +
  `.art-invert` if there is no color.
- Keep the palette small: ink + paper + one accent reads well in both themes.
  Avoid pure black/white hardcoded fills in inline SVG — use `--art-ink` and
  `--art-paper` so they don't glare or vanish on the opposite background.
- Optimize with `npx svgo file.svg` before saving under `static/blog/`.

## code

Fenced code blocks use the same tags as Discord: put the language right after
the backticks.

```python
def greet(name: str) -> str:
    return f"hello, {name}"
```

```cpp
#include <iostream>

int main() {
    std::cout << "hello\n";
    return 0;
}
```

The tag is case-insensitive, and anything Prism supports works (`js`, `ts`,
`bash`, `rust`, `go`, `zig`, `sql`, `html`, `css`, ...). Common tags from other
sites are aliased too:

| fence tag | language |
| --- | --- |
| `py` / `python` | Python |
| `cpp` / `c++` / `cx` | C++ |
| `c` | C |
| `cs` / `c#` | C# |
| `rs` / `rust` | Rust |
| `golang` / `go` | Go |
| `ps1` / `powershell` | PowerShell |
| `js` / `javascript`, `ts` / `typescript` | JavaScript, TypeScript |
| `html`, `css`, `md`, `yaml` / `yml`, `bash` / `sh` | the usual suspects |

An unknown or missing tag still renders as a code block, just without colors.
Every block gets a small label with its tag and a copy button.

## math

use `$...$` for inline latex and `$$` on separate lines for display equations:

```md
inline math: $E = mc^2$.

$$
\sum_{n=1}^{N} n = \frac{N(N+1)}{2}
$$
```

inline math: $E = mc^2$.

$$
\sum_{n=1}^{N} n = \frac{N(N+1)}{2}
$$

latex commands and braces work directly inside math, including `\frac`, `\sqrt`,
`\int`, and `\begin{aligned}...\end{aligned}`. uppercase symbols stay uppercase.
math uses katex's supported latex commands, not a full latex document or preamble.
invalid commands fail the build so broken equations do not get published.

escape literal dollar signs as `\$` in prose (for example, \$5). math inside
inline code and fenced code blocks stays literal. frontmatter titles and
descriptions are plain text, not math.

## tangents

use Nutshell expandable bubbles to go on long tangents without derailing the
main text. link with a colon at the start of the link text, and park the tangent
body under a hidden `:x` heading at the bottom of the post:

```md
the derivative is basically [:the slope of the tangent line](#Slope), so...

## :x Slope

the slope is rise over run. this can contain math like $m = \Delta y / \Delta x$,
code blocks, images, and more.
```

the `:x` heading and everything under it is hidden from the article and only
shown inside the bubble. tangents can contain colon-links of their own (recursive
bubbles). math and syntax highlighting inside tangents work normally. the link
label is plain text, so put math in the tangent body, not in the `[:label]`.

## Formatting notes

- Markdown headings, lists, links, quotes, and fenced code blocks all work.
- Raw HTML is allowed and is how existing posts laid out grids and videos.
- The markdown is compiled as a Svelte component, so a literal curly brace can
  be read as an expression. Escape it as `&#123;` if you need one in prose.
- `description` is plain text; keep it to one sentence.

## Publishing

The site is statically built, so a post only goes live after a rebuild:

```bash
npm run build     # catches broken frontmatter/markdown
npm run deploy    # once GitHub Pages is wired up
```

If a post is not ready, set `publish: False` before deploying. It is skipped
entirely, and the next deploy clears any stale copy of the page from the
`gh-pages` branch.
