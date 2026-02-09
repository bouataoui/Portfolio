/*
  # Create Contact Messages Table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key) - Unique identifier for each message
      - `name` (text) - Name of the person contacting
      - `email` (text) - Email address of the person contacting
      - `company` (text, nullable) - Company name (optional)
      - `message` (text) - The message content
      - `created_at` (timestamptz) - Timestamp when message was received
      - `read` (boolean) - Whether the message has been read (default false)

  2. Security
    - Enable RLS on `contact_messages` table
    - Add policy for anonymous users to insert messages (anyone can submit contact form)
    - Add policy for authenticated admin to read all messages (for future admin panel)

  3. Important Notes
    - Anonymous users can only INSERT messages (submit contact form)
    - Messages are stored securely with RLS enabled
    - Future admin users can read all messages
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all contact messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);
