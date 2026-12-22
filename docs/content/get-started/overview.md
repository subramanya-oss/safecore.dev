---
title: Overview
subtitle: What this documentation site is and how it is put together.
updated: Dec 9, 2026
---

This site is built in Go. Pages are Markdown files, the navigation is one JSON file, and the HTML comes from Go templates. There is no Node build step.

You can serve it live with `go run .` or write static files with `go run . build`.

## How it works

The server reads every file in `content/`, renders the Markdown, and fills a page template with the sidebar, the article and the "On this page" list.

> [!NOTE]
> Adding a page is two steps: create a Markdown file, then add it to `sidebar.json` so it appears in the navigation.

## Project layout

| Folder | What it holds |
| --- | --- |
| `content/` | Markdown pages and `sidebar.json` |
| `templates/` | The Go HTML templates |
| `static/` | CSS and JavaScript |

## Why Go

A single binary, fast startup and no runtime to install on the server.
