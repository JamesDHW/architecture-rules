import { defineRule } from "../../core/defineRule.js";
import { withPlaceholders } from "../messagePlaceholders.js";
import { boundVariable, hookName, parentOf, usesOf } from "./reactHooks.js";
import { childNode, identifierName, stringProperty } from "../syntaxNode.js";
const DESCRIPTION = `
useCallback only keeps a function's identity stable between renders. That
matters when something compares the function: a dependency list, a memoised
child, or a caller of the hook that returns it. When the function is only
called, or only handed to plain DOM elements, nothing compares it, and the hook
adds a dependency list to keep correct for no benefit. Declare a plain function.

Bad: const handleClick = useCallback(() => setOpen(true), []); return <button onClick={handleClick} />;
Good: const handleClick = (): void => setOpen(true); return <button onClick={handleClick} />;

Kept: a callback listed in a dependency list, passed to another function or
hook (useFocusEffect(useCallback(…))), passed to a component, returned, or
stored. Only uses that cannot observe identity are allowed to remove it: a
direct call, or a prop on a lowercase DOM element.
`.trim();
const isDirectCall = (use, parent) => {
    return parent.type === "CallExpression" && childNode(parent, "callee") === use;
};
/** The element an attribute value belongs to: value → JSXExpressionContainer → JSXAttribute → JSXOpeningElement. */
const attributeElementName = (parent) => {
    if (parent.type !== "JSXExpressionContainer")
        return undefined;
    const attribute = parentOf(parent);
    if (attribute?.type !== "JSXAttribute")
        return undefined;
    const elementName = childNode(parentOf(attribute), "name");
    return elementName?.type === "JSXIdentifier" ? stringProperty(elementName, "name") : undefined;
};
/** <button>, <input>: React compares nothing about their handlers. */
const isDomElementProp = (parent) => {
    const name = attributeElementName(parent);
    return name !== undefined && /^[a-z]/.test(name);
};
const ignoresIdentity = (use) => {
    const parent = parentOf(use);
    if (parent === undefined)
        return false;
    return isDirectCall(use, parent) || isDomElementProp(parent);
};
const implementation = {
    meta: {
        type: "suggestion",
        docs: { description: DESCRIPTION },
        schema: [],
        messages: {
            unneededUseCallback: "Nothing compares {{name}}'s identity: it is only called or passed to DOM elements. Declare a plain function. See rule no-unneeded-use-callback.",
        },
    },
    create(context) {
        return {
            CallExpression(node) {
                if (hookName(node) !== "useCallback")
                    return;
                const variable = boundVariable(node, context);
                const uses = variable === undefined ? [] : usesOf(variable);
                const isIdentityUnused = uses.length > 0 && uses.every(ignoresIdentity);
                if (!isIdentityUnused)
                    return;
                context.report(withPlaceholders({ node, messageId: "unneededUseCallback" }, { name: identifierName(variable?.identifiers.at(0)) ?? "this callback" }));
            },
        };
    },
};
export const noUnneededUseCallbackRule = defineRule({
    id: "no-unneeded-use-callback",
    title: "Use useCallback only where a function's identity is compared",
    description: DESCRIPTION,
    instead: "Declare a plain function; keep useCallback only for dependency lists, components, hook arguments and return values.",
    enforcement: {
        type: "custom-oxlint",
        configuration: "error",
        implementation,
    },
});
//# sourceMappingURL=noUnneededUseCallback.rule.js.map