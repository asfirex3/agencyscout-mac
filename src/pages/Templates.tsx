"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../components/StatCard';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { SearchInput } from '../components/SearchInput';

export function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [templateSearch, setTemplateSearch] = useState('');

  // Sample templates data
  const templates = [
    {
      id: '1',
      name: 'Tech Creator Bundle',
      description: 'Perfect for tech influencers and early adopters',
      category: 'Technology',
      followers: 50000,
      engagement: 8.5,
      verified: true,
      price: 2500,
      trending: true,
    },
    {
      id: '2',
      name: 'Creative Studio Pack',
      description: 'Ideal for creative agencies and content creators',
      category: 'Creative',
      followers: 25000,
      engagement: 7.2,
      verified: false,
      price: 1800,
      trending: false,
    },
    {
      id: '3',
      name: 'Business Leader Series',
      description: 'Target established business professionals',
      category: 'Business',
      followers: 15000,
      engagement: 6.8,
      verified: true,
      price: 3200,
      trending: true,
    },
    {
      id: '4',
      name: 'Marketing Expert Collection',
      description: 'Specialized in marketing and growth hacking',
      category: 'Marketing',
      followers: 8000,
      engagement: 9.2,
      verified: false,
      price: 1500,
      trending: false,
    },
  ];

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(templateSearch.toLowerCase()) ||
    template.category.toLowerCase().includes(templateSearch.toLowerCase())
  );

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
          <h1 className="heading-1">Templates</h1>
          <p className="text-secondary mt-xs">Predefined creator bundles and packages</p>
        </div>
        <ActionButton
          variant="primary"
          icon="➕"
          onClick={() => console.log('Create new template')}
        >
          Create Template
        </ActionButton>
      </div>

      {/* Search and Filters */}
      <Card
        title="Template Library"
        subtitle="Browse and filter available creator templates"
      >
        <div className="space-y-6">
          <SearchInput
            placeholder="Search templates by name or category..."
            value={templateSearch}
            onChange={(e) => setTemplateSearch(e.target.value)}
            icon="🔍"
          />

          <div className="flex gap-xs flex-wrap">
            <StatusBadge variant="agency">Tech</StatusBadge>
            <StatusBadge variant="free">Creative</StatusBadge>
            <StatusBadge variant="unsure">Business</StatusBadge>
            <StatusBadge variant="error">Marketing</StatusBadge>
          </div>
        </div>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              title={template.name}
              subtitle={template.category}
              action={
                <ActionButton
                  variant="primary"
                  icon="👁️"
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  View Details
                </ActionButton>
              }
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Followers</span>
                  <span className="font-medium text-primary">{template.followers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Engagement</span>
                  <span className="font-medium text-success">{template.engagement}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Verification</span>
                  <StatusBadge variant={template.verified ? 'free' : 'error'}>
                    {template.verified ? 'Verified' : 'Unverified'}
                  </StatusBadge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Price</span>
                  <span className="font-medium text-primary">${template.price}</span>
                </div>
                {template.trending && (
                  <div className="flex items-center gap-xs">
                    <span className="w-2 h-2 bg-warning rounded-full"></span>
                    <span className="text-xs text-warning">Trending</span>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Template Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Templates" value={templates.length} icon="📋" accentColor="var(--info)" />
        <StatCard title="Trending" value={templates.filter(t => t.trending).length} icon="🔥" accentColor="var(--warning)" />
        <StatCard title="Verified" value={templates.filter(t => t.verified).length} icon="✓" accentColor="var(--success)" />
        <StatCard title="Avg Price" value={`$${Math.round(templates.reduce((sum, t) => sum + t.price, 0) / templates.length)}`} icon="💰" accentColor="var(--gold-primary)" />
      </div>

      {/* Template Details Modal */}
      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedTemplate(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-bg-primary border border-border rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {templates.filter(t => t.id === selectedTemplate).map((template) => (
              <div key={template.id} className="space-y-6">
                <div className="flex justify-between items-start">
                  <h2 className="heading-2">{template.name}</h2>
                  <ActionButton
                    variant="ghost"
                    icon="✕"
                    onClick={() => setSelectedTemplate(null)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-muted">Description</span>
                      <p className="text-primary mt-xs">{template.description}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted">Category</span>
                      <p className="text-primary mt-xs font-medium">{template.category}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted">Followers</span>
                      <p className="text-primary mt-xs font-medium">{template.followers.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-muted">Engagement Rate</span>
                      <p className="text-success mt-xs font-medium">{template.engagement}%</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted">Verified</span>
                      <div className="mt-xs">
                        <StatusBadge variant={template.verified ? 'free' : 'error'}>
                          {template.verified ? 'Yes' : 'No'}
                        </StatusBadge>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-muted">Price</span>
                      <p className="text-primary mt-xs font-medium text-xl">
                        ${template.price}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ActionButton
                    variant="primary"
                    icon="📥"
                    onClick={() => console.log('Download template', template.id)}
                  >
                    Download Template
                  </ActionButton>
                  <ActionButton
                    variant="secondary"
                    icon="✏️"
                    onClick={() => console.log('Edit template', template.id)}
                  >
                    Edit Template
                  </ActionButton>
                  <ActionButton
                    variant="ghost"
                    icon="🗑️"
                    onClick={() => console.log('Delete template', template.id)}
                  >
                    Delete Template
                  </ActionButton>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}