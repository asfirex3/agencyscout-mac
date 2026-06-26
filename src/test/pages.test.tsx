import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Dashboard } from '../pages/Dashboard';
import { Search } from '../pages/Search';
import { Templates } from '../pages/Templates';
import { ABReport } from '../pages/ABReport';
import { Blacklist } from '../pages/Blacklist';
import { Outreach } from '../pages/Outreach';
import { Audit } from '../pages/Audit';
import { Settings } from '../pages/Settings';

describe('Dashboard Page', () => {
  it('renders without crashing', () => {
    render(<Dashboard />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('shows stats', () => {
    render(<Dashboard />);
    expect(screen.getByText('Total Leads')).toBeInTheDocument();
  });

  it('shows leads table', () => {
    render(<Dashboard />);
    expect(screen.getByText('Top Leads')).toBeInTheDocument();
  });
});

describe('Search Page', () => {
  it('renders without crashing', () => {
    render(<Search />);
    expect(screen.getByText('Search')).toBeInTheDocument();
  });

  it('shows search input', () => {
    render(<Search />);
    expect(screen.getByPlaceholderText(/search by username/i)).toBeInTheDocument();
  });
});

describe('Templates Page', () => {
  it('renders without crashing', () => {
    render(<Templates />);
    expect(screen.getByText('Templates')).toBeInTheDocument();
  });

  it('shows template library', () => {
    render(<Templates />);
    expect(screen.getByText('Template Library')).toBeInTheDocument();
  });
});

describe('ABReport Page', () => {
  it('renders without crashing', () => {
    render(<ABReport />);
    expect(screen.getByText('A/B Testing Report')).toBeInTheDocument();
  });

  it('shows campaigns table', () => {
    render(<ABReport />);
    expect(screen.getByText('Campaign Performance')).toBeInTheDocument();
  });
});

describe('Blacklist Page', () => {
  it('renders without crashing', () => {
    render(<Blacklist />);
    expect(screen.getByText('Blacklist')).toBeInTheDocument();
  });

  it('shows blocked users table', () => {
    render(<Blacklist />);
    expect(screen.getByText('Blocked Users')).toBeInTheDocument();
  });
});

describe('Outreach Page', () => {
  it('renders without crashing', () => {
    render(<Outreach />);
    expect(screen.getByText('Outreach')).toBeInTheDocument();
  });

  it('shows campaigns list', () => {
    render(<Outreach />);
    expect(screen.getByText('Campaigns')).toBeInTheDocument();
  });
});

describe('Audit Page', () => {
  it('renders without crashing', () => {
    render(<Audit />);
    expect(screen.getByText('Audit Log')).toBeInTheDocument();
  });

  it('shows audit events table', () => {
    render(<Audit />);
    expect(screen.getByText('Audit Events')).toBeInTheDocument();
  });
});

describe('Settings Page', () => {
  it('renders without crashing', () => {
    render(<Settings />);
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('shows tabs', () => {
    render(<Settings />);
    expect(screen.getByText('General')).toBeInTheDocument();
    expect(screen.getByText('Appearance')).toBeInTheDocument();
    expect(screen.getByText('Cloud Sync')).toBeInTheDocument();
  });
});
