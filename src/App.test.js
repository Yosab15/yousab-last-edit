import { render, screen } from '@testing-library/react';
import App from './App';

test('renders your name in the header', () => {
  render(<App />);
  // Look for your name specifically in the header's h1 element
  const headerName = screen.getByRole('heading', { level: 1, name: /yousab mina/i });
  expect(headerName).toBeInTheDocument();
});
