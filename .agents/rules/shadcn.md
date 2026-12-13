# shadcn / shared UI

Do not hand-roll a primitive that shadcn already ships.

1. Look in `components/ui` and `components/` first.
2. If it is missing, add it with the shadcn CLI from the repo root.
3. The CLI writes `components/ui/<name>.tsx`. Move that to `components/ui/<name>/index.tsx`.
4. Import it from `@/components/ui/<name>`.
5. Change the installed component only when the existing props are not enough. Do not put data fetching or feature logic in `components/ui`.
