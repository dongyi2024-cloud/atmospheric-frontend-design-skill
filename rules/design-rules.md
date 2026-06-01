# Design Rules

Use these as durable visual and interaction constraints.

## Requirement Discovery

- Start by asking concise Chinese questions when product function, target page, theme colors, visual mood, core components, assets, or validation expectations are missing.
- Ask one stage at a time. Wait for the user's answer or confirmation before moving to the next stage.
- Ask stage 1 first: target repository/page/component and product positioning.
- Ask stage 2 second: four theme colors.
- Then ask stages 3-7 in order: reference mood, layout structure, core components/states, motion/assets/constraints, and validation/handoff.
- Do not send a long questionnaire unless the user explicitly asks for the full brief template.
- Do not finalize a palette without the four required colors unless the user explicitly wants a provisional design.
- When information can be read from the existing repo, inspect first and ask only about genuine product or taste decisions.
- State assumptions clearly when proceeding without complete answers.

## Visual Baseline

- Require four user-provided colors before inventing a palette: background, primary text, secondary text, and accent.
- Derive one lighter accent color for selection, subtle hover, and low-emphasis highlights.
- Keep accent colors sparse. Do not flood the page with variations of one hue.
- Preserve text contrast over media, translucent panels, and overlays.
- Use media to establish atmosphere, not to hide navigation or primary actions.

## Layout

- Keep the right-edge rail structurally separate from the main workspace.
- Keep the rail usable when collapsed and clear when expanded.
- Keep full-bleed media full-area when requested; float cards or overlays above it.
- Keep the primary workspace scannable on desktop and stacked without horizontal overflow on mobile.

## Components

- Define purpose, visual style, states, and mobile behavior for each core component.
- Include default, hover/focus, loading, empty, and error states when relevant.
- Do not turn every object into a card. Use rails, shelves, lines, overlays, and unframed sections when they better match the product mood.

## Motion

- Prefer slight floating, slight offset, hover shifts, rail expansion, slow fade-in, and soft reveal.
- Avoid large rotation, bouncing, neon flashing, heavy glassmorphism, game-like UI effects, and motion that competes with reading.
- Use CSS or Tailwind transitions first. Add animation libraries only when already present or clearly justified.
