import { render } from '@testing-library/react';
import Page from './page';

describe('Page', () => {
  it('introduces the GeoWizr field guide', () => {
    const { getByRole, getByText } = render(<Page />);

    expect(
      getByRole('heading', { name: 'Read the road. Place the world.' }),
    ).toBeTruthy();
    expect(getByText('Learn the world by its clues.')).toBeTruthy();
  });
});
