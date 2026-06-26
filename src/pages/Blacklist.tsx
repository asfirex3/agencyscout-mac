"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchInput } from '../components/SearchInput';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';

export function Blacklist() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newReason, setNewReason] = useState('');

  const [blacklist, setBlacklist] = useState([
    { id: '1', username: 'spam_bot_123', reason: 'Spam', addedAt: '2026-06-20', status: 'active' },
    { id: '2', username: 'fake_agency', reason: 'Fake Agency', addedAt: '2026-06-18', status: 'active' },
    { id: '3', username: 'scammer_xyz', reason: 'Scam attempt', addedAt: '2026-06-15', status: 'active' },
    { id: '4', username: 'old_spammer', reason: 'Repeated violations', addedAt: '2026-06-10', status: 'inactive' },
  ]);

  const filteredBlacklist = blacklist.filter(entry =>
    entry.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    if (newUsername.trim() && newReason.trim()) {
      setBlacklist([
        ...blacklist,
        {
          id: Date.now().toString(),
          username: newUsername,
          reason: newReason,
          addedAt: new Date().toISOString().split('T')[0],
          status: 'active',
        },
      ]);
      setNewUsername('');
      setNewReason('');
      setShowAddModal(false);
    }
  };

  const handleRemove = (id: string) => {
    setBlacklist(blacklist.filter(entry => entry.id !== id));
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
          <h1 className="heading-1">Blacklist</h1>
          <p className="text-secondary mt-xs">Manage blocked users and agencies</p>
        </div>
        <ActionButton
          variant="primary"
          icon="➕"
          onClick={() => setShowAddModal(true)}
        >
          Add Entry
        </ActionButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{blacklist.length}</div>
            <div className="text-sm text-muted mt-xs">Total Entries</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-success">{blacklist.filter(b => b.status === 'active').length}</div>
            <div className="text-sm text-muted mt-xs">Active Blocks</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning">{blacklist.filter(b => b.status === 'inactive').length}</div>
            <div className="text-sm text-muted mt-xs">Inactive</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-3xl font-bold text-info">{new Set(blacklist.map(b => b.reason)).size}</div>
            <div className="text-sm text-muted mt-xs">Unique Reasons</div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card title="Search & Filter" subtitle="Find blocked entries">
        <SearchInput
          placeholder="Search by username or reason..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon="🔍"
        />
      </Card>

      {/* Blacklist Table */}
      <Card
        title="Blocked Users"
        subtitle={`${filteredBlacklist.length} entries`}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-sm px-md text-secondary font-medium">Username</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Reason</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Added</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Status</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBlacklist.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-border hover:bg-bg-hover transition-colors"
                >
                  <td className="py-sm px-md font-medium text-primary">{entry.username}</td>
                  <td className="py-sm px-md text-secondary">{entry.reason}</td>
                  <td className="py-sm px-md text-muted">{entry.addedAt}</td>
                  <td className="py-sm px-md">
                    <StatusBadge variant={entry.status === 'active' ? 'error' : 'unsure'}>
                      {entry.status}
                    </StatusBadge>
                  </td>
                  <td className="py-sm px-md">
                    <ActionButton
                      variant="ghost"
                      icon="🗑️"
                      onClick={() => handleRemove(entry.id)}
                    >
                      Remove
                    </ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredBlacklist.length === 0 && (
            <div className="text-center py-xl">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="heading-3 mb-sm">No blocked users</h3>
              <p className="text-secondary">Your blacklist is empty</p>
            </div>
          )}
        </div>
      </Card>

      {/* Add Modal */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-bg-primary border border-border rounded-2xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="heading-2 mb-lg">Add to Blacklist</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Username</label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="@username"
                  className="luxury-input w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-secondary mb-xs block">Reason</label>
                <input
                  type="text"
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  placeholder="Why is this user blocked?"
                  className="luxury-input w-full"
                />
              </div>

              <div className="flex gap-xs justify-end pt-md">
                <ActionButton
                  variant="ghost"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </ActionButton>
                <ActionButton
                  variant="primary"
                  icon="➕"
                  onClick={handleAdd}
                >
                  Add to Blacklist
                </ActionButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
