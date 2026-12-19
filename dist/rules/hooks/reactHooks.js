import { childNode, identifierName, isSyntaxNode } from "../syntaxNode.js";
/** The hook a call invokes, for useMemo(…) and React.useMemo(…) alike. */
export const hookName = (call) => {
    const callee = childNode(call, "callee");
    if (callee?.type === "Identifier")
        return identifierName(callee);
    if (callee?.type !== "MemberExpression")
        return undefined;
    const isReactNamespace = identifierName(childNode(callee, "object")) === "React";
    return isReactNamespace ? identifierName(childNode(callee, "property")) : undefined;
};
/** The variable a `const name = useX(…)` declaration binds, when the call is bound to a plain name. */
export const boundVariable = (call, context) => {
    const declarator = call.parent;
    if (declarator?.type !== "VariableDeclarator")
        return undefined;
    const isPlainBinding = declarator.init === call && declarator.id.type === "Identifier";
    if (!isPlainBinding)
        return undefined;
    return context.sourceCode.getDeclaredVariables(declarator).at(0);
};
/** Every place the variable is used, leaving out the declaration that gives it its value. */
export const usesOf = (variable) => {
    return variable.references.flatMap((reference) => {
        const identifier = reference.identifier;
        const isUse = reference.init !== true && isSyntaxNode(identifier);
        return isUse ? [identifier] : [];
    });
};
/** The node holding this one, read structurally because ESLint's scope types omit parent. */
export const parentOf = (node) => childNode(node, "parent");
/** Declared outside every function: an import, a module constant, or a global such as Math. */
const isModuleLevel = (reference) => {
    const scopeType = reference.resolved?.scope.type;
    return scopeType === undefined || scopeType === "module" || scopeType === "global";
};
/** True when a function only reads values that exist outside the component, so it could be declared at module scope. */
export const readsOnlyModuleValues = (callback, context) => {
    return context.sourceCode.getScope(callback).through.every(isModuleLevel);
};
//# sourceMappingURL=reactHooks.js.map