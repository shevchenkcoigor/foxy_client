import { homedir } from 'node:os';
import { join } from 'node:path';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        sentryVitePlugin({
            org: 'spiritecosse',
            project: 'faithfishart-client',
            telemetry: false, // disable telemetry
        }),
    ],

    // One .env for all worktrees. A .env in the checkout is not read.
    envDir: join(homedir(), '.config', 'foxy_client'),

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
});
