import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SingleTestView } from './SingleTestView';

describe('SingleTestView', () => {
  const props = {
    testSlug: 'enrich-marital-satisfaction',
    onBack: vi.fn(),
    onNavigateHome: vi.fn(),
    onSelectOtherTest: vi.fn(),
    onNavigateContact: vi.fn(),
  };

  it('renders first question and progress', () => {
    render(<SingleTestView {...props} />);
    expect(screen.getByText(/پرسش 1 از 10/)).toBeInTheDocument();
  });

  it('does not advance without selecting an option', () => {
    render(<SingleTestView {...props} />);
    const next = screen.getByRole('button', { name: 'پرسش بعدی' });
    expect(next).toBeDisabled();
  });

  it('resets when testSlug changes', () => {
    const { rerender } = render(<SingleTestView {...props} />);
    // select first option
    const option = screen.getAllByRole('button')[0];
    fireEvent.click(option);
    rerender(<SingleTestView {...props} testSlug="gottman-divorce-predictor" />);
    expect(screen.getByText(/پرسش 1 از/)).toBeInTheDocument();
  });
});