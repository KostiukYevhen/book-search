export const theme = {
  colors: {
    header: "#F2F2F2",
    input: {
      background: "#E3E3E3",
      text: "#000",
      placeholder: "#7E7E7E",
    },
    dropdown: {
      background: "#E3E3E3",
      skeleton: "#C4C4C4",
      skeletonHighlight: "#D4D4D4",
    },
    text: {
      primary: "#000",
      secondary: "#7E7E7E",
    },
  },
  borderRadius: {
    sm: "2px",
  },
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontSize: {
    base: "14px",
  },
  lineHeight: {
    base: "130%",
  },
  spacing: {
    xs: "6px",
    sm: "9px",
    md: "15px",
    lg: "18px",
  },
  sizes: {
    input: {
      width: "238px",
    },
    dropdown: {
      width: "434px",
      maxHeight: "320px",
    },
    cover: {
      width: "50px",
      height: "72px",
    },
  },
  shadows: {
    dropdown: "0 4px 16px rgba(0, 0, 0, 0.15)",
    card: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
} as const;

export type Theme = typeof theme;
