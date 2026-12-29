<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./.github/assets/banner-light.svg" />
    <img src="./.github/assets/banner-light.svg" alt="Chated — Local-First Paper-Slice Markdown Workspace" width="100%" />
  </picture>
</p>

> [!IMPORTANT]
> **Early MVP Development:** Chated is currently under active early development. Core architecture, local storage schemas, and workspace APIs are evolving rapidly.

# Chated — Local-First Paper-Slice Markdown Workspace

> [!NOTE]
> **Chated** is a local-first, paper-slice Markdown workspace designed for thinkers, writers, and builders who want zero-friction capture without sacrificing deep document structure.

## Core Workflow

- **Dual-Speed Capture (`Thought → Note`):** Jot down quick, chat-style micro-thoughts in a chronological stream (`Thought`), then promote ideas into full, structured documents (`Note`) with a live heading outline (`NodeOutline`) and monospace line gutters.
- **Human-First Version Control (`|latest` & `|draft`):** Experiment safely inside an isolated `|draft` scratchpad without touching your main document, merge changes back cleanly, or save semantic checkpoints (`Patch`, `Minor`, `Major`) on a linear timeline.
- **Portable Chated-Flavor Markdown:** Write with clean, standard Markdown enhanced by keyboard-first extensions—including default-collapsed headings (`# > Title`), semantic highlighters and text brushes, 8-type callout notices, and recessed syntax-highlighted code blocks.

## Visual & Technical Foundation (`v0.1.0`)

* **Tactile Paper Physics (`perceptive-oklch`):** Built on a symmetric perceptual color engine with Light and Dark modes, subtle `2px` card elevation, and translucent `4px` frosted vellum overlays.
* **100% Local-First Workspace:** Runs offline on Desktop (Tauri) and Web (PWA via Dexie.js + OPFS + MiniSearch) with instant local search, punch-hole tag filtering (`Custom` vs. `Common`), and zero mandatory cloud accounts.

## Contributing & License

> [!NOTE]
> **Pre-`v1.0.0` Policy:** While Chated is under active foundational development, we are primarily accepting **bug reports and architectural feedback via Issues** rather than external code Pull Requests.

All accepted contributions require signing the [Contributor License Agreement](CLA.md).

Copyright © 2026 [MIAR-Riza47](https://github.com/MIAR-Riza47).

Chated is licensed under the [GNU Affero General Public License v3.0](LICENSE).
