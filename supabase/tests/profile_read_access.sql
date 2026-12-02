-- Run with psql -v ON_ERROR_STOP=1 -f supabase/tests/profile_read_access.sql.
-- Evaluate the installed predicate with injected caller identity and staff verdict.
-- This avoids requiring access to managed authentication tables in the test runner.
BEGIN;
DO $test$
DECLARE
  predicate text;
  allowed boolean;
  owner_id uuid := '11111111-1111-4111-8111-111111111111';
  other_id uuid := '22222222-2222-4222-8222-222222222222';
BEGIN
  SELECT qual INTO STRICT predicate FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profiles'
    AND cmd = 'SELECT' AND policyname = 'Authenticated can read profiles';

  IF (SELECT count(*) FROM pg_policies WHERE schemaname = 'public'
      AND tablename = 'profiles' AND cmd IN ('SELECT', 'ALL')) <> 1 THEN
    RAISE EXCEPTION 'Unexpected overlapping profile read policy';
  END IF;

  predicate := replace(predicate, '( SELECT auth.uid() AS uid)', '$2::uuid');
  predicate := replace(predicate, 'is_editorial_staff($2::uuid)', '$3::boolean');
  EXECUTE format('SELECT coalesce((%s), false) FROM (SELECT $1::uuid AS id) profile', predicate)
    INTO allowed USING owner_id, owner_id, false;
  IF allowed IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Profile owner must retain read access';
  END IF;

  EXECUTE format('SELECT coalesce((%s), false) FROM (SELECT $1::uuid AS id) profile', predicate)
    INTO allowed USING other_id, owner_id, false;
  IF allowed IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Unrelated contributor must not read another profile';
  END IF;

  EXECUTE format('SELECT coalesce((%s), false) FROM (SELECT $1::uuid AS id) profile', predicate)
    INTO allowed USING owner_id, null::uuid, false;
  IF allowed IS DISTINCT FROM false THEN
    RAISE EXCEPTION 'Signed-out visitor must not read a profile';
  END IF;

  EXECUTE format('SELECT coalesce((%s), false) FROM (SELECT $1::uuid AS id) profile', predicate)
    INTO allowed USING other_id, owner_id, true;
  IF allowed IS DISTINCT FROM true THEN
    RAISE EXCEPTION 'Verified editorial staff must retain profile read access';
  END IF;
END;
$test$;
ROLLBACK;