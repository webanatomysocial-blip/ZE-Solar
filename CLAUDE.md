# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A static marketing website for "Zenith Energy / ZE Solar" — a solar energy company. It is plain HTML/CSS/JS with no build system, package manager, or dependencies installed locally. All third-party libraries (GSAP, ScrollTrigger, CustomEase) are loaded from CDNs at runtime.

## Running / Developing

There is no build, lint, or test tooling. Open the HTML files directly in a browser, or serve the directory to avoid CORS issues with fonts/assets:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000/index.html
```

## Structure & Architecture

Four shipped pages, cross-linked via a shared nav: `index.html` (home), `about.html`, `services.html`, `contactus.html`. `framer_page.html` (~900KB) is the original exported-from-Framer reference design used as a source of truth for porting; it is not part of the live site.

Key architectural points to know before editing:

- **Each page is self-contained.** Every `.html` file embeds its own `<style>` blocks and its own inline `<script>` blocks (preloader, custom cursor, GSAP ScrollTrigger animations, nav drawer, etc.). Pages do NOT import the shared assets.
- **`script.js` and `style.css` are currently orphaned** — no HTML file references them. Treat the inline `<style>`/`<script>` in each page as the live code. `script.js` is a fuller GSAP animation engine (see its section banner comment listing Preloader → Cursor → … → Footer) that documents the intended animation system; consult it for animation intent, but changes there have no effect until a page links it.
- **GSAP is loaded from multiple CDNs** per page (jsdelivr `gsap@3.12.5` + ScrollTrigger, plus cloudflare `gsap@3.12.2`). Inline scripts guard with `typeof gsap === 'undefined'` checks before running.
- **`images/`** holds all assets. Filenames with random hashes (e.g. `mputZ7ZePCebA6cKEniRW1GKQlc.png`) are carried over from the Framer export; human-named files (e.g. `about-hero.webp`, `contact-hero.jpg`) were added during the port.

When changing a visual feature, edit the inline `<style>`/`<script>` in the specific page. If a change should apply across pages, it must be replicated in each `.html` file (there is no shared include mechanism).
