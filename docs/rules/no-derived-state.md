<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Compute derived values during render

`no-derived-state` · Lint rule · error by default

Do not copy a value computed from props or state into state from an effect. Compute it during render instead. The copy is one render behind the values it came from, and both can disagree.

```
Bad: useEffect(() => setFullName(first + " " + last), [first, last]);
Good: const fullName = first + " " + last;
```

See https://react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Compute the value during render from the props and state it depends on.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-derived-state -- <the concrete reason this line needs it>
```
