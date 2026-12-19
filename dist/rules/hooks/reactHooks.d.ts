import type { Rule, Scope } from "eslint";
import type { EstreeNode } from "../nodeContext.js";
import { type SyntaxNode } from "../syntaxNode.js";
/** The hook a call invokes, for useMemo(…) and React.useMemo(…) alike. */
export declare const hookName: (call: unknown) => string | undefined;
/** The variable a `const name = useX(…)` declaration binds, when the call is bound to a plain name. */
export declare const boundVariable: (call: Rule.Node, context: Rule.RuleContext) => Scope.Variable | undefined;
/** Every place the variable is used, leaving out the declaration that gives it its value. */
export declare const usesOf: (variable: Scope.Variable) => readonly SyntaxNode[];
/** The node holding this one, read structurally because ESLint's scope types omit parent. */
export declare const parentOf: (node: SyntaxNode) => SyntaxNode | undefined;
/** True when a function only reads values that exist outside the component, so it could be declared at module scope. */
export declare const readsOnlyModuleValues: (callback: EstreeNode, context: Rule.RuleContext) => boolean;
//# sourceMappingURL=reactHooks.d.ts.map