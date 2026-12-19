<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Load data where it is used

`no-pass-data-to-parent` · Lint rule · error by default

Do not load data in a child and hand it to the parent from an effect. Data should flow down. Load it in the parent and pass it down, or return it from the hook.

See https://react.dev/learn/you-might-not-need-an-effect#passing-data-to-the-parent.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Load the data in the parent and pass it down, or return it from the hook.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-pass-data-to-parent -- <the concrete reason this line needs it>
```
