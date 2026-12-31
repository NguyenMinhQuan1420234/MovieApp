import { fireEvent, render, screen } from '@testing-library/react-native';
import Index from '@/app/(tabs)/index';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }));

describe('Home screen', () => {
  it('opens Search when the search bar is pressed', async () => {
    await render(<Index />);
    await fireEvent.press(screen.getByRole('button', { name: 'Search for a movie' }));
    expect(mockPush).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith('/search');
  });
});
