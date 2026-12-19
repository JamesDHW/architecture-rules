<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Run event logic in the event handler

`no-event-handler` · Lint rule · error by default

Do not set a flag in a handler and react to it in an effect. Code that runs because the user did something belongs in that handler, where the cause is visible. An effect also re-runs the logic whenever the flag is restored, for example after a remount.

```
Bad: if (isSaved) router.refresh(); inside an effect watching isSaved
Good: call router.refresh() in the handler right after the save succeeds
```

See https://react.dev/learn/you-might-not-need-an-effect#sharing-logic-between-event-handlers.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Call the code directly from the event handler, after the action it follows.

## When to make an exception

The state changes from outside the component (a poll or a subscription), not from a handler it owns.

```ts
// architecture-disable-next-line no-event-handler -- <the concrete reason this line needs it>
```
