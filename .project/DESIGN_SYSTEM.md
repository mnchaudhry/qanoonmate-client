# Design system

The public site is due for a visual overhaul. This file is the look that overhaul must follow. Token values stay as they are today.

## Keep these tokens

Defined in `app/globals.css`. Read them there before using a color. Do not add a second `:root` block. Do not replace these values with another brand palette.

| Token                  | Current value            | Role                                   |
| ---------------------- | ------------------------ | -------------------------------------- |
| `--background`         | `hsl(0 0% 100%)`         | Page background. Pure white            |
| `--foreground`         | `hsl(222.2 84% 4.9%)`    | Default text                           |
| `--card`               | `hsl(0 0% 100%)`         | Card fill                              |
| `--primary`            | `hsl(144 73% 37%)`       | Brand green. Accent and primary action |
| `--primary-dark`       | `hsl(127 16% 13%)`       | Dark green ink                         |
| `--primary-foreground` | `hsl(210 40% 98%)`       | Text on primary                        |
| `--secondary`          | `hsl(210 40% 96%)`       | Quiet fill                             |
| `--muted`              | `hsl(215 20% 90%)`       | Muted fill                             |
| `--muted-foreground`   | `hsl(215.4 16.3% 46.9%)` | Secondary text                         |
| `--accent`             | `hsl(150 15% 80%)`       | Soft green tint                        |
| `--surface`            | `hsl(150 15% 94%)`       | Raised surface                         |
| `--border`             | `hsl(220 10% 85%)`       | Hairline                               |
| `--destructive`        | `hsl(0 84.2% 60.2%)`     | Destructive action                     |
| `--radius`             | `0.5rem`                 | Shared corner radius                   |

Fonts already loaded in `app/layout.tsx`: Inter for interface and body, Poppins for headings that already use it. Do not add a third family for the public site.

## Clear design

Public pages are a clear design.

- Page backgrounds are pure white (`--background`). Do not paint the page with a tinted wash, a mesh, or a decorative gradient.
- A gradient is unnecessary when a flat token can do the job. Do not fade one section into the next with a gradient.
- Separate regions with whitespace, a 1px `--border`, or a switch to `--surface` or `--card`. Do not stack shadows to create depth.
- Roundedness is consistent. Cards, inputs, and buttons use `--radius` (`rounded-md` / `rounded-lg`). Do not mix square corners, full pills, and very large radii on the same kind of surface.
- One primary green moment per region (the main action, or one highlight). Icons, links, and secondary controls stay neutral.
- Hover lightens the fill. It does not recolor the text.

## Spacing

Use the Tailwind spacing scale. Do not invent one-off pixel spacing.

| Step   | Use                                    |
| ------ | -------------------------------------- |
| 4, 8   | Inside controls and tight stacks       |
| 12, 16 | Related text and form fields           |
| 24, 32 | Between blocks inside a section        |
| 48, 64 | Between sections (`py-16`, `md:py-24`) |

Section content sits in one centered column (`max-w-6xl` unless a section is full-bleed on purpose). Article headings keep modest space above them: about 32px above an H2 and 16px above an H3, on top of the previous block's own margin.

## Type

Pick a role. Do not invent a size for one heading.

| Role          | Use                                                                     |
| ------------- | ----------------------------------------------------------------------- |
| Page title    | The only H1. Largest size, medium or semibold, slight negative tracking |
| Section title | H2, clearly smaller than the H1                                         |
| Card title    | H3, semibold                                                            |
| Lead          | One sentence under the H1. Not under every section                      |
| Body          | Regular weight, comfortable line height                                 |
| Meta          | Smaller than body, `--muted-foreground`                                 |

Body tracking stays near zero. Tighten tracking only on large headings.

## Copy

- The headline names the page in plain language.
- The lead is one sentence about what the visitor can do or get.
- Button labels are the action ("Start a consultation"), not a slogan.
- Write one straight sentence. Do not pair mirrored fragments.
- No em dash in user-facing copy. See `preferences/no-em-dash.md`.
- Do not add a tagline whose only job is to repeat the product name.

## Images

- The image shows what that section is about. A download step shows a download. A directory step shows the directory.
- Use a real product screen or a real photograph. Do not use a generic stand-in, a dummy mock, or a person-at-a-laptop photo as the default.
- Vary the subject: a document, a place, a screen, an object, a person when the section is about a person.
- Content images have alt text that states the content. Decorative images use `alt=""`.
- Export at the size the layout displays. Photos as `.webp` or `.jpg`. Marks as `.svg`.
- Generate one sample and get approval before generating a set. Reuse an existing image when it already shows the section.
- Brand color in a picture is a small natural touch of the existing primary green, not a recolored scene and not a gradient overlay.

## Components

Use an existing shared component before adding a new one. Extend it with a variant. Do not restyle height, radius, and padding on each call site when a variant exists.

No raw hex in components. Colors come from the tokens above.
