/** Native Oxlint rules from its React Compiler port: render purity for refs, useMemo and setState. */
export declare const reactCompilerRules: readonly [{
    readonly instead?: string;
    readonly suppressWhen?: string;
    readonly evasions?: readonly import("../../core/defineRule.js").RuleEvasion[];
} & {
    readonly id: "no-render-ref-access";
    readonly title: string;
    readonly description: string;
    readonly enforcement: {
        readonly type: "oxlint";
        readonly rule: "react/refs";
        readonly configuration: (readonly [import("../../core/defineRule.js").Severity] | import("../../core/defineRule.js").Severity) & import("../../core/defineRule.js").OxlintRuleConfiguration;
    };
}, {
    readonly instead?: string;
    readonly suppressWhen?: string;
    readonly evasions?: readonly import("../../core/defineRule.js").RuleEvasion[];
} & {
    readonly id: "valid-use-memo";
    readonly title: string;
    readonly description: string;
    readonly enforcement: {
        readonly type: "oxlint";
        readonly rule: "react/use-memo";
        readonly configuration: (readonly [import("../../core/defineRule.js").Severity] | import("../../core/defineRule.js").Severity) & import("../../core/defineRule.js").OxlintRuleConfiguration;
    };
}, {
    readonly instead?: string;
    readonly suppressWhen?: string;
    readonly evasions?: readonly import("../../core/defineRule.js").RuleEvasion[];
} & {
    readonly id: "no-void-use-memo";
    readonly title: string;
    readonly description: string;
    readonly enforcement: {
        readonly type: "oxlint";
        readonly rule: "react/void-use-memo";
        readonly configuration: (readonly [import("../../core/defineRule.js").Severity] | import("../../core/defineRule.js").Severity) & import("../../core/defineRule.js").OxlintRuleConfiguration;
    };
}, {
    readonly instead?: string;
    readonly suppressWhen?: string;
    readonly evasions?: readonly import("../../core/defineRule.js").RuleEvasion[];
} & {
    readonly id: "no-set-state-in-render";
    readonly title: string;
    readonly description: string;
    readonly enforcement: {
        readonly type: "oxlint";
        readonly rule: "react/set-state-in-render";
        readonly configuration: (readonly [import("../../core/defineRule.js").Severity] | import("../../core/defineRule.js").Severity) & import("../../core/defineRule.js").OxlintRuleConfiguration;
    };
}];
//# sourceMappingURL=reactCompiler.rules.d.ts.map