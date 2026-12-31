import { defineConfig } from "@playwright/test";

const base = process.env.BASE_PATH || "/";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL: `http://127.0.0.1:4173${base}`, channel: "chrome", reducedMotion: "reduce" },
  webServer: { command: "npm run preview", url: `http://127.0.0.1:4173${base}` },
});
