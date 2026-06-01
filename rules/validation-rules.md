# Validation Rules

Always leave the user with concrete ways to verify the result.

## Required Validation Output

When finishing frontend work, provide:
- The local URL or file path to open.
- The exact command already run, such as build, typecheck, lint, or test.
- The manual PC viewport checks.
- The manual mobile viewport checks.
- Any states the user should trigger: hover, focus, loading, empty, error, collapsed rail, expanded rail, and media fallback.
- Known unverified areas and why they were not verified.

## PC Checks

- Open the target page at a desktop width.
- Confirm the primary entry points are visible and readable.
- Confirm the right rail, media area, and workspace do not crowd each other.
- Hover primary interactive elements and confirm states are visible but subtle.
- Confirm text remains readable over media or translucent surfaces.

## Mobile Checks

- Open the page at a narrow mobile width.
- Confirm there is no horizontal scroll.
- Confirm the rail collapses or becomes a compact control.
- Confirm primary actions are reachable without precise pointer movement.
- Confirm overlays, cards, and menus fit within the viewport.

## Functional Checks

- Click each primary entry point and confirm navigation or action still works.
- Trigger empty and loading states if fixtures or local state make it practical.
- Confirm existing business data still appears.
- Confirm no obvious console errors appear in the tested path.

## Pass/Fail Language

Use explicit pass/fail wording:

```text
PC layout: pass/fail
Mobile layout: pass/fail
Primary entries: pass/fail
Component states: pass/fail
Motion/readability: pass/fail
Business behavior: pass/fail
Build/typecheck: pass/fail
```

