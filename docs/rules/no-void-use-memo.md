<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Use the value useMemo returns

`no-void-use-memo` · Lint rule, built on `react/void-use-memo` · error by default

A useMemo whose callback returns nothing, or whose result is never used, is an effect in disguise or dead code. Use its value, or move the side effect into an effect or an event handler.

Checked by Oxlint's port of the React Compiler's analysis. It applies whether or not the build runs the compiler.

## What to write instead

Return and use the memoised value, or move the side effect to an effect or handler.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-void-use-memo -- <the concrete reason this line needs it>
```
