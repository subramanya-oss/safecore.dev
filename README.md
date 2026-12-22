# safecore.dev docs

```
Taskfile.yml        tasks (run `task` to list them)
content/docs/       the documentation: Markdown pages, sidebar.json, site.json (served at /docs)
content/docs/security/  the lessons: one page per tactic and per technique
tools/docs/         the Go site generator (own go.mod): main.go, md.go, templates/, static/
```

## Run

```
task docs         # serve on http://localhost:8080/docs   (PORT=9000 task docs to change it)
task docs:build   # write static files into tools/docs/dist
```

Without Task: `cd tools/docs && go run .` or `go run . build`. Needs Go 1.24 or newer.

## Writing

Lessons are Markdown files in `content/docs/security/`, listed in `content/docs/sidebar.json`.
Page front matter keys: `title`, `subtitle`, `updated`, `layout`, `toc: off`, `copy-page: off`,
`setup-agent: off`, `prompt-icons`, `prompt-button`.
