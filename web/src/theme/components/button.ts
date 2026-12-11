import { defineStyle, defineStyleConfig } from "@chakra-ui/react";
import { controlTransition } from "../foundations/motion";

const baseStyle = defineStyle({
  fontFamily: "body",
  fontWeight: 600,
  letterSpacing: "0.01em",
  borderRadius: "full",
  ...controlTransition,
  _focusVisible: { boxShadow: "outline" },
});

const primary = defineStyle({
  bg: "accent",
  color: "onAccent",
  boxShadow: "inset 0 -2px 0 var(--chakra-colors-accentInlay)",
  _hover: { bg: "accentHover", _disabled: { bg: "accent" } },
  _active: { bg: "accentActive" },
  _focusVisible: {
    boxShadow:
      "inset 0 -2px 0 var(--chakra-colors-accentInlay), var(--chakra-shadows-outline)",
  },
});

const secondary = defineStyle({
  bg: "surface",
  color: "text",
  borderWidth: "1px",
  borderColor: "borderStrong",
  _hover: { bg: "surfaceAlt", borderColor: "accent", _disabled: { bg: "surface" } },
  _active: { bg: "limestone" },
});

const ghost = defineStyle({
  bg: "transparent",
  color: "text",
  _hover: { bg: "hoverWash" },
  _active: { bg: "activeWash" },
});

const ghostOnDark = defineStyle({
  bg: "transparent",
  color: "whiteAlpha.900",
  _hover: { bg: "whiteAlpha.200", color: "white" },
  _active: { bg: "whiteAlpha.300" },
});

const danger = defineStyle({
  bg: "danger",
  color: "onDanger",
  _hover: { bg: "dangerHover", _disabled: { bg: "danger" } },
  _active: { bg: "dangerActive" },
});

const dangerOutline = defineStyle({
  bg: "transparent",
  color: "danger",
  borderWidth: "1px",
  borderColor: "danger",
  _hover: { bg: "dangerSoft" },
  _active: { bg: "dangerSoftActive" },
});

const link = defineStyle({
  bg: "transparent",
  color: "accent",
  height: "auto",
  minW: "auto",
  padding: 0,
  _hover: { textDecoration: "underline", color: "accentHover" },
  _active: { color: "accentActive" },
});

export const Button = defineStyleConfig({
  baseStyle,
  variants: { primary, secondary, ghost, ghostOnDark, danger, dangerOutline, link },
  defaultProps: { variant: "secondary" },
});
