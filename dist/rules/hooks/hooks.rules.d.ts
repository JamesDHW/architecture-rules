/** Rules against hooks that are not needed: effects that do render's or a handler's job, and memoisation or refs that change nothing. */
export declare const hookRules: readonly [{
    readonly id: "no-derived-state";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-chain-state-updates";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-adjust-state-on-prop-change";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-reset-all-state-on-prop-change";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-initialize-state";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-event-handler";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-pass-live-state-to-parent";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-pass-data-to-parent";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-external-store-subscription";
    readonly title: string;
    readonly description: string;
    readonly instead: string;
    readonly suppressWhen?: string;
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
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
}, {
    readonly id: "no-static-memoization";
    readonly title: "Declare static values at module scope, not in useMemo or useCallback";
    readonly description: string;
    readonly instead: "Move the value or function out of the component to module scope.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-unneeded-use-callback";
    readonly title: "Use useCallback only where a function's identity is compared";
    readonly description: string;
    readonly instead: "Declare a plain function; keep useCallback only for dependency lists, components, hook arguments and return values.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}, {
    readonly id: "no-constant-ref";
    readonly title: "Use a constant, not a ref that never changes";
    readonly description: string;
    readonly instead: "Use the initial value directly: a module constant, or useState(() => initial)[0] per instance.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: import("eslint").Rule.RuleModule;
    };
}];
//# sourceMappingURL=hooks.rules.d.ts.map