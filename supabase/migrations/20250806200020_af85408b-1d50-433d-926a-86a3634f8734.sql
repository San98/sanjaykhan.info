-- Fix RLS policies for cv_submissions_updated table (corrected column reference)
-- This table currently has RLS enabled but no policies

-- Add proper RLS policies for cv_submissions_updated
CREATE POLICY "Users can view their own submission updates" 
ON public.cv_submissions_updated 
FOR SELECT 
USING (
  -- Allow if user has access to the related cv_submission
  EXISTS (
    SELECT 1 FROM public.cv_submissions cs 
    WHERE cs.id::text = cv_submissions_updated."Field"
    AND (cs.user_id = auth.uid() OR cs.email = auth.email())
  )
);

CREATE POLICY "Service can insert submission updates" 
ON public.cv_submissions_updated 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Service can update submission updates" 
ON public.cv_submissions_updated 
FOR UPDATE 
USING (true);

-- Strengthen orders table RLS policies by making them more specific
-- Replace overly broad "true" policies with proper service-role restrictions

DROP POLICY IF EXISTS "Service can insert orders" ON public.orders;
DROP POLICY IF EXISTS "Service can update orders" ON public.orders;

CREATE POLICY "Authenticated service can insert orders" 
ON public.orders 
FOR INSERT 
WITH CHECK (
  -- Only allow inserts from authenticated users or service role
  auth.uid() IS NOT NULL OR current_setting('request.jwt.claims', true)::json->>'role' = 'service_role'
);

CREATE POLICY "Service role can update orders" 
ON public.orders 
FOR UPDATE 
USING (
  -- Only service role can update orders (for payment confirmation)
  current_setting('request.jwt.claims', true)::json->>'role' = 'service_role'
);

-- Strengthen cv_submissions RLS by removing email-based access for sensitive operations
-- Keep email access only for viewing, remove for updates

DROP POLICY IF EXISTS "Users can update their own submissions" ON public.cv_submissions;

CREATE POLICY "Users can update their own submissions" 
ON public.cv_submissions 
FOR UPDATE 
USING (
  -- Only allow updates via user_id, not email (more secure)
  user_id = auth.uid()
);

-- Add a separate policy for service operations on cv_submissions
CREATE POLICY "Service can update submissions" 
ON public.cv_submissions 
FOR UPDATE 
USING (
  current_setting('request.jwt.claims', true)::json->>'role' = 'service_role'
);

-- Add input validation function for emails
CREATE OR REPLACE FUNCTION public.is_valid_email(email_input text)
RETURNS boolean AS $$
BEGIN
  RETURN email_input ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$';
END;
$$ LANGUAGE plpgsql IMMUTABLE;