"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { StatCard } from '../components/StatCard';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { SearchInput } from '../components/SearchInput';

export function ABReport() {
  const [reportPeriod, setReportPeriod] = useState('daily');
  const [selectedCampaign, setSelectedCampaign] = useState('');

  // Sample data for A/B testing reports
  const reports = [
    {
      id: '1',
      campaign: 'Summer Campaign 2024',
      impressions: 850000,
      clicks: 45000,
      conversion: 3.2,
      revenue: 125000,
      status: 'completed',
      performance: 'high',
    },
    {
      id: '2',
      campaign: 'New Product Launch',
      impressions: 420000,
      clicks: 28000,
      conversion: 2.8,
      revenue: 89000,
      status: 'active',
      performance: 'medium',
    },
    {
      id: '3',
      campaign: 'Holiday Special',
      impressions: 920000,
      clicks: 38000,
      conversion: 4.1,
      revenue: 156000,
      status: 'completed',
      performance: 'very_high',
    },
    {
      id: '4',
      campaign: 'Brand Awareness',
      impressions: 680000,
      clicks: 22000,
      conversion: 1.9,
      revenue: 43000,
      status: 'planned',
      performance: 'low',
    },
  ];

  const filteredReports = reports.filter(report =>
    selectedCampaign ? report.campaign.toLowerCase().includes(selectedCampaign.toLowerCase()) : true
  );

  const calculateROI = (revenue: number, impressions: number) => {
    return ((revenue / impressions) * 1000).toFixed(2);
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
          <h1 className="heading-1">A/B Testing Report</h1>
          <p className="text-secondary mt-xs">Campaign performance and results analysis</p>
        </div>
        <div className="flex gap-xs">
          <ActionButton
            variant="ghost"
            icon="📊"
            onClick={() => console.log('Export report')}
          >
            Export Report
          </ActionButton>
          <ActionButton
            variant="primary"
            icon="➕"
            onClick={() => console.log('Create new test')}
          >
            New Test
          </ActionButton>
        </div>
      </div>

      {/* Controls */}
      <Card
        title="Report Controls"
        subtitle="Filter and analyze A/B test results"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-secondary">Report Period</label>
              <select
                value={reportPeriod}
                onChange={(e) => setReportPeriod(e.target.value)}
                className="luxury-input"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </div>

            <div className="flex flex-col space-y-xs">
              <label className="text-sm font-medium text-secondary">Campaign Filter</label>
              <SearchInput
                placeholder="Filter by campaign name..."
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
                icon="🔍"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Campaigns" value={reports.length} icon="📋" accentColor="var(--info)" />
        <StatCard title="Completed" value={reports.filter(r => r.status === 'completed').length} icon="✅" accentColor="var(--success)" />
        <StatCard title="Average Conversion" value="3.0%" icon="📈" accentColor="var(--gold-primary)" />
        <StatCard title="Total Revenue" value="$413,000" icon="💰" accentColor="var(--success)" />
      </div>

      {/* Reports Table */}
      <Card
        title="Campaign Performance"
        subtitle="Detailed analysis of A/B test campaigns"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-sm px-md text-secondary font-medium">Campaign</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Impressions</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Clicks</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Conversion</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Revenue</th>
                <th className="text-left py-sm px-md text-secondary font-medium">ROI</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Status</th>
                <th className="text-left py-sm px-md text-secondary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-border hover:bg-bg-hover transition-colors"
                >
                  <td className="py-sm px-md font-medium">{report.campaign}</td>
                  <td className="py-sm px-md text-muted">{report.impressions.toLocaleString()}</td>
                  <td className="py-sm px-md text-muted">{report.clicks.toLocaleString()}</td>
                  <td className="py-sm px-md">
                    <div className="flex items-center gap-xs">
                      <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-info"
                          style={{ width: `${report.conversion}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-info">{report.conversion}%</span>
                    </div>
                  </td>
                  <td className="py-sm px-md font-medium text-success">
                    ${report.revenue.toLocaleString()}
                  </td>
                  <td className="py-sm px-md text-muted">{calculateROI(report.revenue, report.impressions)}x</td>
                  <td className="py-sm px-md">
                    <StatusBadge
                      variant={report.status === 'completed' ? 'success' :
                               report.status === 'active' ? 'info' :
                               report.status === 'planned' ? 'warning' : 'error'}
                    >
                      {report.status}
                    </StatusBadge>
                  </td>
                  <td className="py-sm px-md">
                    <div className="flex gap-xs">
                      <ActionButton
                        variant="ghost"
                        icon="👁️"
                        onClick={() => console.log('View details', report.id)}
                      />
                      <ActionButton
                        variant="ghost"
                        icon="📊"
                        onClick={() => console.log('Analyze', report.id)}
                      />
                      <ActionButton
                        variant="ghost"
                        icon="✏️"
                        onClick={() => console.log('Edit', report.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title="Top Performing Campaigns"
          subtitle="Highest conversion rates"
        >
          <div className="space-y-4">
            {reports
              .filter(r => r.performance === 'very_high' || r.performance === 'high')
              .map((report) => (
                <div key={report.id} className="flex items-center justify-between py-sm border-b border-border">
                  <div>
                    <div className="text-sm font-medium">{report.campaign}</div>
                    <div className="text-xs text-muted">{report.status}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-success">{report.conversion}% conversion</div>
                    <div className="text-xs text-muted">${report.revenue.toLocaleString()}</div>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card
          title="Performance Issues"
          subtitle="Campaigns underperforming"
        >
          <div className="space-y-4">
            {reports
              .filter(r => r.performance === 'low' || r.performance === 'medium')
              .map((report) => (
                <div key={report.id} className="flex items-center justify-between py-sm border-b border-border">
                  <div>
                    <div className="text-sm font-medium">{report.campaign}</div>
                    <div className="text-xs text-muted">{report.status}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-warning">{report.conversion}% conversion</div>
                    <div className="text-xs text-muted">${report.revenue.toLocaleString()}</div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}