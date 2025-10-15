/*
  # Lead Verification System

  ## Overview
  Complete lead qualification system with email verification for high-quality lead capture.

  ## New Tables
  
  ### leads
  Stores verified lead information from the qualification form.
  - `id` (uuid, primary key) - Unique lead identifier
  - `session_id` (text) - Links to analytics session
  - `name` (text) - Lead's full name
  - `email` (text, unique) - Verified email address
  - `phone` (text) - Contact phone number
  - `verified` (boolean) - Email verification status
  - `verified_at` (timestamptz) - When email was verified
  - `whatsapp_redirect` (boolean) - Whether redirected to WhatsApp
  - `whatsapp_redirect_at` (timestamptz) - When redirected
  - `cta_location` (text) - Which CTA triggered the form
  - `created_at` (timestamptz) - Lead creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### email_verifications
  Manages email verification codes with expiration.
  - `id` (uuid, primary key) - Unique verification identifier
  - `email` (text) - Email to verify
  - `code` (text) - 6-digit verification code
  - `expires_at` (timestamptz) - Code expiration time (10 minutes)
  - `verified` (boolean) - Whether code was successfully used
  - `attempts` (integer) - Number of verification attempts
  - `ip_address` (text) - Request IP for rate limiting
  - `created_at` (timestamptz) - Code generation timestamp

  ## Security
  - RLS enabled on all tables
  - Public can insert leads and verification requests
  - Only backend functions can update verification status
  - Rate limiting via IP tracking
  - Automatic code expiration after 10 minutes
  - Maximum 3 verification attempts per code

  ## Indexes
  - Email lookups optimized
  - Session tracking optimized
  - Code expiration queries optimized
  - IP-based rate limiting optimized
*/

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  verified boolean DEFAULT false,
  verified_at timestamptz,
  whatsapp_redirect boolean DEFAULT false,
  whatsapp_redirect_at timestamptz,
  cta_location text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create unique index on email
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_session ON leads(session_id);
CREATE INDEX IF NOT EXISTS idx_leads_verified ON leads(verified);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);

-- Create email_verifications table
CREATE TABLE IF NOT EXISTS email_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  code text NOT NULL,
  expires_at timestamptz NOT NULL,
  verified boolean DEFAULT false,
  attempts integer DEFAULT 0,
  ip_address text,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for verification lookups
CREATE INDEX IF NOT EXISTS idx_verifications_email ON email_verifications(email);
CREATE INDEX IF NOT EXISTS idx_verifications_code ON email_verifications(code);
CREATE INDEX IF NOT EXISTS idx_verifications_expires ON email_verifications(expires_at);
CREATE INDEX IF NOT EXISTS idx_verifications_ip ON email_verifications(ip_address, created_at DESC);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_verifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for leads table

-- Allow anonymous users to insert new leads
CREATE POLICY "Allow public insert leads"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow service role to update leads (for verification)
CREATE POLICY "Allow service role update leads"
  ON leads
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Allow service role to select leads
CREATE POLICY "Allow service role select leads"
  ON leads
  FOR SELECT
  TO service_role
  USING (true);

-- RLS Policies for email_verifications table

-- Allow anonymous users to insert verification requests
CREATE POLICY "Allow public insert verifications"
  ON email_verifications
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow service role full access
CREATE POLICY "Allow service role all verifications"
  ON email_verifications
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for leads table
DROP TRIGGER IF EXISTS update_leads_updated_at ON leads;
CREATE TRIGGER update_leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to clean up expired verification codes (run periodically)
CREATE OR REPLACE FUNCTION cleanup_expired_verifications()
RETURNS void AS $$
BEGIN
  DELETE FROM email_verifications
  WHERE expires_at < now() - interval '1 hour';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;