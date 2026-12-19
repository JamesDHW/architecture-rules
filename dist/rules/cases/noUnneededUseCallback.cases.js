import { expectedFinding } from "../../core/ruleCases.js";
export const noUnneededUseCallbackCases = [
    {
        lang: "tsx",
        valid: [
            {
                name: "listed in an effect's dependencies",
                code: "const useKeys = (status: string) => { const handleNext = useCallback(() => advance(status), [status]); useEffect(() => listen(handleNext), [handleNext]); };\n",
            },
            {
                name: "passed to a component",
                code: "const Form = () => { const handleSave = useCallback(() => save(draft), [draft]); return <SaveButton onPress={handleSave} />; };\n",
            },
            {
                name: "returned from a hook",
                code: "const useClose = () => { const handleClose = useCallback(() => close(id), [id]); return { handleClose }; };\n",
            },
            {
                name: "passed straight to another hook",
                code: "const useLocked = () => { useFocusEffect(useCallback(() => lock(), [])); };\n",
            },
            {
                name: "passed to a function",
                code: "const useTimer = () => { const tick = useCallback(() => advance(step), [step]); schedule(tick); };\n",
            },
            {
                name: "never used",
                code: "const useNothing = () => { const unused = useCallback(() => advance(step), [step]); };\n",
            },
        ],
        invalid: [
            {
                name: "only passed to DOM elements",
                code: "const Toggle = () => { const handleClick = useCallback(() => setOpen(true), []); return <button onClick={handleClick}>Open</button>; };\n",
                errors: [expectedFinding("unneededUseCallback", { name: "handleClick" })],
            },
            {
                name: "only called",
                code: "const useSave = () => { const save = useCallback(() => post(draft), [draft]); const handleSave = () => { save(); }; return handleSave; };\n",
                errors: [expectedFinding("unneededUseCallback", { name: "save" })],
            },
        ],
    },
];
//# sourceMappingURL=noUnneededUseCallback.cases.js.map