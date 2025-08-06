-- Fix security warning for search_path in function
DROP FUNCTION IF EXISTS public.is_valid_email(text);

CREATE OR REPLACE FUNCTION public.is_valid_email(email_input text)
RETURNS boolean 
LANGUAGE plpgsql 
IMMUTABLE
SECURITY DEFINER
SET search_path = 'public'
AS $$
BEGIN
  RETURN email_input ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$';
END;
$$;