import { describe, expect, it } from 'vitest';
import { render, screen } from '#test-utils';

import {
  PageLayout,
  PageLayoutBody,
  PageLayoutContent,
  PageLayoutFooter,
  PageLayoutHeader,
  PageLayoutPane,
  PageLayoutSection,
} from './page-layout';

describe('PageLayout', () => {
  describe('when rendering the compound layout', () => {
    it('should render header, body content, footer, and pane regions', () => {
      // Arrange
      // Act
      render(
        <PageLayout containerWidth="large" padding="condensed">
          <PageLayoutHeader ariaLabel="Page header">Header</PageLayoutHeader>
          <PageLayoutBody data-testid="layout-body">
            <PageLayoutContent ariaLabel="Main content">Main</PageLayoutContent>
            <PageLayoutPane ariaLabel="Side pane">Pane</PageLayoutPane>
          </PageLayoutBody>
          <PageLayoutFooter ariaLabel="Page footer">Footer</PageLayoutFooter>
        </PageLayout>
      );

      // Assert
      expect(screen.getByLabelText('Page header')).toHaveTextContent('Header');
      expect(screen.getByLabelText('Main content')).toHaveTextContent('Main');
      expect(screen.getByLabelText('Side pane')).toHaveTextContent('Pane');
      expect(screen.getByLabelText('Page footer')).toHaveTextContent('Footer');
      expect(screen.getByTestId('layout-body')).toHaveClass('grid-cols-12');
    });
  });

  describe('when a section overrides layout tokens', () => {
    it('should apply the section width and padding classes', () => {
      // Arrange
      // Act
      render(
        <PageLayout containerWidth="xlarge" padding="normal">
          <PageLayoutSection containerWidth="medium" padding="none" aria-label="Section">
            Section content
          </PageLayoutSection>
        </PageLayout>
      );

      // Assert
      expect(screen.getByLabelText('Section')).toHaveClass('max-w-3xl', 'px-0', 'py-0');
    });
  });

  describe('when a header uses a line divider', () => {
    it('should render the divider element', () => {
      // Arrange
      // Act
      const { container } = render(
        <PageLayout>
          <PageLayoutHeader divider="line" ariaLabel="Header with divider">
            Header
          </PageLayoutHeader>
        </PageLayout>
      );

      // Assert
      expect(container.querySelector('.border-t')).toBeInTheDocument();
    });
  });
});
