<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Do not chain state updates through effects

`no-chain-state-updates` · Lint rule · error by default

Do not set state in an effect because other state changed. Each link in the chain costs a render, and the order of updates is hard to follow. Update all the related state together, where the first change happens.

See https://react.dev/learn/you-might-not-need-an-effect#chains-of-computations.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Update every related piece of state together, in the handler or reducer that makes the first change.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-chain-state-updates -- <the concrete reason this line needs it>
```
