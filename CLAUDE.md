# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 지침

모든 결과값과 설명은 반드시 **한글**로 작성한다.

## Project Overview

This is a single-file web project — a calculator (`calculator.html`) styled after Linear's dark UI aesthetic. There is no build system, package manager, or server.

## Development

Open `calculator.html` directly in a browser. No compilation or install step required.

## Architecture

Everything lives in `calculator.html` as a single self-contained file:

- **HTML** — semantic structure with `data-action` / `data-value` attributes driving all button behavior
- **CSS** — Linear-inspired dark theme (CSS custom properties not used; colors are inline). Grid layout for buttons with 1px gap lines as dividers.
- **JS** — vanilla, no frameworks. State is held in four module-level variables (`current`, `previous`, `operator`, `resetNext`). All button clicks are handled via a single delegated listener on `.buttons`. Keyboard input maps to synthetic `.click()` calls on the matching buttons.
