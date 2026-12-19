import { defineNativeOxlintRule } from "../defineNativeOxlintRule.js";
import { COMPILER_RULE_NOTE } from "./hooks.constants.js";
const noRenderRefAccessRule = defineNativeOxlintRule({
    id: "no-render-ref-access",
    title: "Read and write refs only outside render",
    description: `
Do not read or write ref.current while rendering. A ref is a box React does not
track: reading it during render shows a value that may be stale, and writing it
during render (const latest = useRef(value); latest.current = value;) runs
again for renders React throws away. Use refs in effects and event handlers.

For the "latest value" pattern, where an effect or a subscription needs the
current props without re-running, use useEffectEvent: it always sees the
latest values and is not a dependency.

${COMPILER_RULE_NOTE}
  `.trim(),
    instead: "Use the ref in an effect or handler; for the latest-value pattern use useEffectEvent.",
    rule: "react/refs",
    configuration: "error",
});
const validUseMemoRule = defineNativeOxlintRule({
    id: "valid-use-memo",
    title: "Call useMemo with a plain callback and dependency list",
    description: `
useMemo takes a synchronous function and a dependency list. An async or
generator callback memoises a promise or an iterator rather than the value, and
misplaced arguments stop memoisation altogether.

${COMPILER_RULE_NOTE}
  `.trim(),
    instead: "Pass useMemo a synchronous function that returns the value, then its dependency list.",
    rule: "react/use-memo",
    configuration: "error",
});
const noVoidUseMemoRule = defineNativeOxlintRule({
    id: "no-void-use-memo",
    title: "Use the value useMemo returns",
    description: `
A useMemo whose callback returns nothing, or whose result is never used, is an
effect in disguise or dead code. Use its value, or move the side effect into an
effect or an event handler.

${COMPILER_RULE_NOTE}
  `.trim(),
    instead: "Return and use the memoised value, or move the side effect to an effect or handler.",
    rule: "react/void-use-memo",
    configuration: "error",
});
const noSetStateInRenderRule = defineNativeOxlintRule({
    id: "no-set-state-in-render",
    title: "Do not set state unconditionally during render",
    description: `
Setting state while rendering, directly or inside a useMemo callback, schedules
another render; done unconditionally it loops forever. Derive the value during
render, or set the state from an event handler or an effect.

${COMPILER_RULE_NOTE}
  `.trim(),
    instead: "Derive the value during render, or set state from a handler or an effect.",
    rule: "react/set-state-in-render",
    configuration: "error",
});
/** Native Oxlint rules from its React Compiler port: render purity for refs, useMemo and setState. */
export const reactCompilerRules = [noRenderRefAccessRule, validUseMemoRule, noVoidUseMemoRule, noSetStateInRenderRule];
//# sourceMappingURL=reactCompiler.rules.js.map