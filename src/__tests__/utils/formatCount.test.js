import formatCount from '../../utils/formatCount';

describe('formatCount', () => {
  it('keeps numbers under 1000 as they are', () => {
    expect(formatCount(0)).toBe('0');
    expect(formatCount(999)).toBe('999');
  });

  it('shows thousands with one decimal and a k', () => {
    expect(formatCount(1000)).toBe('1k');
    expect(formatCount(8439)).toBe('8.4k');
    expect(formatCount(21856)).toBe('21.9k');
  });
});
