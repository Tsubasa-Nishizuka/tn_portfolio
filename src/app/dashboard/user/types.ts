export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar_url?: string;
  bio?: string;
  phone?: string;
  website?: string;
  location?: string;
  birth_date?: string;
  github_url?: string;
  linkedin_url?: string;
  created_at?: string;
  updated_at?: string;
}

export type TabType = 'dashboard' | 'apps' | 'settings' | 'air-report';

export type AppKey = 'air-report' | 'air-grid' | 'air-calc' | 'air-draw';
