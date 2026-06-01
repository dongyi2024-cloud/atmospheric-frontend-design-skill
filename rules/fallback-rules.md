# Fallback Rules

Use graceful degradation instead of blocking when ideal inputs, assets, or verification are missing.

## Missing User Inputs

- If the user has not provided all four colors, ask for them before final visual direction when possible.
- If the user wants immediate implementation, infer temporary colors from the existing codebase and label them as provisional.
- If product mood is vague, extract mood from existing copy, layout, assets, and product domain, then state the assumption briefly.

## Missing Assets

- If MP4, image, pixel animation, or 3D assets are missing, preserve the layout slot and use an existing asset, neutral still frame, or plain atmospheric block.
- Do not add random stock-like imagery to fill a gap.
- If media cannot load, keep primary navigation and actions fully usable without it.

## Limited Time Or Scope

- If only one pass is possible, prioritize layout integrity, text contrast, primary entries, and mobile overflow.
- Defer decorative motion before deferring readable structure.
- Keep changes narrowly scoped to one page or one related component group.

## Dependency Constraints

- If an animation or visual effect would require a new dependency, first attempt CSS or existing Tailwind utilities.
- If the repo lacks a preferred UI library, use existing local components and styles rather than introducing a new design system.

## Validation Constraints

- If browser verification is unavailable, run build/typecheck/lint and provide a manual viewport checklist.
- If build tools fail for unrelated existing issues, report the exact blocker and still provide visual inspection steps.
- If data or auth prevents full flow testing, verify static states and explain which state still needs manual confirmation.

