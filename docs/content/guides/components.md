---
title: Build and publish a docs site
subtitle: A complete example guide that uses every component: numbered steps, tabs, code files, callouts, tiles, rows and cards.
updated: Dec 9, 2026
prompt-button: Set up agent
prompt-icons: claude-code, chatgpt, cursor
---

This guide takes a new project from an empty folder to a published docs site, and it doubles as a showcase: every component the site supports appears here in a realistic place. Read it top to bottom, or open the source in `content/guides/components.md` to copy the syntax for any block.

::: prompt Set up your agent and follow this guide
Set me up with Example Docs.
Fetch https://example.com/prompts/agent-setup.md and follow it.
--- Use the project's docs MCP server (optional)
Also connect the docs MCP server so you can search these docs while you work.
Ask me before changing any files outside the project folder.
:::

Most coding agents need only the prompt above: they install the tool, create the folder structure and start the server. Prefer to do it yourself? The numbered steps below cover the same ground.

::::: steps guide
1. Create the project
   Make an empty folder, change into it and start a Go module. For other options, see the [installation guide](/docs/get-started/installation).

   ```bash title="Terminal"
   mkdir my-docs && cd my-docs
   go mod init my-docs
   ```

   The module needs **Go 1.24 or later**. Check your version with `go version`. The command creates a `go.mod` file and nothing else.
2. Add the agent skills (optional)
   If your coding agent does not have the docs skills yet, add them to this project. The prompt above installs them, so skip this step if you used it. From the project folder, run:

   ```bash title="Terminal"
   npx example-docs@latest skills
   ```

   To also connect the MCP server, run `npx example-docs@latest mcp`.

   > [!TIP]
   > Skills are plain Markdown files. Open one to see exactly what your agent is told to do.
3. Install the command line tool
   Pick your operating system. Each tab has the install command and a note about what it changes.

   :::: tabs
   ::: tab macOS
   Install with Homebrew, then check that the command is on your path:

   ```bash title="Terminal"
   brew install example-docs
   example-docs --version
   ```

   Homebrew puts the binary in `/opt/homebrew/bin` on Apple silicon.
   :::
   ::: tab Linux
   Download the install script and run it. It writes one file to `~/.local/bin`:

   ```bash title="Terminal"
   curl -fsSL https://example.com/install.sh | sh
   example-docs --version
   ```
   :::
   ::: tab Windows
   Use winget, then open a new terminal so the path refreshes:

   ```powershell title="Terminal"
   winget install Example.Docs
   example-docs --version
   ```
   :::
   ::::
4. Create your first page
   Pages are Markdown files under `content/`. The front matter sets the title and the one-line subtitle under it. Create `content/hello.md`:

   ```markdown title="content/hello.md"
   ---
   title: Hello
   subtitle: My first page.
   ---

   Hello, **world**. This paragraph supports `inline code` and [links](/docs/get-started/overview).
   ```

   Headings at levels two and three appear in the "On this page" list on the right.
5. Add the page to the sidebar
   Groups and items live in one JSON file. List the slug of the page without the `.md` extension:

   ```json title="content/sidebar.json"
   [
     {
       "title": "Start here",
       "icon": "home",
       "items": [{ "title": "Hello", "slug": "hello" }]
     }
   ]
   ```

   > [!NOTE]
   > Nested items work too. Give an item its own `items` list and it becomes an expandable branch.
6. Choose how data is stored (optional)
   Feedback votes can be kept in a file or in a database. Pick the driver for your language. Each tab shows the file you would create.

   :::: tabs
   ::: tab Go
   ```go title="internal/store/store.go"
   package store

   import "database/sql"

   // Open connects to the database named in the DATABASE_URL variable.
   func Open(url string) (*sql.DB, error) {
   	return sql.Open("postgres", url)
   }
   ```
   :::
   ::: tab JavaScript
   ```ts title="src/lib/db.ts"
   import { Pool } from "pg";

   // One pool for the whole process, configured from the environment.
   export const db = new Pool({ connectionString: process.env.DATABASE_URL });
   ```
   :::
   ::: tab Python
   ```python title="app/db.py"
   import os
   import psycopg

   # Open a connection from the DATABASE_URL environment variable.
   conn = psycopg.connect(os.environ["DATABASE_URL"])
   ```
   :::
   ::::

   If you use the file store instead, skip this step. It is the default and needs no setup.
7. Add configuration
   Site options live in one config file. The comments say what each key does:

   ```yaml title="config.yaml"
   # Where the server listens
   port: 8080
   # Shown in the header next to the logo
   title: My docs
   ```

   If you chose a database, create the table that stores the votes:

   ```sql title="schema.sql"
   create table feedback (
     page    text not null,
     helpful boolean not null
   );
   ```
8. Run the site
   Start the server, then open the address it prints:

   ```bash title="Terminal"
   go run .
   ```

   Open `http://localhost:8080/docs`. You should see your page in the sidebar:

   ```text title="Output"
   Listening on http://localhost:8080
   ```

   ::: warning Using an older Go version?
   The steps are the same, with one difference. Go 1.22 and earlier cannot read the `go 1.24` line in `go.mod`. Upgrade Go, or lower that line and rebuild.
   :::
:::::

## Set up a specific agent

Use these pages to connect a chat app, to run the install yourself, or to set up an agent that only speaks MCP.

::: tiles
- [Terminal agent](/docs/get-started/quickstart) {terminal}
- [Editor extension](/docs/get-started/installation) {braces}
- [Browser chat](/docs/get-started/overview) {chat}
- [Cloud agent](/docs/guides/deploying) {cloud}
- [Database helper](/docs/reference/configuration) {db}
- [Docs bot](/docs/guides/theming) {bot}
- [Other agents](/docs/guides/writing-content) {puzzle}
- [Everything else](/docs/reference/changelog) {globe}
:::

## What gets installed

The plugin bundles seven agent skills: `docs`, `docs-content`, `docs-theme`, `docs-search`, `docs-deploy`, `docs-feedback` and `docs-agents`. It also includes the MCP server, which your agent signs in to the first time it uses it. Restart the agent after the install so it picks the plugin up.

Everything is installed per project, in a `.agents/` folder you can commit. Delete the folder to remove it.

## Deploy

Set the `DATABASE_URL` variable everywhere your site runs. The build does not need it, and the server reads it at start.

Use the main branch for production. Pick the hosting that fits your team:

| Host | Command | Best for |
| --- | --- | --- |
| Static files | `go run . build` | Any CDN or file server |
| Single binary | `go build -o docs .` | A small VM or container |
| Container | `docker build .` | Platforms that run images |

For static hosting, build once and upload the `dist/` folder:

::::: tabs
::: tab Static
```bash title="Terminal"
go run . build
rsync -a dist/ user@host:/var/www/docs/
```
:::
::: tab Binary
```bash title="Terminal"
go build -o docs .
./docs
```
:::
:::::

> [!IMPORTANT]
> Never commit the `.env` file. It holds the connection string, and a leaked string gives full access to the data.

::: details What does the build output?
A static `dist/` folder with one HTML file per page, plus `llms.txt`, a search index and a `404.html`. Templates, styles and scripts are embedded in the binary, so there is nothing else to deploy.
:::

::: details Can I use my own domain?
Yes. Point the domain at your host and set the `title` in `config.yaml`. The links inside the pages are relative, so they work on any domain.
:::

> A good docs site is mostly a good table of contents. Spend your time there.

## Add more features

Other services plug in the same way: add a block to the config, then restart the server. For example, to turn on the search dialog:

```bash title="Terminal"
example-docs add search
example-docs deploy
```

`add` writes the block to `config.yaml` and `deploy` applies it. Each feature below has its own variables, listed in the file once added.

::: rows
Search
Instant results in a ⌘K dialog, built from the pages themselves. Add it with `example-docs add search`.
---
Feedback
A "Was this page helpful?" vote at the bottom of each page, stored where you choose. Add it with `example-docs add feedback`.
---
Agent files
An `llms.txt` and a `.md` copy of each page so agents can read the docs cheaply. On by default; see [configuration](/docs/reference/configuration).
---
Dark and light themes
A toggle in the header that remembers the choice. Colours are plain CSS variables; see [theming](/docs/guides/theming).
:::

> [!CAUTION]
> Removing a feature deletes its stored data. Export the feedback votes first if you want to keep them.

## Troubleshooting

::: rows mono
[ConfigError] port is already in use
Another process is listening on the port. Stop it, or set another one:

```bash title="Terminal"
PORT=8081 go run .
```
---
cannot find package "docs-site"
The module path in `go.mod` does not match the folder. Run `go mod init my-docs` again in the project folder.
---
404 Page not found
Check that the file is under `content/` and that its slug is in `sidebar.json`. Restart the server after adding it.
:::

## Building on this?

Icon above the text (`cards pattern`):

::: cards pattern
- [Theming](/docs/guides/theming) {gear}: Change colours, fonts and the logo.
- [Deploying](/docs/guides/deploying) {cloud}: Ship static files or one binary.
- [Configuration](/docs/reference/configuration) {braces}: Every option, with its default.
- [Changelog](/docs/reference/changelog) {layers}: What changed and when.
:::

Same cards with the icon beside the text (`cards horizontal pattern`):

::: cards horizontal pattern
- [Theming](/docs/guides/theming) {gear}: Change colours, fonts and the logo.
- [Deploying](/docs/guides/deploying) {cloud}: Ship static files or one binary.
:::

## Next steps

- [Write your own content](/docs/guides/writing-content): every Markdown element the renderer supports, with its syntax.
- [Change the theme](/docs/guides/theming): swap the colours and fonts for your brand.
- [Go live](/docs/guides/deploying): publish static files or one binary.

A few more things to try:

1. Add a second group to the sidebar.
2. Put a `::: details` block around an advanced option.
3. Add a table to compare two hosting options.
