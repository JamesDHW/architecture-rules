import { expectedFinding } from "../../core/ruleCases.js";
export const noStaticMemoizationCases = [
    {
        lang: "tsx",
        valid: [
            {
                name: "memo reads a prop",
                code: "const List = ({ items }: Props) => { const sorted = useMemo(() => [...items].sort(byName), [items]); return <ul>{sorted.map(renderItem)}</ul>; };\n",
            },
            {
                name: "callback reads a state setter",
                code: "const useToggle = () => { const [isOpen, setIsOpen] = useState(false); const toggle = useCallback(() => setIsOpen((current) => !current), []); return { isOpen, toggle }; };\n",
            },
            {
                name: "callback reads its own parameter and a local",
                code: "const usePrice = (currency: string) => useCallback((pence: number) => format(pence, currency), [currency]);\n",
            },
            {
                name: "memo value passed as a non-function",
                code: "const useValue = () => useMemo(computeValue, []);\n",
            },
        ],
        invalid: [
            {
                name: "object literal in useMemo",
                code: "const useObserver = () => { const options = useMemo(() => ({ threshold: 0.5 }), []); return options; };\n",
                errors: [expectedFinding("staticMemoization", { hook: "useMemo" })],
            },
            {
                name: "callback that only reads imports and globals",
                code: 'import { format } from "./money.js";\nconst usePrice = () => useCallback((pence: number) => format(Math.round(pence)), []);\n',
                errors: [expectedFinding("staticMemoization", { hook: "useCallback" })],
            },
            {
                name: "React namespace call",
                code: "const useLimits = () => React.useMemo(() => [1, 2, 3], []);\n",
                errors: [expectedFinding("staticMemoization", { hook: "useMemo" })],
            },
        ],
    },
];
//# sourceMappingURL=noStaticMemoization.cases.js.map