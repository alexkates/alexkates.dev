# Design Principles

## Character

The site should feel personal, calm, and built by an experienced product engineer. It should be polished without looking like a startup landing page. Prefer removing something over adding something: neutral tones, few boxes, short copy, and small, quick motion.

## Layout

- Keep the reading column narrow. Use the existing centered container and let whitespace do most of the work.
- Text sits directly on the page. Reserve surfaces (`rounded-2xl border bg-muted/20`) for things you can click, such as project cards.
- Use `gap-*` for rhythm. Default to 8–12 between major sections, 4–6 inside sections, and 2–3 inside compact components.
- Prefer responsive grids over measured layouts. One column on small screens, two columns when the content benefits from comparison.

## Type

- Every page gets one clear `h1` with balanced wrapping.
- Label sections with one small muted heading (`SectionHeading`). No eyebrows, and no description that repeats the heading.
- Inline links use the `link` class.
- Body copy stays plainspoken, short, and comfortably spaced.
- Metadata is small, muted, and uses tabular numerals where values are compared.

## Surfaces

- Borders define structure; shadows are reserved for the photo stack and menus.
- Use semantic theme colors only: `background`, `foreground`, `muted`, `card`, `border`, and their foreground variants.
- Images sit inside the same corner language as their cards. Avoid isolated rectangles with unrelated radii.
- Hover states should lift contrast or move by a pixel or two. Avoid dramatic scaling.

## Interaction

- Links navigate; buttons perform actions.
- Every interactive element needs a visible focus state and a useful accessible name.
- Icon-only controls use `aria-label` and a native title or tooltip when the meaning is not universal.
- Keep motion under 300ms for hover and press, and under 500ms for page entrances (`fadeIn`) and the photo stack. Turn it off when reduced motion is requested.
- Tailwind 4 sets `translate`, `scale`, and `rotate` as their own CSS properties. List them by name in `transition-[...]`; `transform` alone does not animate them.
- `Glide` slides one highlight between the items of a list. Use it for navigation and text lists instead of per-item hover backgrounds.
- Search, filtering, and sorting stay reflected in the URL.

## Reuse

- Use shadcn components already in the repository before creating another primitive.
- Keep pages server-rendered unless interaction requires a client component.
- Build repeated page framing and section labels as shared components; keep page-specific copy and content in the page.
