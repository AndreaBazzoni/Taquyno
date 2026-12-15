# Requirements Document

## Introduction

This feature changes the Taquyno header layout. The search bar currently sits in the same row as the app title and the action buttons. It moves to its own row below that header row. The app title and the header action buttons become larger, using the space freed by the search bar.

## Glossary

- **Taquyno_App**: The Taquyno notes web application.
- **Header_Row**: The top row of the Taquyno_App containing the App_Title and the Header_Actions.
- **App_Title**: The "Taquyno" heading with its notebook icon.
- **Header_Actions**: The controls in the Header_Row: the "Attiva notifiche" button, the export button, the import button and the theme toggle button.
- **Search_Bar**: The text input used to filter notes by title and content.
- **Section_Tabs**: The navigation tabs "Note", "Promemoria" and "Archivio".

## Requirements

### Requirement 1: Search bar below header

**User Story:** As a user, I want the search bar placed below the header, so that the header is less crowded and the search has its own row.

#### Acceptance Criteria

1. THE Taquyno_App SHALL display the Search_Bar in a row below the Header_Row.
2. THE Taquyno_App SHALL display the Search_Bar above the Section_Tabs.
3. THE Taquyno_App SHALL display the Search_Bar across the full content width of the page.
4. THE Taquyno_App SHALL keep the accessible label "Cerca nelle note" and the placeholder "Cerca nelle note" on the Search_Bar.
5. WHEN the user types in the Search_Bar, THE Taquyno_App SHALL filter the displayed notes by title and content as before the layout change.

### Requirement 2: Larger title

**User Story:** As a user, I want a larger title, so that the app name is more prominent.

#### Acceptance Criteria

1. THE Taquyno_App SHALL display the App_Title with a font size larger than the current 1.4rem.
2. THE Taquyno_App SHALL display the App_Title at the left of the Header_Row.

### Requirement 3: Larger header buttons

**User Story:** As a user, I want larger header buttons, so that they are easier to see and click.

#### Acceptance Criteria

1. THE Taquyno_App SHALL display each icon button in the Header_Actions with a width and height larger than the current 34px.
2. THE Taquyno_App SHALL display the icons inside the Header_Actions icon buttons with a font size larger than the current 1rem.
3. THE Taquyno_App SHALL display the "Attiva notifiche" button with a font size and padding larger than the current values.
4. THE Taquyno_App SHALL display the Header_Actions at the right of the Header_Row.
5. THE Taquyno_App SHALL keep the existing behavior and accessible names of each control in the Header_Actions.

### Requirement 4: Responsive behavior

**User Story:** As a user on a small screen, I want the larger header to remain usable, so that nothing overflows or becomes unreachable.

#### Acceptance Criteria

1. WHILE the viewport is narrower than the combined width of the App_Title and the Header_Actions, THE Taquyno_App SHALL wrap the Header_Actions onto a new line without horizontal scrolling.
2. THE Taquyno_App SHALL apply the larger sizes to the App_Title and Header_Actions in both the light theme and the dark theme.
3. THE Taquyno_App SHALL keep the Search_Bar fully visible and usable at a viewport width of 320px.
