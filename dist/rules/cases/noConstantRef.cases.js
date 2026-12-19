import { expectedFinding } from "../../core/ruleCases.js";
export const noConstantRefCases = [
    {
        lang: "tsx",
        valid: [
            {
                name: "attached to an element",
                code: "const Field = () => { const inputRef = useRef<HTMLInputElement | null>(null); return <input ref={inputRef} />; };\n",
            },
            {
                name: "written in a handler",
                code: "const useRuns = () => { const runRef = useRef(0); const start = () => { runRef.current += 1; }; return start; };\n",
            },
            {
                name: "assigned in an effect",
                code: "const useTimer = () => { const timer = useRef<number | null>(null); useEffect(() => { timer.current = window.setTimeout(tick, 10); }, []); };\n",
            },
            {
                name: "mutated through current",
                code: "const useLog = () => { const entries = useRef<string[]>([]); const add = (entry: string) => entries.current.push(entry); return add; };\n",
            },
            {
                name: "passed to a function",
                code: "const Camera = () => { const cameraRef = useRef(null); useEffect(() => { void scan(cameraRef); }, []); return null; };\n",
            },
            {
                name: "returned from a hook",
                code: "const useReveal = () => { const ref = useRef(null); return { ref }; };\n",
            },
        ],
        invalid: [
            {
                name: "only ever read",
                code: "const useObserver = (element: Element) => { const options = useRef({ threshold: 0.5 }); useEffect(() => observe(element, options.current), [element]); };\n",
                errors: [expectedFinding("constantRef", { name: "options" })],
            },
        ],
    },
];
//# sourceMappingURL=noConstantRef.cases.js.map