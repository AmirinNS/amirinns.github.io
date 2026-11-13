# Portfolio design system

## Product and audience

A one-page portfolio for Mohamad Khairulamirin, a Python web developer working across fintech, e-learning and AI agent tooling. Recruiters should find the role, location and CV in ten seconds. Engineers should be able to scan the public projects, then read about production experience.

## Direction

A technical field notebook. Slate text, cool neutral surfaces and a deep teal accent keep the page calm and readable. A left-aligned name and a compact domain index establish the introduction. Large project images give concrete evidence. Fine rules and monospace labels give structure without dashboard decoration.

Use a native sans-serif stack for headings and body text. Use a native monospace stack for labels and stack tags. No remote font request is needed. Bootstrap supplies the responsive grid; custom typography, spacing, buttons and cards supply the visual identity.

## Tokens

The following CSS variables are defined in `assets/css/site.css`. Dark colors replace the light values through `prefers-color-scheme`.

| Variable | Light | Dark |
| --- | --- | --- |
| `--color-bg` | `#f5f7f8` | `#11191e` |
| `--color-surface` | `#ffffff` | `#19242b` |
| `--color-subtle` | `#eaf0f2` | `#22313a` |
| `--color-text` | `#182d37` | `#eaf1f4` |
| `--color-muted` | `#526671` | `#acbdc6` |
| `--color-accent` | `#09685e` | `#7ad9c5` |
| `--color-accent-hover` | `#064e46` | `#a0eadb` |
| `--color-on-accent` | `#ffffff` | `#10221e` |
| `--color-border` | `#cbd6db` | `#425762` |
| `--color-focus` | `#09685e` | `#7ad9c5` |

- `--font-body`: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
- `--font-mono`: `ui-monospace, "SFMono-Regular", Consolas, monospace`.
- Type scale: `--text-small` 0.875rem, `--text-body` 1rem, `--text-lead` 1.125rem, `--text-card` 1.5rem, `--text-section` fluid 1.75rem to 2.25rem, `--text-display` fluid 2.5rem to 4.75rem.
- Body line height: `--leading-body` 1.6. Heading line height: `--leading-heading` 1.1.
- Spacing: `--space-1` 0.25rem, `--space-2` 0.5rem, `--space-3` 0.75rem, `--space-4` 1rem, `--space-6` 1.5rem, `--space-8` 2rem, `--space-12` 3rem, `--space-16` 4rem, `--space-24` 6rem.
- Radius: `--radius-small` 0.25rem, `--radius-card` 0.5rem.
- Layout: `--page-max` 75rem, `--reading-max` 65ch, `--target-size` 2.75rem, `--rule-width` 1px, `--focus-width` 3px, `--media-ratio` 8 / 5.
- No shadows. Motion is limited to the card hover (200 ms) and the section fade-in (500 ms), both off under `prefers-reduced-motion`. Numbers use tabular numerals. Bootstrap body, link, border and font variables reference these tokens.

## Components and behavior

- Header: the shared-stem MK monogram (36 px, `assets/img/favicon.svg`) links to the top, visible anchor navigation and a theme toggle. Sticky from 768 px; static on phones so it never covers the screen. The link for the section in view is underlined (`aria-current`). No collapsed menu.
- Hero: name and role lead. One filled CV action and one outlined GitHub action. A domain index explains the three areas of work.
- Project cards lift 4 px with an accent border and a slight image zoom on hover and keyboard focus.
- Contact: a Copy email button next to the address (shown only where the clipboard API works).
- Projects: two columns from the medium breakpoint, one column below it. Each card has a reserved image area, heading, description, stack tags and a descriptive repository link. Public application captures and tool illustrations stay visually distinct.
- Experience: role and dates next to a plain list of responsibilities. Education follows as a separate block.
- Skills: five labeled rows, with the full CV lists. Backend, Frontend, Infrastructure and Other are bordered tags with the official 16 px logo where one exists. The AI row keeps a one-line description above its tool tags. Black logos (Flask, Ansible, AWS, Linux, pi, OpenCode, Cline) and the faint Electron logo are inverted in dark mode. Domain knowledge sits in the hero and experience sections.
- Outside work: a short paragraph and Carousell link. Contact follows in the footer, with a wrapping email address.
- Focus: a three-pixel outline on links and buttons. The skip link appears on focus. All link targets have at least a 44-pixel height.
- Theme: follows the system setting until the visitor uses the toggle; the choice is saved in `localStorage` and applied before paint. Illustrations use a fixed dark terminal palette from the same dark tokens.
- Static states: all content is present on first render. Image dimensions reserve space during loading; alt text describes each image if it cannot load. Repository and contact links use ordinary browser navigation. No forms, async data, empty states or modal states apply.

## Do and do not

- Keep the name, role, CV and public work easy to find.
- Use plain text to describe employer products. Use images only for public personal projects.
- Keep headings in sentence case and link labels specific.
- Do not use gradients, glass effects, emoji, decorative motion, counters or invented product metrics.
- Do not publish phone numbers, internal URLs or unconfirmed bracketed CV text.

## Decision log

- 2026-11-12: Build one direction directly, as authorized in the plan's Decisions log. The user reviews the real page.
- 2026-11-12: Use slate and teal for a readable technical portfolio across finance and education. Avoid finance charts as decoration because the actual project images provide evidence.
- 2026-11-12: Keep all navigation visible on mobile to avoid a menu script for four anchor links.
- 2026-11-12: Use system fonts and no JavaScript to keep the static page small and usable if external assets are unavailable.

- 2026-11-12: The user asked for generated images to make the page more interesting. Added flat, dark-tile spot illustrations for the three domains, a PC workbench illustration in Outside work, and a social preview image. All use the slate and teal palette, no text, no faces. Provenance in `docs/assets.md`.

- 2026-11-13: The user asked for a more modern, interactive page. Added the theme toggle, sticky header with active section, card hover, copy email and scroll fade-in in one small script. Everything degrades to the static page without JavaScript. Skipped a project filter and decorative effects.
- 2026-11-13: Skill rows show official 16 px logos (Devicon, Simple Icons).

## User preferences

The brief rules out purple gradients, emoji and stock glass effects. Further visual preferences have not been recorded.
