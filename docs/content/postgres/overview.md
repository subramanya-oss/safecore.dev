---
title: Lakebase Postgres
subtitle: The serverless database in the Neon backend
updated: Nov 24, 2026
prompt-icons: claude-code, chatgpt, cursor
copy-page: off
toc: off
---

:::: hero
Serverless Postgres with storage and compute separated, so your database branches instantly, scales up with demand, and down to zero when idle.

::: prompt Set up with your agent
Help me get set up with Lakebase Postgres, based on my project:

1. Install the CLI with `npm install -g neon@latest`.
2. Read the skill at https://example.com/.well-known/agent-skill.
3. Create a project and connect your app.
4. Run a first query to check the connection.
:::
===
```mermaid
flowchart TB
    compute["Postgres compute<br/>stateless, scales on demand"]
    storage["Postgres storage<br/>durable, keeps history"]
    compute <-->|"writes and reads"| storage
```
::::

## Get started

::: cards 2 pattern
- [Create a project](/docs/get-started/quickstart) {terminal}: Sign up and create your first project in minutes.
- [Connect to your database](/docs/guides/database) {db}: Get your connection string and connect from any Postgres-compatible app.
- [Connect your framework](/docs/get-started/installation) {puzzle}: Step-by-step guides for your stack.
- [Query with the SQL editor](/docs/guides/database) {braces}: Run SQL queries directly in the console, no client required.
:::

## Explore features

::: cards 2 pattern
- [Autoscaling](/docs/concepts/how-rig-works) {layers}: Automatically scale compute up and down with your workload.
- [Branching](/docs/concepts/how-rig-works) {branch}: Create isolated copies of your database for every branch.
:::
