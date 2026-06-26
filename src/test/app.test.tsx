import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText('AgencyScout')).toBeInTheDocument();
  });

  it('shows sidebar navigation', () => {
    render(<App />);
    // Use getAllByText because "Dashboard" appears in both sidebar and page title
    expect(screen.getAllByText('Dashboard').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Search').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Templates').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('A/B Report')).toBeInTheDocument();
    expect(screen.getAllByText('Blacklist').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Outreach').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Audit').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Settings').length).toBeGreaterThanOrEqual(1);
  });

  it('shows dashboard by default', () => {
    render(<App />);
    expect(screen.getByText('Agency overview and key metrics')).toBeInTheDocument();
  });

  it('has navigation buttons in sidebar', () => {
    render(<App />);

    // Verify all 8 navigation buttons exist
    const buttons = screen.getAllByRole('button');
    const navButtons = buttons.filter(btn =>
      btn.textContent?.includes('📊') ||
      btn.textContent?.includes('🔍') ||
      btn.textContent?.includes('📋') ||
      btn.textContent?.includes('📈') ||
      btn.textContent?.includes('🛡️') ||
      btn.textContent?.includes('📧') ||
      btn.textContent?.includes('⚙️')
    );

    expect(navButtons.length).toBeGreaterThanOrEqual(8);
  });

  it('shows AI Agent status in sidebar', () => {
    render(<App />);
    expect(screen.getAllByText('AI Agent').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });
});
