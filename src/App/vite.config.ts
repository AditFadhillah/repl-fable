import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
    return {
        plugins: [react()],
        clearScreen: false,
        base: '/PokePoP/repl/',
        build: {
            outDir: '../../dist',
            rollupOptions: {
                input: resolve(__dirname, 'index.html')
            }
        }
    }
})
