import { describe, it, expect } from 'vitest';

import { findCountryOption } from './find-country-option';
import type { CountryOptionLike } from './find-country-option';

const options: CountryOptionLike[] = [
  { id: 'gb', label: 'United Kingdom', value: 'gb' },
  { id: 'fr', label: 'France', value: 'fr' },
  { id: 'us', label: 'United States', value: 'us' },
];

describe('findCountryOption', () => {
  describe('when the input matches an option label', () => {
    it('should return the option case-insensitively', () => {
      // Arrange
      const input = 'united kingdom';

      // Act
      const result = findCountryOption(input, options);

      // Assert
      expect(result).toEqual(options[0]);
    });
  });

  describe('when the input is a lowercase ISO code', () => {
    it('should return the matching option', () => {
      // Arrange
      const input = 'fr';

      // Act
      const result = findCountryOption(input, options);

      // Assert
      expect(result).toEqual(options[1]);
    });
  });

  describe('when the input matches via resolved country code from a label', () => {
    it('should return the option when the label maps to a known code', () => {
      // Arrange
      const input = 'United Kingdom';

      // Act
      const result = findCountryOption(input, options);

      // Assert
      expect(result).toEqual(options[0]);
    });
  });

  describe('when the input matches an explicit isoCode', () => {
    it('should return the option with the matching isoCode', () => {
      // Arrange
      const extendedOptions = [{ id: 'de', label: 'Deutschland', isoCode: 'de' }];
      const input = 'de';

      // Act
      const result = findCountryOption(input, extendedOptions);

      // Assert
      expect(result).toEqual(extendedOptions[0]);
    });
  });

  describe('when the input is empty', () => {
    it('should return null', () => {
      // Arrange
      // Act
      const result = findCountryOption('   ', options);

      // Assert
      expect(result).toBeNull();
    });
  });
});
