import { defineStyle, defineStyleConfig } from "@chakra-ui/react";
import { controlTransition } from "../foundations/motion";

// A filter chip: a pill-shaped button. Copied from the Cemetery Registry.
// Consumed through `useStyleConfig("Chip")` by `components/primitives/Chip`.

const baseStyle = defineStyle({
  display: "inline-flex",
  alignItems: "center",
  gap: 1.5,
  flexShrink: 0,
  // Capped at its (wrapping) row; the primitive's label span clips instead.
  maxW: "100%",
  h: "36px",
  px: 3,
  borderWidth: "1px",
  borderRadius: "full",
  fontFamily: "body",
  fontSize: "13.5px",
  fontWeight: 600,
  lineHeight: 1,
  whiteSpace: "nowrap",
  cursor: "pointer",
  ...controlTransition,
  _focusVisible: { boxShadow: "outline", outline: "none" },
  "& svg": { boxSize: "14px", flexShrink: 0 },
});

const variants = {
  default: defineStyle({
    bg: "surface",
    borderColor: "borderStrong",
    color: "textMuted",
    _hover: { bg: "surfaceAlt", borderColor: "textMuted" },
  }),
  applied: defineStyle({
    bg: "accent",
    borderColor: "accent",
    color: "onAccent",
    _hover: { bg: "accentHover", borderColor: "accentHover" },
  }),
  ghost: defineStyle({
    bg: "transparent",
    borderColor: "transparent",
    color: "textMuted",
    _hover: { bg: "hoverWash" },
  }),
};

export const Chip = defineStyleConfig({
  baseStyle,
  variants,
  defaultProps: { variant: "default" },
});
