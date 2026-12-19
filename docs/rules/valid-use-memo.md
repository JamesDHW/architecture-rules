<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Call useMemo with a plain callback and dependency list

`valid-use-memo` · Lint rule, built on `react/use-memo` · error by default

useMemo takes a synchronous function and a dependency list. An async or generator callback memoises a promise or an iterator rather than the value, and misplaced arguments stop memoisation altogether.

Checked by Oxlint's port of the React Compiler's analysis. It applies whether or not the build runs the compiler.

## What to write instead

Pass useMemo a synchronous function that returns the value, then its dependency list.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line valid-use-memo -- <the concrete reason this line needs it>
```
