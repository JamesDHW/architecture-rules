import { REACT_EFFECT_DOCS } from "./hooks.constants.js";
import { defineEffectRule } from "./upstreamEffectRule.js";
/** Effects that compute, chain, adjust, reset or initialise state that render could produce directly. */
export const effectStateRules = [
    defineEffectRule({
        name: "no-derived-state",
        title: "Compute derived values during render",
        description: `
Do not copy a value computed from props or state into state from an effect.
Compute it during render instead. The copy is one render behind the values it
came from, and both can disagree.

Bad: useEffect(() => setFullName(first + " " + last), [first, last]);
Good: const fullName = first + " " + last;

See ${REACT_EFFECT_DOCS}#updating-state-based-on-props-or-state.
    `,
        instead: "Compute the value during render from the props and state it depends on.",
    }),
    defineEffectRule({
        name: "no-chain-state-updates",
        title: "Do not chain state updates through effects",
        description: `
Do not set state in an effect because other state changed. Each link in the
chain costs a render, and the order of updates is hard to follow. Update all
the related state together, where the first change happens.

See ${REACT_EFFECT_DOCS}#chains-of-computations.
    `,
        instead: "Update every related piece of state together, in the handler or reducer that makes the first change.",
    }),
    defineEffectRule({
        name: "no-adjust-state-on-prop-change",
        title: "Do not adjust state in an effect when a value changes",
        description: `
Do not reset or adjust part of the state in an effect because a prop or
another value changed. The component first renders with the stale state.
Derive the value during render, store something that does not need adjusting
(an id instead of the selected object), or adjust it during render.

See ${REACT_EFFECT_DOCS}#adjusting-some-state-when-a-prop-changes.
    `,
        instead: "Derive the value during render, or store state that needs no adjusting.",
    }),
    defineEffectRule({
        name: "no-reset-all-state-on-prop-change",
        title: "Reset a component's state with a key",
        description: `
Do not clear every piece of state in an effect when a prop changes. Render the
component with that prop as its key, and React starts it afresh.

Bad: useEffect(() => { setComment(""); setRating(0); }, [userId]);
Good: <Profile key={userId} userId={userId} />

See ${REACT_EFFECT_DOCS}#resetting-all-state-when-a-prop-changes.
    `,
        instead: "Pass the prop as the component's key so React resets its state.",
    }),
    defineEffectRule({
        name: "no-initialize-state",
        title: "Initialise state where it is declared",
        description: `
Do not set state's starting value from an effect that runs once. Pass it to
useState, as a function when it is costly. When the value only exists in the
browser (the theme on the document, a media query) and the page is rendered on
the server, read it with useSyncExternalStore and a server snapshot, so
hydration matches without an extra render.

Bad: useEffect(() => setTheme(currentTheme()), []);
Good: const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => null);

See https://tkdodo.eu/blog/avoiding-hydration-mismatches-with-use-sync-external-store.
    `,
        instead: "Pass the initial value to useState, or read browser-only values with useSyncExternalStore.",
    }),
];
//# sourceMappingURL=effectState.rules.js.map