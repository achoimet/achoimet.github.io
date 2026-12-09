import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    build: {
        rollupOptions: {
            input: {
                main: page('./index.html'),
                k8sAudit: page('./services/kubernetes-reliability-audit/index.html'),
                costAudit: page('./services/cloud-cost-audit/index.html'),
                gameday: page('./services/resilience-gameday/index.html'),
            },
        },
    },
})
