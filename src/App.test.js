import { render, screen } from '@testing-library/react';
import App from './App';

test('renders formtal planner app', () => {
  render(<App />);
  const plannerElement = screen.getByText(/formtal/i);
  expect(plannerElement).toBeInTheDocument();
});
