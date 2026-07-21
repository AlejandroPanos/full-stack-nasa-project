export const theme = {
  color: {
    content: "#a1ecfb",
  },
  padding: 20,
  responsive: {
    small: 600,
    medium: 800,
    large: 1200,
  },
  typography: {
    headerFontFamily: '"Titillium Web", "sans-serif"',
  },
};

export const resources = {
  background: {
    small: "/img/background-small.jpg",
    medium: "/img/background-medium.jpg",
    large: "/img/background-large.jpg",
  },
  pattern: "/img/glow.png",
};

// Confirmed shape from @arwes/bleeps' BleepsManagerProps
export const bleepsSettings = {
  master: { volume: 0.8 },
  common: { volume: 0.5 },
  bleeps: {
    click: { sources: [{ src: "/sound/click.mp3", type: "audio/mpeg" }] },
    typing: { sources: [{ src: "/sound/typing.mp3", type: "audio/mpeg" }], loop: true },
    deploy: { sources: [{ src: "/sound/deploy.mp3", type: "audio/mpeg" }] },
    success: { sources: [{ src: "/sound/success.mp3", type: "audio/mpeg" }], volume: 0.2 },
    abort: { sources: [{ src: "/sound/abort.mp3", type: "audio/mpeg" }] },
    warning: { sources: [{ src: "/sound/warning.mp3", type: "audio/mpeg" }] },
  },
};

export type BleepsNames = keyof typeof bleepsSettings.bleeps;
