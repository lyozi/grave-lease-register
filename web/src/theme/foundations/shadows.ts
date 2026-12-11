export const shadows = {
  xs: "0 1px 2px rgba(38,34,28,0.06)",
  sm: "0 1px 2px rgba(38,34,28,0.05), 0 1px 3px rgba(38,34,28,0.06)",
  base: "0 1px 3px rgba(38,34,28,0.08)",
  md: "0 4px 10px -4px rgba(38,34,28,0.14)",
  lg: "0 10px 22px -12px rgba(38,34,28,0.20)",
  xl: "0 18px 34px -18px rgba(38,34,28,0.24)",
  card: "0 1px 2px rgba(38,34,28,0.04), 0 1px 3px rgba(38,34,28,0.06)",
  lift: "0 10px 24px -14px rgba(38,34,28,0.28), 0 2px 6px rgba(38,34,28,0.06)",
  sheet: "0 -8px 30px rgba(38,34,28,0.22)",
  engraved:
    "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(38,34,28,0.07)",
  engravedRule: "0 1px 0 rgba(255,255,255,0.7)",
  outline: "0 0 0 3px rgba(43,74,85,0.65)",
};

const darkShadows: Record<keyof typeof shadows, string> = {
  xs: "0 1px 2px rgba(0,0,0,0.30)",
  sm: "0 1px 2px rgba(0,0,0,0.30), 0 1px 3px rgba(0,0,0,0.36)",
  base: "0 1px 3px rgba(0,0,0,0.42)",
  md: "0 4px 10px -4px rgba(0,0,0,0.58)",
  lg: "0 10px 22px -12px rgba(0,0,0,0.68)",
  xl: "0 18px 34px -18px rgba(0,0,0,0.74)",
  card: "inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.30), 0 1px 3px rgba(0,0,0,0.36)",
  lift: "inset 0 1px 0 rgba(255,255,255,0.07), 0 10px 24px -14px rgba(0,0,0,0.72), 0 2px 6px rgba(0,0,0,0.36)",
  sheet: "0 -8px 30px rgba(0,0,0,0.62)",
  engraved:
    "inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -1px 0 rgba(0,0,0,0.45)",
  engravedRule: "0 1px 0 rgba(255,255,255,0.05)",
  outline: "0 0 0 3px rgba(136,163,171,0.70)",
};

export const semanticShadows = Object.fromEntries(
  Object.entries(shadows).map(([name, light]) => [
    name,
    { default: light, _dark: darkShadows[name as keyof typeof shadows] },
  ])
) as Record<keyof typeof shadows, { default: string; _dark: string }>;
