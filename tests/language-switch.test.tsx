import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render } from '@testing-library/react-native';

import { LanguageSwitch } from '@/components/language-switch';

describe('LanguageSwitch', () => {
  it('shows the open languages and marks only the current one selected', async () => {
    const screen = await render(<LanguageSwitch onChange={() => {}} track="ES" />);
    for (const name of ['English', 'German', 'Spanish'])
      expect(screen.getByRole('tab', { name })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Spanish' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'German' })).not.toBeSelected();
  });

  it('reports the chosen language', async () => {
    const onChange = jest.fn();
    const screen = await render(<LanguageSwitch onChange={onChange} track="EN" />);
    await fireEvent.press(screen.getByRole('tab', { name: 'German' }));
    expect(onChange).toHaveBeenCalledWith('DE');
  });
});
