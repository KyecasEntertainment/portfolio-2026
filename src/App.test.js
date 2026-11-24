import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the portfolio navigation', () => {
  window.history.pushState({}, '', '/');

  render(<App />);

  expect(screen.getByRole('button', { name: /about/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /resume/i })).toBeInTheDocument();
});

test('renders the resume pdf page on the resume route', () => {
  window.history.pushState({}, '', '/resume');

  render(<App />);

  expect(screen.getByRole('heading', { name: /resume 2026/i })).toBeInTheDocument();
  expect(screen.getByTitle(/resume 2026/i)).toBeInTheDocument();
});

test('shows the landscape cover and all portrait screens for the bike tracker', () => {
  window.history.pushState({}, '', '/');

  render(<App />);

  const projectTitle = 'Kyecas: Bike Tracker App';
  fireEvent.click(screen.getByText(projectTitle).closest('[role="button"]'));

  const dialog = screen.getByRole('dialog', { name: projectTitle });
  expect(within(dialog).getByAltText(`${projectTitle} cover`)).toHaveAttribute(
    'src', '/bike_tracking/thumbnail_bike_tracker.png'
  );
  expect(within(dialog).getByAltText(`${projectTitle} screen 1 of 8`)).toHaveAttribute(
    'src', '/bike_tracking/1.png'
  );
  expect(within(dialog).getAllByRole('button', { name: /Show screen \d of 8/ })).toHaveLength(8);

  fireEvent.click(within(dialog).getByRole('button', { name: 'Show screen 8 of 8' }));
  expect(within(dialog).getByAltText(`${projectTitle} screen 8 of 8`)).toHaveAttribute(
    'src', '/bike_tracking/8.png'
  );

  fireEvent.keyDown(window, { key: 'ArrowRight' });
  expect(within(dialog).getByAltText(`${projectTitle} screen 1 of 8`)).toBeInTheDocument();

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
