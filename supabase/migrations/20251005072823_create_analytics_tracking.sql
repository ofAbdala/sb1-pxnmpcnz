/*
  # Analytics Tracking Schema
  
  1. New Tables
    - `page_visits`
      - `id` (uuid, primary key)
      - `session_id` (text) - unique session identifier
      - `device_type` (text) - mobile, tablet, or desktop
      - `user_agent` (text) - browser user agent
      - `referrer` (text) - traffic source
      - `created_at` (timestamptz) - visit timestamp
    
    - `cta_clicks`
      - `id` (uuid, primary key)
      - `session_id` (text) - links to page visit
      - `cta_location` (text) - which CTA was clicked
      - `cta_context` (text) - context/message of the CTA
      - `created_at` (timestamptz) - click timestamp
  
  2. Security
    - Enable RLS on both tables
    - Allow public insert only (no read access needed for basic analytics)
    - Future: Admin role can read for dashboard
*/

CREATE TABLE IF NOT EXISTS page_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  device_type text,
  user_agent text,
  referrer text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cta_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  cta_location text NOT NULL,
  cta_context text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE page_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE cta_clicks ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert analytics data
CREATE POLICY "Allow public insert on page_visits"
  ON page_visits
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public insert on cta_clicks"
  ON cta_clicks
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_page_visits_session ON page_visits(session_id);
CREATE INDEX IF NOT EXISTS idx_page_visits_created ON page_visits(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cta_clicks_session ON cta_clicks(session_id);
CREATE INDEX IF NOT EXISTS idx_cta_clicks_location ON cta_clicks(cta_location);
CREATE INDEX IF NOT EXISTS idx_cta_clicks_created ON cta_clicks(created_at DESC);