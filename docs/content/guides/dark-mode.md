---
title: Dark mode
subtitle: How the dark and light themes work.
updated: Dec 9, 2026
---

The site starts dark. The theme button in the header switches to light and remembers your choice.

## How it is stored

The choice is kept in `localStorage` under `docs-theme`. A small script in the page head applies it before the first paint, so there is no flash.

> [!NOTE]
> Light colours live in the `:root:not(.dark)` block of `docs.css`.
