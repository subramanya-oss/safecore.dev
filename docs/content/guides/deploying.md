---
title: Deploying
subtitle: Ship the site as static files or a single binary.
updated: Dec 9, 2026
---

## Static files

Run `go run . build` and upload the `dist/` folder to any static host.

## One binary

```bash
go build -o docs-site .
./docs-site
```

Set the `PORT` environment variable to change the port.
