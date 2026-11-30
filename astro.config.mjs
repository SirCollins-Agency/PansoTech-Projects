// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";


// The Panso Portal — static, portable, and fast by default.
export default defineConfig({
  site: "https://pansoportal.cculture.net",
  output: "static",
  trailingSlash: "ignore",
  compressHTML: true,

  build: {
    inlineStylesheets: "auto",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});