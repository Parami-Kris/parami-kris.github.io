import { render, screen } from '@testing-library/react';
import App from './App';

test('leads with name, role and projects', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/AI Engineer/);
  expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Finvest' })).toBeInTheDocument();
});
