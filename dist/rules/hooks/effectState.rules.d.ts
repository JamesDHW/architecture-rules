/** Effects that compute, chain, adjust, reset or initialise state that render could produce directly. */
export declare const effectStateRules: readonly [{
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
}];
//# sourceMappingURL=effectState.rules.d.ts.map