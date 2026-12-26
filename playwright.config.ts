import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3197";
export default defineConfig({
  webServer: {
    command: "python preview.py 3197",
    url: baseURL,
    stderr: "ignore",
  },
  use: {
    baseURL,
    channel: process.env.GITHUB_ACTIONS ? "chrome" : process.platform === "win32" ? "msedge" : undefined,
    trace: "retain-on-failure",
  },
  projects: [1440, 390, 320].map((width) => ({
    name: "width-" + width,
    use: {
      viewport: { width, height: width > 800 ? 900 : 844 },
      isMobile: width < 800,
      hasTouch: width < 800,
    },
  })),
});
