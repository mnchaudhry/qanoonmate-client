# Hooks

Logic for a component lives in a colocated hook named `use-{component}.ts`.

The component file renders markup and calls the hook. State, effects, and event handlers do not accumulate in the component when they are more than a couple of lines.

Name the hook after the component: `faq-section.tsx` uses `use-faq-section.ts`.
