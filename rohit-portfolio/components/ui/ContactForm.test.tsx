import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ContactForm } from './ContactForm';

// Mock framer-motion to avoid animation issues in jsdom
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  return {
    ...actual,
    motion: {
      ...actual.motion,
      div: ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
        <div {...props}>{children}</div>
      ),
      section: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <section {...props}>{children}</section>
      ),
      span: ({ children, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
        <span {...props}>{children}</span>
      ),
    },
  };
});

describe('ContactForm', () => {
  it('(a) submitting with all fields empty shows 3 error messages', () => {
    render(<ContactForm />);

    const submitButton = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitButton);

    // All three error messages should appear
    const alerts = screen.getAllByRole('alert');
    expect(alerts).toHaveLength(3);

    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/message is required/i)).toBeInTheDocument();
  });

  it('(b) submitting with invalid email shows email error', () => {
    render(<ContactForm />);

    // Fill name and message, leave email invalid
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'Rohit' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'not-an-email' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Hello there!' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    // Name and message errors should NOT appear
    expect(screen.queryByText(/name is required/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/message is required/i)).not.toBeInTheDocument();
  });

  it('(c) submitting with all valid fields shows success message and hides errors', () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'Rohit Kumar' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'rohit@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Great portfolio!' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    // Success state should be shown
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();

    // No error alerts
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
