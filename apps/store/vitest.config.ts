import { defineConfig } from 'vitest/config'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    define: {
        'process.env.NEXT_PUBLIC_API_URL': JSON.stringify('http://localhost:4000'),
    },
    test: {
        environment: 'jsdom',
        globals: true
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src')
        }
    }
})