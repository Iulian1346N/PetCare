# Stage 9: AI log

## Tools
- Gemini

## Conversations
https://gemini.google.com/app/8ca0357dfdce1aef

## Key requests

### 1. Fixing Vite/oxc parser errors and Unicode emoji handling
- **Asked:** Why Vite failed to transform `MyAnimalsPage.jsx` with a parse error (`Unexpected token`) on an emoji character (`🐾`), and how to keep species avatars consistent across all animals without breaking the build.
- **Got:** Explanation that hidden Unicode / variation selector characters or raw emoji literals can trigger parser issues in the build pipeline, along with a safer approach using standard Unicode escape sequences (`\u{...}`) and a fallback resolver by species (including fish / `Pește`).
- **Changed/Rejected:** Replaced raw emoji literals with explicit `\u{...}` mappings and a species helper in `MyAnimalsPage.jsx` (and aligned species avatar mapping in `PetsForm.jsx`) so the frontend compiles cleanly and displays consistent animal emojis.

### 2. Fixing CSS Modules layout breakage, scroll behavior, and sidebar styling
- **Asked:** How to fix broken layout alignment after editing CSS Modules, prevent the sidebar from cutting off awkwardly when scrolling through cards, and keep the sidebar GIF hover effect without breaking page spacing.
- **Got:** Diagnosed missing or conflicting flex/height rules in `AnimalePage.module.css` and `MyAnimalsPage.module.css`, and adjusted container sizing (`display: flex`, `min-height: 100vh`, sticky/scrollable sidebar behavior, and hover transitions on the sidebar GIF frame/image).
- **Changed/Rejected:** Restored complete CSS module rule sets in `AnimalePage.module.css` and `MyAnimalsPage.module.css` and refined the GIF hover transition while keeping the existing scroll structure intact.

### 3. Aligning Stage 9 backend flow, data expectations, and README documentation
- **Asked:** Why activity cards reset when the Express server restarts during Stage 9, whether animal profiles should also be moved to the backend, and how to structure the Stage 9 section and checklist in `README.md`.
- **Got:** Clarification that Stage 9 uses an in-memory Express API (with persistence on disk/database planned for a later stage), that keeping animal profiles in `localStorage` is compatible with the stage scope, and a template for the Stage 9 `README.md` section and verification checklist.
- **Changed/Rejected:** Documented the Express backend setup, run commands, and Stage 9 checklist in `README.md`, keeping `localStorage` animal profiles untouched while focusing error fixes on frontend build/layout and API alignment.

## What I learned / what did not work
I learned how small syntax or character encoding issues in JSX or partial edits in CSS Modules can break rendering or layout alignment across a page, and how restoring complete, balanced style rules prevents overlapping or collapsed controls. I also clarified the boundary between in-memory Express state in Stage 9 and browser `localStorage` profiles, as well as how to document debugging fixes clearly in `README.md` and the stage AI log.