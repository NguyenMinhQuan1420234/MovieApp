import { fireEvent, render, screen } from '@testing-library/react-native';
import SearchBar from '@/components/SearchBar';

describe('SearchBar', () => {
  it('shows its placeholder and reports a press', async () => {
    const onPress = jest.fn();
    await render(<SearchBar placeholder="Search for a movie" onPress={onPress} />);
    await fireEvent.press(screen.getByPlaceholderText('Search for a movie'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
