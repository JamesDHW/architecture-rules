<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Use a constant, not a ref that never changes

`no-constant-ref` · Lint rule · error by default

A ref is for a value that changes without re-rendering: a DOM node React attaches, a timer id, a subscription, a counter an event handler bumps. A ref whose current value is never reassigned, never mutated, and never handed to an element or a function only ever holds its initial value. Use that value directly: a module constant when it is the same for every instance, or useState(() => initial)[0] when each instance needs its own.

```
Bad: const options = useRef({ threshold: 0.5 }); observe(element, options.current);
Good: const OBSERVER_OPTIONS = { threshold: 0.5 }; at module scope
```

Reported only when every use reads ref.current and stops there. Writing ref.current, reading a property through it (which may mutate it), passing the ref as ref={…} or to a function, or returning it all keep the ref.

## What to write instead

Use the initial value directly: a module constant, or useState(() => initial)[0] per instance.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-constant-ref -- <the concrete reason this line needs it>
```

## Examples

These are the rule's test cases: the test suite checks every one.

### Allowed

**attached to an element**

```tsx
const Field = () => { const inputRef = useRef<HTMLInputElement | null>(null); return <input ref={inputRef} />; };
```

**written in a handler**

```tsx
const useRuns = () => { const runRef = useRef(0); const start = () => { runRef.current += 1; }; return start; };
```

**assigned in an effect**

```tsx
const useTimer = () => { const timer = useRef<number | null>(null); useEffect(() => { timer.current = window.setTimeout(tick, 10); }, []); };
```

**mutated through current**

```tsx
const useLog = () => { const entries = useRef<string[]>([]); const add = (entry: string) => entries.current.push(entry); return add; };
```

**passed to a function**

```tsx
const Camera = () => { const cameraRef = useRef(null); useEffect(() => { void scan(cameraRef); }, []); return null; };
```

**returned from a hook**

```tsx
const useReveal = () => { const ref = useRef(null); return { ref }; };
```

### Reported

**only ever read**

```tsx
const useObserver = (element: Element) => { const options = useRef({ threshold: 0.5 }); useEffect(() => observe(element, options.current), [element]); };
```

> options is only ever read, so it always holds its initial value. Use the value directly. See rule no-constant-ref.
