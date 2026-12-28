import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

// The API stores local wall-clock times in its business timezone.
process.env.TZ = "America/Fortaleza";

export default defineConfig({
	testDir: "./e2e/tests",
	outputDir: "test-results",
	fullyParallel: false,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	workers: process.env.CI ? 2 : undefined,
	expect: { timeout: 10_000 },
	reporter: process.env.CI
		? [["list"], ["html", { open: "never" }]]
		: "list",
	use: {
		baseURL,
		locale: "pt-BR",
		timezoneId: "America/Fortaleza",
		screenshot: "only-on-failure",
		video: "retain-on-failure",
		trace: "retain-on-failure",
	},
	projects: [
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] },
		},
		{
			name: "mobile-chrome",
			use: { ...devices["Pixel 5"] },
		},
		{
			name: "mobile-safari",
			use: { ...devices["iPhone 12"] },
		},
		{
			name: "tablet",
			use: { viewport: { width: 768, height: 1024 } },
		},
	],
	webServer: {
		// next.config.mjs uses output:"standalone" — next start fails in CI.
		// Locally reuseExistingServer reuses any running dev/prod server.
		command: process.env.CI ? "node .next/standalone/server.js" : "npm run dev",
		url: baseURL,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000,
	},
});
