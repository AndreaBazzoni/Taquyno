# Design Document

## Overview

The header in `src/App.tsx` currently renders the title, the search input and the action buttons in one flex row (`.topbar`). This change moves the search input into its own row below the header row and above the tabs. It also enlarges the title and the action buttons.

The change is limited to JSX structure in `App.tsx` and CSS in `styles.css`. No state, data or behavior changes.

Key decisions:

- Keep the search input inside the existing `<header>` as a second row. The header stays one landmark, and the search state (`query`) is untouched.
- Enlarge the buttons only within the header, using a `.topbar` scoped selector. `.icon-btn` is also used by the toast close button, so a global change would resize it.
- Use rem-based sizes so the layout follows user font settings.

## Architecture

```mermaid
flowchart TD
  A[header.topbar] --> B[div.topbar-main]
  B --> C[h1.logo]
  B --> D[div.topbar-actions]
  A --> E[input.search]
  A --> F[nav.tabs]
```

Layout after the change:

- Row 1 (`.topbar-main`): title at left, actions at right, wrapping on narrow screens.
- Row 2: search bar, full width.
- Row 3: section tabs (existing `nav.tabs`, unchanged).

## Components and Interfaces

### App.tsx

Wrap the title and `.topbar-actions` in a new `div.topbar-main`. Place the `<input className="search">` after it, as the last child of `<header className="topbar">`. The input keeps `type="search"`, `aria-label`, `placeholder`, `value` and `onChange`. The action buttons and their handlers are unchanged.

### styles.css

- `.topbar`: change to `display: flex; flex-direction: column; gap: 14px;` with the existing padding.
- `.topbar-main` (new): `display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;`.
- `.logo`: raise `font-size` from `1.4rem` to `2.2rem`.
- `.search`: drop `flex: 1 1 220px`, set `width: 100%`. Keep `min-width: 0`, and raise padding slightly (for example `12px 18px`) to suit the wider row.
- `.topbar-actions`: raise `gap` to `10px`.
- `.topbar .icon-btn` (new scoped rule): `width: 46px; height: 46px; font-size: 1.4rem;`.
- `.topbar .btn` (new scoped rule): `font-size: 1.05rem; padding: 10px 18px;`.
- `.hint` inside the header: raise `font-size` to `0.95rem` so the "Notifiche bloccate" text stays in proportion.

Because `.topbar-actions` is inside a wrapping flex row, it moves to a new line on narrow screens without horizontal scroll (Requirement 4.1). Colors come from CSS variables, so both themes get the same sizes (4.2).

## Data Models

No data model changes. `Note`, storage and the `query` state are untouched.

## Error Handling

No new error paths. The layout uses `flex-wrap` and `min-width: 0` to avoid overflow, which is the only failure mode for this change.

## Testing Strategy

Property-based testing does not fit this change: it is static layout and styling with no input-dependent logic. Testing is example-based and visual.

- Component test (Vitest and React Testing Library, if added; the project has no test setup today): render `App` and check that the search input appears after the title and actions in DOM order and before the `nav` tabs (1.1, 1.2). Check the input's `aria-label` and placeholder (1.4). Type a query and check that notes are filtered (1.5). Check that each header control keeps its accessible name (3.5).
- Manual visual check in the browser, in light and dark themes (2.1, 3.1 to 3.4, 4.2):
  - Title is larger than before and at the left.
  - Icon buttons are larger than 34px and sit at the right.
  - Search spans the full content width.
- Manual responsive check at 320px width: no horizontal scroll, actions wrap below the title, search fully usable (4.1, 4.3).
- Build check: `npm run build` must pass type checking.

## Requirements Coverage

| Requirement | Covered by |
| --- | --- |
| 1.1, 1.2, 1.3 | New DOM order in `App.tsx`, `.search { width: 100% }` |
| 1.4, 1.5 | Input attributes and handler kept unchanged |
| 2.1, 2.2 | `.logo` font size, `.topbar-main` justify-content |
| 3.1, 3.2, 3.3 | `.topbar .icon-btn` and `.topbar .btn` rules |
| 3.4, 3.5 | `.topbar-main` layout, buttons unchanged |
| 4.1, 4.2, 4.3 | `flex-wrap`, variable-based colors, `min-width: 0` |
