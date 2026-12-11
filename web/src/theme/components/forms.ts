import {
  createMultiStyleConfigHelpers,
  defineStyle,
  defineStyleConfig,
} from "@chakra-ui/react";
import { controlTransition } from "../foundations/motion";

const fieldLook = {
  bg: "surface",
  color: "text",
  borderColor: "border",
  borderRadius: "md",
  ...controlTransition,
  _placeholder: { color: "textSubtle" },
  _hover: { borderColor: "borderStrong" },
  _focusVisible: {
    borderColor: "accent",
    boxShadow: "0 0 0 1px var(--chakra-colors-accent)",
  },
  _invalid: {
    borderColor: "danger",
    boxShadow: "0 0 0 1px var(--chakra-colors-danger)",
  },
  _disabled: { opacity: 0.6, cursor: "not-allowed" },
};

const inputHelpers = createMultiStyleConfigHelpers(["field", "addon", "element"]);
export const Input = inputHelpers.defineMultiStyleConfig({
  variants: {
    outline: inputHelpers.definePartsStyle({ field: fieldLook }),
  },
  defaultProps: { variant: "outline" },
});

const selectHelpers = createMultiStyleConfigHelpers(["field", "icon"]);
export const Select = selectHelpers.defineMultiStyleConfig({
  variants: {
    outline: selectHelpers.definePartsStyle({
      field: { ...fieldLook, "> option": { bg: "surface", color: "text" } },
      icon: { color: "textMuted" },
    }),
  },
  defaultProps: { variant: "outline" },
});

export const Textarea = defineStyleConfig({
  variants: { outline: defineStyle(fieldLook) },
  defaultProps: { variant: "outline" },
});

// Chakra's radio defaults to colorScheme blue; this pins it to the accent.
const radioHelpers = createMultiStyleConfigHelpers(["container", "control", "label"]);
export const Radio = radioHelpers.defineMultiStyleConfig({
  baseStyle: radioHelpers.definePartsStyle({
    control: {
      bg: "surface",
      borderColor: "borderStrong",
      ...controlTransition,
      _hover: { borderColor: "textMuted" },
      _checked: {
        bg: "accent",
        borderColor: "accent",
        color: "onAccent",
        _hover: { bg: "accentHover", borderColor: "accentHover" },
      },
      _focusVisible: { boxShadow: "outline" },
    },
    label: { color: "text" },
  }),
});

// Same reason as Radio: Chakra's checkbox defaults to colorScheme blue.
const checkboxHelpers = createMultiStyleConfigHelpers(["container", "control", "icon", "label"]);
export const Checkbox = checkboxHelpers.defineMultiStyleConfig({
  baseStyle: checkboxHelpers.definePartsStyle({
    control: {
      bg: "surface",
      borderColor: "borderStrong",
      ...controlTransition,
      _hover: { borderColor: "textMuted" },
      _checked: {
        bg: "accent",
        borderColor: "accent",
        color: "onAccent",
        _hover: { bg: "accentHover", borderColor: "accentHover" },
      },
      _focusVisible: { boxShadow: "outline" },
    },
    label: { color: "text" },
  }),
});

export const FormLabel = defineStyleConfig({
  baseStyle: {
    color: "textMuted",
    fontWeight: 600,
    fontSize: "sm",
    mb: 1.5,
  },
});
