import { defineRule } from "../../core/defineRule.js";
import { withPlaceholders } from "../messagePlaceholders.js";
import { MEMO_HOOKS } from "./hooks.constants.js";
import { hookName, readsOnlyModuleValues } from "./reactHooks.js";
const DESCRIPTION = `
Do not wrap a value or a function in useMemo or useCallback when it reads
nothing from the component: no props, state, refs or other local values.
Declare it once at module scope instead. It then has one stable identity for
every render of every instance, costs nothing per render, and needs no
dependency list to keep correct.

Bad: const options = useMemo(() => ({ threshold: 0.5 }), []);
Good: const OBSERVER_OPTIONS = { threshold: 0.5 }; at module scope

Bad: const formatPrice = useCallback((pence: number) => format(pence / 100), []);
Good: const formatPrice = (pence: number): string => format(pence / 100); at module scope

Imports, module constants and globals such as Math count as outside the
component. A callback that reads a setter from useState reads a local value,
so it is not reported here.
`.trim();
const isMemoCall = (node) => MEMO_HOOKS.has(hookName(node) ?? "");
const isFunction = (node) => {
    return node?.type === "ArrowFunctionExpression" || node?.type === "FunctionExpression";
};
const implementation = {
    meta: {
        type: "suggestion",
        docs: { description: DESCRIPTION },
        schema: [],
        messages: {
            staticMemoization: "{{hook}} wraps a value that reads nothing from the component. Declare it at module scope. See rule no-static-memoization.",
        },
    },
    create(context) {
        return {
            CallExpression(node) {
                if (!isMemoCall(node))
                    return;
                const [callback] = node.arguments;
                const isStatic = isFunction(callback) && readsOnlyModuleValues(callback, context);
                if (!isStatic)
                    return;
                context.report(withPlaceholders({ node, messageId: "staticMemoization" }, { hook: hookName(node) ?? "useMemo" }));
            },
        };
    },
};
export const noStaticMemoizationRule = defineRule({
    id: "no-static-memoization",
    title: "Declare static values at module scope, not in useMemo or useCallback",
    description: DESCRIPTION,
    instead: "Move the value or function out of the component to module scope.",
    enforcement: {
        type: "custom-oxlint",
        configuration: "error",
        implementation,
    },
});
//# sourceMappingURL=noStaticMemoization.rule.js.map