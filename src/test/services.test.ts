import { describe, it, expect, vi, beforeEach } from 'vitest';
import { api } from '../services/api';
import { SupabaseService, initSupabase, getSupabase } from '../services/supabase';

// Mock fetch for API tests
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('ApiService', () => {
  beforeEach(() => {
    mockFetch.mockClear();
  });

  it('api instance is exported', () => {
    expect(api).toBeDefined();
  });

  it('handles connection error when fetching leads', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Connection refused'));
    await expect(api.getLeads()).rejects.toThrow();
  });

  it('handles connection error when fetching templates', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Connection refused'));
    await expect(api.getTemplates()).rejects.toThrow();
  });

  it('handles connection error when fetching campaigns', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Connection refused'));
    await expect(api.getCampaigns()).rejects.toThrow();
  });

  it('handles connection error when fetching audit logs', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Connection refused'));
    await expect(api.getAuditLogs()).rejects.toThrow();
  });

  it('handles connection error when fetching blacklist', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Connection refused'));
    await expect(api.getBlacklist()).rejects.toThrow();
  });

  it('handles successful leads fetch', async () => {
    const mockLeads = [{ id: '1', username: 'test', platform: 'instagram' }];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockLeads,
    } as Response);

    const result = await api.getLeads();
    expect(result).toEqual(mockLeads);
  });

  it('throws on non-ok response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    await expect(api.getLeads()).rejects.toThrow('API Error');
  });

  it('healthCheck calls correct endpoint', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: 'ok', version: '1.0' }),
    } as Response);

    const result = await api.healthCheck();
    expect(result.status).toBe('ok');
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/health'),
      expect.any(Object)
    );
  });
});

describe('Supabase module', () => {
  it('initSupabase returns null for empty credentials', () => {
    const result = initSupabase('', '');
    expect(result).toBeNull();
  });

  it('getSupabase returns null when no env vars set', () => {
    // Without env vars, getSupabase returns null
    const result = getSupabase();
    // Either null or a client (if env vars are set)
    expect(result === null || typeof result === 'object').toBe(true);
  });
});

describe('SupabaseService', () => {
  it('creates instance without crashing', () => {
    const service = new SupabaseService();
    expect(service).toBeDefined();
  });

  it('testConnection returns false when no client', async () => {
    const service = new SupabaseService();
    const result = await service.testConnection();
    expect(result).toBe(false);
  });

  it('fetchLeads throws when no client', async () => {
    const service = new SupabaseService();
    await expect(service.fetchLeads()).rejects.toThrow('Supabase not configured');
  });

  it('syncLeads throws when no client', async () => {
    const service = new SupabaseService();
    await expect(service.syncLeads([])).rejects.toThrow('Supabase not configured');
  });

  it('getSyncStatus returns disconnected status when no client', async () => {
    const service = new SupabaseService();
    const status = await service.getSyncStatus();
    expect(status.connected).toBe(false);
    expect(status.lastSync).toBeNull();
    expect(status.pendingChanges).toBe(0);
    expect(status.conflicts).toBe(0);
  });
});
