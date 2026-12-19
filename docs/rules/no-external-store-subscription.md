<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Subscribe to external stores with useSyncExternalStore

`no-external-store-subscription` · Lint rule · error by default

Do not subscribe to a store outside React in an effect and copy its value into state. useSyncExternalStore reads the current value during render, never tears between components, and takes a separate server snapshot for hydration.

See https://react.dev/learn/you-might-not-need-an-effect#subscribing-to-an-external-store.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Read the store with useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot).

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-external-store-subscription -- <the concrete reason this line needs it>
```
