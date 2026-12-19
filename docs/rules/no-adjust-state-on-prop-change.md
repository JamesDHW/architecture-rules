<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Do not adjust state in an effect when a value changes

`no-adjust-state-on-prop-change` · Lint rule · error by default

Do not reset or adjust part of the state in an effect because a prop or another value changed. The component first renders with the stale state. Derive the value during render, store something that does not need adjusting (an id instead of the selected object), or adjust it during render.

See https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Derive the value during render, or store state that needs no adjusting.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-adjust-state-on-prop-change -- <the concrete reason this line needs it>
```
