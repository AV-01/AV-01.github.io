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
