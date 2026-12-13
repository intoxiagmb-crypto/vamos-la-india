import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", workers: 1, timeout: 60000,
  use: { baseURL: process.env.SEO_TEST_BASE_URL || "http://127.0.0.1:3100", ...devices["iPhone 13"], defaultBrowserType: "chromium",
    launchOptions: { executablePath: process.env.CHROME_PATH || (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : undefined) } },
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
});
