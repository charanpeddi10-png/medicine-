import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// The router reads the browser URL, so start every test on the home page.
beforeEach(() => {
  window.history.pushState({}, '', '/');
});

test('home page shows the Medicycle heading', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /medicycle/i })
  ).toBeInTheDocument();
});

test('Donate link in the navbar opens the donate page', () => {
  render(<App />);
  userEvent.click(screen.getByRole('link', { name: 'Donate' }));
  expect(
    screen.getByRole('heading', { name: /donate medicine/i })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/donate');
});

test('Contact link in the navbar opens the contact page', () => {
  render(<App />);
  userEvent.click(screen.getByRole('link', { name: 'Contact' }));
  expect(
    screen.getByRole('heading', { name: /contact us/i })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe('/contact');
});
