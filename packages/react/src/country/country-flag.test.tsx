import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '#test-utils';

import { CountryFlag } from './country-flag';
import { CountryFlagProvider } from './flag-provider';

describe('CountryFlag', () => {
  describe('when a flag image fails to load', () => {
    it('should remove the image from the document', () => {
      // Arrange
      const { container } = render(
        <CountryFlagProvider getFlagUrl={() => 'https://example.com/gb.svg'}>
          <CountryFlag isoCode="gb" />
        </CountryFlagProvider>
      );

      const image = container.querySelector('img');
      expect(image).not.toBeNull();

      // Act
      fireEvent.error(image!);

      // Assert
      expect(container.querySelector('img')).toBeNull();
    });
  });

  describe('when an explicit src is provided', () => {
    it('should render the flag using the src prop', () => {
      // Arrange
      // Act
      const { container } = render(<CountryFlag isoCode="gb" src="https://example.com/custom.svg" />);

      // Assert
      expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/custom.svg');
    });
  });

  describe('when no flag url is available', () => {
    it('should render nothing', () => {
      // Arrange
      const getFlagUrl = vi.fn(() => undefined);

      // Act
      const { container } = render(
        <CountryFlagProvider getFlagUrl={getFlagUrl}>
          <CountryFlag isoCode="gb" />
        </CountryFlagProvider>
      );

      // Assert
      expect(container).toBeEmptyDOMElement();
    });
  });
});
