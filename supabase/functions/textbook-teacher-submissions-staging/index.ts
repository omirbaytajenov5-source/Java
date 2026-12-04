import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { createTeacherHandler } from '../textbook-teacher/handler.mjs';

Deno.serve(createTeacherHandler({
  createClient,
  getConfig(name: string) {
    if (name === 'TEXTBOOK_ACCOUNT_STAGING' || name === 'TEXTBOOK_DISABLE_DELETION') return 'true';
    if (name === 'TEXTBOOK_TEACHER_MODE') return 'managed';
    if (name === 'TEXTBOOK_MANAGED_TEACHER_AUTH_ID') return Deno.env.get('TEXTBOOK_SUBMISSIONS_ADMIN_AUTH_ID');
    return Deno.env.get(name);
  },
}));
