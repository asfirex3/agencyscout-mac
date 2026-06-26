// API Service for FastAPI backend communication
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface Lead {
  id: string;
  username: string;
  agency_class: 'nano' | 'micro' | 'mid' | 'macro';
  followers: number;
  engagement: number;
  verified: boolean;
  score: number;
  category?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  followers: number;
  engagement: number;
  verified: boolean;
  price: number;
  trending: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'completed';
  sent: number;
  responded: number;
  converted: number;
  responseRate: number;
  conversionRate: number;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  action: string;
  user: string;
  details: string;
  ip: string;
}

export interface BlacklistEntry {
  id: string;
  username: string;
  reason: string;
  addedAt: string;
  status: 'active' | 'inactive';
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Leads
  async getLeads(): Promise<Lead[]> {
    return this.request<Lead[]>('/api/leads');
  }

  async getLead(id: string): Promise<Lead> {
    return this.request<Lead>(`/api/leads/${id}`);
  }

  async createLead(lead: Omit<Lead, 'id'>): Promise<Lead> {
    return this.request<Lead>('/api/leads', {
      method: 'POST',
      body: JSON.stringify(lead),
    });
  }

  async updateLead(id: string, lead: Partial<Lead>): Promise<Lead> {
    return this.request<Lead>(`/api/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(lead),
    });
  }

  async deleteLead(id: string): Promise<void> {
    return this.request<void>(`/api/leads/${id}`, {
      method: 'DELETE',
    });
  }

  // Templates
  async getTemplates(): Promise<Template[]> {
    return this.request<Template[]>('/api/templates');
  }

  async getTemplate(id: string): Promise<Template> {
    return this.request<Template>(`/api/templates/${id}`);
  }

  async createTemplate(template: Omit<Template, 'id'>): Promise<Template> {
    return this.request<Template>('/api/templates', {
      method: 'POST',
      body: JSON.stringify(template),
    });
  }

  // Campaigns
  async getCampaigns(): Promise<Campaign[]> {
    return this.request<Campaign[]>('/api/campaigns');
  }

  async getCampaign(id: string): Promise<Campaign> {
    return this.request<Campaign>(`/api/campaigns/${id}`);
  }

  async createCampaign(campaign: Omit<Campaign, 'id'>): Promise<Campaign> {
    return this.request<Campaign>('/api/campaigns', {
      method: 'POST',
      body: JSON.stringify(campaign),
    });
  }

  async sendCampaignMessages(id: string, leads: string[]): Promise<void> {
    return this.request<void>(`/api/campaigns/${id}/send`, {
      method: 'POST',
      body: JSON.stringify({ leads }),
    });
  }

  // Blacklist
  async getBlacklist(): Promise<BlacklistEntry[]> {
    return this.request<BlacklistEntry[]>('/api/blacklist');
  }

  async addToBlacklist(entry: Omit<BlacklistEntry, 'id'>): Promise<BlacklistEntry> {
    return this.request<BlacklistEntry>('/api/blacklist', {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  }

  async removeFromBlacklist(id: string): Promise<void> {
    return this.request<void>(`/api/blacklist/${id}`, {
      method: 'DELETE',
    });
  }

  // Audit Logs
  async getAuditLogs(limit?: number): Promise<AuditLog[]> {
    const query = limit ? `?limit=${limit}` : '';
    return this.request<AuditLog[]>(`/api/audit${query}`);
  }

  // Export
  async exportData(format: 'csv' | 'json' | 'xlsx'): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/api/export/${format}`);
    if (!response.ok) {
      throw new Error('Export failed');
    }
    return await response.blob();
  }

  // Health Check
  async healthCheck(): Promise<{ status: string; version: string }> {
    return this.request<{ status: string; version: string }>('/health');
  }
}

export const api = new ApiService();
