import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'keep-submission-answer-keys-server-side',
      enforce: 'pre',
      transform(source,id){
        if(process.env.VITE_TEXTBOOK_SUBMISSIONS !== 'true' || !/\/src\/data\/lessons\/lesson\d+\.js$/.test(id)) return;
        const start=source.search(/^  quiz: \[/m);
        const end=source.lastIndexOf('};');
        if(start<0||end<start||!/^  quiz: \[.*\],\s*$/s.test(source.slice(start,end))) {
          throw new Error('Unsupported lesson quiz format: '+id);
        }
        return {code:source.slice(0,start)+source.slice(end),map:null};
      },
    },
    {
      name: 'validate-vercel-textbook-preview',
      apply: 'build',
      config(config, { mode }) {
        const target = process.env.VERCEL_ENV;
        const submissions = process.env.VITE_TEXTBOOK_SUBMISSIONS === 'true';
        const production = target === 'production' && !submissions;
        const preview = target === 'preview' &&
          process.env.VERCEL_GIT_COMMIT_REF === (submissions ? 'codex/textbook-submissions-preview' : 'codex/teacher-preview');
        if (!preview && !(production && process.env.TEXTBOOK_RELEASE_MANAGED_PANEL === 'true')) {
          throw new Error('Teacher Preview or explicitly enabled Production build required.');
        }
        const env = { ...loadEnv(mode, config.root ?? process.cwd(), 'VITE_'), ...process.env };
        const flag = production ? env.TEXTBOOK_RELEASE_READ_ONLY : env.VITE_TEXTBOOK_READ_ONLY;
        if (flag !== 'true') throw new Error('Read-only mode required.');
        const testRef = submissions ? env.TEXTBOOK_SUBMISSIONS_PROJECT_REF : 'pkkjjxrxboainjxejaxa';
        if (submissions && (!/^[a-z0-9]{20}$/.test(testRef ?? '') ||
          ['pkkjjxrxboainjxejaxa','zuzmxebcbpvxzkvtnewy'].includes(testRef))) {
          throw new Error('An isolated submissions Supabase project is required.');
        }
        const expectedUrl = 'https://' + testRef + '.supabase.co';
        const url = (production ? env.TEXTBOOK_RELEASE_SUPABASE_URL : env.VITE_SUPABASE_URL)?.trim();
        if (url !== expectedUrl && url !== expectedUrl + '/') {
          throw new Error('The verified informatika8-test URL is required.');
        }
        const key = (production ? env.TEXTBOOK_RELEASE_SUPABASE_PUBLIC_KEY : env.VITE_SUPABASE_ANON_KEY)?.trim() ?? '';
        if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) {
          let claims;
          try {
            const parts = key.split('.');
            if (parts.length !== 3 || !parts.every((part) => /^[A-Za-z0-9_-]+$/.test(part))) throw new Error();
            claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
          } catch {
            throw new Error('Supabase publishable or anon key required.');
          }
          if (claims?.role !== 'anon' || claims.ref !== testRef) {
            throw new Error('Only an anon key from informatika8-test is accepted.');
          }
        }
        return {
          define: {
            'import.meta.env.VITE_TEXTBOOK_SUBMISSIONS': JSON.stringify(submissions ? 'true' : 'false'),
            'import.meta.env.VITE_TEXTBOOK_READ_ONLY': JSON.stringify('true'),
            'import.meta.env.VITE_TEXTBOOK_MANAGED_PANEL': JSON.stringify(production || process.env.VITE_TEXTBOOK_MANAGED_PANEL === 'true' ? 'true' : 'false'),
            'import.meta.env.VITE_TEXTBOOK_ISOLATED_PANEL': JSON.stringify(preview ? 'true' : 'false'),
            'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(expectedUrl),
            'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(key),
          },
        };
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
