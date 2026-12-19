import type { Rule } from "eslint";
import youMightNotNeedAnEffect from "eslint-plugin-react-you-might-not-need-an-effect";

import { defineRule } from "../../core/defineRule.js";
import { EFFECT_RULE_NOTE } from "./hooks.constants.js";

const isRuleModule = (value: unknown): value is Rule.RuleModule => {
  return typeof value === "object" && value !== null && "create" in value && typeof value.create === "function";
};

/** Reports once per file, so a renamed or removed upstream rule fails the check instead of silently passing. */
const missingUpstreamRule = (name: string): Rule.RuleModule => ({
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

const upstreamRule = (name: string): Rule.RuleModule => {
  const rule: unknown = youMightNotNeedAnEffect.rules?.[name];
  return isRuleModule(rule) ? rule : missingUpstreamRule(name);
};

type EffectRule<Name extends string> = {
  /** The rule's name in eslint-plugin-react-you-might-not-need-an-effect, kept as its id here. */
  readonly name: Name;
  readonly title: string;
  readonly description: string;
  readonly instead: string;
  readonly suppressWhen?: string;
};

type WrappedEffectRule<Name extends string> = {
  readonly id: Name;
  readonly title: string;
  readonly description: string;
  readonly instead: string;
  readonly suppressWhen?: string;
  readonly enforcement: { readonly type: "custom-oxlint"; readonly configuration: "error"; readonly implementation: Rule.RuleModule };
};

/** One of the upstream plugin's rules as an architecture rule: its own id, guidance and generated documentation. */
export const defineEffectRule = <const Name extends string>(rule: EffectRule<Name>): WrappedEffectRule<Name> => {
  const { name, description, ...guidance } = rule;
  return defineRule({
    ...guidance,
    id: name,
    description: `${description.trim()}\n\n${EFFECT_RULE_NOTE}`,
    enforcement: { type: "custom-oxlint", configuration: "error", implementation: upstreamRule(name) },
  });
};
