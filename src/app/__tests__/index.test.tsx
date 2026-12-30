import { render, screen } from '@testing-library/react-native';

import HomeScreen from '../index';

it('renders the home screen', async () => {
  await render(<HomeScreen />);
  expect(screen.getByText('Vin')).toBeOnTheScreen();
});
