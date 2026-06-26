"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../components/StatCard';
import { SearchInput } from '../components/SearchInput';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { LogViewer } from '../components/LogViewer';

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data
  const stats = [
    { title: 'Total Leads', value: 1234, icon: '📊', accentColor: 'var(--gold-primary)' },
    { title: 'Today', value: 42, icon: '📅', accentColor: 'var(--success)' },
    { title: 'Conversion Rate', value: '68%', icon: '📈', accentColor: 'var(--info)' },
    { title: 'Active Campaigns', value: 5, icon: '🎯', accentColor: 'var(--warning)' },
  ];

  const leads = [
    { id: '1', username: 'testuser', agency_class: 'nano', followers: 1000, score: 85 },
    { id: '2', username: 'creator2', agency_class: 'mid', followers: 5000, score: 92 },
    { id: '3', username: 'macro_creator', agency_class: 'macro', followers: 50000, score: 78 },
  ];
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
          <h1 className="heading-1">Dashboard</h1>
          <p className="text-secondary mt-xs">Agency overview and key metrics</p>
        </div>
        <ActionButton
          variant="primary"
          icon="🔄"
          onClick={() => console.log('Refresh dashboard')}
        >
          Refresh Data
        </ActionButton>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <Card
        title="Search & Filters"
        subtitle="Find and filter leads based on criteria"
        action={
          <div className="flex gap-xs">
            <StatusBadge variant="agency">Nano</StatusBadge>
            <StatusBadge variant="free">Mid</StatusBadge>
            <StatusBadge variant="unsure">Macro</StatusBadge>
          </div>
        }
      >
        <div className="space-y-4">
          <SearchInput
            placeholder="Search by username, keyword, or agency class..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon="🔍"
          />

          <div className="grid grid-cols-3 gap-4">
            <ActionButton
              variant="primary"
              icon="🔍"
              onClick={() => console.log('Search:', searchQuery)}
            >
              Search
            </ActionButton>
            <ActionButton
              variant="secondary"
              icon="📋"
              onClick={() => console.log('Reset filters')}
            >
              Reset Filters
            </ActionButton>
            <ActionButton
              variant="ghost"
              icon="⚙️"
            >
              Advanced Filters
            </ActionButton>
          </div>
        </div>
      </Card>

      {/* Leads Table */}
      <Card
        title="Top Leads"
        subtitle="Recently added and scored leads"
        action={
          <ActionButton
            variant="ghost"
            icon="➕"
            onClick={() => console.log('Add new lead')}
          >
            Add Lead
          </ActionButton>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-sm px-md text-secondary font-medium">Username</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Agency Class</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Followers</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Score</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-border hover:bg-bg-hover transition-colors"
                >
                  <td className="py-sm px-md font-medium">{lead.username}</td>
                  <td className="py-sm px-md">
                    <StatusBadge
                      variant={lead.agency_class === 'nano' ? 'agency' :
                               lead.agency_class === 'macro' ? 'error' : 'free'}
                    >
                      {lead.agency_class}
                    </StatusBadge>
                  </td>
                  <td className="py-sm px-md text-secondary">{lead.followers.toLocaleString()}</td>
                  <td className="py-sm px-md">
                    <div className="flex items-center gap-xs">
                      <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-success"
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{lead.score}</span>
                    </div>
                  </td>
                  <td className="py-sm px-md">
                    <div className="flex gap-xs">
                      <ActionButton
                        variant="ghost"
                        icon="👁️"
                        onClick={() => console.log('View lead', lead.id)}
                      />
                      <ActionButton
                        variant="ghost"
                        icon="✏️"
                        onClick={() => console.log('Edit lead', lead.id)}
                      />
                      <ActionButton
                        variant="ghost"
                        icon="🗑️"
                        onClick={() => console.log('Delete lead', lead.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick Access */}
      <div className="grid grid-cols-4 gap-6">
        <Card
          title="TikTok Login"
          subtitle="Login with TikTok for live data"
          action={
            <ActionButton
              variant="primary"
              icon="📱"
              onClick={() => console.log('Open TikTok login')}
            >
              Open Login
            </ActionButton>
          }
        >
          <div className="space-y-4">
            <div className="p-sm bg-bg-input rounded-lg">
              <div className="text-sm text-secondary">Status</div>
              <div className="flex items-center gap-xs mt-xs">
                <span className="w-2 h-2 bg-warning rounded-full"></span>
                <span className="text-sm">Not authenticated</span>
              </div>
            </div>
          </div>
        </Card>

        <Card
          title="Export"
          subtitle="Export leads data"
          action={
            <ActionButton
              variant="secondary"
              icon="💾"
              onClick={() => console.log('Export data')}
            >
              Export
            </ActionButton>
          }
        >
          <div className="space-y-4">
            <ActionButton
              variant="ghost"
              icon="📄"
              className="w-full justify-start"
              onClick={() => console.log('Export CSV')}
            >
              Export CSV
            </ActionButton>
            <ActionButton
              variant="ghost"
              icon="📋"
              className="w-full justify-start"
              onClick={() => console.log('Export JSON')}
            >
              Export JSON
            </ActionButton>
          </div>
        </Card>

        <Card
          title="Profile"
          subtitle="Your agent profile"
          action={
            <ActionButton
              variant="ghost"
              icon="👤"
              onClick={() => console.log('View profile')}
            >
              View Profile
            </ActionButton>
          }
        >
          <div className="space-y-4">
            <div className="flex items-center gap-sm">
              <span className="w-10 h-10 bg-gold-primary rounded-full flex items-center justify-center text-bg-primary font-bold">
                AI
              </span>
              <div>
                <div className="text-sm font-medium">AI Agent</div>
                <div className="text-xs text-muted">ID: #12345</div>
              </div>
            </div>
          </div>
        </Card>

        <Card
          title="System Status"
          subtitle="Backend and API status"
          action={
            <ActionButton
              variant="ghost"
              icon="📊"
              onClick={() => console.log('System status')}
            >
              Details
            </ActionButton>
          }
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Backend</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-success">OK</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">API</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-success">200</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Database</span>
              <div className="flex items-center gap-xs">
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-xs text-success">Connected</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card
            title="Recent Activity"
            subtitle="Latest actions and changes"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-sm pb-sm border-b border-border">
                <span className="text-xs text-muted w-16">10:30</span>
                <span className="w-6 h-6 bg-success rounded-full flex items-center justify-center text-white text-xs">✓</span>
                <div className="flex-1">
                  <span className="text-sm font-medium">Lead added: testuser</span>
                  <span className="text-xs text-muted">by AI Agent</span>
                </div>
              </div>
              <div className="flex items-center gap-sm pb-sm border-b border-border">
                <span className="text-xs text-muted w-16">09:45</span>
                <span className="w-6 h-6 bg-warning rounded-full flex items-center justify-center text-white text-xs">⚠</span>
                <div className="flex-1">
                  <span className="text-sm font-medium">Cache cleared</span>
                  <span className="text-xs text-muted">system optimization</span>
                </div>
              </div>
              <div className="flex items-center gap-sm pb-sm border-b border-border">
                <span className="text-xs text-muted w-16">08:20</span>
                <span className="w-6 h-6 bg-info rounded-full flex items-center justify-center text-white text-xs">ℹ</span>
                <div className="flex-1">
                  <span className="text-sm font-medium">API rate limit reached</span>
                  <span className="text-xs text-muted">Throttling applied</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <LogViewer maxLines={10} />
        </div>
      </div>
    </motion.div>
  );
}
