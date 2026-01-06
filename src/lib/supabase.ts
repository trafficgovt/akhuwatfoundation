import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface LoanApplication {
  id: string;
  full_name: string;
  whatsapp_number: string;
  city: string;
  address: string;
  loan_category: string;
  cnic_front_url: string;
  cnic_back_url: string;
  selfie_url: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  username: string;
  password: string;
  failed_attempts: number;
  lockout_until: string | null;
  created_at: string;
}
