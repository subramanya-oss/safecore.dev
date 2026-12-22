---
title: Installation
subtitle: Requirements and setup.
updated: Dec 9, 2026
---

## Requirements

- Go 1.24 or newer
- A browser that supports the `<dialog>` element for search

## Get the code

```bash
git clone https://example.com/docs-site.git
cd docs-site
go run .
```

> [!WARNING]
> The built-in server is meant for local use and small sites. For production, serve the `dist/` folder from a CDN or put the binary behind a reverse proxy.
