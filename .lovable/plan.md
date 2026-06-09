## Changes

### 1. Fix prev/next arrows direction in Arabic (RTL)
In `src/components/Lightbox.tsx`, the lightbox prev/next buttons use fixed `ChevronLeft` (left side) and `ChevronRight` (right side). In Arabic, "previous" should sit on the right and "next" on the left.

- Read current language/dir via `useLang()`.
- When `dir === "rtl"`: swap so the right-side button = previous (uses `ChevronRight`) and the left-side button = next (uses `ChevronLeft`). The keyboard arrow handlers stay as-is (ArrowLeft = prev, ArrowRight = next is OS convention).
- Also flip the counter format `1 / N` is fine; no change needed.

(If any other carousel arrows on the site need flipping, scope is limited to the gallery lightbox per the request — "before/after" arrows.)

### 2. Remove `/pricing` and `/about` pages
- Delete `src/routes/pricing.tsx`
- Delete `src/routes/about.tsx`
- Remove any internal links pointing to them (search `to="/pricing"` and `to="/about"` across the codebase — known locations: `Footer.tsx`, possibly `Header.tsx`, homepage CTAs).
- Let the TanStack Router plugin regenerate `routeTree.gen.ts` on next build.

### 3. Update the Footer
In `src/components/Footer.tsx`:
- Remove the `About` and `Pricing` links from the "Links" column.
- Keep: Services, Gallery, Book (WhatsApp). Add Blog and Contact so the column stays useful.
- Leave the contact info and social columns intact.

## Out of scope
- No translation copy changes beyond removing the two link labels.
- No new routes, no design overhaul.
