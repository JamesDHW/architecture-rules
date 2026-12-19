<!-- Generated from the rule definitions and test cases in src/rules by pnpm build. Do not edit. -->

# Rules

Each page explains one rule: why it exists, what to write instead, when a suppression is justified, known workarounds to avoid, and its test cases as examples.

| Rule | Title | Checked by | Default |
| --- | --- | --- | --- |
| [`allowed-imports`](allowed-imports.md) | Respect architectural import permissions | Lint rule | error by default |
| [`async-await`](async-await.md) | Use async/await for sequential asynchronous flow | Lint rule, built on `promise/prefer-await-to-then` | error by default, with options `[{"strict":true}]` |
| [`await-thenable`](await-thenable.md) | Only await thenable values | Lint rule, built on `typescript/await-thenable` | error by default |
| [`checked-indexed-access`](checked-indexed-access.md) | Check every indexed collection access | TypeScript compiler options `{"noUncheckedIndexedAccess":true}` |  |
| [`collection-loops`](collection-loops.md) | Use for...of as the default loop form | Lint rule | error by default |
| [`competing-configuration`](competing-configuration.md) | Keep one source of truth for checks | Configuration check, set project-wide | error by default |
| [`compiler-checking`](compiler-checking.md) | Run the configured compiler without weakening its contract | Structural check; lint comments cannot suppress it |  |
| [`constants-module`](constants-module.md) | Put semantic constants in a constants module | Lint rule | error by default |
| [`control-flow-braces`](control-flow-braces.md) | Use braces except for single-line terminal guards | Lint rule | error by default |
| [`css-module-ownership`](css-module-ownership.md) | Import a CSS module only from its own component | Lint rule | error by default |
| [`destructured-props`](destructured-props.md) | Destructure component props in the parameter list | Lint rule | error by default |
| [`direct-boolean-conditions`](direct-boolean-conditions.md) | Use strict booleans directly | Lint rule, built on `typescript/no-unnecessary-boolean-literal-compare` | error by default, with options `[{"allowComparingNullableBooleansToTrue":true,"allowComparingNullableBooleansToFalse":true}]` |
| [`domain-owned-dispatch`](domain-owned-dispatch.md) | Dispatch domain actions through their owning reducer | Lint rule | error by default |
| [`duplicate-exports`](duplicate-exports.md) | Export each value once | Dead-code check | error by default |
| [`eqeqeq`](eqeqeq.md) | Use explicit equality | Lint rule, built on `eslint/eqeqeq` | error by default |
| [`exact-optional-property-types`](exact-optional-property-types.md) | Distinguish omitted properties from explicit undefined | TypeScript compiler options `{"exactOptionalPropertyTypes":true}` |  |
| [`exhaustive-deps`](exhaustive-deps.md) | Declare exhaustive effect dependencies | Lint rule, built on `react/exhaustive-deps` | error by default |
| [`exhaustive-literal-lists`](exhaustive-literal-lists.md) | List every member when a literal list satisfies a union | Program check, with type information | error by default |
| [`exhaustive-value-mappings`](exhaustive-value-mappings.md) | Use records for values and switches for behavior | Advisory; nothing checks it automatically |  |
| [`explicit-conditional-effects`](explicit-conditional-effects.md) | Use statements for conditional effects | Lint rule, built on `eslint/no-unused-expressions` | error by default, with options `[{"allowShortCircuit":false,"allowTernary":false,"allowTaggedTemplates":true,"enforceForJSX":true,"ignoreDirectives":true}]` |
| [`explicit-conditions`](explicit-conditions.md) | Use explicit conditions for non-boolean values | Lint rule, built on `typescript/strict-boolean-expressions` | error by default, with options `[{"allowString":false,"allowNumber":false,"allowNullableObject":false}]` |
| [`explicit-exported-return-types`](explicit-exported-return-types.md) | Type exported functions at their boundaries | Lint rule, built on `typescript/explicit-module-boundary-types` | error by default, with options `[{"allowTypedFunctionExpressions":true}]` |
| [`explicit-jsx-props`](explicit-jsx-props.md) | Pass JSX props explicitly | Lint rule, built on `react/jsx-props-no-spreading` | error by default, with options `[{"html":"ignore","custom":"enforce"}]` |
| [`file-classification`](file-classification.md) | Assign each source file exactly one layer | Structural check; lint comments cannot suppress it |  |
| [`file-inventory`](file-inventory.md) | Account for compiler-selected source files | Structural check; lint comments cannot suppress it |  |
| [`file-naming`](file-naming.md) | Name files after one primary concept | Lint rule | error by default |
| [`force-consistent-casing-in-file-names`](force-consistent-casing-in-file-names.md) | Match import paths to on-disk file casing | TypeScript compiler options `{"forceConsistentCasingInFileNames":true}` |  |
| [`generic-name-denylist`](generic-name-denylist.md) | Use complete, domain-specific names | Lint rule, built on `eslint/id-denylist` | error by default, with options `["data","item","obj","arr","tmp"]` |
| [`glossary-aliases`](glossary-aliases.md) | Name things with the glossary's words | Glossary check, in layers that follow a glossary | error by default |
| [`glossary-types`](glossary-types.md) | Give each glossary term one type | Glossary check, in layers that follow a glossary | error by default |
| [`grouped-logical-operators`](grouped-logical-operators.md) | Expose mixed logical operator precedence | Lint rule | error by default |
| [`guard-clauses`](guard-clauses.md) | Use guard clauses for terminal cases | Lint rule, built on `eslint/no-else-return` | off by default, with options `[{"allowElseIf":false}]` |
| [`jsx-key`](jsx-key.md) | Use stable list keys | Lint rule, built on `react/jsx-key` | error by default |
| [`max-directory-files`](max-directory-files.md) | Limit directories to 30 source files | Program check, with type information | error by default, with options `[{"max":30}]` |
| [`max-directory-files-warn`](max-directory-files-warn.md) | Warn when a directory holds more than 15 source files | Program check, with type information | warn by default, with options `[{"max":15}]` |
| [`max-file-lines`](max-file-lines.md) | Limit source files to 200 lines | Lint rule, built on `eslint/max-lines` | error by default, with options `[{"max":200,"skipBlankLines":true,"skipComments":true}]` |
| [`max-file-lines-warn`](max-file-lines-warn.md) | Warn when a source file exceeds 150 lines | Lint rule | warn by default, with options `[{"max":150,"skipBlankLines":true,"skipComments":true}]` |
| [`max-function-lines`](max-function-lines.md) | Limit functions to 80 lines | Lint rule, built on `eslint/max-lines-per-function` | error by default, with options `[{"max":80,"skipBlankLines":true,"skipComments":true,"IIFEs":false}]` |
| [`max-function-lines-warn`](max-function-lines-warn.md) | Warn when a function is longer than 40 lines | Lint rule | warn by default, with options `[{"max":40,"skipBlankLines":true,"skipComments":true}]` |
| [`max-params`](max-params.md) | Take at most two positional parameters | Lint rule, built on `eslint/max-params` | error by default, with options `[{"max":2}]` |
| [`min-file-substance`](min-file-substance.md) | Merge tiny files into their only importer | Program check, with type information | warn by default, with options `[{"maxStatements":3,"maxLines":10,"ignore":["**/*.constants.ts","**/*.state.ts"]}]` |
| [`module-scope-components`](module-scope-components.md) | Declare components and hooks at module scope | Lint rule, built on `react/no-unstable-nested-components` | error by default |
| [`named-divisibility`](named-divisibility.md) | Name divisibility checks | Lint rule | error by default |
| [`named-exports`](named-exports.md) | Prefer named exports | Lint rule, built on `import/no-default-export` | error by default |
| [`named-jsx-handlers`](named-jsx-handlers.md) | Name every non-pass-through React handler | Lint rule | error by default |
| [`named-predicates`](named-predicates.md) | Name your predicates | Lint rule | error by default |
| [`neutral-collection-results`](neutral-collection-results.md) | Use collection operations' neutral empty behavior | Lint rule, built on `unicorn/no-useless-length-check` | error by default |
| [`no-adjust-state-on-prop-change`](no-adjust-state-on-prop-change.md) | Do not adjust state in an effect when a value changes | Lint rule | error by default |
| [`no-array-mutation`](no-array-mutation.md) | Build new arrays instead of changing them in place | Lint rule | error by default |
| [`no-await-in-loop`](no-await-in-loop.md) | Do not await inside a loop | Lint rule, built on `eslint/no-await-in-loop` | error by default |
| [`no-binding-alias`](no-binding-alias.md) | Do not rename values through aliases | Lint rule | error by default |
| [`no-boolean-cast`](no-boolean-cast.md) | Do not cast into a boolean | Lint rule, built on `eslint/no-implicit-coercion` | error by default, with options `[{"boolean":true,"number":false,"string":false}]` |
| [`no-boolean-if-else`](no-boolean-if-else.md) | Pass booleans directly instead of branching | Lint rule | error by default |
| [`no-captured-mutation`](no-captured-mutation.md) | Keep long-lived state in *.state.ts modules | Lint rule | error by default |
| [`no-chain-state-updates`](no-chain-state-updates.md) | Do not chain state updates through effects | Lint rule | error by default |
| [`no-collapsible-if`](no-collapsible-if.md) | Do not nest a sole if inside another if | Lint rule | error by default |
| [`no-constant-ref`](no-constant-ref.md) | Use a constant, not a ref that never changes | Lint rule | error by default |
| [`no-cycle`](no-cycle.md) | Forbid circular dependencies | Lint rule, built on `import/no-cycle` | error by default |
| [`no-deep-relative-imports`](no-deep-relative-imports.md) | Warn on deeply ascending relative imports | Lint rule | warn by default |
| [`no-derived-state`](no-derived-state.md) | Compute derived values during render | Lint rule | error by default |
| [`no-discarded-errors`](no-discarded-errors.md) | Do not turn errors into empty values | Program check, with type information | error by default |
| [`no-duplicate-switch-cases`](no-duplicate-switch-cases.md) | Do not repeat switch case values | Lint rule, built on `eslint/no-duplicate-case` | error by default |
| [`no-else`](no-else.md) | Do not use else | Lint rule | error by default |
| [`no-embedded-code`](no-embedded-code.md) | Keep code and markup out of strings | Lint rule | error by default |
| [`no-empty-branches`](no-empty-branches.md) | Remove empty conditional branches | Lint rule | error by default |
| [`no-enums`](no-enums.md) | Use literal unions instead of enums | Lint rule | error by default |
| [`no-event-handler`](no-event-handler.md) | Run event logic in the event handler | Lint rule | error by default |
| [`no-explicit-any`](no-explicit-any.md) | Isolate unchecked type escapes at boundaries | Lint rule, built on `typescript/no-explicit-any` | error by default |
| [`no-external-store-subscription`](no-external-store-subscription.md) | Subscribe to external stores with useSyncExternalStore | Lint rule | error by default |
| [`no-fallthrough-cases-in-switch`](no-fallthrough-cases-in-switch.md) | Do not fall through switch cases | TypeScript compiler options `{"noFallthroughCasesInSwitch":true}` |  |
| [`no-finally`](no-finally.md) | Sequence normalized operations and cleanup without finally | Lint rule | error by default |
| [`no-floating-promises`](no-floating-promises.md) | Do not ignore promises | Lint rule, built on `typescript/no-floating-promises` | error by default |
| [`no-for-each`](no-for-each.md) | Do not use forEach | Lint rule, built on `unicorn/no-array-for-each` | error by default |
| [`no-implicit-override`](no-implicit-override.md) | Mark override methods explicitly | TypeScript compiler options `{"noImplicitOverride":true}` |  |
| [`no-implicit-returns`](no-implicit-returns.md) | Require every code path to return | TypeScript compiler options `{"noImplicitReturns":true}` |  |
| [`no-initialize-state`](no-initialize-state.md) | Initialise state where it is declared | Lint rule | error by default |
| [`no-let`](no-let.md) | Declare every binding with const | Lint rule | error by default |
| [`no-loop-jumps`](no-loop-jumps.md) | Replace loop jumps with selection or focused operations | Lint rule | error by default |
| [`no-misused-promises`](no-misused-promises.md) | Do not misuse promises in conditionals or listeners | Lint rule, built on `typescript/no-misused-promises` | error by default, with options `[{"checksVoidReturn":{"attributes":false}}]` |
| [`no-non-null-assertion`](no-non-null-assertion.md) | Do not use non-null assertions | Lint rule, built on `typescript/no-non-null-assertion` | error by default |
| [`no-param-reassign`](no-param-reassign.md) | Do not mutate inputs | Lint rule, built on `eslint/no-param-reassign` | error by default, with options `[{"props":true}]` |
| [`no-pass-data-to-parent`](no-pass-data-to-parent.md) | Load data where it is used | Lint rule | error by default |
| [`no-pass-live-state-to-parent`](no-pass-live-state-to-parent.md) | Lift state instead of reporting it to a parent | Lint rule | error by default |
| [`no-raw-exceptions`](no-raw-exceptions.md) | Confine raw exceptions to explicit adapters | Lint rule | error by default |
| [`no-render-ref-access`](no-render-ref-access.md) | Read and write refs only outside render | Lint rule, built on `react/refs` | error by default |
| [`no-reset-all-state-on-prop-change`](no-reset-all-state-on-prop-change.md) | Reset a component's state with a key | Lint rule | error by default |
| [`no-set-state-in-render`](no-set-state-in-render.md) | Do not set state unconditionally during render | Lint rule, built on `react/set-state-in-render` | error by default |
| [`no-shadow`](no-shadow.md) | Do not hide a name from an enclosing scope | Lint rule, built on `eslint/no-shadow` | error by default |
| [`no-static-memoization`](no-static-memoization.md) | Declare static values at module scope, not in useMemo or useCallback | Lint rule | error by default |
| [`no-ts-comments`](no-ts-comments.md) | Do not use @ts-ignore or @ts-expect-error | Lint rule, built on `typescript/ban-ts-comment` | error by default, with options `[{"ts-expect-error":true,"ts-ignore":true,"ts-nocheck":true}]` |
| [`no-type-assertions`](no-type-assertions.md) | Do not use unchecked type assertions | Lint rule | error by default |
| [`no-unneeded-ternary`](no-unneeded-ternary.md) | Do not use a ternary as a boolean detour | Lint rule, built on `eslint/no-unneeded-ternary` | error by default |
| [`no-unneeded-use-callback`](no-unneeded-use-callback.md) | Use useCallback only where a function's identity is compared | Lint rule | error by default |
| [`no-unreachable-statements`](no-unreachable-statements.md) | Remove unreachable statements after terminal exits | Lint rule, built on `eslint/no-unreachable` | error by default |
| [`no-unsafe-argument`](no-unsafe-argument.md) | Do not pass unsafe types as arguments | Lint rule, built on `typescript/no-unsafe-argument` | error by default |
| [`no-unsafe-assignment`](no-unsafe-assignment.md) | Do not assign unsafe types | Lint rule, built on `typescript/no-unsafe-assignment` | error by default |
| [`no-unsafe-call`](no-unsafe-call.md) | Do not call unsafe types | Lint rule, built on `typescript/no-unsafe-call` | error by default |
| [`no-unsafe-member-access`](no-unsafe-member-access.md) | Do not access members of unsafe types | Lint rule, built on `typescript/no-unsafe-member-access` | error by default |
| [`no-unsafe-return`](no-unsafe-return.md) | Do not return unsafe types | Lint rule, built on `typescript/no-unsafe-return` | error by default |
| [`no-unsafe-type-assertion`](no-unsafe-type-assertion.md) | Do not use narrowing type assertions | Lint rule, built on `typescript/no-unsafe-type-assertion` | off by default |
| [`no-useless-assignment`](no-useless-assignment.md) | Do not keep a result for later through a detour | Lint rule, built on `eslint/no-useless-assignment` | error by default |
| [`no-var`](no-var.md) | Do not use var | Lint rule, built on `eslint/no-var` | error by default |
| [`no-void-use-memo`](no-void-use-memo.md) | Use the value useMemo returns | Lint rule, built on `react/void-use-memo` | error by default |
| [`nullish-defaults`](nullish-defaults.md) | Use nullish coalescing for missing-value defaults | Lint rule, built on `typescript/prefer-nullish-coalescing` | error by default |
| [`one-path-one-result`](one-path-one-result.md) | Combine adjacent guards with the same terminal outcome | Lint rule | warn by default |
| [`prefer-arrow-callback`](prefer-arrow-callback.md) | Prefer arrow functions for callbacks | Lint rule, built on `eslint/prefer-arrow-callback` | error by default |
| [`prefer-arrow-functions`](prefer-arrow-functions.md) | Prefer arrow functions | Lint rule, built on `eslint/func-style` | error by default, with options `["expression"]` |
| [`prefer-at`](prefer-at.md) | Check every indexed collection access | Lint rule, built on `unicorn/prefer-at` | error by default |
| [`prefer-const`](prefer-const.md) | Keep values immutable | Lint rule, built on `eslint/prefer-const` | error by default |
| [`prefer-logical-over-ternary`](prefer-logical-over-ternary.md) | Reveal logic operators | Lint rule, built on `unicorn/prefer-logical-operator-over-ternary` | error by default |
| [`prefer-single-boolean-return`](prefer-single-boolean-return.md) | Return a boolean expression instead of a true/false tail | Lint rule | error by default |
| [`prefer-switch`](prefer-switch.md) | Prefer switch over repeated equality ifs | Lint rule | error by default |
| [`preserve-cleanup-failures`](preserve-cleanup-failures.md) | Preserve operation and cleanup failures together | Advisory; nothing checks it automatically |  |
| [`production-reachability`](production-reachability.md) | Ship only code production uses | Dead-code check | error by default |
| [`project-membership`](project-membership.md) | Govern all local TypeScript program sources | Structural check; lint comments cannot suppress it |  |
| [`pure-conditions`](pure-conditions.md) | Keep conditions free of explicit effects | Lint rule | error by default |
| [`readonly-type-properties`](readonly-type-properties.md) | Declare data as recursively readonly | Lint rule | error by default |
| [`reasoned-suppressions`](reasoned-suppressions.md) | Keep exceptions narrow and explained | Structural check; lint comments cannot suppress it |  |
| [`reduce-simple-folds`](reduce-simple-folds.md) | Use reduce only for simple folds | Lint rule, built on `unicorn/no-array-reduce` | error by default, with options `[{"allowSimpleOperations":true}]` |
| [`rules-of-hooks`](rules-of-hooks.md) | Follow the Rules of Hooks | Lint rule, built on `react/rules-of-hooks` | error by default |
| [`scoped-case-declarations`](scoped-case-declarations.md) | Scope lexical declarations within switch cases | Lint rule, built on `eslint/no-case-declarations` | error by default |
| [`simple-ternaries`](simple-ternaries.md) | Keep ternaries simple and side-effect-free | Lint rule | error by default |
| [`strict-typescript`](strict-typescript.md) | Use TypeScript strict mode | TypeScript compiler options `{"strict":true}` |  |
| [`subject-first-comparisons`](subject-first-comparisons.md) | Put the comparison subject before the literal | Lint rule, built on `eslint/yoda` | error by default, with options `["never",{"exceptRange":true}]` |
| [`switch-exhaustiveness`](switch-exhaustiveness.md) | Handle discriminated unions exhaustively | Lint rule, built on `typescript/switch-exhaustiveness-check` | error by default, with options `[{"considerDefaultExhaustiveForUnions":false,"allowDefaultCaseForExhaustiveSwitch":true}]` |
| [`terminal-switch-cases`](terminal-switch-cases.md) | Return from switch cases in a focused operation | Lint rule | error by default |
| [`type-aliases`](type-aliases.md) | Use type aliases for object shapes | Lint rule, built on `typescript/consistent-type-definitions` | error by default, with options `["type"]` |
| [`typescript-version`](typescript-version.md) | Use the TypeScript version the checker uses | Configuration check, set project-wide | error by default |
| [`unlisted-binaries`](unlisted-binaries.md) | Declare every command the scripts run | Dead-code check, set project-wide | error by default |
| [`unlisted-dependencies`](unlisted-dependencies.md) | Declare every package that is used | Dead-code check, set project-wide | error by default |
| [`unmatched-patterns`](unmatched-patterns.md) | Select files with patterns that match | Configuration check, set project-wide | error by default |
| [`unnecessary-conditions`](unnecessary-conditions.md) | Remove type-proven unnecessary conditions | Lint rule, built on `typescript/no-unnecessary-condition` | error by default, with options `[{"checkTypePredicates":true,"allowConstantLoopConditions":"never"}]` |
| [`unresolved-imports`](unresolved-imports.md) | Resolve every import the same way everywhere | Dead-code check | error by default |
| [`unused-dependencies`](unused-dependencies.md) | Declare only packages that are used | Dead-code check, set project-wide | error by default |
| [`unused-exports`](unused-exports.md) | Export only what is imported | Dead-code check | error by default |
| [`unused-files`](unused-files.md) | Delete files nothing uses | Dead-code check | error by default |
| [`unused-permissions`](unused-permissions.md) | Grant only the dependencies a layer uses | Configuration check, set project-wide | error by default |
| [`unused-terms`](unused-terms.md) | Define only the terms the code uses | Configuration check, set project-wide | error by default |
| [`unused-types`](unused-types.md) | Export only types that are imported | Dead-code check | error by default |
| [`valid-use-memo`](valid-use-memo.md) | Call useMemo with a plain callback and dependency list | Lint rule, built on `react/use-memo` | error by default |
