import { defineRule } from "../../core/defineRule.js";
import { withPlaceholders } from "../messagePlaceholders.js";
import { boundVariable, hookName, parentOf, usesOf } from "./reactHooks.js";
import { childNode, identifierName } from "../syntaxNode.js";
const DESCRIPTION = `
A ref is for a value that changes without re-rendering: a DOM node React
attaches, a timer id, a subscription, a counter an event handler bumps. A ref
whose current value is never reassigned, never mutated, and never handed to an
element or a function only ever holds its initial value. Use that value
directly: a module constant when it is the same for every instance, or
useState(() => initial)[0] when each instance needs its own.

Bad: const options = useRef({ threshold: 0.5 }); observe(element, options.current);
Good: const OBSERVER_OPTIONS = { threshold: 0.5 }; at module scope

Reported only when every use reads ref.current and stops there. Writing
ref.current, reading a property through it (which may mutate it), passing the
ref as ref={…} or to a function, or returning it all keep the ref.
`.trim();
const isMember = (node, object) => {
    return node?.type === "MemberExpression" && childNode(node, "object") === object;
};
/** ref.current as a whole value, not assigned, updated, called, deleted or reached through. */
const isPlainCurrentRead = (use) => {
    const member = parentOf(use);
    if (!isMember(member, use))
        return false;
    const isCurrent = member.computed !== true && identifierName(childNode(member, "property")) === "current";
    if (!isCurrent)
        return false;
    const holder = parentOf(member);
    const isAssigned = holder?.type === "AssignmentExpression" && childNode(holder, "left") === member;
    const isCalled = holder?.type === "CallExpression" && childNode(holder, "callee") === member;
    const isDeleted = holder?.type === "UnaryExpression" && holder.operator === "delete";
    const isChangedInPlace = holder?.type === "UpdateExpression" || isDeleted;
    return !isAssigned && !isCalled && !isChangedInPlace && !isMember(holder, member);
};
const implementation = {
    meta: {
        type: "suggestion",
        docs: { description: DESCRIPTION },
        schema: [],
        messages: {
            constantRef: "{{name}} is only ever read, so it always holds its initial value. Use the value directly. See rule no-constant-ref.",
        },
    },
    create(context) {
        return {
            CallExpression(node) {
                if (hookName(node) !== "useRef")
                    return;
                const variable = boundVariable(node, context);
                const uses = variable === undefined ? [] : usesOf(variable);
                const isConstant = uses.length > 0 && uses.every(isPlainCurrentRead);
                if (!isConstant)
                    return;
                context.report(withPlaceholders({ node, messageId: "constantRef" }, { name: identifierName(variable?.identifiers.at(0)) ?? "This ref" }));
            },
        };
    },
};
export const noConstantRefRule = defineRule({
    id: "no-constant-ref",
    title: "Use a constant, not a ref that never changes",
    description: DESCRIPTION,
    instead: "Use the initial value directly: a module constant, or useState(() => initial)[0] per instance.",
    enforcement: {
        type: "custom-oxlint",
        configuration: "error",
        implementation,
    },
});
//# sourceMappingURL=noConstantRef.rule.js.map