import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'validate-vercel-textbook-preview',
      apply: 'build',
      configResolved(config) {
        if (process.env.VERCEL_ENV !== 'preview' || process.env.VERCEL_GIT_COMMIT_REF !== 'codex/textbook-preview') throw new Error('Dedicated Vercel Preview required.');
        const env = { ...loadEnv(config.mode, config.root, 'VITE_'), ...process.env };
        if (env.VITE_TEXTBOOK_READ_ONLY !== 'true') throw new Error('Read-only Preview settings required.');

        const testRef = 'pkkjjxrxboainjxejaxa';
        const expectedUrl = 'https://' + testRef + '.supabase.co';
        if (env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '') !== expectedUrl) {
          throw new Error('Textbook Preview requires the verified informatika8-test URL.');
        }
        const key = env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';
        if (key.startsWith('sb_publishable_') && key.length > 'sb_publishable_'.length) return;

        let claims;
        try {
          claims = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString());
        } catch {
          throw new Error('Textbook Preview requires a Supabase public browser key.');
        }
        if (claims.role !== 'anon' || claims.ref !== testRef) {
          throw new Error('Textbook Preview requires an anon key from informatika8-test.');
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  }
});
