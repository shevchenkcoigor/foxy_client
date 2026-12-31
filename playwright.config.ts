import { defineConfig, devices } from '@playwright/test';

const CLIENT_URL = 'http://localhost:5175';
const TOKENINFO_PORT = '9099';
// The id the fake token is issued for: the server must list it in FOXY_GOOGLE_CLIENT_IDS.
const CLIENT_ID = 'e2e-client';
const SERVER_URL = process.env.E2E_SERVER_URL ?? 'http://localhost:8090';

export default defineConfig({
    testDir: 'e2e',
    // All tests share one server and one database.
    workers: 1,
    forbidOnly: !!process.env.CI,
    use: {
        baseURL: CLIENT_URL,
        locale: 'en-US',
        trace: 'retain-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: [
        {
            command: 'node e2e/fakes/tokeninfo.ts',
            url: `http://127.0.0.1:${TOKENINFO_PORT}/health`,
            env: { PORT: TOKENINFO_PORT, CLIENT_ID },
            reuseExistingServer: false,
        },
        {
            command: 'npx vite --port 5175 --strictPort --bypass-lock',
            url: CLIENT_URL,
            // These win over ~/.config/foxy_client/.env.
            env: {
                VITE_APP_SERVER_URL: SERVER_URL,
                VITE_APP_GOOGLE_CLIENT_ID: CLIENT_ID,
                VITE_APP_GOOGLE_PAY_ENV: 'TEST',
                VITE_APP_SENTRY_DSN: '',
            },
            reuseExistingServer: false,
        },
    ],
});
