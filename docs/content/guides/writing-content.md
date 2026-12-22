---
title: Writing content
subtitle: Every element the Markdown renderer supports.
updated: Dec 9, 2026
---

Body text uses **bold**, *italic* and `inline code`. Links look [like this](/docs/get-started/overview).

## Headings

Second-level headings appear in "On this page". So do third-level headings.

### A third-level heading

Use these to break a long section into parts.

## Lists

- Bullet items
- Another item
- A third item

1. Numbered steps
2. Come in order
3. And stay tidy

## Callouts

> [!NOTE]
> Notes add context.

> [!TIP]
> Tips suggest a faster way.

> [!IMPORTANT]
> Important blocks flag something to read before continuing.

> [!WARNING]
> Warnings describe behaviour that can surprise you.

## Code

```js title="example.config.js"
// A config file with a comment, a string and a number
export default {
  title: "Example Docs",
  port: 8080,
};
```

```sql
SELECT id, name FROM users WHERE active = true;
```

## Tables

| Option | Default | Description |
| --- | --- | --- |
| `title` | `"Docs"` | The site name |
| `port` | `8080` | The port the server listens on |
| `theme` | `"dark"` | The starting colour scheme |

## Block quotes

> A plain quote carries a quiet left rule.

## Tabbed code

Wrap fenced blocks in a `tabs` container. Each block's `title` becomes a tab.

::: tabs
```bash title="macOS"
brew install example
example --version
```
```bash title="Linux"
curl -fsSL https://example.com/install.sh | sh
example --version
```
```powershell title="Windows"
winget install Example.CLI
example --version
```
:::

## Expandable details

Use `details` for optional or advanced material. The text after the word is the title.

::: details Other install options
Package managers and standalone binaries are also available. Download a release from the project page and place it on your `PATH`.
:::

::: details Why is the server a single binary?
Templates, styles and scripts are embedded at build time, so there is nothing else to deploy.
:::

## Steps

Number each step on its own line and indent the body underneath.

::: steps
1. Create a page
   Add a Markdown file under `content/` with a title in its front matter.
2. Add it to the sidebar
   List its slug in `sidebar.json`.
3. Preview
   Run the server and open the page.
:::

## Card grids

A `cards` container lists links, one per line. Add `3` for three columns.

::: cards
- [Quickstart](/docs/get-started/quickstart): Run the site locally and add your first page.
- [Theming](/docs/guides/theming): Change colours and fonts.
- [Deploying](/docs/guides/deploying): Ship static files or one binary.
- [Configuration](/docs/reference/configuration): Every option, with defaults.
:::

## Callouts with a title

Give a callout its own heading by naming it in the container.

::: warning Working with sensitive data?
Keep secrets out of Markdown files. They are served as plain text.
:::

## Code block icons

The icon in a code block's title bar follows the title: a terminal for shell commands (a box for npm, pnpm and yarn), braces for JSON, a database for SQL, a cog for config files, brackets for source code and a page for everything else.

```bash title="Terminal"
npm install
```

```json title="package.json"
{ "name": "docs" }
```

```sql title="schema.sql"
select 1;
```

```yaml title="config.yaml"
port: 8080
```

```html title="index.html"
<p>Hello</p>
```

```go title="main.go"
package main
```

```text title="notes.txt"
Plain text
```

### Title bar without the text

Add `icon-only` to the fence to keep the icon and drop the label. The title is still announced by screen readers.

```bash title="Terminal" icon-only
npm install
```

A block with no title has no bar at all:

```bash
npm install
```

The same blocks inside rich tabs:

:::: tabs
::: tab With text
Run this in your project folder:

```bash title="Terminal"
npm install
```
:::
::: tab Icon only
Run this in your project folder:

```bash title="Terminal" icon-only
npm install
```
:::
::: tab No bar
Run this in your project folder:

```bash
npm install
```
:::
::::
