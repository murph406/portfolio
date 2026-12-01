# Web patterns

## Components

- `entries/<target>/` holds what boots one build: `index.tsx`, plus `router.ts` if it routes. Pages and everything else stay shared in `src/`.
- `components/elements/` holds single building blocks: bare controls (`Radio`, `Checkbox`, `TextInput`, `TextArea`, `Select`), `Button`, content blocks (`Table`, `List`, `CodeBlock`, `Blockquote`), `Icon`, `Logo` and `PrimaryFill` (the green gradient surface and its text color; layout and corners come from a passed `className`).
- Icons go through `Icon` (`<Icon name="download" />`). It is the only file that imports `lucide-react`, so swapping an icon or the whole set happens in its name-to-component map; any SVG component fits. Name entries for what they're for, not how they look. Icons are decorative (`aria-hidden`), so always pair one with visible text. In a `Button`, pass it as a child beside the label.
- If a component in `elements/` or `composites/` covers an element, use it instead of the raw tag (`Button`, not `<button>`). If it can't do what's needed, ask before extending it.
- `Button` owns the button look. Pick its look with `variant`: `primary` (green, the default) or `on-primary` (white, only on a `--primary` fill), each with an `-outline` form (no fill) for a secondary action. A passed `className` wins over its styles; use it for placement and one-off changes. With an `href` it renders a link.
- `Radio` and `Checkbox` take `className` and the `primary` and `on-primary` variants, like `Button`; they have no outline forms. `RadioField` and `CheckboxField` are for page surfaces only: their labels use `--text-1`.
- `TextInput` and `TextArea` take the same `variant` and `className`, and `compose` their shared look from `styles/custom/textControl.module.css`. `TextInput` takes only text-like `type`s.
- `TextArea` grows with its text and can't be resized by hand; set `--textarea-min-rows` / `--textarea-max-rows` from a `className` to change the limits.
- `Select` is a native `<select>` with the same shared look; pass `<option>`s as children, and `placeholder` for an unpickable first option. The browser draws the open list.
- `TextInputField`, `TextAreaField` and `SelectField` add a label, description and error, for page surfaces only. The two text fields also count characters (shown with `maxLength`).
- Wrap controls that answer one question (a set of radios or checkboxes, an address) in `Fieldset`, with a `legend` that names the group. A single labelled control doesn't need one.
- `Table` takes a required `caption` and native `<thead>` / `<tbody>` children; a wide table scrolls inside its own box.
- `List` takes native `<li>` children and renders a `<ul>`, or an `<ol>` with `ordered`.
- `CodeBlock` shows a block of code passed as children; long lines scroll. Inline code stays a plain `<code>`.
- `Blockquote` takes the quoted content as children and an optional `source`.
- `components/composites/<Control>Field` holds one control with its label (`RadioField`, `CheckboxField`, `TextInputField`, `TextAreaField`, `SelectField`). `composites/Field` is the label and footer the text and select fields share; use it for a new field of that kind.
- `composites/LogoField` is the `Logo` with its "portfolio" caption, used by the header, footer and maintenance page.
- `components/layouts/<Name>` holds a route layout that renders its page through `<Outlet />`.
- `components/sections/<Name>` holds a block of a page or layout (`Header`, `Hero`, `Footer`).
- `pages/<Name>` holds a route's page, and `hooks/<useName>` holds a shared hook.
- Route errors render `pages/RouteError`, set as the router's `ErrorBoundary`. It and `NotFound` share `sections/StatusCard`.
- `components/features/<Name>` holds the UI and logic for one product feature, where `sections/` holds only a block of a page or layout.
- `shared/pages/` and `shared/modals/` hold pages and modals reused by more than one build target or route.
- `lib/<Topic>/` holds framework-free helpers and utilities grouped by topic (`lib/Name/`), one helper per file, imported directly (`@lib/Name/initials`). No files sit loose in `lib/`.
- `store/` holds shared client state. It stays empty until a real feature needs it.
- `api/` holds the browser's calls to the backend, not the Lambda code in the root `/api/`.
- Each component, page and hook has its own folder, with an `index.ts` that re-exports its default export.
- Props are typed as `<Name>Props`.

## Styling

- Each component or page that needs styles has a `<Name>.module.css` beside it, imported as `s`.
- No inline CSS: no `style` props or attributes. Exception: when JS is required to supply a runtime value (usually animations), set a CSS custom property and keep the styling in the module.
- Global styles live only in `web/src/styles/global/`.
- Plain text elements (links, inline code, `kbd`, `mark`, `hr`) get their defaults from `styles/global/typography.css`, in `@layer base`. Entries import the global CSS before anything else, so component layers beat `base`.
- `web/src/styles/custom/` holds modules shared by several components through `composes`. They are not global: wrap their classes in `@layer`.
- Use theme tokens for color, not raw values.
- Gap, padding and margin use the spacing scale in `layout.css`: `--space-xs`, `--space-sm`, `--unit`, `--space-md`, `--space-lg`, `--space-xl`. Corners use `--radius`, and form control borders use `--border-width`.

Reference: `web/src/components/sections/Hero/`.

### Shared styles within a section

When a section is split into parts, each part gets its own folder inside the section's folder.

- Styles the parts share live in the section's own `<Name>.module.css`, not in global styles. A part with nothing of its own imports that file and has no module.
- Wrap the shared classes in `@layer <name>`, so a part's own styles win whatever order the files load in.
- To customize a shared class, add a module to the part and start the rule with `composes: <class> from "../<Name>.module.css"`.

Reference: `web/src/components/sections/Resume/`.

## Responsive

- Mobile-first: base styles are the phone layout, and `min-width` queries add to it.
- Fluid before breakpoints: use `clamp()`, `flex-wrap` and `max-width`. Add a query only when a layout breaks.
- Two breakpoints: `48rem` (tablet) and `64rem` (desktop), written literally: `@media (width >= 48rem)`.
- No breakpoint variables: `var()` does not work in `@media`.
- Queries live in the component's own `.module.css`.

## Theming

Reference: `web/src/styles/global/theme.css`.

### Layers

1. **Foundation:** one hex per color (`--primary`), the value to change to re-theme. `--on-primary` is the color drawn on top of it, and `--on-primary-2` is a faint tint of it for secondary text. After re-theming, run `npm run web:site-images` (favicons and preview image).
2. **Tokens:** named by role (`--surface-1`, `--text-2`), written once as `light-dark(<light>, <dark>)`. Each side takes its hue from the foundation with `hsl(from var(--primary) h <s> <l>)`; keep `s` or `l` to inherit it. Exception: tokens for content and gradients on a `--primary` fill (`--on-primary-*`, `--primary-fill-*`) are the same in light and dark, so they skip `light-dark()`.
3. **Switch:** `color-scheme: light dark` on `:root` lets the system theme pick the side, live. No JavaScript.

Components use tokens only, with no theme selectors of their own.

Don't use `--primary` as text color: it's too low in contrast on the dark surface. Use a `--text-*` token. Exception: a button with an `--on-primary` (white) fill on a `--primary` background (`Button`'s `on-primary` variant).

### Tuning

Edit the saturation and lightness on either side of a token. HSL lightness is not perceived brightness, so recheck contrast after changing a foundation hex.

### Adding a color

Add one foundation hex, then only the tokens that are needed, in the same shape:

```css
--red: #ed4337;
--red-surface-1: light-dark(hsl(from var(--red) h 50% 97%), hsl(from var(--red) h 25% 15%));
```

### Reusing in another project

1. Copy `theme.css`, import it from the global stylesheet and change `--primary`.
2. Keep `color-scheme: light dark` on `:root`. Nothing else is needed to follow the system theme.

### Browser support

The source uses CSS relative color syntax and `light-dark()`: roughly Chrome/Edge 123+, Firefox 128+, Safari 18+. The Vite production build currently rewrites `light-dark()` into a variable fallback, which relies on the `color-scheme` rule being in processed CSS. Relative color syntax is not rewritten.
