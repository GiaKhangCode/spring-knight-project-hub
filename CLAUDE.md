# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

"Project Hub" portfolio site for the team "Nhóm Kỵ Sĩ Mùa Xuân" (Spring Knight). It is a static, vanilla HTML/CSS/ES-module site with no build step, no tests and no linter (package.json only holds `dev`/`frames` scripts). Site copy is in Vietnamese (`lang="vi"`); keep new user-facing text in Vietnamese.

## Running

ES modules and `fetch`-style asset loading do not work from `file://`, so serve the repo root with any static server (`npm run dev` or `python -m http.server 8000`) and open `/`. The root [index.html](index.html) only meta-refreshes to `src/index.html`.

## Architecture

- **Scrollytelling hero**: [src/js/main.js](src/js/main.js) is the entry point. It loads 97 WebP frames (`public/assets/frames/frame-NNN.webp`), maps the scroll fraction to a frame index and draws it on the full-screen `#hero-canvas`. The scroll value is eased with `lerp`; the rAF loop stops once it catches up and scroll events wake it. Particles pause on hidden tabs and `prefers-reduced-motion`.
- **Config**: [src/js/config.js](src/js/config.js) is the single source for `FRAME_COUNT`, `EAGER_FRAMES` and the frame URL (resolved via `import.meta.url`). If the frame set changes, edit only this file.
- **Preloading**: `modules/preloader.js` loads the first `EAGER_FRAMES` before hiding the loader, the rest in the background. Failed frames become `null` and the renderer falls back to the nearest earlier frame.
- **Other modules**: `scrollytelling.js` (`drawImageCover`, `lerp`, IntersectionObserver for `.fade-element`), `particles.js` (cherry blossoms on `#particle-canvas`).
- **Pages**: `src/index.html` is the hub; `src/projects/*.html` are standalone case studies using `css/project.css`. Fade-in hiding is gated behind the `.js` class so content is visible without JavaScript.
- **CSS** in `src/css/`: `variables.css` (tokens), `base.css`, `layout.css` (hub), `project.css`.

## Tooling and other files

- [tools/img-processing/frames_to_webp.py](tools/img-processing/frames_to_webp.py) (`npm run frames`) converts the original `ezgif-frame-NNN.png` files to `frame-NNN.webp`. `convert.py` is an older zip-based JPG-to-WebP helper.
- [.claude/skills/frontend-design/SKILL.md](.claude/skills/frontend-design/SKILL.md): the team's design guidance. Read it before restyling UI.
- `.gitignore` excludes `*.zip` (GitHub's 100MB limit).
