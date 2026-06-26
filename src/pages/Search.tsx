"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchInput } from '../components/SearchInput';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';

export function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAgency, setSelectedAgency] = useState('');
  const [selectedTier, setSelectedTier] = useState('');

  const agencyTypes = [
    { value: 'nano', label: 'Nano' },
    { value: 'micro', label: 'Micro' },
    { value: 'mid', label: 'Mid' },
    { value: 'macro', label: 'Macro' },
  ];

  const tiers = [
    { value: 'all', label: 'All Tiers' },
    { value: 'verified', label: 'Verified' },
    { value: 'unverified', label: 'Unverified' },
  ];

  const sampleLeads = [
    { id: '1', username: 'tech_guru', tier: 'macro', followers: 50000, engagement: 8.5, verified: true, category: 'Tech' },
    { id: '2', username: 'creative_pro', tier: 'mid', followers: 12000, engagement: 7.2, verified: false, category: 'Creative' },
    { id: '3', username: 'business_master', tier: 'micro', followers: 3000, engagement: 6.8, verified: true, category: 'Business' },
    { id: '4', username: 'growth_expert', tier: 'nano', followers: 800, engagement: 9.2, verified: false, category: 'Marketing' },
  ];

  const filteredLeads = sampleLeads.filter(lead => {
    const matchesSearch = lead.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAgency = selectedAgency ? lead.tier === selectedAgency : true;
    const matchesTier = selectedTier ? (selectedTier === 'verified' ? lead.verified : !lead.verified) : true;
    return matchesSearch && matchesAgency && matchesTier;
  });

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
          <h1 className="heading-1">Search</h1>
          <p className="text-secondary mt-xs">Find creators and influencers</p>
        </div>
        <ActionButton
          variant="primary"
          icon="🔄"
          onClick={() => {
            setSearchTerm('');
            setSelectedAgency('');
            setSelectedTier('');
          }}
        >
          Reset Filters
        </ActionButton>
      </div>

      {/* Search and Filters */}
      <Card
        title="Search & Filter"
        subtitle="Find the perfect creators for your campaigns"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SearchInput
              placeholder="Search by username or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon="🔍"
            />

            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-secondary">Agency Tier</label>
              <select
                value={selectedAgency}
                onChange={(e) => setSelectedAgency(e.target.value)}
                className="luxury-input"
              >
                {agencyTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-secondary">Verification Status</label>
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="luxury-input"
              >
                {tiers.map((tier) => (
                  <option key={tier.value} value={tier.value}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-xs flex-wrap">
            {selectedAgency && (
              <StatusBadge
                variant={selectedAgency === 'nano' ? 'agency' :
                         selectedAgency === 'mid' ? 'free' :
                         selectedAgency === 'micro' ? 'unsure' : 'error'}
              >
                {selectedAgency} Tier
              </StatusBadge>
            )}
            {selectedTier && selectedTier !== 'all' && (
              <StatusBadge variant={selectedTier === 'verified' ? 'free' : 'error'}>
                {selectedTier}
              </StatusBadge>
            )}
          </div>

          <ActionButton
            variant="primary"
            icon="🔍"
            className="w-full md:w-auto"
            onClick={() => console.log('Applied filters:', { searchTerm, selectedAgency, selectedTier })}
          >
            Apply Filters
          </ActionButton>
        </div>
      </Card>

      {/* Results Summary */}
      <Card
        title="Search Results"
        subtitle={`${filteredLeads.length} creators found`}
        action={
          <div className="text-sm text-muted">
            {filteredLeads.length} total results
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLeads.map((lead) => (
            <motion.div
              key={lead.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * parseInt(lead.id) }}
            >
              <Card
                title={lead.username}
                subtitle={lead.category}
                action={
                  <ActionButton
                    variant="ghost"
                    icon="👁️"
                    onClick={() => console.log('View profile:', lead.username)}
                  >
                    View Profile
                  </ActionButton>
                }
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Followers</span>
                    <span className="font-medium text-primary">{lead.followers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Engagement</span>
                    <span className="font-medium text-success">{lead.engagement}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Verification</span>
                    <StatusBadge variant={lead.verified ? 'free' : 'error'}>
                      {lead.verified ? 'Verified' : 'Unverified'}
                    </StatusBadge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Tier</span>
                    <StatusBadge
                      variant={lead.tier === 'nano' ? 'agency' :
                               lead.tier === 'mid' ? 'free' :
                               lead.tier === 'micro' ? 'unsure' : 'error'}
                    >
                      {lead.tier}
                    </StatusBadge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredLeads.length === 0 && (
          <div className="text-center py-xl">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="heading-3 mb-sm">No creators found</h3>
            <p className="text-secondary">Try adjusting your search criteria</p>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          title="Bulk Operations"
          subtitle="Manage multiple creators at once"
        >
          <div className="space-y-3">
            <ActionButton
              variant="ghost"
              icon="📊"
              className="w-full justify-start"
              onClick={() => console.log('Bulk scoring')}
            >
              Bulk Scoring
            </ActionButton>
            <ActionButton
              variant="ghost"
              icon="🏷️"
              className="w-full justify-start"
              onClick={() => console.log('Bulk tagging')}
            >
              Bulk Tagging
            </ActionButton>
            <ActionButton
              variant="ghost"
              icon="📤"
              className="w-full justify-start"
              onClick={() => console.log('Bulk export')}
            >
              Bulk Export
            </ActionButton>
          </div>
        </Card>

        <Card
          title="Analytics"
          subtitle="Search analytics and insights"
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center py-xs border-b border-border">
              <span className="text-sm text-muted">Total Searches</span>
              <span className="font-medium">1,234</span>
            </div>
            <div className="flex justify-between items-center py-xs border-b border-border">
              <span className="text-sm text-muted">Average Results</span>
              <span className="font-medium">12.5</span>
            </div>
            <div className="flex justify-between items-center py-xs border-b border-border">
              <span className="text-sm text-muted">Search Rate</span>
              <span className="font-medium">89%</span>
            </div>
          </div>
        </Card>

        <Card
          title="Recent Activity"
          subtitle="Your latest searches"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-sm">
              <span className="text-xs text-muted">2m ago</span>
              <span className="w-2 h-2 bg-info rounded-full"></span>
              <span className="text-sm">Searched: "tech_guru"</span>
            </div>
            <div className="flex items-center gap-sm">
              <span className="text-xs text-muted">15m ago</span>
              <span className="w-2 h-2 bg-success rounded-full"></span>
              <span className="text-sm">Found: 42 results</span>
            </div>
            <div className="flex items-center gap-sm">
              <span className="text-xs text-muted">1h ago</span>
              <span className="w-2 h-2 bg-warning rounded-full"></span>
              <span className="text-sm">Saved search: "macro_*"</span>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}