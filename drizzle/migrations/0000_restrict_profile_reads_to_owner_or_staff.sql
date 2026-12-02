ALTER POLICY "Authenticated can read profiles"
ON public.profiles
TO authenticated
USING (
  id = (select auth.uid())
  OR (select public.is_editorial_staff((select auth.uid())))
);