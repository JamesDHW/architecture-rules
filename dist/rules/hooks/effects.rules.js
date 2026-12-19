import { effectStateRules } from "./effectState.rules.js";
import { REACT_EFFECT_DOCS } from "./hooks.constants.js";
import { defineEffectRule } from "./upstreamEffectRule.js";
/** Effects that relay events, report to a parent, or subscribe to a store, where a direct call or a React API fits. */
const effectFlowRules = [
    defineEffectRule({
        name: "no-event-handler",
        title: "Run event logic in the event handler",
        description: `
Do not set a flag in a handler and react to it in an effect. Code that runs
because the user did something belongs in that handler, where the cause is
visible. An effect also re-runs the logic whenever the flag is restored, for
example after a remount.

Bad: if (isSaved) router.refresh(); inside an effect watching isSaved
Good: call router.refresh() in the handler right after the save succeeds

See ${REACT_EFFECT_DOCS}#sharing-logic-between-event-handlers.
    `,
        instead: "Call the code directly from the event handler, after the action it follows.",
        suppressWhen: "The state changes from outside the component (a poll or a subscription), not from a handler it owns.",
    }),
    defineEffectRule({
        name: "no-pass-live-state-to-parent",
        title: "Lift state instead of reporting it to a parent",
        description: `
Do not call a parent's callback from an effect to tell it about this
component's state. The parent renders a step behind and two copies of the
state drift. Lift the state to the parent and pass it down, or return it from
the hook.

See ${REACT_EFFECT_DOCS}#notifying-parent-components-about-state-changes.
    `,
        instead: "Lift the state to the parent and pass it down, or return it from the hook.",
    }),
    defineEffectRule({
        name: "no-pass-data-to-parent",
        title: "Load data where it is used",
        description: `
Do not load data in a child and hand it to the parent from an effect. Data
should flow down. Load it in the parent and pass it down, or return it from
the hook.

See ${REACT_EFFECT_DOCS}#passing-data-to-the-parent.
    `,
        instead: "Load the data in the parent and pass it down, or return it from the hook.",
    }),
    defineEffectRule({
        name: "no-external-store-subscription",
        title: "Subscribe to external stores with useSyncExternalStore",
        description: `
Do not subscribe to a store outside React in an effect and copy its value into
state. useSyncExternalStore reads the current value during render, never
tears between components, and takes a separate server snapshot for hydration.

See ${REACT_EFFECT_DOCS}#subscribing-to-an-external-store.
    `,
        instead: "Read the store with useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot).",
    }),
];
/** Every rule of eslint-plugin-react-you-might-not-need-an-effect, wrapped as an architecture rule. */
export const effectRules = [...effectStateRules, ...effectFlowRules];
//# sourceMappingURL=effects.rules.js.map