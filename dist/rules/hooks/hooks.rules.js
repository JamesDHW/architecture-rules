import { effectRules } from "./effects.rules.js";
import { noConstantRefRule } from "./noConstantRef.rule.js";
import { noStaticMemoizationRule } from "./noStaticMemoization.rule.js";
import { noUnneededUseCallbackRule } from "./noUnneededUseCallback.rule.js";
import { reactCompilerRules } from "./reactCompiler.rules.js";
/** Rules against hooks that are not needed: effects that do render's or a handler's job, and memoisation or refs that change nothing. */
export const hookRules = [
    ...effectRules,
    ...reactCompilerRules,
    noStaticMemoizationRule,
    noUnneededUseCallbackRule,
    noConstantRefRule,
];
//# sourceMappingURL=hooks.rules.js.map