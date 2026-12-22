---
title: Quickstart
subtitle: Run the docs site locally in a few minutes.
updated: Dec 9, 2026
---

You need Go 1.24 or newer. Nothing else is required.

## Run it

Start the server from the project folder:

```bash title="Terminal"
go run .
```

Open `http://localhost:8080/docs`. Edits to Markdown show up after a restart.

## Build static files

```bash
go run . build
```

This writes every page into `dist/`, ready to upload to any static host.

> [!TIP]
> Press `⌘K` or `Ctrl K` anywhere on the site to open search.

## Next steps

1. Edit `content/index.md`.
2. Add a page and list it in `sidebar.json`.
3. Change the colours in `static/css/docs.css`.
