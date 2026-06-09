export type ProjectStatus = 'planning' | 'in_progress' | 'on_hold' | 'completed';
export type LeadStatus = 'new' | 'evaluating' | 'bidding' | 'won' | 'lost';
export type LeadSource = 'marches_publics' | 'private_sector' | 'referral' | 'mubawab_real_estate';

export interface Project {
  id: string;
  name: string;
  location: string;
  budget: number;
  spent: number;
  status: ProjectStatus;
  progress: number; // 0-100
  startDate: string;
  endDate: string;
}

export interface Lead {
  id: string;
  title: string;
  description: string;
  source: LeadSource;
  estimatedValue: number;
  location: string;
  matchScore: number; // 0-100 AI match score based on company profile
  status: LeadStatus;
  publishDate: string;
  deadline: string;
}

export interface FinancialStats {
  totalRevenue: number;
  activeProjectsValue: number;
  pendingBidsValue: number;
  monthlyRevenue: { name: string; value: number }[];
}

export interface CustomButton {
  id: string;
  label: string;
  icon?: string;
  action: string;
  pageId: string;
  order: number;
}

export interface CustomPage {
  id: string;
  name: string;
  icon?: string;
  path: string;
  buttons: CustomButton[];
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  type: 'client' | 'supplier' | 'architect' | 'subcontractor';
  email: string;
  phone: string;
  status: 'active' | 'lead' | 'inactive';
  lastContact: string;
  totalValue: number;
}

export interface Quote {
  id: string;
  title: string;
  contactId: string;
  amount: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  date: string;
}

