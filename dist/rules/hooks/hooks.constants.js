/** React's guide to effects that are not needed; each effect rule links to its section. */
export const REACT_EFFECT_DOCS = "https://react.dev/learn/you-might-not-need-an-effect";
/** Closes every effect rule's description. */
export const EFFECT_RULE_NOTE = `
Effects are for synchronising with something outside React: a timer, a
subscription, the DOM, a device API, the network. Logic that only moves data
between props and state belongs in render or in the event handler that caused
it. An unneeded effect renders twice, hides the cause of a change, and invites
stale-closure bugs.

Implemented by eslint-plugin-react-you-might-not-need-an-effect. It relies on
complete dependency lists, so keep exhaustive-deps on.
`.trim();
/** Closes every rule checked by Oxlint's port of the React Compiler. */
export const COMPILER_RULE_NOTE = `
Checked by Oxlint's port of the React Compiler's analysis. It applies whether
or not the build runs the compiler.
`.trim();
/** The hooks that exist only to keep a value's identity stable between renders. */
export const MEMO_HOOKS = new Set(["useMemo", "useCallback"]);
//# sourceMappingURL=hooks.constants.js.map