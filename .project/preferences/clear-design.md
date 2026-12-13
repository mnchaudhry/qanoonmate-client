# Clear design

Public pages are a clear design. Keep every color token in `app/globals.css`. The full look is `.project/DESIGN_SYSTEM.md`. This file is the short rule.

- Page background is pure white (`--background`).
- Do not add a decorative gradient, a mesh, or a tinted page wash.
- Separate surfaces with whitespace, a hairline border, or `--surface`. Do not rely on shadow stacks.
- Use `--radius` (`0.5rem`) for cards, inputs, and buttons. Keep one radius per surface type.
- Spacing comes from the Tailwind scale. Sections use `py-16 md:py-24` and a `max-w-6xl` column.
- Headlines say what the page is, in one plain sentence. No slogan pairs. No em dashes.
- Images show the section's subject. They are real product or real photography, with alt text, sized for the slot.
