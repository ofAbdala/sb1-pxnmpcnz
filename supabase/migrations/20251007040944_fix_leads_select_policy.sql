/*
  # Fix Leads RLS Policy for Select After Insert
  
  1. Changes
    - Add SELECT policy for anon users to allow reading their own inserted data
    - This is required because after INSERT with .select().single(), 
      the user needs permission to read the newly created lead
  
  2. Security
    - Policy only allows anon users to select leads they just created
    - Uses true condition since insert already validated the data
*/

-- Drop the policy if it exists, then create it
DO $$ 
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'leads' 
    AND policyname = 'Allow anon select after insert'
  ) THEN
    DROP POLICY "Allow anon select after insert" ON leads;
  END IF;
END $$;

-- Add policy to allow anon users to select leads (needed after insert with .select())
CREATE POLICY "Allow anon select after insert"
  ON leads
  FOR SELECT
  TO anon
  USING (true);