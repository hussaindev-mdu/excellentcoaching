import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  define: {
    "import.meta.env.SITE_URL": JSON.stringify((process.env.SITE_URL || "https://www.execellentcoaching.com").replace(/\/$/, "")),
  },
  plugins: [tailwindcss(), reactRouter()],
});
