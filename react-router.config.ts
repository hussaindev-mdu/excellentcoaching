import type { Config } from "@react-router/dev/config";
import { prerenderPaths } from "./app/content/paths";

export default {
  ssr: false,
  basename: process.env.BASE_PATH || "/",
  prerender: prerenderPaths,
  routeDiscovery: { mode: "initial" },
} satisfies Config;
