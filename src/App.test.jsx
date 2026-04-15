import { render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('App', () => {
  it('renders the mode picker', () => {
    render(<App />);
    expect(screen.getByText('Welcome to Tweeeter')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Blue Pill (Redux)' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Red Pill (MST)' })).toBeTruthy();
  });
});
