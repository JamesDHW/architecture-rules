<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Reset a component's state with a key

`no-reset-all-state-on-prop-change` · Lint rule · error by default

Do not clear every piece of state in an effect when a prop changes. Render the component with that prop as its key, and React starts it afresh.

```
Bad: useEffect(() => { setComment(""); setRating(0); }, [userId]);
Good: <Profile key={userId} userId={userId} />
```

See https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Pass the prop as the component's key so React resets its state.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-reset-all-state-on-prop-change -- <the concrete reason this line needs it>
```
