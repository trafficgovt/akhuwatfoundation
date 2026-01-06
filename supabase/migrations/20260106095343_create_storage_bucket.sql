/*
  # Create Storage Bucket for Loan Documents

  1. Storage
    - Create 'loan-documents' bucket for CNIC and selfie uploads
    - Enable public access for document retrieval
  
  2. Security
    - Anyone can upload documents
    - Public read access for documents
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('loan-documents', 'loan-documents', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Anyone can upload documents"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'loan-documents');

CREATE POLICY "Public can read documents"
  ON storage.objects
  FOR SELECT
  TO anon
  USING (bucket_id = 'loan-documents');