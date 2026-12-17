import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

// The nav bar's navy as a Chakra color palette, so any component can use it
// with colorPalette="brand". Each token has a light and a dark mode value.
const config = defineConfig({
  theme: {
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: { _light: "#2b3a7a", _dark: "#4a5cb0" } },
          contrast: { value: "white" },
          fg: { value: { _light: "#2b3a7a", _dark: "#b3bff0" } },
          subtle: { value: { _light: "#f1f3fb", _dark: "#151a33" } },
          muted: { value: { _light: "#e2e6f6", _dark: "#1e2547" } },
          emphasized: { value: { _light: "#cbd2ee", _dark: "#2c3665" } },
          border: { value: { _light: "#cbd2ee", _dark: "#2c3665" } },
          focusRing: { value: { _light: "#4a5cb0", _dark: "#7c8cdb" } },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
