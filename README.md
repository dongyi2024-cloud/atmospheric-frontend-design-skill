# Atmospheric Frontend Design Skill

`atmospheric-frontend-design-skill` is a Codex skill for turning frontend aesthetic direction into stable, repeatable implementation rules.

It is intended for frontend design and refinement tasks where product mood, page structure, component behavior, motion, fallback strategy, and user-verifiable acceptance criteria all matter.

## What It Does

This skill guides Codex to:

- Ask requirement questions in Chinese, one step at a time.
- Confirm the target repository/page and product positioning before visual work.
- Collect a four-color visual baseline before finalizing palette decisions.
- Preserve a disciplined web layout pattern: right rail, media area, and main workspace.
- Define core components with purpose, visual style, states, and mobile behavior.
- Keep motion subtle and reading-friendly.
- Preserve existing business logic, data flow, APIs, and database behavior unless explicitly asked.
- Provide practical PC/mobile validation steps for the user.

## Recommended Use

Invoke the skill explicitly:

```text
$atmospheric-frontend-design-skill
```

Example request:

```text
$atmospheric-frontend-design-skill
帮我优化当前仓库的首页视觉，但先一步一步问我产品定位、配色、布局和验收方式。
```

The skill should first ask:

```text
我们先确认第一步：这次要优化哪个仓库里的哪个页面或组件？这个页面的产品定位是什么，它主要支持什么用户功能或流程？
```

## Directory Structure

```text
.
├── SKILL.md
├── agents/
│   └── openai.yaml
├── assets/
│   └── templates/
│       ├── atmospheric-page-shell/
│       ├── component-state-card/
│       └── right-rail-layout/
├── references/
│   ├── component-patterns.md
│   └── workflow.md
└── rules/
    ├── design-rules.md
    ├── fallback-rules.md
    └── validation-rules.md
```

## File Roles

- `SKILL.md`: Lightweight entrypoint and navigation. Keep it concise.
- `references/workflow.md`: Full frontend design workflow and seven-stage question flow.
- `references/component-patterns.md`: Component-level guidance and state requirements.
- `rules/design-rules.md`: Durable visual, layout, component, motion, and requirement-discovery constraints.
- `rules/fallback-rules.md`: Degradation rules for missing colors, missing assets, limited validation, or dependency limits.
- `rules/validation-rules.md`: User-facing validation checklist for PC, mobile, interaction states, and build checks.
- `assets/templates/`: Reusable frontend starting points. Copy and adapt them into a target project; they are not production-ready business code.
- `scripts/`: Reserved for executable helper tools if added later, such as contrast checks, screenshot checks, or theme scanning.

## Seven-Stage Question Flow

The skill should ask one stage at a time and wait for confirmation before continuing:

1. Target repository/page/component and product positioning
2. Four-color baseline
3. Reference mood and visual intent
4. Web/mobile layout structure
5. Core components and states
6. Motion, assets, and constraints
7. Validation and handoff

## Installation

Clone or copy this folder into Codex's skills directory:

```bash
mkdir -p ~/.codex/skills
git clone <repo-url> ~/.codex/skills/atmospheric-frontend-design-skill
```

If you already have the folder locally:

```bash
cp -R atmospheric-frontend-design-skill ~/.codex/skills/
```

## Validation

Validate the skill with the skill creator validator:

```bash
python3 ~/.codex/skills/.system/skill-creator/scripts/quick_validate.py ~/.codex/skills/atmospheric-frontend-design-skill
```

Expected output:

```text
Skill is valid!
```

## Maintenance Notes

- Keep long workflow details out of `SKILL.md`; put them in `references/`.
- Put stable constraints in `rules/`.
- Put reusable frontend templates in `assets/templates/`.
- Put only executable automation in `scripts/`.
- Do not store API keys, private project data, generated build artifacts, or unrelated repo files in this skill.

