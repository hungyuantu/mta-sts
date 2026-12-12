import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mta-sts",
    compatibilityDate: "2026-12-12",
    domains: ["mta-sts.hytu.dev"],
  },
});
