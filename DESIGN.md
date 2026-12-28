# Design Principles

## Character

The site is a minimal portfolio: a warm paper background, large quiet type, thin rules, and one rust accent. It should feel personal and calm, and read as the work of an experienced product engineer. The home page is the reference. Copy is short and says plainly what something is.

## Layout

- Every page sits in `.site-shell`, which is 1080px wide at most. Long-form articles narrow to 740px with `.reading-page`.
- Separate content with whitespace and 1px `border` rules. Do not wrap sections in cards or tinted panels.
- Open every page with `PageIntro`: an optional eyebrow, one `h1`, and an optional description. The home page, resume, and articles have their own openings at a matching scale.
- Use `.project-grid` for work with images and ruled rows for lists of links: `.writing-row` on the home page, `.blog-list-item` for posts, and `.link-row` everywhere else.
- Layouts collapse at 700px and 520px. Grids become one column at 520px or earlier. The four navigation links stay visible at every width, so there is no mobile menu.

## Type

- Text uses Inter, loaded with `next/font`. The italic Georgia `.serif-word` appears only on the home page.
- Headings are regular or medium weight with tight negative tracking. Size sets hierarchy, not bold.
- Every page gets one clear `h1`. In articles that is the title; older posts still contain extra `h1` headings in their Markdown.
- Use `.eyebrow`, small uppercase monospace, to name a page or section. Home page dates and captions use the same monospace stack.
- No text is smaller than 12px. Descriptions are at least 14px, and reading text is 15px or 16px.
- Titles, links, articles, and the resume use `foreground`. Short descriptions and metadata use `muted-foreground`.

## Color

- Colors are CSS variables in `src/app/globals.css`, with one set for light and one for dark. Use the semantic names: `background`, `foreground`, `muted`, `card`, `popover`, `border`, and their foreground variants.
- `--signal` is the rust accent. Reserve it for the name on the home page, the current navigation item, hover states, focus outlines, and small marks.
- Check both themes for every change.

## Surfaces

- Images, inputs, and code blocks use a 4px radius. Only round icon buttons are fully round.
- Controls have a 1px border and no shadow. Shadows are reserved for photos and for menus and toasts that float above the page.

## Interaction

- Links navigate; buttons perform actions.
- An arrow marks a link that opens a project, post, or external page. On hover it moves by two pixels and takes the accent color.
- Every interactive element needs a visible focus state and a useful accessible name.
- Icon-only controls use `aria-label` and a native title or tooltip when the meaning is not universal.
- Keep motion small, and disable it when reduced motion is requested.
- Search, filtering, and sorting stay reflected in the URL.

## Reuse

- Page and layout styles live as named classes in `src/app/globals.css`. Use Tailwind utilities for one-off adjustments.
- Use shadcn components already in the repository before creating another primitive, and remove their default shadow where they sit on the page.
- Keep pages server-rendered unless interaction requires a client component.
- Build repeated page framing as shared components; keep page-specific copy and content in the page.
