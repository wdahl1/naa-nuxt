# Working in naa-nuxt

This repository uses Nuxt 4, Vue 3, TypeScript, Nuxt UI 4 and Tailwind CSS 4.
Check `package.json` and `pnpm-lock.yaml` for versions before applying examples.

## Setup and checks

Use Node.js 24 to match CI and the pnpm version pinned in `package.json`.
Run `pnpm install` from the repository root. The postinstall script runs
`nuxt prepare` to generate types and imports. Start development with `pnpm dev`.

For code changes, run `pnpm run lint` and `pnpm run typecheck` as CI does.
Add or update tests for changed behavior and run the relevant checks below.

| Change | Test location | Command |
| --- | --- | --- |
| Pure functions and Node logic | `test/unit/` | `pnpm run test:unit --run` |
| Components and composables needing Nuxt | `test/nuxt/` | `pnpm run test:nuxt --run` |
| Browser flows in Chromium | `tests/` | `pnpm run test:e2e` |
| Rendering, prerendering or build configuration | Production build | `pnpm run build` |

Place Vitest files directly in the listed directories. The current patterns
match `*.test.ts` and `*.spec.ts` only one level deep. Run both Vitest projects
once with `pnpm run test --run`.

## Nuxt conventions

- Keep the shared shell in `app/app.vue`. Preserve `UApp` around the application
  and `NuxtPage` where the active page renders.
- Define routes in `app/pages/`, reusable components in `app/components/` and
  shared composables in `app/composables/`. Use `~/` for paths under `app/`.
  Put Nitro API handlers in `server/api/` at the repository root.
- Use Vue single-file components with `<script setup lang="ts">`. Follow
  Nuxt's [auto-import conventions](https://nuxt.com/raw/docs/4.x/guide/concepts/auto-imports.md).
  Use two spaces, LF line endings and no trailing commas.
- The home page (`app/pages/index.vue`) is prerendered via `nuxt.config.ts`.
  Keep its initial HTML deterministic and safe to share across visitors.
  Access browser APIs in `onMounted` or user event handlers.
- For [initial data](https://nuxt.com/raw/docs/4.x/getting-started/data-fetching.md),
  use `useFetch` for an endpoint or `useAsyncData` for custom async logic so
  hydration can reuse the server result. Use `$fetch` for actions such as form
  submissions. Use `useState` for shared SSR state and keep its value serializable.
- Edit source files and configuration. Leave generated files in `.nuxt/`
  and `.output/` to Nuxt.

## Nuxt UI and styling

- Treat Figma designs as guidance. When they conflict with the Unity theme
  or Nuxt UI defaults, preserve the theme and component defaults. Only add
  styling needed for layout or behavior the existing components cannot provide.
- Prefer Nuxt UI icon props or `UIcon` with installed icon collections over
  exported SVG icons. Keep original artwork for brand marks such as the ASU logo.

- Check existing components and the Nuxt UI catalog before building a new
  control. Verify props, slots and events in the component's Markdown page
  or with the Nuxt UI MCP tools when available.
- Start with component props such as `color`, `variant` and `size`. Use `class`
  for root styling and `:ui` for individual slots. Put shared
  [component defaults](https://ui.nuxt.com/raw/docs/getting-started/theme/components.md)
  and color aliases in `app/app.config.ts`.
- Keep Tailwind and Nuxt UI imports and shared light/dark theme variables in
  `app/assets/css/main.css`. Use [semantic colors](https://ui.nuxt.com/raw/docs/getting-started/theme/design-system.md)
  such as `text-muted`, `bg-default` and `border-muted`. ESLint rejects direct
  palette utilities, unknown classes and conflicting classes.
- Use the installed Lucide and Simple Icons collections where possible.
  Give icon-only controls accessible names. Check keyboard focus, narrow
  screens and both color modes when changing interactive UI.

## ASU Unity Design System

Apply the [color palette](https://zeroheight.com/9f0b32a56/p/27939a-color-palette)
and [typography](https://zeroheight.com/9f0b32a56/p/915235-typography) guides
to all new and changed UI. Use the values below to check rendered styles.
Keep the tokens in `app/assets/css/main.css` and reuse them in components.

### Color

- Lead with ASU Gold (`#FFC627`) and Maroon (`#8C1D40`). Reserve solid brand
  backgrounds for elements such as buttons and callouts. Use neutral page
  backgrounds. Limit secondary brand colors to supporting graphics.
- The app maps Nuxt UI `primary` to `asu` and `neutral` to `uds`. By default,
  `--ui-primary` resolves to maroon in light mode and gold in dark mode.
  The app's `--ui-secondary` is ASU Gold. Pair gold fills with Gray 1 text.
- Use Gray 1 (`#191919`) text on White (`#FFFFFF`), Gray 7 or Gray 6.
  Use Gray 7 (`#FAFAFA`) text on Gray 1. Reserve Rich Black (`#000000`)
  for non-text uses.
- Gray 2 (`#484848`) and Gray 3 (ASU Gray, `#747474`) can be used for text
  on white. Avoid both on dark surfaces. Keep Gray 4 (`#BFBFBF`), Gray 5
  (`#D0D0D0`) and Gray 6 (`#E8E8E8`) out of text. Use Gray 5 only on dark
  surfaces and Gray 6 for section backgrounds.
- Reserve system colors for alerts, notifications and form feedback. Use
  Nuxt UI status roles and include a text label or icon to convey meaning.

| Role | Text on white | Text on black | Light background |
| --- | --- | --- | --- |
| Error | `#B72A2A` | `#FF7B7D` | `#F7DDDD` |
| Info | `#126877` | `#00B0F3` | `#D6F0FA` |
| Warning | `#BD4800` | `#FF8034` | `#FFEADE` |
| Success | `#446D12` | Unspecified | `#E9F5DB` |

Unity also defines `#CC2F2F` for general error indicators. The app uses
`#E9F5DB` for dark-mode success text as a local fallback.

### Typography

Use Arial with Helvetica and sans-serif fallbacks. Use regular (400) for
body copy and bold (700) for headings and emphasis. Avoid light and italic
styles. Reserve underlines for links. Use sentence case and a logical
heading hierarchy. Keep monospace for code and commands.

The table gives font size / line height in pixels at the default root size.
Use rem units in CSS. The app switches to desktop headings at `48rem`.

| Style | Mobile | Desktop | Letter spacing |
| --- | --- | --- | --- |
| H1 | 36/40 | 64/68 | -0.035em |
| H1 for articles or long headlines | 36/40 | 48/52 | -0.035em |
| H2 | 32/34 | 40/44 | -0.035em |
| H3 | 24/28 | 24/28 | -0.035em |
| H4 | 20/26 | 20/26 | -0.015em |
| H5 | 16/24 | 16/24 | -0.015em |
| Large body | 20/28 | 20/28 | Normal |
| Body and inline links | 16/24 | 16/24 | Normal |
| Small body | 14/18 | 14/18 | Normal |
| Extra small body | 12/18 | 12/18 | Normal |

Use large body copy sparingly for introductions and smaller text for
captions or disclaimers. Aim for 45–80 characters per line. Keep body copy
and H3–H5 within 282–700px where space permits. Limit H1 and H2 to about
75 characters per line.

### Verify visual changes

Check computed styles on mobile and desktop, especially where Nuxt UI
slot classes override base heading rules. Verify WCAG AA contrast in both
color modes, including hover, focus and selected states.

## Documentation lookup

Use the [Nuxt index](https://nuxt.com/llms.txt) for framework questions and
follow the `4.x` links. Use the [Nuxt UI index](https://ui.nuxt.com/llms.txt)
for components, theming and integrations. Choose the Nuxt setup guides for
this project. Both indexes link directly to Markdown pages.
