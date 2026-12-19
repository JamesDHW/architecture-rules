<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Lift state instead of reporting it to a parent

`no-pass-live-state-to-parent` · Lint rule · error by default

Do not call a parent's callback from an effect to tell it about this component's state. The parent renders a step behind and two copies of the state drift. Lift the state to the parent and pass it down, or return it from the hook.

See https://react.dev/learn/you-might-not-need-an-effect#notifying-parent-components-about-state-changes.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Lift the state to the parent and pass it down, or return it from the hook.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-pass-live-state-to-parent -- <the concrete reason this line needs it>
```
