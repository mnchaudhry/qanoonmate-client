# Hooks

Logic for a component lives in a colocated `use-<name>.ts`.

`useState`, `useReducer`, `useEffect`, `useLayoutEffect`, `useMemo`, `useCallback`, `useMutation`, `useForm`, `useTransition`, `useActionState`, and `useOptimistic` do not belong in a `.tsx`. Enforced by `biome-plugins/logic-in-hooks.grit`.

A `.tsx` file in `components/` or `wrappers/` calls at most one hook. If it needs more, wrap them in that `use-<name>.ts` and call the wrapper once. Enforced by `biome-plugins/max-one-hook-call.js`.

The component file renders markup.
