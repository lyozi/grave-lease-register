import {
  createMultiStyleConfigHelpers,
  defineStyleConfig,
} from "@chakra-ui/react";

const menuHelpers = createMultiStyleConfigHelpers([
  "button",
  "list",
  "item",
  "groupTitle",
  "command",
  "divider",
]);

export const Menu = menuHelpers.defineMultiStyleConfig({
  baseStyle: menuHelpers.definePartsStyle({
    list: {
      bg: "surface",
      borderColor: "border",
      borderRadius: "md",
      boxShadow: "lg",
      py: 1,
    },
    item: {
      bg: "surface",
      color: "text",
      _hover: { bg: "surfaceAlt" },
      _focus: { bg: "surfaceAlt" },
    },
    divider: { borderColor: "borderSubtle" },
  }),
});

const drawerHelpers = createMultiStyleConfigHelpers([
  "overlay",
  "dialogContainer",
  "dialog",
  "header",
  "closeButton",
  "body",
  "footer",
]);

export const Drawer = drawerHelpers.defineMultiStyleConfig({
  baseStyle: drawerHelpers.definePartsStyle({
    overlay: { bg: "blackAlpha.600" },
    dialog: { bg: "surface", color: "text" },
    header: {
      fontFamily: "heading",
      fontWeight: 600,
      color: "text",
      borderBottomWidth: "1px",
      borderColor: "border",
    },
    closeButton: { color: "textMuted", borderRadius: "md" },
  }),
});

export const Tooltip = defineStyleConfig({
  baseStyle: {
    bg: "tooltipBg",
    color: "tooltipFg",
    borderRadius: "base",
    fontSize: "sm",
    fontWeight: 500,
    px: 2,
    py: 1,
    boxShadow: "md",
  },
});
