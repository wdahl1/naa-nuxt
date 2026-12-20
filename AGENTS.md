# Working in naa-nuxt

This repository uses Nuxt 4, Vue 3, TypeScript, Nuxt UI 4, Tailwind CSS 4 and Zod 4.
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
- For authenticated admissions requests, call `admsFetch(event, path)` in
  Nitro and let its 401 error propagate. In the app, use
  `useAdmsFetch('/api/...')` so expired sessions redirect home. For actions,
  pass `immediate: false` and `watch: false`, then call `execute()` on demand.
  The dashboard middleware checks cookie presence only. The admissions API
  must authorize each protected request.
- Edit source files and configuration. Leave generated files in `.nuxt/`
  and `.output/` to Nuxt.

## Validation with Zod

- Use `import * as z from 'zod'` and Zod 4 schemas to validate untrusted
  values such as route queries, request bodies, form inputs and API responses.
  TypeScript annotations and `$fetch<T>` alone provide no runtime validation.
- Keep schemas near their consumers. Put schemas used by both the app and
  server in `shared/schemas/` and import them via `#shared/schemas/...`.
  Derive types with `z.infer<typeof schema>`. When a transform changes the
  type, use `z.input` for raw values and `z.output` for parsed values.
- Prefer `schema.safeParse(value)` when invalid input needs a fallback or
  user feedback. Check `result.success` and use `result.data` on success or
  `result.error.issues` on failure. Use `parse` when a thrown `ZodError` is
  appropriate. Use the async variants for async refinements or transforms.
- Match each API's response format. For the admissions API, validate the
  endpoint's `data` payload and check caught error bodies against the
  `{ code: number, errors: string[] }` schema before reading messages.
  Validate DPL responses directly. Preserve valid values like `false`, `0`,
  empty strings and `null` when allowed by the endpoint.
- Pass form schemas to [Nuxt UI Form](https://ui.nuxt.com/docs/components/form)
  with `:schema` and match field names to schema paths. Validate submissions
  again on the server. Show user-friendly messages without exposing raw
  inputs, authorization codes or tokens.
- Test valid and invalid inputs, including missing fields and any coercion
  or transformation the schema performs.

## Nuxt UI and styling

- Treat Figma designs as guidance. Preserve the Unity base theme, including
  its colors, typography and spacing. Do not add custom CSS or override base
  theme tokens or rules to style a component.
- Prefer the original colored SVGs from Figma over library icons, as in
  `HomeApplicationDetails.vue`. Preserve brand artwork such as the ASU logo.

- Check existing components and the Nuxt UI catalog before building a new
  control. Verify props, slots and events in the component's Markdown page
  or with the Nuxt UI MCP tools when available.
- Start with Nuxt UI props such as `color`, `variant` and `size`. Use the
  `:ui` prop to override Nuxt UI's default slot styles with theme utilities.
  Use `class` for root layout. Keep component-specific changes local.
- Keep Tailwind and Nuxt UI imports and shared light/dark theme variables in
  `app/assets/css/main.css`. Use [semantic colors](https://ui.nuxt.com/raw/docs/getting-started/theme/design-system.md)
  such as `text-muted`, `bg-default` and `border-muted`. ESLint rejects direct
  palette utilities, unknown classes and conflicting classes.
- For standard monochrome icons, prefer Nuxt UI icon props or `UIcon` with
  the installed Lucide and Simple Icons collections.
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

### Backgrounds

Follow the [Unity background guidelines](https://zeroheight.com/9f0b32a56/p/35969f-backgrounds).
Keep the page white even when the device prefers dark mode. Reserve other
backgrounds for occasional featured sections. Never fill a section with
maroon or gold.

- Use `bg-default` for white, `bg-muted` for Gray 7 and `bg-elevated` for
  Gray 6. For Gray 1 with Gray 7 text, apply `dark bg-default text-default`
  to the section only.
- Apply fills to the outer section. Keep the inner content in its normal
  container. `UPageHero` and `UPageSection` center and cap backgrounds at
  1920px. Keep the global header and footer full width at every viewport.
- Tile approved Unity patterns and place text on a solid backing. Add a
  gradient overlay to background images and verify text contrast at each
  responsive crop.

### Spacing and layout

Follow [Unity spacing and layout](https://zeroheight.com/9f0b32a56/p/72be37-spacing-and-layout).
Use 8, 16, 24, 32, 40, 48, 56, 72 or 96px for layout spacing. Reserve 4px
for tight details. Keep Tailwind's spacing unit intact so Nuxt UI controls
retain their default sizing.

- Use `UContainer` for centered content. Its maximum width includes 32px of
  padding on each side, leaving 1200px for content. Avoid nested containers.
- Below `lg`, use four fluid columns with 16px gutters. At `lg` and above,
  use twelve columns with 24px gutters. Each column reaches 78px at full width.
  Horizontal heroes and sections stack on mobile and split 6/6 on desktop.
- Leave 48px between sections on mobile and 96px on desktop. Adjacent
  `UPageHero` and `UPageSection` siblings on the same surface share the gap.
  Put a divider such as `USeparator` between them or change the background
  to retain the full spacing on both sides of the boundary.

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
this project. Use the [Zod index](https://zod.dev/llms.txt) for Zod 4
[schema definitions](https://zod.dev/api), [parsing and type inference](https://zod.dev/basics)
and [error formatting](https://zod.dev/error-formatting).

### ASU APIs

- Use the [ADMS API documentation](https://api-dev.adms-aaa.apps.asu.edu/api/specs)
  as a reference only. It may be out of date. Confirm request and response
  formats against current API behavior before relying on them.
- Consult the [DPL API documentation](https://api-dev.myasuplat-dpl.asu.edu/)
  for DPL endpoints and request and response formats.
