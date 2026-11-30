import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import Symfony from '@symfony/reprise/vite';

// Port of the dev server (make assets/watch), published by the `assets` service (compose.yaml)
const DEV_SERVER_PORT = 5173;

export default defineConfig({
    input: {
        app: './assets/app.js',
    },
    dev: {
        sourcemap: { css: true },
    },
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: ['node_modules'],
                // No deprecation noise from the vendors (Bootstrap)
                quietDeps: true,
            },
        },
    },
    server: {
        host: true,
        port: DEV_SERVER_PORT,
        strictPort: true,
    },
    plugins: [
        Symfony({
            devServerOrigin: `http://localhost:${DEV_SERVER_PORT}`,
            stimulus: 'assets/controllers.json',
            manifestKeyPrefix: '',
            copy: [{ from: 'assets/images', to: 'images' }],
        }),
    ],
});
