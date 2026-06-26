// Supabase Service for cloud sync
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: SupabaseClient | null = null;

export function initSupabase(url: string, key: string): SupabaseClient {
  if (!url || !key) {
    console.warn('Supabase not configured - cloud sync disabled');
    return null as any;
  }

  supabase = createClient(url, key);
  return supabase;
}

export function getSupabase(): SupabaseClient | null {
  if (!supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return supabase;
}

export interface SyncStatus {
  lastSync: string | null;
  pendingChanges: number;
  conflicts: number;
  connected: boolean;
}

export class SupabaseService {
  private client: SupabaseClient | null;

  constructor() {
    this.client = getSupabase();
  }

  async testConnection(): Promise<boolean> {
    if (!this.client) return false;

    try {
      const { error } = await this.client.from('leads').select('count').limit(1);
      return !error;
    } catch (error) {
      console.error('Supabase connection test failed:', error);
      return false;
    }
  }

  async syncLeads(leads: any[]): Promise<void> {
    if (!this.client) throw new Error('Supabase not configured');

    const { error } = await this.client
      .from('leads')
      .upsert(leads, { onConflict: 'id' });

    if (error) throw error;
  }

  async fetchLeads(): Promise<any[]> {
    if (!this.client) throw new Error('Supabase not configured');

    const { data, error } = await this.client
      .from('leads')
      .select('*');

    if (error) throw error;
    return data || [];
  }

  async syncTemplates(templates: any[]): Promise<void> {
    if (!this.client) throw new Error('Supabase not configured');

    const { error } = await this.client
      .from('templates')
      .upsert(templates, { onConflict: 'id' });

    if (error) throw error;
  }

  async fetchTemplates(): Promise<any[]> {
    if (!this.client) throw new Error('Supabase not configured');

    const { data, error } = await this.client
      .from('templates')
      .select('*');

    if (error) throw error;
    return data || [];
  }

  async syncCampaigns(campaigns: any[]): Promise<void> {
    if (!this.client) throw new Error('Supabase not configured');

    const { error } = await this.client
      .from('campaigns')
      .upsert(campaigns, { onConflict: 'id' });

    if (error) throw error;
  }

  async fetchCampaigns(): Promise<any[]> {
    if (!this.client) throw new Error('Supabase not configured');

    const { data, error } = await this.client
      .from('campaigns')
      .select('*');

    if (error) throw error;
    return data || [];
  }

  async getSyncStatus(): Promise<SyncStatus> {
    if (!this.client) {
      return {
        lastSync: null,
        pendingChanges: 0,
        conflicts: 0,
        connected: false,
      };
    }

    try {
      const connected = await this.testConnection();
      return {
        lastSync: new Date().toISOString(),
        pendingChanges: 0,
        conflicts: 0,
        connected,
      };
    } catch (error) {
      return {
        lastSync: null,
        pendingChanges: 0,
        conflicts: 0,
        connected: false,
      };
    }
  }
}

export const supabaseService = new SupabaseService();
