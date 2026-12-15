# Implementation Plan

- [x] 1. Restructure the header markup in App.tsx
  - [x] 1.1 Wrap the title and the action buttons in a new `div.topbar-main`
    - Keep all buttons, handlers and the hidden file input unchanged
    - _Requirements: 2.2, 3.4, 3.5_
  - [x] 1.2 Move the search input after `div.topbar-main`, as the last child of the header
    - Keep `type`, `aria-label`, `placeholder`, `value` and `onChange` unchanged
    - Confirm it renders before the `nav.tabs` element
    - _Requirements: 1.1, 1.2, 1.4, 1.5_

- [x] 2. Update styles in styles.css
  - [x] 2.1 Change `.topbar` to a column layout and add the `.topbar-main` row
    - Use `flex-wrap: wrap` and `justify-content: space-between` on `.topbar-main`
    - _Requirements: 1.1, 3.4, 4.1_
  - [x] 2.2 Enlarge the title and make the search bar full width
    - Raise `.logo` font size to 2.2rem
    - Set `.search` to `width: 100%`, remove the flex-basis, keep `min-width: 0`
    - _Requirements: 1.3, 2.1, 4.3_
  - [x] 2.3 Enlarge the header buttons with rules scoped to `.topbar`
    - `.topbar .icon-btn`: 46px size and 1.4rem icon font
    - `.topbar .btn`: larger font and padding
    - Enlarge `.hint` in the header and increase `.topbar-actions` gap
    - Do not change the toast close button size
    - _Requirements: 3.1, 3.2, 3.3, 4.2_

- [x] 3. Checkpoint: verify build and visual result
  - Run `npm run build` and fix any errors
  - Check in the browser in light and dark themes, and at 320px width
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 4. Add component tests for the header layout
  - [~] 4.1 Set up Vitest and React Testing Library
    - The project has no test setup today
    - _Requirements: 1.1_
  - [~] 4.2 Test DOM order and accessibility of the header
    - Search input comes after title and actions, and before the tabs
    - Search input keeps its label and placeholder
    - Header controls keep their accessible names
    - _Requirements: 1.1, 1.2, 1.4, 3.5_
  - [~] 4.3 Test that typing in the search bar filters notes
    - _Requirements: 1.5_

## Task Dependency Graph

```json
{
"waves": [
  { "id": 0, "tasks": ["1.1"] },
  { "id": 1, "tasks": ["1.2", "2.1"] },
  { "id": 2, "tasks": ["2.2", "2.3"] },
  { "id": 3, "tasks": ["3", "4.1"] },
  { "id": 4, "tasks": ["4.2", "4.3"] }
]
}
```
