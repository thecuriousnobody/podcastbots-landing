import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders hero section', () => {
    render(<App />);
    expect(screen.getByText('Potentiating')).toBeInTheDocument();
    expect(screen.getByText('Podcasters')).toBeInTheDocument();
  });

  test('renders waitlist form', () => {
    render(<App />);
    const emailInput = screen.getByPlaceholderText(/Enter email to get early access/i);
    const joinButton = screen.getByText(/Join Waitlist/i);
    expect(emailInput).toBeInTheDocument();
    expect(joinButton).toBeInTheDocument();
  });

  test('renders feature cards', () => {
    render(<App />);
    expect(screen.getByText('Smart Guest Discovery')).toBeInTheDocument();
    expect(screen.getByText('Personalized Outreach Assistant')).toBeInTheDocument();
  });
});
