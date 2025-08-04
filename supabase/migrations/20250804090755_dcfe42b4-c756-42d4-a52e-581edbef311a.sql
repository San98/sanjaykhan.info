-- Create cv_submissions table to store all CV analysis data
CREATE TABLE public.cv_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  cv_filename TEXT,
  score INTEGER CHECK (score >= 0 AND score <= 100),
  positives TEXT[],
  negatives TEXT[],
  selected_plan TEXT CHECK (selected_plan IN ('basic', 'premium', 'unlimited')),
  plan_price INTEGER, -- Price in halalas (SAR cents)
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'analyzed', 'paid', 'delivered')),
  stripe_session_id TEXT,
  enhanced_cv_urls TEXT[], -- Array of URLs to enhanced CVs in storage
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.cv_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for CV submissions
CREATE POLICY "Users can view their own submissions" 
ON public.cv_submissions 
FOR SELECT 
USING (email = auth.email() OR user_id = auth.uid());

CREATE POLICY "Anyone can insert submissions" 
ON public.cv_submissions 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can update their own submissions" 
ON public.cv_submissions 
FOR UPDATE 
USING (email = auth.email() OR user_id = auth.uid());

-- Create storage bucket for enhanced CVs
INSERT INTO storage.buckets (id, name, public) VALUES ('enhanced-cvs', 'enhanced-cvs', true);

-- Create storage policies for enhanced CVs
CREATE POLICY "Anyone can view enhanced CVs" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'enhanced-cvs');

CREATE POLICY "Service can upload enhanced CVs" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'enhanced-cvs');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_cv_submissions_updated_at
BEFORE UPDATE ON public.cv_submissions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();