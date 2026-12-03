import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { createTeacherHandler } from './handler.mjs';

Deno.serve(createTeacherHandler({ createClient, getConfig: (name: string) => Deno.env.get(name) }));
