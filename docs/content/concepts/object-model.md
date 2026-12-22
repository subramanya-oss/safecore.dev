---
title: The object model
subtitle: How the site is structured.
updated: Dec 9, 2026
---

On this site, a **page** is a Markdown file. It can include headings, code, tables and callouts. A page belongs to a **section**, and every section belongs to the **site**.

![How a site, its sections and pages fit together](/static/img/object-model.svg)

## The hierarchy

The sidebar mirrors this order. Add a page to a section in `sidebar.json` and it appears there.

## What each level holds

| Level | What lives there | What it controls |
| --- | --- | --- |
| Site | `site.json` | Banner, header menus and footer |
| Section | `sidebar.json` | Grouping and order in the sidebar |
| Page | A `.md` file | Title, subtitle and body |

> [!NOTE]
> Headings at level two and three feed the "On this page" list.

## Need help?

Use the feedback buttons at the bottom of any page, or open an issue in your own repository.
