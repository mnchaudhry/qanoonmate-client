# Clear design

Public pages are a clear design. The full system is `.project/DESIGN_SYSTEM.md`. This file is the short rule.

- Page background is pure white. No decorative gradient, mesh, glow or tinted wash on new work.
- Colours come from the tokens in `app/globals.css`. Green marks the main action and one highlight per region.
- Corners use `--radius` (`0.75rem`): buttons and inputs `rounded-md`, cards `rounded-lg`, large panels and images `rounded-xl`.
- Buttons come from `components/ui/button.tsx`. The standard height is 44px, the same as the navbar's "Get started". Buttons are flat.
- Hover lightens or tints the fill and never recolours text. Outline and ghost buttons hover to `--secondary`.
- Separate surfaces with whitespace, a hairline border or `--surface`, not shadows.
- Spacing comes from the Tailwind scale. Sections use `py-16 md:py-24` in a `max-w-6xl` column.
- Headlines say what the page is in plain words. No slogan pairs, no em dashes, no invented numbers.
- Images show the section's subject: real product screens or real photography, with alt text, sized for the slot. One sample first.
