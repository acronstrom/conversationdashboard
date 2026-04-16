import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StatsSummary from './StatsSummary';
import TopPerformers from './TopPerformers';
import DataTable from './DataTable';

// Mock data for all tests
const mockDataMap = new Map([
  [
    'Alpha Solution',
    {
      sumData: 100,
      data: {
        'ChatBot1': 60,
        'VoiceBot1': 30,
        'EmailBot1': 10,
      },
    },
  ],
  [
    'Beta Solution',
    {
      sumData: 50,
      data: {
        'ChatBot2': 50,
      },
    },
  ],
]);

const mockSelectedCustomers = ['Alpha Solution'];

// --- StatsSummary Tests ---
describe('StatsSummary', () => {
  it('renders all stat boxes with correct values', () => {
    render(
      <StatsSummary
        dataMap={mockDataMap}
        totalConversations={150}
        selectedCustomers={mockSelectedCustomers}
      />
    );
    expect(screen.getByText('Total Conversations')).toBeInTheDocument();
    expect(screen.getByText('Active Solutions')).toBeInTheDocument();
    expect(screen.getByText('Total Bots')).toBeInTheDocument();
    expect(screen.getByText('Chat Bots')).toBeInTheDocument();
    expect(screen.getByText('Voice Bots')).toBeInTheDocument();
    expect(screen.getByText('Email Bots')).toBeInTheDocument();
    expect(screen.getByText('Filtered Customers')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
    // Use stat label and closest('div') for value checks
    const activeSolutionsBox = screen.getByText('Active Solutions').closest('div');
    expect(within(activeSolutionsBox).getByText('2')).toBeInTheDocument();
    const totalBotsBox = screen.getByText('Total Bots').closest('div');
    expect(within(totalBotsBox).getByText('4')).toBeInTheDocument();
    const chatBotsBox = screen.getByText('Chat Bots').closest('div');
    expect(within(chatBotsBox).getByText('2')).toBeInTheDocument();
    const voiceBotsBox = screen.getByText('Voice Bots').closest('div');
    expect(within(voiceBotsBox).getByText('1')).toBeInTheDocument();
    const emailBotsBox = screen.getByText('Email Bots').closest('div');
    expect(within(emailBotsBox).getByText('1')).toBeInTheDocument();
  });

  it('shows "Showing all customers" when no customers are selected', () => {
    render(
      <StatsSummary
        dataMap={mockDataMap}
        totalConversations={150}
        selectedCustomers={[]}
      />
    );
    expect(screen.getByText('Showing all customers')).toBeInTheDocument();
  });
});

// --- TopPerformers Tests ---
describe('TopPerformers', () => {
  it('renders top 5 solutions and bots', () => {
    render(<TopPerformers dataMap={mockDataMap} />);
    expect(screen.getByText('Top 5 Solutions')).toBeInTheDocument();
    expect(screen.getByText('Top 5 Bots')).toBeInTheDocument();
    // Use getAllByText for ambiguous solution names
    expect(screen.getAllByText('Alpha Solution').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Beta Solution').length).toBeGreaterThan(0);
    expect(screen.getByText('ChatBot1')).toBeInTheDocument();
    expect(screen.getByText('VoiceBot1')).toBeInTheDocument();
    expect(screen.getByText('EmailBot1')).toBeInTheDocument();
    expect(screen.getByText('ChatBot2')).toBeInTheDocument();
  });

  it('shows "No data available" if no solutions', () => {
    render(<TopPerformers dataMap={new Map()} />);
    expect(screen.getAllByText('No data available').length).toBeGreaterThan(0);
  });
});

// --- DataTable Tests ---
describe('DataTable', () => {
  it('renders table rows for each solution', () => {
    render(<DataTable dataMap={mockDataMap} />);
    expect(screen.getByText('Alpha Solution')).toBeInTheDocument();
    expect(screen.getByText('Beta Solution')).toBeInTheDocument();
  });

  it('filters table rows by solution name', () => {
    render(<DataTable dataMap={mockDataMap} />);
    const filterBox = screen.getByLabelText('Filter by Solution Name');
    fireEvent.change(filterBox, { target: { value: 'Alpha' } });
    expect(screen.getByText('Alpha Solution')).toBeInTheDocument();
    expect(screen.queryByText('Beta Solution')).not.toBeInTheDocument();
  });

  it('expands and collapses a row', async () => {
    render(<DataTable dataMap={mockDataMap} />);
    // Find the expand button for Alpha Solution by row order
    const rows = screen.getAllByRole('row');
    const alphaRowIndex = rows.findIndex(row => row.textContent.includes('Alpha Solution'));
    const expandButtons = screen.getAllByRole('button', { name: /expand|collapse/i });
    const expandButton = expandButtons[alphaRowIndex - 1]; // -1 for header row
    await userEvent.click(expandButton);
    expect(screen.getByText('ChatBot1')).toBeInTheDocument();
    // Click to collapse
    await userEvent.click(expandButton);
    expect(screen.queryByText('ChatBot1')).not.toBeInTheDocument();
  });
}); 