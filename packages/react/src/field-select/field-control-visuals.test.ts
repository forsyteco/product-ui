import { describe, expect, it } from 'vitest';
import { createElement } from 'react';

import {
  LeadingVisual,
  TrailingAction,
  TrailingVisual,
  resolveFieldControlSlot,
} from './field-control-visuals';

describe('resolveFieldControlSlot', () => {
  describe('when an explicit slot value is provided', () => {
    it('should return the slot value', () => {
      // Arrange
      const icon = createElement('span', null, 'icon');

      // Act
      const result = resolveFieldControlSlot(icon, [], LeadingVisual);

      // Assert
      expect(result).toBe(icon);
    });
  });

  describe('when a marker child is present', () => {
    it('should return the marker child content', () => {
      // Arrange
      const childItems = [createElement(LeadingVisual, null, createElement('span', null, 'leading'))];

      // Act
      const result = resolveFieldControlSlot(undefined, childItems, LeadingVisual);

      // Assert
      expect(result).toEqual(createElement('span', null, 'leading'));
    });
  });

  describe('when no slot or marker child exists', () => {
    it('should return null', () => {
      // Arrange
      // Act
      const result = resolveFieldControlSlot(undefined, [], TrailingVisual);

      // Assert
      expect(result).toBeNull();
    });
  });

  describe('when marker components are rendered directly', () => {
    it('should render null for trailing action marker', () => {
      // Arrange
      // Act
      const result = TrailingAction({ children: 'action' });

      // Assert
      expect(result).toBeNull();
    });
  });
});
