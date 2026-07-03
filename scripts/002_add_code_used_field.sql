-- Add code_used field to track if invite code has been used
ALTER TABLE public.applications 
ADD COLUMN IF NOT EXISTS code_used BOOLEAN DEFAULT FALSE;

-- Create index for faster invite code lookups
CREATE INDEX IF NOT EXISTS applications_invite_code_idx ON public.applications(invite_code);
