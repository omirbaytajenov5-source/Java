import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { createTeacherHandler } from '../textbook-teacher/handler.mjs';

Deno.serve(createTeacherHandler({
  createClient,
  getConfig(name: string) {
    if (name === 'TEXTBOOK_REVIEW_ONLY') return 'false';
    if (name === 'TEXTBOOK_TEACHER_MODE') return 'managed';
    if (name === 'TEXTBOOK_DISABLE_DELETION') return 'true';
    if (name === 'TEXTBOOK_MANAGED_FIXTURE_WRITES') {
      return Deno.env.get('TEXTBOOK_MANAGED_ACCESS') === 'approved' ? 'false' : 'true';
    }
    return Deno.env.get(name);
  },
}));
