# Code block icons (content/docs/icons)

Put an `.svg` file here and it replaces the built-in icon in code-block title bars.

The file name is the key:

| File | Used for |
| --- | --- |
| `terminal.svg` | blocks titled "Terminal" |
| `npm.svg` | "Terminal" blocks that start with npm, npx, pnpm, yarn or bun |
| `ts.svg`, `json.svg`, `go.svg`, `astro.svg` ... | blocks whose title ends in that extension, or whose language is that |

Use single-colour shapes. The stylesheet sets them to the title's text colour.
Use only icons you have the right to use.

## Provider icons on the "Copy prompt" button

List them in `content/docs/site.json`:

```json
"agents": [
  { "name": "Terminal agents", "icon": "terminal" },
  { "name": "Editor agents",   "icon": "braces" },
  { "name": "Chat apps",       "icon": "chat" }
]
```

`icon` is a key. If `content/docs/icons/<key>.svg` exists it is used (as a solid, single-colour shape);
otherwise a built-in glyph of that name is used (terminal, braces, chat, bot, cube, cloud, db, globe, puzzle, branch, layers, book).
Remove the `agents` list and the button shows a plain copy icon instead.

## Header dropdown icons

Each item in a menu in `site.json` takes an optional `"icon"`: doc, palette, moon, rocket, gear, clock, help, chat, pulse or code.

## "Need help?" block

`"help": { "title": "...", "text": "..." }` in `site.json`. The text is inline Markdown, so links go inside the sentence.

## Per-page prompt button

An article's prompt box button can be set in that page's front matter:

    prompt-button: Set up agent
    prompt-icons: terminal, chat, bot, cube

Pages without these keys use `agents` from `content/docs/site.json`.
