# UCity Tech Hub — Unified Design System (v1.7)

## Guiding principles

- **Familiar wherever you go.** The same navigation, buttons, colors, and cards appear on Home, Find Help, Practice Labs, Build Sunday, Equipment, and reference pages. Equipment simulator *screens* retain dark, hardware-like visuals intentionally.
- **Help first.** The most prominent action is search, with clear category cards and short descriptions; advanced content remains available when needed.
- **One task at a time.** The Knowledge Base initially shows a manageable set of 12 articles; the rest appear using Show more guides. Search still scores all articles.
- **Good defaults, accessible alternatives.** Light mode is the default. A persistent dark-mode toggle saves the visitor's preference in local browser storage, without requiring an account.
- **A place to return to.** The navigation separates “Get started” from “Resources.” The search control is available on every page. Desktop keyboard shortcuts are `/` or Ctrl/⌘+K to jump to search.
- **Clear icons, readable labels.** Category and quick-action cards use local inline stroke icons; no third-party icon CDN is required. Accessible button names and keyboard focus states are preserved.

## Design references (inspiration only)

- [Linear — UI refresh](https://linear.app/changelog/2026-03-12-ui-refresh) — consistent headers, understated navigation, and clear information hierarchy.
- [Linear — How we redesigned the UI](https://linear.app/now/how-we-redesigned-the-linear-ui) — designing themes and navigation together across views, rather than one view at a time.
- [Notion — Sidebar guide](https://www.notion.com/help/navigate-with-the-sidebar) — familiar sidebar and understandable places for tasks and resources.
- [Apple — Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/design-principles) — clarity, consistency, feedback, and accessibility.

No branding, templates, image assets, or code were copied from these apps.

## Design tokens

The global theme lives in `assets/theme.css`, loaded *after* the existing component CSS as a non-destructive migration. The top-level `html[data-theme="light"]` and `html[data-theme="dark"]` define surface, text, accent, border, and topic colors. The toggle is in `assets/theme.js`.

## Maintenance

When introducing a new article, simulator, or tool page, use the existing theme tokens (`--app-bg`, `--surface`, `--app-text`, `--app-muted`, `--app-line`, `--app-accent`, etc.). Avoid hardcoded light-on-dark prose on normal pages. Dark monitor and console mockups are intentional exceptions.

Browser behavior remains completely separate from live church equipment and connected accounts.