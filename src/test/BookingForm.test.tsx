/**
 * Unit Test for BookingForm functionality
 * Demonstrates testing with React Testing Library and Vitest
 * Tests form rendering and basic validation
 */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import QuickBookingPanel from '../components/QuickBookingPanel';

// Mock flight data for testing
const mockFlight = {
  id: 1,
  airline: 'SharathAirline',
  flightNo: 'SH100',
  from: 'Delhi (DEL)',
  to: 'Mumbai (BOM)',
  departure: '2025-02-15T08:30:00',
  arrival: '2025-02-15T10:15:00',
  price: 4200,
  seats: 120
};

// Mock functions
const mockOnClose = vi.fn();
const mockOnBookingComplete = vi.fn();

describe('QuickBookingPanel', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  it('renders booking form when visible', () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={true}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    // Check if form elements are rendered
    expect(screen.getByText('Quick Booking')).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
    expect(screen.getByText('Gender')).toBeInTheDocument();
    expect(screen.getByLabelText(/number of passengers/i)).toBeInTheDocument();
  });

  it('does not render when not visible', () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={false}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    // Form should not be visible
    expect(screen.queryByText('Quick Booking')).not.toBeInTheDocument();
  });

  it('displays flight information correctly', () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={true}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    // Check flight details are displayed
    expect(screen.getByText(mockFlight.flightNo)).toBeInTheDocument();
    expect(screen.getByText(`${mockFlight.from} → ${mockFlight.to}`)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={true}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    // Try to submit form without filling required fields
    const submitButton = screen.getByRole('button', { name: /confirm booking/i });
    fireEvent.click(submitButton);

    // Wait for validation messages
    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/age is required/i)).toBeInTheDocument();
      expect(screen.getByText(/gender is required/i)).toBeInTheDocument();
    });
  });

  it('updates total price based on passenger count', async () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={true}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    const passengersInput = screen.getByLabelText(/number of passengers/i);
    
    // Change passenger count to 2
    fireEvent.change(passengersInput, { target: { value: '2' } });

    // Wait for the price to update
    await waitFor(() => {
      const expectedTotal = mockFlight.price * 2;
      expect(screen.getByText(`₹${expectedTotal.toLocaleString('en-IN')}`)).toBeInTheDocument();
    });
  });

  it('calls onClose when close button is clicked', () => {
    render(
      <QuickBookingPanel
        flight={mockFlight}
        isVisible={true}
        onClose={mockOnClose}
        onBookingComplete={mockOnBookingComplete}
      />
    );

    const closeButton = screen.getByRole('button', { name: '' }); // X button has no text
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});