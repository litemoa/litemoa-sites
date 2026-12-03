# AGENTS.md

## Project Overview

This repository contains the official website for Litemoa Server, a Minecraft community server.

The project uses Astro. Refer to `README.md`, `package.json`, and existing source files for further details.

## Context recovery and documentation

- Start with [AGENTS/docs/README.md](AGENTS/docs/README.md) and [current-state.md](AGENTS/docs/current-state.md) when starting or resuming work, especially after context compression.
- Read only the topic documents relevant to the task; do not load every document by default.
- Treat dated facts and previous verification as a snapshot. Verify the current source, Git status, and live settings before relying on them.
- Preserve the user's latest instructions over older decisions. Documentation records context; it does not grant permission to deploy, publish, or change external settings.
- Keep durable decisions, reasons, implementation pointers, and known limitations in small topic files under `AGENTS/docs/`.
- Update the relevant topic when behavior changes. Add a new focused Markdown file when a new context does not fit; add it to the index.
- Before finishing a task, update `current-state.md` with completed work, pending work, validation performed, and external actions not performed. State exactly what was tested.
- Keep `AGENTS.md`, `README.md`, and the documentation index short. Do not turn them into a full transcript or one growing specification.
- Do not put credentials, private player data, raw logs, or machine-specific absolute paths in repository documentation. Link to source using repository-relative paths.

## Development Guidelines

- Inspect relevant code and documentation before making changes.
- Follow existing project conventions and directory structure.
- Prefer simple, maintainable solutions.
- Keep changes focused on the requested task.
- Avoid unrelated refactoring or introducing unnecessary dependencies.
- Preserve existing functionality unless changes are explicitly requested.

## Code Style

- Follow the existing formatting and naming conventions.
- Prefer reusable components for repeated UI elements.
- Use semantic HTML where appropriate.
- Maintain accessibility and responsive layouts.
- Avoid adding new frameworks or libraries without a clear reason.

## Design Guidelines

- Preserve the project's established visual identity.
- Keep the website usable and understandable for visitors.
- Do not introduce major visual changes without approval.
- Ensure that new components remain consistent with existing components.

## Validation

- Check `package.json` for available scripts.
- Run the relevant checks and build commands when possible.
- Report any checks that could not be completed.
- Do not claim that changes have been tested unless they actually have been.

## Communication

- Explain significant implementation decisions.
- State assumptions when requirements are ambiguous.
- Ask for clarification before making consequential decisions.
