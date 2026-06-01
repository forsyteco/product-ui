import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '#test-utils';
import userEvent from '@testing-library/user-event';

import { FilterDropdown } from './filter-dropdown';

const filterValues = ['in_progress', 'completed', 'cancelled'];

describe('FilterDropdown', () => {
  describe('when the user searches filter options', () => {
    it('should only show values matching the search query', async () => {
      // Arrange
      const user = userEvent.setup();
      const onFilterChange = vi.fn();

      render(
        <FilterDropdown
          columnId="status"
          filterValues={filterValues}
          selectedValues={[]}
          onFilterChange={onFilterChange}
        />
      );

      // Act
      await user.click(screen.getByRole('button', { name: 'Filter status' }));
      await user.type(screen.getByPlaceholderText('Search...'), 'comp');

      // Assert
      expect(screen.getByText('Completed')).toBeInTheDocument();
      expect(screen.queryByText('In progress')).not.toBeInTheDocument();
      expect(screen.queryByText('Cancelled')).not.toBeInTheDocument();
    });
  });

  describe('when showSelectAll is false', () => {
    it('should render a static clear-all button', async () => {
      // Arrange
      const user = userEvent.setup();
      const onFilterChange = vi.fn();

      render(
        <FilterDropdown
          columnId="status"
          filterValues={filterValues}
          selectedValues={['completed']}
          onFilterChange={onFilterChange}
          showSelectAll={false}
        />
      );

      // Act
      await user.click(screen.getByRole('button', { name: 'Filter status' }));
      await user.click(screen.getByRole('button', { name: 'Clear all' }));

      // Assert
      expect(onFilterChange).toHaveBeenCalledWith('status', []);
    });
  });
});
