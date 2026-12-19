<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Do not set state unconditionally during render

`no-set-state-in-render` · Lint rule, built on `react/set-state-in-render` · error by default

Setting state while rendering, directly or inside a useMemo callback, schedules another render; done unconditionally it loops forever. Derive the value during render, or set the state from an event handler or an effect.

Checked by Oxlint's port of the React Compiler's analysis. It applies whether or not the build runs the compiler.

## What to write instead

Derive the value during render, or set state from a handler or an effect.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-set-state-in-render -- <the concrete reason this line needs it>
```
