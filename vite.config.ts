import { homedir } from 'node:os';
import { join } from 'node:path';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    // One .env for all worktrees. A .env in the checkout is not read.
    const envDir = join(homedir(), '.config', 'foxy_client');
    // A release build is one with a Sentry DSN. Only it uploads source maps,
    // and the upload still needs SENTRY_AUTH_TOKEN.
    const isRelease = Boolean(loadEnv(mode, envDir).VITE_APP_SENTRY_DSN);

    return {
        plugins: [
            react(),
            isRelease &&
                sentryVitePlugin({
                    org: 'spiritecosse',
                    project: 'faithfishart-client',
                    telemetry: false, // disable telemetry
                }),
        ],

        envDir,

        define: {
            'import.meta.env.PROJECT_NAME': JSON.stringify('Faithfishart'),
        },

        server: {
            host: true,
            port: 5174,
        },

        preview: {
            historyApiFallback: true,
        },

        base: '/',

        build: {
            sourcemap: true,
        },
    };
});
