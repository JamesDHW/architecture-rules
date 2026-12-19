<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Use useCallback only where a function's identity is compared

`no-unneeded-use-callback` · Lint rule · error by default

useCallback only keeps a function's identity stable between renders. That matters when something compares the function: a dependency list, a memoised child, or a caller of the hook that returns it. When the function is only called, or only handed to plain DOM elements, nothing compares it, and the hook adds a dependency list to keep correct for no benefit. Declare a plain function.

```
Bad: const handleClick = useCallback(() => setOpen(true), []); return <button onClick={handleClick} />;
Good: const handleClick = (): void => setOpen(true); return <button onClick={handleClick} />;
```

Kept: a callback listed in a dependency list, passed to another function or hook (useFocusEffect(useCallback(…))), passed to a component, returned, or stored. Only uses that cannot observe identity are allowed to remove it: a direct call, or a prop on a lowercase DOM element.

## What to write instead

Declare a plain function; keep useCallback only for dependency lists, components, hook arguments and return values.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-unneeded-use-callback -- <the concrete reason this line needs it>
```

## Examples

These are the rule's test cases: the test suite checks every one.

### Allowed

**listed in an effect's dependencies**

```tsx
const useKeys = (status: string) => { const handleNext = useCallback(() => advance(status), [status]); useEffect(() => listen(handleNext), [handleNext]); };
```

**passed to a component**

```tsx
const Form = () => { const handleSave = useCallback(() => save(draft), [draft]); return <SaveButton onPress={handleSave} />; };
```

**returned from a hook**

```tsx
const useClose = () => { const handleClose = useCallback(() => close(id), [id]); return { handleClose }; };
```

**passed straight to another hook**

```tsx
const useLocked = () => { useFocusEffect(useCallback(() => lock(), [])); };
```

**passed to a function**

```tsx
const useTimer = () => { const tick = useCallback(() => advance(step), [step]); schedule(tick); };
```

**never used**

```tsx
const useNothing = () => { const unused = useCallback(() => advance(step), [step]); };
```

### Reported

**only passed to DOM elements**

```tsx
const Toggle = () => { const handleClick = useCallback(() => setOpen(true), []); return <button onClick={handleClick}>Open</button>; };
```

> Nothing compares handleClick's identity: it is only called or passed to DOM elements. Declare a plain function. See rule no-unneeded-use-callback.

**only called**

```tsx
const useSave = () => { const save = useCallback(() => post(draft), [draft]); const handleSave = () => { save(); }; return handleSave; };
```

> Nothing compares save's identity: it is only called or passed to DOM elements. Declare a plain function. See rule no-unneeded-use-callback.
