export interface Customer {
  id?: number;
  company_name: string;
  contact_person: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  industry?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Project {
  id?: number;
  customer_id: number;
  customer_name?: string;
  project_name: string;
  description?: string;
  status?: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
  priority?: 'low' | 'medium' | 'high';
  estimated_value?: number;
  close_date?: string;
  pump_type?: string;
  flow_rate?: string;
  head_pressure?: string;
  power_requirements?: string;
  application?: string;
  technical_notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Quote {
  id?: number;
  project_id: number;
  project_name?: string;
  customer_name?: string;
  quote_number: string;
  total_amount: number;
  status?: 'draft' | 'sent' | 'accepted' | 'rejected';
  valid_until?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
  items?: QuoteItem[];
}

export interface QuoteItem {
  id?: number;
  quote_id?: number;
  product_id?: number;
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Product {
  id?: number;
  product_code: string;
  name: string;
  category: string;
  pump_type?: string;
  max_flow_rate?: string;
  max_head?: string;
  power_rating?: string;
  material?: string;
  price?: number;
  description?: string;
  specifications?: string;
  created_at?: string;
}

export interface Activity {
  id?: number;
  customer_id?: number;
  customer_name?: string;
  project_id?: number;
  project_name?: string;
  activity_type: 'call' | 'email' | 'meeting' | 'note' | 'task';
  subject: string;
  description?: string;
  due_date?: string;
  completed?: boolean;
  created_at?: string;
}
