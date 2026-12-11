import { semanticShadows } from "./foundations/shadows";

export const semanticTokens = {
  colors: {
    page: { default: "stone.200", _dark: "slate.900" },
    surface: { default: "stone.50", _dark: "slate.800" },
    surfaceAlt: { default: "stone.100", _dark: "slate.700" },
    surfaceMuted: { default: "stone.300", _dark: "slate.700" },
    limestone: { default: "stone.200", _dark: "slate.600" },
    // Its own pair: surfaceMuted and surfaceAlt are both slate.700 in dark mode.
    skeleton: { default: "stone.300", _dark: "slate.700" },
    skeletonPulse: { default: "stone.100", _dark: "slate.600" },

    text: { default: "stone.900", _dark: "stone.100" },
    textMuted: { default: "stone.800", _dark: "stone.400" },
    textSubtle: { default: "stone.700", _dark: "stone.500" },
    onAccent: { default: "stone.50", _dark: "slate.900" },

    border: { default: "stone.500", _dark: "stone.700" },
    borderSubtle: { default: "stone.400", _dark: "stone.800" },
    borderStrong: "stone.600",

    accent: { default: "slate.600", _dark: "slate.300" },
    accentHover: { default: "slate.700", _dark: "slate.200" },
    accentActive: { default: "slate.800", _dark: "slate.100" },
    accentSoft: { default: "slate.100", _dark: "slate.700" },
    warm: { default: "brass.500", _dark: "brass.300" },
    warmStrong: { default: "brass.600", _dark: "brass.200" },
    warmSoft: { default: "brass.100", _dark: "brass.700" },
    accentInlay: { default: "brass.500", _dark: "brass.800" },

    heroBg: { default: "slate.800", _dark: "slate.600" },
    heroText: "stone.50",
    heroLink: "brass.200",
    heroLinkHover: "brass.100",
    heroGlow: "brass.300",
    heroRake: "brass.50",

    danger: { default: "brick.500", _dark: "brick.300" },
    dangerHover: { default: "brick.600", _dark: "brick.200" },
    dangerActive: { default: "brick.700", _dark: "brick.100" },
    dangerSoft: { default: "brick.50", _dark: "brick.900" },
    dangerSoftActive: { default: "brick.100", _dark: "brick.800" },
    onDanger: { default: "stone.50", _dark: "brick.900" },
    success: { default: "moss.500", _dark: "moss.300" },
    successHover: { default: "moss.600", _dark: "moss.200" },
    // This app's lease statuses (StatusBadge).
    successSoft: { default: "moss.50", _dark: "moss.900" },
    successText: { default: "moss.700", _dark: "moss.200" },
    successBorder: { default: "moss.300", _dark: "moss.700" },
    warmText: { default: "brass.700", _dark: "brass.100" },
    dangerBorder: { default: "brick.200", _dark: "brick.700" },

    surfaceFloating: {
      default: "rgba(251,249,244,0.94)",
      _dark: "rgba(25,43,48,0.94)",
    },
    hoverWash: { default: "blackAlpha.100", _dark: "whiteAlpha.100" },
    activeWash: { default: "blackAlpha.200", _dark: "whiteAlpha.200" },
    scrim: {
      default: "rgba(251,249,244,0.80)",
      _dark: "rgba(17,30,34,0.82)",
    },
    tooltipBg: { default: "slate.800", _dark: "stone.100" },
    tooltipFg: { default: "stone.50", _dark: "slate.900" },

    mapLabelInk: "stone.900",
    mapLabelHalo: "stone.50",
  },
  shadows: semanticShadows,
};
