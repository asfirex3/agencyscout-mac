"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';

export function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [theme, setTheme] = useState('dark');
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [autoSync, setAutoSync] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'appearance', label: 'Appearance', icon: '🎨' },
    { id: 'sync', label: 'Cloud Sync', icon: '☁️' },
    { id: 'api', label: 'API Keys', icon: '🔑' },
    { id: 'advanced', label: 'Advanced', icon: '🔧' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="heading-1">Settings</h1>
        <p className="text-secondary mt-xs">Configure your AgencyScout preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-xs border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-gold-primary text-gold-primary'
                : 'border-transparent text-muted hover:text-secondary'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="space-y-6">
          <Card title="General Settings" subtitle="Basic application preferences">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Application Name</label>
                <input
                  type="text"
                  defaultValue="AgencyScout"
                  className="luxury-input w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Default Export Format</label>
                <select className="luxury-input w-full">
                  <option value="csv">CSV</option>
                  <option value="json">JSON</option>
                  <option value="xlsx">Excel</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-primary">Enable Notifications</div>
                  <div className="text-xs text-muted">Receive alerts for important events</div>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications ? 'bg-gold-primary' : 'bg-border'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>

          <Card title="Data Management" subtitle="Manage your local data">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-primary">Database Size</div>
                  <div className="text-xs text-muted">Current local database size</div>
                </div>
                <span className="text-sm font-medium text-primary">245 MB</span>
              </div>

              <div className="flex gap-xs">
                <ActionButton
                  variant="secondary"
                  icon="💾"
                  onClick={() => console.log('Backup database')}
                >
                  Backup Database
                </ActionButton>
                <ActionButton
                  variant="ghost"
                  icon="🗑️"
                  onClick={() => console.log('Clear cache')}
                >
                  Clear Cache
                </ActionButton>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <div className="space-y-6">
          <Card title="Theme Settings" subtitle="Customize the look and feel">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Theme</label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setTheme('dark')}
                    className={`p-4 border-2 rounded-lg transition-colors ${
                      theme === 'dark'
                        ? 'border-gold-primary bg-bg-input'
                        : 'border-border hover:border-secondary'
                    }`}
                  >
                    <div className="w-full h-12 bg-bg-primary rounded mb-2"></div>
                    <div className="text-sm font-medium text-center">Dark</div>
                  </button>
                  <button
                    onClick={() => setTheme('light')}
                    className={`p-4 border-2 rounded-lg transition-colors ${
                      theme === 'light'
                        ? 'border-gold-primary bg-bg-input'
                        : 'border-border hover:border-secondary'
                    }`}
                  >
                    <div className="w-full h-12 bg-white rounded mb-2"></div>
                    <div className="text-sm font-medium text-center">Light</div>
                  </button>
                  <button
                    onClick={() => setTheme('auto')}
                    className={`p-4 border-2 rounded-lg transition-colors ${
                      theme === 'auto'
                        ? 'border-gold-primary bg-bg-input'
                        : 'border-border hover:border-secondary'
                    }`}
                  >
                    <div className="w-full h-12 bg-gradient-to-r from-bg-primary to-white rounded mb-2"></div>
                    <div className="text-sm font-medium text-center">Auto</div>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Accent Color</label>
                <div className="flex gap-4">
                  <button className="w-12 h-12 rounded-full bg-gold-primary border-2 border-gold-primary"></button>
                  <button className="w-12 h-12 rounded-full bg-[#E5E4E2] border-2 border-transparent hover:border-secondary"></button>
                  <button className="w-12 h-12 rounded-full bg-[#B76E79] border-2 border-transparent hover:border-secondary"></button>
                  <button className="w-12 h-12 rounded-full bg-[#50C878] border-2 border-transparent hover:border-secondary"></button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Cloud Sync Settings */}
      {activeTab === 'sync' && (
        <div className="space-y-6">
          <Card title="Supabase Configuration" subtitle="Enable cloud sync across devices">
            <div className="space-y-6">
              <div className="p-4 bg-bg-input rounded-lg border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-sm">
                    <StatusBadge variant="error">Not Connected</StatusBadge>
                  </div>
                  <ActionButton
                    variant="primary"
                    icon="🔗"
                    onClick={() => console.log('Test connection')}
                  >
                    Test Connection
                  </ActionButton>
                </div>
                <p className="text-xs text-muted">
                  Connect to Supabase to sync your data across multiple devices
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Supabase URL</label>
                <input
                  type="text"
                  value={supabaseUrl}
                  onChange={(e) => setSupabaseUrl(e.target.value)}
                  placeholder="https://your-project.supabase.co"
                  className="luxury-input w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Supabase Anon Key</label>
                <input
                  type="password"
                  value={supabaseKey}
                  onChange={(e) => setSupabaseKey(e.target.value)}
                  placeholder="Your Supabase anon key"
                  className="luxury-input w-full"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-primary">Auto Sync</div>
                  <div className="text-xs text-muted">Automatically sync data when changes occur</div>
                </div>
                <button
                  onClick={() => setAutoSync(!autoSync)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoSync ? 'bg-gold-primary' : 'bg-border'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoSync ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex gap-xs">
                <ActionButton
                  variant="primary"
                  icon="💾"
                  onClick={() => console.log('Save settings')}
                >
                  Save Configuration
                </ActionButton>
                <ActionButton
                  variant="secondary"
                  icon="🔄"
                  onClick={() => console.log('Sync now')}
                >
                  Sync Now
                </ActionButton>
              </div>
            </div>
          </Card>

          <Card title="Sync Status" subtitle="Current synchronization state">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-xs border-b border-border">
                <span className="text-sm">Last Sync</span>
                <span className="text-sm text-muted">Never</span>
              </div>
              <div className="flex items-center justify-between py-xs border-b border-border">
                <span className="text-sm">Pending Changes</span>
                <span className="text-sm text-muted">0</span>
              </div>
              <div className="flex items-center justify-between py-xs border-b border-border">
                <span className="text-sm">Sync Conflicts</span>
                <span className="text-sm text-muted">0</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* API Keys Settings */}
      {activeTab === 'api' && (
        <div className="space-y-6">
          <Card title="API Configuration" subtitle="Manage external API keys">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">TikTok API Key</label>
                <input
                  type="password"
                  placeholder="Enter your TikTok API key"
                  className="luxury-input w-full"
                />
                <p className="text-xs text-muted mt-xs">
                  Required for TikTok data scraping and analytics
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Instagram API Key</label>
                <input
                  type="password"
                  placeholder="Enter your Instagram API key"
                  className="luxury-input w-full"
                />
                <p className="text-xs text-muted mt-xs">
                  Required for Instagram data scraping
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">YouTube API Key</label>
                <input
                  type="password"
                  placeholder="Enter your YouTube API key"
                  className="luxury-input w-full"
                />
                <p className="text-xs text-muted mt-xs">
                  Required for YouTube data scraping
                </p>
              </div>

              <ActionButton
                variant="primary"
                icon="💾"
                onClick={() => console.log('Save API keys')}
              >
                Save API Keys
              </ActionButton>
            </div>
          </Card>
        </div>
      )}

      {/* Advanced Settings */}
      {activeTab === 'advanced' && (
        <div className="space-y-6">
          <Card title="Advanced Settings" subtitle="Advanced configuration options">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Backend API URL</label>
                <input
                  type="text"
                  defaultValue="http://localhost:8000"
                  className="luxury-input w-full"
                />
                <p className="text-xs text-muted mt-xs">
                  URL of the FastAPI backend server
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Request Timeout (seconds)</label>
                <input
                  type="number"
                  defaultValue={30}
                  className="luxury-input w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Max Retries</label>
                <input
                  type="number"
                  defaultValue={3}
                  className="luxury-input w-full"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-bg-input rounded-lg border border-border">
                <div>
                  <div className="text-sm font-medium text-primary">Debug Mode</div>
                  <div className="text-xs text-muted">Enable verbose logging and debugging</div>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors bg-border">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                </button>
              </div>
            </div>
          </Card>

          <Card title="Danger Zone" subtitle="Irreversible actions">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-bg-input rounded-lg border border-error">
                <div>
                  <div className="text-sm font-medium text-error">Reset All Settings</div>
                  <div className="text-xs text-muted">Reset all settings to default values</div>
                </div>
                <ActionButton
                  variant="ghost"
                  icon="⚠️"
                  onClick={() => console.log('Reset settings')}
                >
                  Reset
                </ActionButton>
              </div>

              <div className="flex items-center justify-between p-4 bg-bg-input rounded-lg border border-error">
                <div>
                  <div className="text-sm font-medium text-error">Delete All Data</div>
                  <div className="text-xs text-muted">Permanently delete all local data</div>
                </div>
                <ActionButton
                  variant="ghost"
                  icon="🗑️"
                  onClick={() => console.log('Delete data')}
                >
                  Delete
                </ActionButton>
              </div>
            </div>
          </Card>
        </div>
      )}
    </motion.div>
  );
}
