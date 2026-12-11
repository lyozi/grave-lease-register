// The only place motion numbers live. Arrays and seconds-ready numbers feed
// framer-motion; `cubicBezier` and the theme's `transition` tokens feed style props.

type Bezier = readonly [number, number, number, number];

export const easing = {
  decelerate: [0, 0, 0.2, 1], // Chakra "ease-out"
  accelerate: [0.4, 0, 1, 1], // Chakra "ease-in"
  standard: [0.4, 0, 0.2, 1], // Chakra "ease-in-out"
  reveal: [0.25, 1, 0.5, 1],
} as const satisfies Record<string, Bezier>;

// Milliseconds.
export const duration = {
  hover: 150,
  lift: 160,
  sheetIn: 200,
  sheetOut: 100,
  routeOut: 100,
  routeIn: 200,
  arrive: 250,
  reveal: 450,
  countUp: 900,
  pulse: 800,
  dots: 900,
  reducedFade: 120,
  reducedRouteOut: 30,
  reducedPulse: 1600,
} as const;

export const cubicBezier = (curve: Bezier): string => `cubic-bezier(${curve.join(", ")})`;

// framer-motion takes seconds.
export const seconds = (ms: number): number => ms / 1000;

const mapValues = <K extends string, V, R>(record: Record<K, V>, fn: (v: V) => R) =>
  Object.fromEntries(Object.entries(record).map(([k, v]) => [k, fn(v as V)])) as Record<K, R>;

// The same numbers as CSS strings, for style props.
export const css = {
  easing: mapValues(easing, cubicBezier),
  duration: mapValues(duration, (ms) => `${ms}ms`),
};

// Deep-merged by extendTheme, so Chakra's own easings and duration scale stay.
export const transition = {
  easing: { reveal: css.easing.reveal },
};

// Buttons and form fields. Not "common": that includes box-shadow, which would
// animate the focus ring instead of letting it arrive at 0 ms.
export const controlTransition = {
  transitionProperty: "colors",
  transitionDuration: "fast",
  transitionTimingFunction: "ease-out",
} as const;
