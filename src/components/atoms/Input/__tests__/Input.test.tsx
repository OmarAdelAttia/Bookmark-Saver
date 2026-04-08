import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '../Input';

describe('Input', () => {
  it('renders with a label', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(<Input label="Name" error="Name is required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Name is required');
  });

  it('marks input as aria-invalid on error', () => {
    render(<Input label="Name" error="Required" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('calls onChange when user types', async () => {
    const onChange = jest.fn();
    render(<Input label="Field" onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox'), 'hello');
    expect(onChange).toHaveBeenCalled();
  });

  it('renders hint text when no error', () => {
    render(<Input label="Field" hint="Some hint" />);
    expect(screen.getByText('Some hint')).toBeInTheDocument();
  });

  it('shows required asterisk', () => {
    render(<Input label="Title" required />);
    expect(screen.getByText('*', { exact: false })).toBeInTheDocument();
  });
});
