import { defineConfig, devices } from '@playwright/test';

// Tests the web build. It runs the same screens as the phone app.
export default defineConfig({
  testDir: 'e2e',
  use: {
    baseURL: 'http://localhost:8099',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: 'npx expo export -p web && npx expo serve --port 8099',
    url: 'http://localhost:8099',
    timeout: 180_000,
    env: { CI: '1', EXPO_NO_TELEMETRY: '1' },
  },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'computer', use: { ...devices['Desktop Chrome'] } },
  ],
});
