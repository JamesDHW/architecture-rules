import type { Rule } from "eslint";
export declare const noConstantRefRule: {
    readonly id: "no-constant-ref";
    readonly title: "Use a constant, not a ref that never changes";
    readonly description: string;
    readonly instead: "Use the initial value directly: a module constant, or useState(() => initial)[0] per instance.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: Rule.RuleModule;
    };
};
//# sourceMappingURL=noConstantRef.rule.d.ts.map