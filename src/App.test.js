import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('shows the landscape cover and all portrait screens for the bike tracker', () => {
  render(<App />);

  fireEvent.click(screen.getByText('Bike Rides Tracker').closest('[role="button"]'));

  const dialog = screen.getByRole('dialog', { name: 'Bike Rides Tracker' });
  expect(within(dialog).getByAltText('Bike Rides Tracker cover')).toHaveAttribute(
    'src', '/bike_tracking/thumbnail_bike_tracker.png'
  );
  expect(within(dialog).getByAltText('Bike Rides Tracker screen 1 of 8')).toHaveAttribute(
    'src', '/bike_tracking/1.png'
  );
  expect(within(dialog).getAllByRole('button', { name: /Show screen \d of 8/ })).toHaveLength(8);

  fireEvent.click(within(dialog).getByRole('button', { name: 'Show screen 8 of 8' }));
  expect(within(dialog).getByAltText('Bike Rides Tracker screen 8 of 8')).toHaveAttribute(
    'src', '/bike_tracking/8.png'
  );

  fireEvent.keyDown(window, { key: 'ArrowRight' });
  expect(within(dialog).getByAltText('Bike Rides Tracker screen 1 of 8')).toBeInTheDocument();

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
