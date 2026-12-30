import { fireEvent, render, screen } from '@testing-library/react-native';
import SearchBar from '@/components/SearchBar';

describe('SearchBar', () => {
  it('shows its placeholder and reports one press', async () => {
    const onPress = jest.fn();
    await render(<SearchBar placeholder="Search for a movie" onPress={onPress} />);
    expect(screen.getByPlaceholderText('Search for a movie')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Search for a movie' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('cannot be typed in, so no keyboard opens', async () => {
    await render(<SearchBar placeholder="Search for a movie" />);
    expect(screen.getByPlaceholderText('Search for a movie').props.editable).toBe(false);
  });
});
