import { describe, expect, it, vi } from 'vitest';

import {
  formatDateInput,
  normalizeSelectedDate,
  parsePastedDateInput,
  parseStrictDateInput,
  resolveDateInput,
} from './date-input';

describe('formatDateInput', () => {
  describe('when no value is provided', () => {
    it('should return an empty string', () => {
      // Arrange
      // Act
      const result = formatDateInput(undefined, 'DD/MM/YYYY');

      // Assert
      expect(result).toBe('');
    });
  });

  describe('when a value is provided', () => {
    it('should format using the input format', () => {
      // Arrange
      const value = new Date(2024, 0, 15);

      // Act
      const result = formatDateInput(value, 'DD/MM/YYYY');

      // Assert
      expect(result).toBe('15/01/2024');
    });
  });

  describe('when the value cannot be formatted', () => {
    it('should return an empty string', () => {
      // Arrange
      const invalid = new Date(Number.NaN);

      // Act
      const result = formatDateInput(invalid, 'DD/MM/YYYY');

      // Assert
      expect(result).toBe('');
    });
  });
});

describe('parseStrictDateInput', () => {
  describe('when the input matches the format exactly', () => {
    it('should return the parsed date', () => {
      // Arrange
      // Act
      const result = parseStrictDateInput('15/01/2024', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual(new Date(2024, 0, 15));
    });
  });

  describe('when the input omits leading zeros', () => {
    it('should return undefined', () => {
      // Arrange
      // Act
      const result = parseStrictDateInput('3/04/2026', 'DD/MM/YYYY');

      // Assert
      expect(result).toBeUndefined();
    });
  });
});

describe('resolveDateInput', () => {
  describe('when the input is empty', () => {
    it('should be valid without a date', () => {
      // Arrange
      // Act
      const result = resolveDateInput('', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: true });
    });
  });

  describe('when the day and month omit leading zeros', () => {
    it('should accept the date as valid', () => {
      // Arrange
      // Act
      const result = resolveDateInput('3/04/2026', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 3, 3) });
    });
  });

  describe('when compact input is enabled', () => {
    it('should parse short digit-only values', () => {
      // Arrange
      // Act
      const result = resolveDateInput('3', 'DD/MM/YYYY', { allowCompactInput: true });

      // Assert
      expect(result.valid).toBe(true);
      expect(result).toMatchObject({
        valid: true,
        date: expect.any(Date),
      });
    });
  });

  describe('when compact input is disabled', () => {
    it('should reject short digit-only values', () => {
      // Arrange
      // Act
      const result = resolveDateInput('3', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Use format DD/MM/YYYY' });
    });
  });

  describe('when the day exceeds the days in the month', () => {
    it('should return a month-specific error message', () => {
      // Arrange
      // Act
      const result = resolveDateInput('31/02/2023', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Only 28 days in February' });
    });
  });

  describe('when the date is valid in a leap year', () => {
    it('should accept 29 February', () => {
      // Arrange
      // Act
      const result = resolveDateInput('29/02/2024', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2024, 1, 29) });
    });
  });

  describe('when the month is invalid', () => {
    it('should return a month error message', () => {
      // Arrange
      // Act
      const result = resolveDateInput('10/13/2024', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Enter a valid month' });
    });
  });

  describe('when the input is not a date', () => {
    it('should return a format error message', () => {
      // Arrange
      // Act
      const result = resolveDateInput('not-a-date', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Use format DD/MM/YYYY' });
    });
  });

  describe('when using MM/DD/YYYY format', () => {
    it('should parse month-first dates', () => {
      // Arrange
      // Act
      const result = resolveDateInput('04/03/2026', 'MM/DD/YYYY');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 3, 3) });
    });
  });

  describe('when using YYYY-MM-DD format', () => {
    it('should parse ISO-style dates', () => {
      // Arrange
      // Act
      const result = resolveDateInput('2026-04-03', 'YYYY-MM-DD');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 3, 3) });
    });
  });

  describe('when the year uses two digits from 1950 onward in the 1900s', () => {
    it('should normalize to the 1900s', () => {
      // Arrange
      // Act
      const result = resolveDateInput('15/01/51', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(1951, 0, 15) });
    });
  });

  describe('when the year uses two digits from 1950 onward', () => {
    it('should normalize to the 2000s', () => {
      // Arrange
      // Act
      const result = resolveDateInput('15/01/26', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 0, 15) });
    });
  });

  describe('when the year is out of range', () => {
    it('should return a year error message', () => {
      // Arrange
      // Act
      const result = resolveDateInput('15/01/999', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Enter a valid year' });
    });
  });

  describe('when the day is zero', () => {
    it('should return a day error message', () => {
      // Arrange
      // Act
      const result = resolveDateInput('0/04/2026', 'DD/MM/YYYY');

      // Assert
      expect(result).toEqual({ valid: false, error: 'Enter a valid day' });
    });
  });

  describe('when compact input parses six digits', () => {
    it('should build a full date', () => {
      // Arrange
      // Act
      const result = resolveDateInput('150126', 'DD/MM/YYYY', { allowCompactInput: true });

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 0, 15) });
    });
  });

  describe('when compact input parses eight digits', () => {
    it('should build a full date', () => {
      // Arrange
      // Act
      const result = resolveDateInput('15012026', 'DD/MM/YYYY', { allowCompactInput: true });

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(2026, 0, 15) });
    });
  });

  describe('when compact input parses four digits', () => {
    it('should use the current year', () => {
      // Arrange
      const currentYear = new Date().getFullYear();

      // Act
      const result = resolveDateInput('1501', 'DD/MM/YYYY', { allowCompactInput: true });

      // Assert
      expect(result).toEqual({ valid: true, date: new Date(currentYear, 0, 15) });
    });
  });

  describe('when a custom validateDate rejects the parsed date', () => {
    it('should return the validation error', () => {
      // Arrange
      const validateDate = vi.fn(() => 'Date is blocked');

      // Act
      const result = resolveDateInput('15/01/2024', 'DD/MM/YYYY', { validateDate });

      // Assert
      expect(validateDate).toHaveBeenCalled();
      expect(result).toEqual({ valid: false, error: 'Date is blocked' });
    });
  });
});

describe('parsePastedDateInput', () => {
  describe('when the pasted text matches the current format', () => {
    it('should return the normalized value', () => {
      // Arrange
      // Act
      const result = parsePastedDateInput('15/01/2024', 'DD/MM/YYYY');

      // Assert
      expect(result).toBe('15/01/2024');
    });
  });

  describe('when the pasted text uses another supported format', () => {
    it('should convert to the current format', () => {
      // Arrange
      // Act
      const result = parsePastedDateInput('2024-01-15', 'DD/MM/YYYY');

      // Assert
      expect(result).toBe('15/01/2024');
    });
  });

  describe('when the pasted text is empty', () => {
    it('should return null', () => {
      // Arrange
      // Act
      const result = parsePastedDateInput('   ', 'DD/MM/YYYY');

      // Assert
      expect(result).toBeNull();
    });
  });
});

describe('normalizeSelectedDate', () => {
  describe('when a date is provided', () => {
    it('should strip the time component', () => {
      // Arrange
      const value = new Date(2024, 0, 15, 14, 30, 0);

      // Act
      const result = normalizeSelectedDate(value);

      // Assert
      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getDate()).toBe(15);
    });
  });
});
