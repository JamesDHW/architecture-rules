import type { Rule } from "eslint";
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
    readonly enforcement: {
        readonly type: "custom-oxlint";
        readonly configuration: "error";
        readonly implementation: Rule.RuleModule;
    };
};
/** One of the upstream plugin's rules as an architecture rule: its own id, guidance and generated documentation. */
export declare const defineEffectRule: <const Name extends string>(rule: EffectRule<Name>) => WrappedEffectRule<Name>;
export {};
//# sourceMappingURL=upstreamEffectRule.d.ts.map