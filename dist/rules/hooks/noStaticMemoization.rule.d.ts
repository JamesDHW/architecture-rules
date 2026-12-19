import type { Rule } from "eslint";
export declare const noStaticMemoizationRule: {
    readonly id: "no-static-memoization";
    readonly title: "Declare static values at module scope, not in useMemo or useCallback";
    readonly description: string;
    readonly instead: "Move the value or function out of the component to module scope.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: Rule.RuleModule;
    };
};
//# sourceMappingURL=noStaticMemoization.rule.d.ts.map