# Component Patterns

Use this reference when the user asks for atmospheric frontend components rather than a full page.

## Component Brief

Define each component before implementing it:

```text
Component:
Purpose:
Primary user action:
Visual style:
Data dependencies:
Interaction states:
Mobile adaptation:
Validation:
```

## State Requirements

Consider these states for every interactive component:
- Default
- Hover
- Focus
- Active or selected
- Loading
- Empty
- Error
- Disabled

Skip irrelevant states only when the component cannot enter that state.

## Common Reading Product Components

- Bookshelf card or shelf/spine unit: show reading inventory, status, and continuation action without overusing card chrome.
- Author status card: summarize companion status or reading context with compact spacing and strong text hierarchy.
- Ask Woolf or AI companion entry: make the AI entry clear, specific, and character-aware rather than a generic assistant button.
- Reader paragraph: prioritize line length, selection behavior, and annotation affordances over decorative framing.
- Intelligent dotted underline or marker: signal AI-readable or explainable text without disrupting reading.
- Floating explanation card: keep it close to the selected text and easy to dismiss.
- Paragraph reflection card: connect reading insight to the exact paragraph or chapter context.
- Note card: keep scan-friendly metadata and a clear return path to source text.
- Community echo card: expose social context without overwhelming the primary reading flow.
- Chapter-end conversation entry: make the transition from reading to reflection feel natural and optional.

