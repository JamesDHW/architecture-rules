<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Read and write refs only outside render

`no-render-ref-access` · Lint rule, built on `react/refs` · error by default

Do not read or write ref.current while rendering. A ref is a box React does not track: reading it during render shows a value that may be stale, and writing it during render (const latest = useRef(value); latest.current = value;) runs again for renders React throws away. Use refs in effects and event handlers.

For the "latest value" pattern, where an effect or a subscription needs the current props without re-running, use useEffectEvent: it always sees the latest values and is not a dependency.

Checked by Oxlint's port of the React Compiler's analysis. It applies whether or not the build runs the compiler.

## What to write instead

Use the ref in an effect or handler; for the latest-value pattern use useEffectEvent.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-render-ref-access -- <the concrete reason this line needs it>
```
