import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

vi.mock('./services/foodsharebook_api', async (importOriginal) => {
  const mod = await importOriginal();
  mod.api.get = vi.fn(() => new Promise(() => {}));
  return mod;
});

it('renders without crashing', () => {
  const { unmount } = render(<App />);
  unmount();
});
