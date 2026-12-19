<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Declare static values at module scope, not in useMemo or useCallback

`no-static-memoization` · Lint rule · error by default

Do not wrap a value or a function in useMemo or useCallback when it reads nothing from the component: no props, state, refs or other local values. Declare it once at module scope instead. It then has one stable identity for every render of every instance, costs nothing per render, and needs no dependency list to keep correct.

```
Bad: const options = useMemo(() => ({ threshold: 0.5 }), []);
Good: const OBSERVER_OPTIONS = { threshold: 0.5 }; at module scope
```

```
Bad: const formatPrice = useCallback((pence: number) => format(pence / 100), []);
Good: const formatPrice = (pence: number): string => format(pence / 100); at module scope
```

Imports, module constants and globals such as Math count as outside the component. A callback that reads a setter from useState reads a local value, so it is not reported here.

## What to write instead

Move the value or function out of the component to module scope.

## When to make an exception

Only when complying would make the code worse, and the reason can be stated concretely.

```ts
// architecture-disable-next-line no-static-memoization -- <the concrete reason this line needs it>
```

## Examples

These are the rule's test cases: the test suite checks every one.

### Allowed

**memo reads a prop**

```tsx
const List = ({ items }: Props) => { const sorted = useMemo(() => [...items].sort(byName), [items]); return <ul>{sorted.map(renderItem)}</ul>; };
```

**callback reads a state setter**

```tsx
const useToggle = () => { const [isOpen, setIsOpen] = useState(false); const toggle = useCallback(() => setIsOpen((current) => !current), []); return { isOpen, toggle }; };
```

**callback reads its own parameter and a local**

```tsx
const usePrice = (currency: string) => useCallback((pence: number) => format(pence, currency), [currency]);
```

**memo value passed as a non-function**

```tsx
const useValue = () => useMemo(computeValue, []);
```

### Reported

**object literal in useMemo**

```tsx
const useObserver = () => { const options = useMemo(() => ({ threshold: 0.5 }), []); return options; };
```

> useMemo wraps a value that reads nothing from the component. Declare it at module scope. See rule no-static-memoization.

**callback that only reads imports and globals**

```tsx
import { format } from "./money.js";
const usePrice = () => useCallback((pence: number) => format(Math.round(pence)), []);
```

> useCallback wraps a value that reads nothing from the component. Declare it at module scope. See rule no-static-memoization.

**React namespace call**

```tsx
const useLimits = () => React.useMemo(() => [1, 2, 3], []);
```

> useMemo wraps a value that reads nothing from the component. Declare it at module scope. See rule no-static-memoization.
