"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { StatCard } from '../components/StatCard';

export function Outreach() {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);

  const campaigns = [
    {
      id: '1',
      name: 'Summer Collaboration 2024',
      status: 'active',
      sent: 45,
      responded: 28,
      converted: 12,
      responseRate: 62.2,
      conversionRate: 26.7,
      createdAt: '2026-06-15',
    },
    {
      id: '2',
      name: 'Product Launch Outreach',
      status: 'active',
      sent: 32,
      responded: 18,
      converted: 8,
      responseRate: 56.3,
      conversionRate: 44.4,
      createdAt: '2026-06-18',
    },
    {
      id: '3',
      name: 'Brand Ambassador Program',
      status: 'draft',
      sent: 0,
      responded: 0,
      converted: 0,
      responseRate: 0,
      conversionRate: 0,
      createdAt: '2026-06-20',
    },
    {
      id: '4',
      name: 'Holiday Season Campaign',
      status: 'completed',
      sent: 78,
      responded: 52,
      converted: 24,
      responseRate: 66.7,
      conversionRate: 46.2,
      createdAt: '2026-05-10',
    },
  ];

  const templates = [
    { id: '1', name: 'Initial Outreach', usageCount: 45 },
    { id: '2', name: 'Follow-up #1', usageCount: 32 },
    { id: '3', name: 'Follow-up #2', usageCount: 18 },
    { id: '4', name: 'Thank You', usageCount: 24 },
  ];

  const filteredCampaigns = campaigns;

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
          <h1 className="heading-1">Outreach</h1>
          <p className="text-secondary mt-xs">Campaign management and messaging</p>
        </div>
        <ActionButton
          variant="primary"
          icon="➕"
        >
          New Campaign
        </ActionButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Active Campaigns"
          value={campaigns.filter(c => c.status === 'active').length}
          icon="📧"
          accentColor="var(--gold-primary)"
        />
        <StatCard
          title="Total Sent"
          value={campaigns.reduce((sum, c) => sum + c.sent, 0)}
          icon="📤"
          accentColor="var(--info)"
        />
        <StatCard
          title="Avg Response Rate"
          value={`${(campaigns.reduce((sum, c) => sum + c.responseRate, 0) / campaigns.filter(c => c.responseRate > 0).length).toFixed(1)}%`}
          icon="💬"
          accentColor="var(--success)"
        />
        <StatCard
          title="Conversions"
          value={campaigns.reduce((sum, c) => sum + c.converted, 0)}
          icon="✅"
          accentColor="var(--warning)"
        />
      </div>

      {/* Campaigns List */}
      <Card
        title="Campaigns"
        subtitle="Manage your outreach campaigns"
      >
        <div className="space-y-4">
          {filteredCampaigns.map((campaign) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * parseInt(campaign.id) }}
              className="border border-border rounded-lg p-6 hover:border-gold-primary transition-colors cursor-pointer"
              onClick={() => setSelectedCampaign(campaign.id)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium text-primary mb-xs">{campaign.name}</h3>
                  <div className="flex items-center gap-sm">
                    <StatusBadge
                      variant={
                        campaign.status === 'active' ? 'agency' :
                        campaign.status === 'completed' ? 'free' :
                        campaign.status === 'draft' ? 'unsure' : 'error'
                      }
                    >
                      {campaign.status}
                    </StatusBadge>
                    <span className="text-xs text-muted">Created {campaign.createdAt}</span>
                  </div>
                </div>
                <ActionButton
                  variant="ghost"
                  icon="→"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCampaign(campaign.id);
                  }}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-muted mb-xs">Sent</div>
                  <div className="text-2xl font-bold text-primary">{campaign.sent}</div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-xs">Responded</div>
                  <div className="text-2xl font-bold text-info">{campaign.responded}</div>
                  <div className="text-xs text-success">{campaign.responseRate}%</div>
                </div>
                <div>
                  <div className="text-xs text-muted mb-xs">Converted</div>
                  <div className="text-2xl font-bold text-success">{campaign.converted}</div>
                  <div className="text-xs text-success">{campaign.conversionRate}%</div>
                </div>
              </div>

              {campaign.sent > 0 && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted mb-xs">
                    <span>Progress</span>
                    <span>{campaign.converted}/{campaign.sent}</span>
                  </div>
                  <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-success"
                      style={{ width: `${campaign.conversionRate}%` }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Message Templates */}
      <Card
        title="Message Templates"
        subtitle="Reusable message templates"
      >
        <div className="grid grid-cols-2 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="border border-border rounded-lg p-4 hover:border-gold-primary transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-medium text-primary">{template.name}</h4>
                <ActionButton
                  variant="ghost"
                  icon="✏️"
                  onClick={() => console.log('Edit template', template.id)}
                />
              </div>
              <div className="text-xs text-muted">Used {template.usageCount} times</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-6">
        <Card title="Bulk Send" subtitle="Send messages to multiple leads">
          <ActionButton
            variant="primary"
            icon="📤"
            className="w-full"
            onClick={() => console.log('Bulk send')}
          >
            Start Bulk Send
          </ActionButton>
        </Card>

        <Card title="Analytics" subtitle="View outreach performance">
          <ActionButton
            variant="secondary"
            icon="📊"
            className="w-full"
            onClick={() => console.log('View analytics')}
          >
            View Analytics
          </ActionButton>
        </Card>

        <Card title="A/B Testing" subtitle="Test message variations">
          <ActionButton
            variant="secondary"
            icon="🧪"
            className="w-full"
            onClick={() => console.log('Create A/B test')}
          >
            Create Test
          </ActionButton>
        </Card>
      </div>

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedCampaign(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-bg-primary border border-border rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {campaigns.filter(c => c.id === selectedCampaign).map((campaign) => (
              <div key={campaign.id} className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="heading-2">{campaign.name}</h2>
                    <StatusBadge
                      variant={
                        campaign.status === 'active' ? 'agency' :
                        campaign.status === 'completed' ? 'free' : 'unsure'
                      }
                    >
                      {campaign.status}
                    </StatusBadge>
                  </div>
                  <ActionButton
                    variant="ghost"
                    icon="✕"
                    onClick={() => setSelectedCampaign(null)}
                  />
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">{campaign.sent}</div>
                    <div className="text-sm text-muted">Sent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-info">{campaign.responded}</div>
                    <div className="text-sm text-muted">Responded</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success">{campaign.converted}</div>
                    <div className="text-sm text-muted">Converted</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="heading-3">Campaign Actions</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <ActionButton
                      variant="primary"
                      icon="📤"
                      onClick={() => console.log('Send more messages', campaign.id)}
                    >
                      Send More
                    </ActionButton>
                    <ActionButton
                      variant="secondary"
                      icon="📊"
                      onClick={() => console.log('View analytics', campaign.id)}
                    >
                      View Analytics
                    </ActionButton>
                    <ActionButton
                      variant="secondary"
                      icon="✏️"
                      onClick={() => console.log('Edit campaign', campaign.id)}
                    >
                      Edit Campaign
                    </ActionButton>
                    <ActionButton
                      variant="ghost"
                      icon="🗑️"
                      onClick={() => console.log('Delete campaign', campaign.id)}
                    >
                      Delete
                    </ActionButton>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
