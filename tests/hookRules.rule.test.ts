import youMightNotNeedAnEffect from "eslint-plugin-react-you-might-not-need-an-effect";
import { assert, describe, expect, it } from "vitest";

import type { ArchitectureRule } from "../src/core/defineRule.js";
import { effectRules } from "../src/rules/hooks/effects.rules.js";
import { noConstantRefRule } from "../src/rules/hooks/noConstantRef.rule.js";
import { noStaticMemoizationRule } from "../src/rules/hooks/noStaticMemoization.rule.js";
import { noUnneededUseCallbackRule } from "../src/rules/hooks/noUnneededUseCallback.rule.js";
import { noConstantRefCases } from "../src/rules/cases/noConstantRef.cases.js";
import { noStaticMemoizationCases } from "../src/rules/cases/noStaticMemoization.cases.js";
import { noUnneededUseCallbackCases } from "../src/rules/cases/noUnneededUseCallback.cases.js";
import { runCustomRule, runReportedOnce } from "./utils/runCustomRule.js";

runCustomRule(noStaticMemoizationRule, noStaticMemoizationCases);
runCustomRule(noUnneededUseCallbackRule, noUnneededUseCallbackCases);
runCustomRule(noConstantRefRule, noConstantRefCases);

const effectRule = (id: string): ArchitectureRule => {
  const rule = effectRules.find((candidate) => candidate.id === id);
  assert(rule !== undefined, `${id} is not wrapped`);
  return rule;
};

describe("effect rules", () => {
  it("wraps every rule the upstream plugin provides, under its upstream name", () => {
    const upstreamNames = Object.keys(youMightNotNeedAnEffect.rules ?? {}).toSorted();
    expect(effectRules.map((rule) => rule.id).toSorted()).toEqual(upstreamNames);
  });
});

// The upstream plugin has its own suite; these check that its rules run inside the architecture plugin under Oxlint.
runReportedOnce(effectRule("no-derived-state"), [{
  name: "derived state copied in an effect",
  lang: "tsx",
  code: 'import { useEffect, useState } from "react";\nconst Form = () => { const [first] = useState("Nick"); const [full, setFull] = useState(""); useEffect(() => { setFull(first + "!"); }, [first]); return <p>{full}</p>; };\n',
}], [{
  name: "derived during render",
  lang: "tsx",
  code: 'import { useState } from "react";\nconst Form = () => { const [first] = useState("Nick"); const full = first + "!"; return <p>{full}</p>; };\n',
}]);

runReportedOnce(effectRule("no-event-handler"), [{
  name: "state used as an event",
  lang: "tsx",
  code: 'import { useEffect, useState } from "react";\nconst Save = () => { const [isSaved, setIsSaved] = useState(false); useEffect(() => { if (isSaved) { refresh(); } }, [isSaved]); return <button onClick={() => setIsSaved(true)} />; };\n',
}], [{
  name: "timer synchronised with state",
  lang: "tsx",
  code: 'import { useEffect, useState } from "react";\nconst Copied = () => { const [isCopied, setIsCopied] = useState(false); useEffect(() => { const timer = setTimeout(() => setIsCopied(false), 2000); return () => clearTimeout(timer); }, [isCopied]); return <button onClick={() => setIsCopied(true)}>{String(isCopied)}</button>; };\n',
}]);

runReportedOnce(effectRule("no-initialize-state"), [{
  name: "state initialised from an effect",
  lang: "tsx",
  code: 'import { useEffect, useState } from "react";\nconst Theme = () => { const [theme, setTheme] = useState<string | null>(null); useEffect(() => { setTheme("dark"); }, []); return <p>{theme}</p>; };\n',
}], []);
