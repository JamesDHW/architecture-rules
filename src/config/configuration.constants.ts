/** Field names accepted at each level of architecture.config.ts. */
export const ARCHITECTURE_FIELDS = ["projects", "glossaries", "layers", "naming", "rules", "adoption"] as const;
export const ADOPTION_FIELDS = ["mode", "onTouch"] as const;
export const ON_TOUCH_FIELDS = ["default", "rules"] as const;
export const ADOPTION_MODES = ["enforce", "observe"] as const;
export const TOUCH_POLICIES = ["fix", "no-new"] as const;

/**
 * Rules whose fix reaches beyond the touched file: an import's fix can move code between layers, and a function's
 * parameters change at every call site. A touched file must not add findings under them, but may keep recorded ones.
 */
export const NO_NEW_ON_TOUCH: readonly string[] = ["allowed-imports", "max-params"];
export const PROJECTS_FIELDS = ["tsconfigs", "references"] as const;
export const LAYER_FIELDS = ["description", "files", "exclude", "naming", "dependencies", "rules", "generated", "entry", "development", "glossary"] as const;
export const GLOSSARY_FIELDS = ["description", "terms"] as const;
export const TERM_FIELDS = ["definition", "avoid", "type"] as const;
export const NAMING_FIELDS = ["case", "prefix", "suffixes", "requiredSuffix", "allowedNames"] as const;
export const DEPENDENCY_FIELDS = ["internal", "external", "assets"] as const;
export const GENERATED_FIELDS = ["reason"] as const;
export const ENTRY_FIELDS = ["reason", "files", "all", "exports"] as const;
export const RULE_SETTING_FIELDS = ["severity", "options", "reason"] as const;

export const REFERENCE_MODES = ["follow", "explicit"] as const;
export const SEVERITIES = ["off", "warn", "error"] as const;

/** Names that would collide with Object.prototype when used as record keys. */
export const RESERVED_LAYER_NAMES: readonly string[] = ["__proto__", "constructor", "prototype"];

/** Upper bounds for the unsigned integer formats used by Oxlint's schema. */
export const UNSIGNED_FORMAT_MAXIMUM: Readonly<Record<string, number>> = { uint8: 255, uint32: 4294967295 };
