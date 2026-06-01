# Atmospheric Frontend Design Workflow

Use this reference to convert product atmosphere into executable frontend rules. Treat it as a design-system brief plus implementation guardrails, not as a generic styling prompt.

Load these rule files when their details matter:
- `../rules/design-rules.md` for durable layout, component, visual, and motion boundaries.
- `../rules/fallback-rules.md` when assets, inputs, validation, time, or dependencies are limited.
- `../rules/validation-rules.md` before final response or handoff.

Use assets templates only as starting points:
- `../assets/templates/atmospheric-page-shell/AtmosphericPageShell.tsx`
- `../assets/templates/right-rail-layout/RightRailLayout.tsx`
- `../assets/templates/component-state-card/ComponentStateCard.tsx`

## Requirement Questions

Guide the user to articulate the design brief before making design decisions. Ask requirement-discovery questions in Chinese by default. Ask one stage at a time and wait for the user's answer or confirmation before moving to the next stage. Do not send the full questionnaire at once.

Use this seven-stage question flow:

1. Target and product positioning
   Ask first: `我们先确认第一步：这次要优化哪个仓库里的哪个页面或组件？这个页面的产品定位是什么，它主要支持什么用户功能或流程？`

2. Color baseline
   Ask after step 1 is clear: `第二步确认配色：背景色、主文字色、辅助文字色、强调色分别是什么？如果你还没定，我可以先根据现有页面提出一版候选。`

3. Reference mood and visual intent
   Ask after colors are clear: `第三步确认视觉气质：有没有参考产品、艺术作品、网站、截图或空间气质？你希望它更偏安静、文学、工具型、沉浸式，还是别的方向？`

4. Layout structure
   Ask after mood is clear: `第四步确认布局：Web 端是否采用右侧可隐藏 rail、左侧媒体区、中间/右侧内容工作区？移动端希望怎么折叠和排列？`

5. Core components and states
   Ask after layout is clear: `第五步确认组件：这个页面必须包含哪些核心组件？每个组件需要哪些状态，比如默认、hover、loading、empty、error？`

6. Motion, assets, and constraints
   Ask after components are clear: `第六步确认动效和素材：需要使用哪些图片、MP4、pixel animation 或 3D 模型？哪些动效可以接受？哪些内容必须保持不变，比如文案、数据流、API、导航或数据库？`

7. Validation and handoff
   Ask before implementation or final handoff: `第七步确认验收：你希望怎么在 PC 和移动端验收？需要我提供哪些可操作检查项，比如 hover、空状态、加载状态、console error、build 结果？`

If the user already answered a stage, summarize the answer and ask for confirmation before proceeding. If the repo or request answers part of a stage, inspect or infer that part first and only ask the missing product or taste decision.

If the user wants immediate execution, proceed with explicit assumptions from the existing repo and mark uncertain values as provisional.

## Product Mood

Before changing UI, define the product's intended feeling.

Capture:
- Product definition: what the product helps the user do and what state of mind it should support.
- Reference products: name 2-4 products, pages, artworks, interfaces, or physical spaces that express the desired mood.
- UI component family: list recurring surfaces, controls, cards, rails, overlays, panels, and reading/work areas.
- Visual positioning: choose 3-5 adjectives that constrain the style, such as quiet, literary, precise, intimate, editorial, archival, calm, or operational.

Reject styles that conflict with the product mood even if they look polished in isolation.

## Visual Baseline

Ask the user for four required colors before inventing a palette:

```text
Background color:
Primary text color:
Secondary text color:
Accent color:
```

Then derive one lighter accent color for selection states, subtle highlights, inactive emphasis, and quiet hover surfaces. Keep it visibly related to the accent color while preserving text contrast.

Also capture visual intent:
- Media mood: still image, MP4, pixel animation, illustrated texture, or 3D scene.
- Surface rules: flat, translucent, paper-like, full-bleed, rail-based, or framed.
- Typography direction: serif, sans, mixed editorial, dense dashboard, or reading-first.
- Density target: compact, balanced, spacious, or immersive.

Do not let the palette become a one-note color wash. Use accent colors sparingly and keep reading surfaces legible.

## Web Layout Rules

For web pages using the atmospheric workbench pattern, preserve this layout:

- Right edge: a hideable full-height rail that carries menu controls, navigation icons, collapse/expand behavior, and system entries.
- Left side: a main media area that can host MP4, pixel animation, still imagery, or a lightweight interactive scene. The media should set atmosphere without blocking task flow.
- Middle/right work area: the primary content workspace, such as bookshelf, notes, reader modules, memory, community, or project-specific content groups.

Implementation rules:
- Keep the rail structurally separate from content modules.
- Make the rail usable when collapsed and clear when expanded.
- Keep media full-area when the user asks for full-bleed treatment; float overlays above it instead of compressing the image/video into a small preview.
- Keep primary actions visible without forcing the user to inspect decorative areas.
- On mobile, collapse the rail into a compact top/bottom or edge control and stack media/content without horizontal scrolling.

## Component Design

Ask the user to list core components. For each component, define:

```text
Component:
Purpose:
Visual style:
Interaction states:
Mobile adaptation:
```

Typical literary reading components include:
- Bookshelf card or shelf/spine unit
- Author status card
- Ask Woolf or AI companion entry
- Reader paragraph
- Intelligent dotted underline or marker
- Floating explanation card
- Paragraph reflection card
- Note card
- Community echo card
- Chapter-end conversation entry

For every component, implement or preserve these states where relevant:
- Default
- Hover/focus
- Active/selected
- Loading
- Empty
- Error
- Disabled

Do not style every object as a card. Use cards only when they represent a distinct repeated item, modal, or framed tool. Prefer rails, shelves, lines, overlays, and unframed layout when the product mood calls for atmosphere.

## Motion

Prefer motion that supports attention rather than spectacle:
- Slight floating
- Slight offset or parallax
- Hover lift or opacity shift
- Dark rail expansion/collapse
- Slow fade-in
- Soft reveal of overlays or controls

Avoid:
- Large rotation
- Bouncing
- Neon flashing
- Heavy glassmorphism
- Game-like UI effects
- Motion that competes with reading

Use CSS and Tailwind transitions first. Consider Framer Motion only when state choreography is complex enough to justify the dependency and the project already accepts it.

## Codex Execution Rules

Before editing:
- Inspect the current page structure and component boundaries.
- Identify the owning files for layout, shared components, global styles, and data flow.
- Check existing design tokens, Tailwind conventions, shadcn/ui usage, and animation patterns.

During implementation:
- Preserve existing business logic and data flow.
- Prefer component and style changes over database, API, or schema changes.
- Change one page or one related component group at a time.
- Do not introduce new dependencies unless the result cannot be achieved cleanly with existing tools.
- Give new components clear, domain-specific names.
- Keep layout and visual experiments easy to revert.
- Keep user-provided wording exact, especially product names and primary CTA labels.

After implementation, check:
- PC layout
- Mobile layout
- Hover/focus behavior
- Loading state
- Empty state
- Error state when relevant
- Console errors
- Build or typecheck command used by the repo

## Output Template

When starting design work, produce a short working brief before editing:

```text
Product mood:
Reference direction:
Color baseline:
Derived light accent:
Layout structure:
Core components:
Motion approach:
Fallback assumptions:
Validation plan:
```

When finishing implementation, report:

```text
Changed files:
What changed:
What stayed untouched:
Validation run:
Manual verification:
Known gaps:
```

Keep the output specific to the page and repo. Avoid generic design commentary.

## Fallback Strategy

Use fallback rules when ideal conditions are missing:
- Missing colors: ask for the four colors, or infer provisional values from the repo if the user wants immediate work.
- Missing mood: infer from product copy, existing UI, assets, and domain, then state the assumption.
- Missing media asset: preserve the layout slot and use an existing still, existing animation, or neutral atmospheric block.
- Missing browser verification: run build/typecheck/lint and provide manual viewport checks.
- Missing data/auth: verify static UI states and name the flow that still needs user confirmation.
- Dependency pressure: use CSS/Tailwind before introducing animation or rendering libraries.

## Implementation Checklist

Use this checklist while building:

- Define product mood before selecting colors or spacing.
- Lock the required color baseline and derived lighter accent.
- Map the page into rail, media, and workspace zones if using the workbench pattern.
- List core components and states before restyling.
- Preserve navigation and primary task entry points.
- Keep text readable over media with overlays, contrast, or placement changes.
- Tune spacing for compactness or spaciousness based on the product mood, not default card padding.
- Test mobile for no horizontal overflow.
- Keep animations subtle and reversible.

## Acceptance Criteria

A page passes only when it is usable, not merely attractive.

Verify:
- The visual result matches the product mood.
- Core entries are clear, such as reading, bookshelf, Ask Woolf, notes, memory, settings, or community depending on the product.
- PC layout is not crowded and the primary workspace has enough scanning room.
- Mobile layout has no horizontal scrolling.
- Motion does not interfere with reading, selection, clicking, or scrolling.
- Text contrast is sufficient on every background, including media overlays.
- Component states are complete: default, hover/focus, loading, empty, and error where applicable.
- Business behavior still works after the visual changes.
- No obvious console errors appear in the tested flow.
- The repo's build, typecheck, lint, or equivalent validation passes, or any inability to run it is explicitly reported.

## User Verification Handoff

Always give the user a feasible verification path:
- Provide the local URL or file path to open.
- Name the exact desktop and mobile flows to test.
- Tell the user which interactive states to trigger.
- Include a simple pass/fail checklist using the criteria in `../rules/validation-rules.md`.
- Call out anything that still requires manual confirmation because it depends on auth, real data, deployment, or external services.
