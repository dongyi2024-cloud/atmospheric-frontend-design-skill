---
name: atmospheric-frontend-design-skill
description: Atmospheric frontend design rules for turning product mood, page structure, component behavior, motion, and acceptance criteria into stable UI generation guidance. Use when Codex is asked to design, refine, review, or implement a polished frontend page or feature where aesthetic judgment, layout discipline, component states, responsive behavior, and non-destructive execution matter.
---

# Atmospheric Frontend Design Skill

Use this skill to keep atmospheric frontend work disciplined and repeatable.

First guide the user with concise Chinese questions when core requirements are missing. Ask one step at a time and wait for the user's answer or confirmation before moving on. Start with the target repository/page and product positioning, then ask about colors, references, layout, components, motion, constraints, and validation.

Load `references/workflow.md` when the task needs the full frontend design workflow, including product mood, visual baseline, web layout, component rules, motion rules, output template, fallback strategy, Codex execution constraints, implementation checklist, and user-verifiable acceptance criteria.

Load `references/component-patterns.md` when the task is focused on a component or a small component family rather than a full page.

Use `rules/` for stable constraints that should apply across runs:
- `rules/design-rules.md` for visual and interaction boundaries.
- `rules/fallback-rules.md` for graceful degradation when assets, time, context, or validation are limited.
- `rules/validation-rules.md` for concrete ways to let the user verify the result.

Use `assets/templates/` only for reusable frontend starting points. Copy and adapt them into the target project; do not treat them as production-ready business code.

Use `scripts/` only for executable helper tools if they are added later, such as screenshot checks, contrast checks, or token replacement scripts.

Keep `SKILL.md` lean. Put detailed reusable procedures in `references/`, durable constraints in `rules/`, reusable frontend templates in `assets/`, and executable automation in `scripts/` so future agents can load only what they need.
