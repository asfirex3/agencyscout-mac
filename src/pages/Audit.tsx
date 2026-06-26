"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchInput } from '../components/SearchInput';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { StatCard } from '../components/StatCard';

export function Audit() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const auditLogs = [
    {
      id: '1',
      timestamp: '2026-06-24 10:30:45',
      level: 'info',
      action: 'Lead Added',
      user: 'AI Agent',
      details: 'Added lead: tech_guru (macro tier)',
      ip: '192.168.1.100',
    },
    {
      id: '2',
      timestamp: '2026-06-24 10:28:12',
      level: 'warning',
      action: 'Rate Limit',
      user: 'System',
      details: 'API rate limit reached for TikTok API',
      ip: 'N/A',
    },
    {
      id: '3',
      timestamp: '2026-06-24 10:25:30',
      level: 'success',
      action: 'Campaign Sent',
      user: 'AI Agent',
      details: 'Sent 45 messages for Summer Campaign',
      ip: '192.168.1.100',
    },
    {
      id: '4',
      timestamp: '2026-06-24 10:20:15',
      level: 'error',
      action: 'Authentication Failed',
      user: 'Unknown',
      details: 'Failed login attempt from IP 203.0.113.45',
      ip: '203.0.113.45',
    },
    {
      id: '5',
      timestamp: '2026-06-24 10:15:00',
      level: 'info',
      action: 'Data Export',
      user: 'AI Agent',
      details: 'Exported 150 leads to CSV',
      ip: '192.168.1.100',
    },
    {
      id: '6',
      timestamp: '2026-06-24 10:10:22',
      level: 'warning',
      action: 'Blacklist Match',
      user: 'System',
      details: 'Blocked user spam_bot_123 attempted access',
      ip: '203.0.113.50',
    },
  ];

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || log.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const levelCounts = {
    info: auditLogs.filter(l => l.level === 'info').length,
    warning: auditLogs.filter(l => l.level === 'warning').length,
    error: auditLogs.filter(l => l.level === 'error').length,
    success: auditLogs.filter(l => l.level === 'success').length,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="heading-1">Audit Log</h1>
          <p className="text-secondary mt-xs">Security and activity monitoring</p>
        </div>
        <div className="flex gap-xs">
          <ActionButton
            variant="secondary"
            icon="📥"
            onClick={() => console.log('Export logs')}
          >
            Export Logs
          </ActionButton>
          <ActionButton
            variant="ghost"
            icon="🗑️"
            onClick={() => console.log('Clear logs')}
          >
            Clear
          </ActionButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Info Events"
          value={levelCounts.info}
          icon="ℹ️"
          accentColor="var(--info)"
        />
        <StatCard
          title="Warnings"
          value={levelCounts.warning}
          icon="⚠️"
          accentColor="var(--warning)"
        />
        <StatCard
          title="Errors"
          value={levelCounts.error}
          icon="❌"
          accentColor="var(--error)"
        />
        <StatCard
          title="Success"
          value={levelCounts.success}
          icon="✅"
          accentColor="var(--success)"
        />
      </div>

      {/* Filters */}
      <Card title="Search & Filter" subtitle="Find specific audit events">
        <div className="space-y-4">
          <SearchInput
            placeholder="Search by action, user, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon="🔍"
          />

          <div className="flex gap-xs flex-wrap">
            <ActionButton
              variant={selectedLevel === 'all' ? 'primary' : 'ghost'}
              onClick={() => setSelectedLevel('all')}
            >
              All ({auditLogs.length})
            </ActionButton>
            <ActionButton
              variant={selectedLevel === 'info' ? 'primary' : 'ghost'}
              onClick={() => setSelectedLevel('info')}
            >
              Info ({levelCounts.info})
            </ActionButton>
            <ActionButton
              variant={selectedLevel === 'warning' ? 'primary' : 'ghost'}
              onClick={() => setSelectedLevel('warning')}
            >
              Warning ({levelCounts.warning})
            </ActionButton>
            <ActionButton
              variant={selectedLevel === 'error' ? 'primary' : 'ghost'}
              onClick={() => setSelectedLevel('error')}
            >
              Error ({levelCounts.error})
            </ActionButton>
            <ActionButton
              variant={selectedLevel === 'success' ? 'primary' : 'ghost'}
              onClick={() => setSelectedLevel('success')}
            >
              Success ({levelCounts.success})
            </ActionButton>
          </div>
        </div>
      </Card>

      {/* Audit Log Table */}
      <Card
        title="Audit Events"
        subtitle={`${filteredLogs.length} events`}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-sm px-md text-secondary font-medium">Timestamp</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Level</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Action</th>
                <th className="text-left py-sm px-md text-secondary font-medium">User</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Details</th>
                <th className="text-left py-sm px-md text-secondary font-medium">IP</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-border hover:bg-bg-hover transition-colors"
                >
                  <td className="py-sm px-md text-muted text-xs font-mono">{log.timestamp}</td>
                  <td className="py-sm px-md">
                    <StatusBadge
                      variant={
                        log.level === 'info' ? 'agency' :
                        log.level === 'warning' ? 'unsure' :
                        log.level === 'error' ? 'error' : 'free'
                      }
                    >
                      {log.level}
                    </StatusBadge>
                  </td>
                  <td className="py-sm px-md font-medium text-primary">{log.action}</td>
                  <td className="py-sm px-md text-secondary">{log.user}</td>
                  <td className="py-sm px-md text-secondary text-sm">{log.details}</td>
                  <td className="py-sm px-md text-muted text-xs font-mono">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="text-center py-xl">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="heading-3 mb-sm">No audit events</h3>
              <p className="text-secondary">No events match your filters</p>
            </div>
          )}
        </div>
      </Card>

      {/* Security Summary */}
      <div className="grid grid-cols-2 gap-6">
        <Card title="Security Events" subtitle="Recent security-related activities">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-xs border-b border-border">
              <div className="flex items-center gap-sm">
                <span className="w-2 h-2 bg-error rounded-full"></span>
                <span className="text-sm">Failed Login Attempts</span>
              </div>
              <span className="text-sm font-medium text-error">1</span>
            </div>
            <div className="flex items-center justify-between py-xs border-b border-border">
              <div className="flex items-center gap-sm">
                <span className="w-2 h-2 bg-warning rounded-full"></span>
                <span className="text-sm">Blacklist Matches</span>
              </div>
              <span className="text-sm font-medium text-warning">1</span>
            </div>
            <div className="flex items-center justify-between py-xs border-b border-border">
              <div className="flex items-center gap-sm">
                <span className="w-2 h-2 bg-info rounded-full"></span>
                <span className="text-sm">API Rate Limits</span>
              </div>
              <span className="text-sm font-medium text-info">1</span>
            </div>
          </div>
        </Card>

        <Card title="System Health" subtitle="Current system status">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-xs border-b border-border">
              <span className="text-sm">Backend API</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-success">Healthy</span>
              </div>
            </div>
            <div className="flex items-center justify-between py-xs border-b border-border">
              <span className="text-sm">Database</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-success">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between py-xs border-b border-border">
              <span className="text-sm">External APIs</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-warning rounded-full"></span>
                <span className="text-xs text-warning">Rate Limited</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
