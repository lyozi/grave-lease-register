import { createMultiStyleConfigHelpers } from "@chakra-ui/react";

const helpers = createMultiStyleConfigHelpers([
  "overlay",
  "dialogContainer",
  "dialog",
  "header",
  "closeButton",
  "body",
  "footer",
]);

export const Modal = helpers.defineMultiStyleConfig({
  baseStyle: helpers.definePartsStyle({
    overlay: { bg: "blackAlpha.600", backdropFilter: "blur(2px)" },
    dialog: {
      bg: "surface",
      color: "text",
      borderRadius: "lg",
      borderWidth: "1px",
      borderColor: "border",
      boxShadow: "xl",
      mx: 4,
      maxH: { base: "88dvh", md: "85dvh" },
    },
    header: {
      fontFamily: "heading",
      fontWeight: 600,
      fontSize: { base: "2xl", md: "3xl" },
      textAlign: "center",
      color: "text",
      py: 3,
      borderBottomWidth: "1px",
      borderColor: "border",
      boxShadow: "inset 0 -2px 0 var(--chakra-colors-warmSoft)",
    },
    closeButton: {
      color: "textMuted",
      borderRadius: "md",
      _hover: { bg: "hoverWash" },
    },
    footer: {
      gap: 3,
      borderTopWidth: "1px",
      borderColor: "borderSubtle",
    },
  }),
});

export const modalProps = {
  isCentered: true,
  scrollBehavior: "inside",
  size: { base: "sm", md: "md" },
} as const;
