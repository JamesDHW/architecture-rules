import type { Rule } from "eslint";
export declare const noUnneededUseCallbackRule: {
    readonly id: "no-unneeded-use-callback";
    readonly title: "Use useCallback only where a function's identity is compared";
    readonly description: string;
    readonly instead: "Declare a plain function; keep useCallback only for dependency lists, components, hook arguments and return values.";
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: Rule.RuleModule;
    };
};
//# sourceMappingURL=noUnneededUseCallback.rule.d.ts.map