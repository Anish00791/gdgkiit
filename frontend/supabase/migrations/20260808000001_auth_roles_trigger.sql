-- This trigger automatically assigns an initial role to new users signing up via Supabase Auth.
-- The very first user will be assigned the 'admin' role.
-- Subsequent users will be assigned the 'viewer' role (which an admin can later upgrade).

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  role_count integer;
  assigned_role public.app_role;
BEGIN
  -- 1. Insert the new user into the profiles table
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email
  );
  
  -- 2. Determine role based on existing count in user_roles
  SELECT count(*) INTO role_count FROM public.user_roles;
  
  IF role_count = 0 THEN
    assigned_role := 'admin'::public.app_role;
  ELSE
    assigned_role := 'viewer'::public.app_role;
  END IF;

  -- 3. Insert the assigned role into user_roles
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new.id, assigned_role);

  RETURN new;
END;
$$;

-- Drop the trigger if it already exists to ensure a clean slate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create the trigger on the auth.users table
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
