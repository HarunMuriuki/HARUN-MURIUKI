# Responsive Typography & Section Audit

- **Date:** 2026-01-02
- **Request:** Make text, paragraphs and sections responsive across screen sizes for easier visibility, without installing packages or running git commands.
- **Approval:** The user approved all listed file changes and creation of this audit file before edits were made.
- **Commands avoided:** No package installs, no git commands, no dependency changes.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` — passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` — passed; confirmed `.section-shell`, `.section-heading`, `.copy-base`, `.hero-title` and `.form-field` were generated.
  - No files were written outside the approved project files and this audit file (the temporary CSS check went to `/tmp/opencode`).

## Summary of changes

### 1. `app/globals.css`
- Added a fluid `clamp()` typography scale (`--text-2xs` through `--text-4xl` and `--text-hero`) so text scales smoothly from small phones to wide desktops.
- Added fluid layout spacing variables: `--section-pad-x`, `--section-pad-y` and `--section-gap`.
- Added reusable component classes:
  - `.section-shell` — consistent fluid horizontal/vertical section padding with centered max width.
  - `.section-heading` / `.section-heading-lg` — fluid section heading sizing and divider.
  - `.copy-2xs`, `.copy-xs`, `.copy-sm`, `.copy-base`, `.copy-lg`, `.copy-xl`, `.copy-2xl`, `.copy-3xl` — fluid text sizes with readable line heights.
  - `.hero-title` — fluid hero heading size with a safer small-screen minimum.
  - `.form-field` — keeps form inputs at 16px minimum on phones to prevent iOS focus zoom.
- Enabled `text-size-adjust: 100%` on `html` and capped embedded media width (`img, svg, video, canvas`) to avoid horizontal overflow.

### 2. `app/page.tsx`
- Replaced fixed section containers (`px-4 py-14 sm:px-8 sm:py-20`) with `.section-shell` across Experience, About, Expertise, Projects and Contact.
- Replaced fixed section heading classes with `.section-heading`; Contact uses `.section-heading-lg`.
- Converted paragraphs, list items, metadata, labels, skills, technologies and captions to the fluid `.copy-*` classes.
- Made Experience, About, Expertise, Projects and Contact grid gaps/padding responsive with fluid `clamp()` values and `min-w-0` guards.
- Centered the About portrait on narrow screens while keeping the side-by-side layout on large screens.
- Updated footer padding and text to use the shared fluid spacing and type scale.

### 3. `components/Header.tsx`
- Made horizontal padding fluid via `--section-pad-x`.
- Made the nav full width and centered on mobile, switching to auto width on desktop.
- Replaced fixed text sizes with fluid type classes and responsive nav spacing.

### 4. `components/Hero.tsx`
- Made hero spacing, padding and gaps fluid.
- Removed the forced full-viewport minimum height on small screens; retained the layout height at `xl` where the two-column design applies.
- Switched hero title, intro, role typewriter, body paragraphs, CTA area, profile card and skill stickers to fluid typography.
- Improved wrapping on the profile card's focus line.

### 5. `components/Projects.tsx`
- Made project card grid gap and card padding fluid.
- Replaced fixed card/title/summary/modal text sizes with fluid type classes.
- Removed fixed card `min-h` values that could clip or misalign with scaled text; kept equal-height rows via `auto-rows-fr` and bottom-aligned actions.
- Made modal overlay padding, dialog padding, heading, body copy, highlights, stack/status text and links fluid and mobile-safe.
- Added `min-w-0`/wrapping safeguards for narrow screens.

### 6. `components/ContactForm.tsx`
- Applied `.form-field` to inputs, select and textarea for consistent responsive sizing and 16px minimum on phones.
- Made labels, spacing, field padding, textarea height, submit button and status note fluid.

### 7. `components/CopyEmail.tsx`
- Made the email address and copy button fluid in size while preserving wrapping.

### 8. `components/SystemDiagram.tsx`
- Made figure padding fluid.
- Replaced fixed mobile diagram node/caption sizes with fluid `.copy-*` classes.
- Made figcaption fluid while keeping the existing stacked mobile view and SVG desktop view.

### 9. `AUDIT.md`
- Created this audit record documenting the approved scope, changes, validation and constraints followed.

## Follow-up adjustment (2026-01-02)

- **Request:** Paragraph `p` text should be a bit smaller and responsive.
- **Approval:** User approved reducing the fluid paragraph scale and updating this audit file before edits.
- **Files changed:** `app/globals.css`, `AUDIT.md`.
- **Changes:**
  - Reduced fluid scale values:
    - `--text-base`: `clamp(0.875rem, 0.82rem + 0.25vw, 0.98rem)` (approx. 14–15.7px).
    - `--text-sm`: `clamp(0.8rem, 0.76rem + 0.18vw, 0.9rem)` (approx. 12.8–14.4px).
    - `--text-xs`: `clamp(0.72rem, 0.7rem + 0.1vw, 0.8rem)` (approx. 11.5–12.8px).
  - Tightened `.copy-base` line-height to `1.65` and `.copy-sm` line-height to `1.6`.
  - Added a base `p` rule using the fluid `--text-base` value so unstyled paragraphs scale with the screen.
- **Validation:**
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed and confirmed the updated scale compiled.
  - `./node_modules/.bin/tsc --noEmit` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Mobile accordions (2026-01-02)

- **Request:** Make Engineering expertise and the Projects section collapsible accordions on small screens.
- **Approval:** User approved changes to `app/page.tsx`, `components/Projects.tsx`, new `components/Expertise.tsx`, new `components/MobileCollapse.tsx`, new `components/useIsMobile.ts`, and `AUDIT.md`.
- **Files changed / created:**
  - `components/useIsMobile.ts` (new) — client hook using `matchMedia` with a 640px breakpoint.
  - `components/Expertise.tsx` (new) — renders expertise groups as a single-open accordion on screens below 640px; first group open by default. Desktop keeps the existing two-column layout.
  - `components/MobileCollapse.tsx` (new) — reusable mobile-only collapsible header/body; desktop renders the heading and content unchanged.
  - `app/page.tsx` — expertise map replaced with `<Expertise groups={expertise} />`; featured project case study wrapped in `<MobileCollapse>` (open by default on mobile); imports updated.
  - `components/Projects.tsx` — added `<CaseStudyDetails>` shared by modal and mobile view; project cards become inline accordion items on screens below 640px with full case-study content when expanded; desktop cards/modal unchanged.
  - `AUDIT.md` — recorded this update.
- **Behavior:**
  - Expertise accordion: tapping a group opens it and closes the previous one; chevron reflects state.
  - Featured case study accordion: open by default on mobile; tapping the heading collapses/expands it.
  - Other project cards: all collapsed by default on mobile; tapping a project expands its summary, stack preview and full details inline.
  - Desktop layout, modal behavior and existing animations remain unchanged.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Mobile hero cleanup (2026-01-02)

- **Request:** Remove the HM card and stickers on small screens.
- **Approval:** User approved hiding the right-side hero field below 640px and updating `AUDIT.md`.
- **Files changed:** `components/Hero.tsx`, `AUDIT.md`.
- **Changes:**
  - Hid the entire profile/sticker field on screens below `sm` (`hidden sm:block`), which removes both the HM profile card and all skill stickers on small screens.
  - Removed the now-unused compact mobile skill list markup.
  - Desktop and tablet layout (640px and above) remains unchanged with the HM card and interactive stickers.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Projects dialog revert (2026-01-02)

- **Request:** Keep the project cards as dialog boxes; do not drop down inline to show the case study. Keep the rest of the layout as it is/was before.
- **Approval:** User approved reverting project card behavior to the dialog/modal pattern and updating `AUDIT.md`.
- **Files changed:** `components/Projects.tsx`, `AUDIT.md`.
- **Changes:**
  - Removed the mobile inline accordion rendering and related mobile state/hook usage from `components/Projects.tsx`.
  - Restored the project card grid and modal dialog flow on all screen sizes: each card shows its summary and “Read case study” button, which opens the dialog.
  - Kept `<CaseStudyDetails>` shared inside the modal for consistent responsive typography.
  - Kept the Engineering expertise mobile accordion and the featured case study mobile collapse as they are.
  - `components/useIsMobile.ts` remains in use by `Expertise.tsx` and `MobileCollapse.tsx`.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Featured project accordion summary (2026-01-02)

- **Request:** When the main/featured project accordion is closed, show a small description and a “Read more” control similar to the other project cards, while keeping the title clickable too.
- **Approval:** User approved keeping the title clickable and adding the description + Read more/Show less toggle, and updating `AUDIT.md`.
- **Files changed:** `components/MobileCollapse.tsx`, `app/page.tsx`, `AUDIT.md`.
- **Changes:**
  - Added an optional `description` prop to `MobileCollapse`.
  - Mobile featured accordion now shows context, clickable title, summary description, and a `Read more` button that expands the accordion (`Show less` when open).
  - Both the title and the Read more/Show less button toggle the same state with matching `aria-expanded` values.
  - Full case-study body remains hidden until expanded; desktop layout is unchanged.
  - Added the featured project summary text in `app/page.tsx`.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Featured project expanded toggle cleanup (2026-01-02)

- **Request:** Remove the “Show less” text and its arrow when the featured accordion is expanded; keep the title clickable and keep its title arrow.
- **Approval:** User confirmed only the bottom “Show less” control and its arrow should be removed when expanded.
- **Files changed:** `components/MobileCollapse.tsx`, `AUDIT.md`.
- **Changes:**
  - The bottom `Read more` button (with arrow) now renders only when the accordion is collapsed.
  - When expanded, that bottom toggle and its arrow are hidden; no “Show less” text is rendered.
  - The title remains clickable, and the title’s chevron arrow remains visible/rotated as before.
- **Validation:**
  - `./node_modules/.bin/tsc --noEmit` passed (exit code 0).
  - Local Tailwind compile to `/tmp/opencode/portfolio-check.css` passed.
- **Constraints followed:** No package installs, no git commands, no dependency changes.

## Notes / follow-ups
- No structural content or data was changed.
- No new dependencies or configuration files were added.
- Future visual QA is recommended in a browser at 320px, 375px, 768px, 1024px and 1440px widths.
