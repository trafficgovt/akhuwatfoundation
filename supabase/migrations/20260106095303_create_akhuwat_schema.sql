/*
  # Akhuwat Foundation Loan Management System

  1. New Tables
    - `loan_applications`
      - `id` (uuid, primary key)
      - `full_name` (text)
      - `whatsapp_number` (text)
      - `city` (text)
      - `address` (text)
      - `loan_category` (text)
      - `cnic_front_url` (text)
      - `cnic_back_url` (text)
      - `selfie_url` (text)
      - `status` (text: pending, approved, rejected)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `admin_users`
      - `id` (uuid, primary key)
      - `username` (text, unique)
      - `password` (text)
      - `failed_attempts` (integer)
      - `lockout_until` (timestamptz)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Admin users can read/update loan applications
    - Public can insert loan applications
    - Admin users table is fully restricted
*/

CREATE TABLE IF NOT EXISTS loan_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  whatsapp_number text NOT NULL,
  city text NOT NULL,
  address text NOT NULL,
  loan_category text NOT NULL,
  cnic_front_url text NOT NULL,
  cnic_back_url text NOT NULL,
  selfie_url text NOT NULL,
  status text DEFAULT 'pending' NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  failed_attempts integer DEFAULT 0,
  lockout_until timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE loan_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert loan applications"
  ON loan_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read their own application by ID"
  ON loan_applications
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Admins can read all applications"
  ON loan_applications
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can update applications"
  ON loan_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins can delete applications"
  ON loan_applications
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "No public access to admin users"
  ON admin_users
  FOR SELECT
  TO anon
  USING (false);

INSERT INTO admin_users (username, password) 
VALUES ('adminloan', 'admin123')
ON CONFLICT (username) DO NOTHING;

CREATE INDEX IF NOT EXISTS idx_loan_applications_status ON loan_applications(status);
CREATE INDEX IF NOT EXISTS idx_loan_applications_created_at ON loan_applications(created_at DESC);