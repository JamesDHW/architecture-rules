<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Initialise state where it is declared

`no-initialize-state` · Lint rule · error by default

Do not set state's starting value from an effect that runs once. Pass it to useState, as a function when it is costly. When the value only exists in the browser (the theme on the document, a media query) and the page is rendered on the server, read it with useSyncExternalStore and a server snapshot, so hydration matches without an extra render.

```
Bad: useEffect(() => setTheme(currentTheme()), []);
Good: const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => null);
```

See https://tkdodo.eu/blog/avoiding-hydration-mismatches-with-use-sync-external-store.

Effects are for synchronising with something outside React: a timer, a subscription, the DOM, a device API, the network. Logic that only moves data between props and state belongs in render or in the event handler that caused it. An unneeded effect renders twice, hides the cause of a change, and invites stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on complete dependency lists, so keep exhaustive-deps on.

## What to write instead

Pass the initial value to useState, or read browser-only values with useSyncExternalStore.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-initialize-state -- <the concrete reason this line needs it>
```
