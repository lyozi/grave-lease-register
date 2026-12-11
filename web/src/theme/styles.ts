export const styles = {
  global: {
    "html, body, #root": {
      bg: "page",
      color: "text",
    },
    body: {
      fontFamily: "body",
      lineHeight: "tall",
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
    },
    "::selection": {
      background: "warmSoft",
      color: "text",
    },
    "*::-webkit-scrollbar": {
      width: "10px",
      height: "10px",
    },
    "*::-webkit-scrollbar-thumb": {
      background: "borderStrong",
      borderRadius: "full",
      border: "2px solid transparent",
      backgroundClip: "content-box",
    },
    "*::-webkit-scrollbar-thumb:hover": {
      background: "textSubtle",
      backgroundClip: "content-box",
    },
  },
};
