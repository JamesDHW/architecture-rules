import youMightNotNeedAnEffect from "eslint-plugin-react-you-might-not-need-an-effect";
import { defineRule } from "../../core/defineRule.js";
import { EFFECT_RULE_NOTE } from "./hooks.constants.js";
const isRuleModule = (value) => {
    return typeof value === "object" && value !== null && "create" in value && typeof value.create === "function";
};
/** Reports once per file, so a renamed or removed upstream rule fails the check instead of silently passing. */
const missingUpstreamRule = (name) => ({
    meta: {
        type: "problem",
        messages: {
            missing: `eslint-plugin-react-you-might-not-need-an-effect no longer provides ${name}. Update src/rules/hooks.`,
        },
    },
    create(context) {
        return {
            Program(node) {
                context.report({ node, messageId: "missing" });
            },
        };
    },
});
const upstreamRule = (name) => {
    const rule = youMightNotNeedAnEffect.rules?.[name];
    return isRuleModule(rule) ? rule : missingUpstreamRule(name);
};
/** One of the upstream plugin's rules as an architecture rule: its own id, guidance and generated documentation. */
export const defineEffectRule = (rule) => {
    const { name, description, ...guidance } = rule;
    return defineRule({
        ...guidance,
        id: name,
        description: `${description.trim()}\n\n${EFFECT_RULE_NOTE}`,
        enforcement: { type: "custom-oxlint", configuration: "error", implementation: upstreamRule(name) },
    });
};
//# sourceMappingURL=upstreamEffectRule.js.map