import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ActionButton } from '../components/ActionButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { SearchInput } from '../components/SearchInput';
import { StatCard } from '../components/StatCard';

describe('ActionButton', () => {
  it('renders with children', () => {
    render(<ActionButton>Click me</ActionButton>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('renders with icon', () => {
    render(<ActionButton icon="🔍">Search</ActionButton>);
    expect(screen.getByText('🔍')).toBeInTheDocument();
  });

  it('renders all variants', () => {
    const { rerender } = render(<ActionButton variant="primary">Primary</ActionButton>);
    expect(screen.getByText('Primary')).toBeInTheDocument();

    rerender(<ActionButton variant="secondary">Secondary</ActionButton>);
    expect(screen.getByText('Secondary')).toBeInTheDocument();

    rerender(<ActionButton variant="ghost">Ghost</ActionButton>);
    expect(screen.getByText('Ghost')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<ActionButton loading>Loading</ActionButton>);
    expect(screen.getByText('Loading')).toBeInTheDocument();
  });
});

describe('StatusBadge', () => {
  it('renders with children', () => {
    render(<StatusBadge>Active</StatusBadge>);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders all variants', () => {
    const variants = ['agency', 'free', 'unsure', 'error', 'success', 'info', 'warning'] as const;

    variants.forEach((variant) => {
      const { container } = render(<StatusBadge variant={variant}>{variant}</StatusBadge>);
      expect(container.firstChild).toBeInTheDocument();
    });
  });
});

describe('Card', () => {
  it('renders with children', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('renders with title', () => {
    render(<Card title="Test Title">Content</Card>);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('renders with subtitle', () => {
    render(<Card subtitle="Test Subtitle">Content</Card>);
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
  });

  it('renders with action', () => {
    render(<Card action={<button>Action</button>}>Content</Card>);
    expect(screen.getByText('Action')).toBeInTheDocument();
  });
});

describe('SearchInput', () => {
  it('renders with placeholder', () => {
    render(<SearchInput placeholder="Search..." />);
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
  });

  it('renders with icon', () => {
    const { container } = render(<SearchInput icon="🔍" />);
    expect(container.querySelector('span')).toBeInTheDocument();
  });
});

describe('StatCard', () => {
  it('renders with title and value', () => {
    render(<StatCard title="Total" value={100} icon="📊" />);
    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('renders with icon', () => {
    render(<StatCard title="Test" value={50} icon="📊" />);
    expect(screen.getByText('📊')).toBeInTheDocument();
  });
});
