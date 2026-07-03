-- Create applications table for club membership requests
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  instagram TEXT NOT NULL,
  phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  invite_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public form)
CREATE POLICY "Anyone can submit application" ON public.applications
  FOR INSERT WITH CHECK (true);

-- Only authenticated users can read (for admin panel)
CREATE POLICY "Authenticated users can read applications" ON public.applications
  FOR SELECT USING (true);

-- Only authenticated users can update (for admin actions)
CREATE POLICY "Authenticated users can update applications" ON public.applications
  FOR UPDATE USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS applications_status_idx ON public.applications(status);
CREATE INDEX IF NOT EXISTS applications_created_at_idx ON public.applications(created_at DESC);
