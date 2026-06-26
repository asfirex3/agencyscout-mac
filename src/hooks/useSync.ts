import { useState, useEffect } from 'react';
import { supabaseService } from '../services/supabase';
import type { SyncStatus } from '../services/supabase';

export function useSync() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    lastSync: null,
    pendingChanges: 0,
    conflicts: 0,
    connected: false,
  });
  const [syncing, setSyncing] = useState(false);

  const checkStatus = async () => {
    try {
      const status = await supabaseService.getSyncStatus();
      setSyncStatus(status);
    } catch (error) {
      console.error('Failed to check sync status:', error);
    }
  };

  const syncNow = async () => {
    try {
      setSyncing(true);
      // Sync logic would go here
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate sync
      setSyncStatus(prev => ({
        ...prev,
        lastSync: new Date().toISOString(),
        pendingChanges: 0,
      }));
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    checkStatus();
    // Check status every 30 seconds
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return {
    syncStatus,
    syncing,
    syncNow,
    checkStatus,
  };
}
