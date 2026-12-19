import type { Rule, Scope } from "eslint";

import type { EstreeNode } from "../nodeContext.js";
import { childNode, identifierName, isSyntaxNode, type SyntaxNode } from "../syntaxNode.js";

/** The hook a call invokes, for useMemo(…) and React.useMemo(…) alike. */
export const hookName = (call: unknown): string | undefined => {
  const callee = childNode(call, "callee");
  if (callee?.type === "Identifier") return identifierName(callee);
  if (callee?.type !== "MemberExpression") return undefined;
  const isReactNamespace = identifierName(childNode(callee, "object")) === "React";
  return isReactNamespace ? identifierName(childNode(callee, "property")) : undefined;
};

/** The variable a `const name = useX(…)` declaration binds, when the call is bound to a plain name. */
export const boundVariable = (call: Rule.Node, context: Rule.RuleContext): Scope.Variable | undefined => {
  const declarator = call.parent;
  if (declarator?.type !== "VariableDeclarator") return undefined;
  const isPlainBinding = declarator.init === call && declarator.id.type === "Identifier";
  if (!isPlainBinding) return undefined;
  return context.sourceCode.getDeclaredVariables(declarator).at(0);
};

/** Every place the variable is used, leaving out the declaration that gives it its value. */
export const usesOf = (variable: Scope.Variable): readonly SyntaxNode[] => {
  return variable.references.flatMap((reference) => {
    const identifier: unknown = reference.identifier;
    const isUse = reference.init !== true && isSyntaxNode(identifier);
    return isUse ? [identifier] : [];
  });
};

/** The node holding this one, read structurally because ESLint's scope types omit parent. */
export const parentOf = (node: SyntaxNode): SyntaxNode | undefined => childNode(node, "parent");

/** Declared outside every function: an import, a module constant, or a global such as Math. */
const isModuleLevel = (reference: Scope.Reference): boolean => {
  const scopeType = reference.resolved?.scope.type;
  return scopeType === undefined || scopeType === "module" || scopeType === "global";
};

/** True when a function only reads values that exist outside the component, so it could be declared at module scope. */
export const readsOnlyModuleValues = (callback: EstreeNode, context: Rule.RuleContext): boolean => {
  return context.sourceCode.getScope(callback).through.every(isModuleLevel);
};
