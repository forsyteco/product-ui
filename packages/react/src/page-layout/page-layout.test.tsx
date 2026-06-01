import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '#test-utils';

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

  describe('when a footer uses a filled divider', () => {
    it('should render the filled divider element', () => {
      // Arrange
      // Act
      const { container } = render(
        <PageLayout>
          <PageLayoutFooter divider="filled" ariaLabel="Footer with divider">
            Footer
          </PageLayoutFooter>
        </PageLayout>
      );

      // Assert
      expect(container.querySelector('.bg-border')).toBeInTheDocument();
    });
  });

  describe('when content uses a polymorphic element', () => {
    it('should render the requested element type', () => {
      // Arrange
      // Act
      render(
        <PageLayout>
          <PageLayoutBody>
            <PageLayoutContent as="section" aria-label="Article section">
              Article
            </PageLayoutContent>
          </PageLayoutBody>
        </PageLayout>
      );

      // Assert
      expect(screen.getByLabelText('Article section').tagName).toBe('SECTION');
    });
  });

  describe('when a pane is sticky', () => {
    it('should apply sticky positioning styles', () => {
      // Arrange
      const paneRef = createRef<HTMLDivElement>();

      // Act
      render(
        <PageLayout>
          <PageLayoutBody>
            <PageLayoutPane ref={paneRef} sticky offsetHeader={64} ariaLabel="Sticky pane">
              Sticky content
            </PageLayoutPane>
          </PageLayoutBody>
        </PageLayout>
      );

      // Assert
      expect(paneRef.current).toHaveStyle({ position: 'sticky', top: '64px' });
    });
  });

  describe('when a pane is resizable', () => {
    it('should load a persisted width from storage', () => {
      // Arrange
      globalThis.localStorage.setItem('layout-pane-width', '360');
      const paneRef = createRef<HTMLDivElement>();

      // Act
      render(
        <PageLayout>
          <PageLayoutBody>
            <PageLayoutPane
              ref={paneRef}
              resizable
              widthStorageKey="layout-pane-width"
              ariaLabel="Resizable pane"
            >
              Sidebar
            </PageLayoutPane>
          </PageLayoutBody>
        </PageLayout>
      );

      // Assert
      expect(paneRef.current).toHaveStyle({ width: '360px' });
    });

    it('should update width on pointer drag and persist the value', () => {
      // Arrange
      globalThis.localStorage.clear();
      const paneRef = createRef<HTMLDivElement>();
      const getBoundingClientRect = vi.fn(() => ({
        width: 320,
        height: 400,
        top: 0,
        left: 0,
        right: 320,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <PageLayout>
          <PageLayoutBody>
            <PageLayoutPane
              ref={paneRef}
              resizable
              widthStorageKey="layout-pane-width"
              ariaLabel="Resizable pane"
            >
              Sidebar
            </PageLayoutPane>
          </PageLayoutBody>
        </PageLayout>
      );

      Object.defineProperty(paneRef.current, 'getBoundingClientRect', {
        configurable: true,
        value: getBoundingClientRect,
      });

      const handle = document.querySelector('[aria-orientation="vertical"]') as HTMLElement;
      handle.setPointerCapture = vi.fn();

      // Act
      fireEvent.pointerDown(handle, { clientX: 200, pointerId: 1 });
      fireEvent.pointerMove(handle, { clientX: 150, pointerId: 1 });
      fireEvent.pointerUp(handle);

      // Assert
      expect(paneRef.current).toHaveStyle({ width: '370px' });
      expect(globalThis.localStorage.getItem('layout-pane-width')).toBe('370');
    });

    it('should grow width when dragging a start-position pane', () => {
      // Arrange
      const paneRef = createRef<HTMLDivElement>();
      const getBoundingClientRect = vi.fn(() => ({
        width: 300,
        height: 400,
        top: 0,
        left: 0,
        right: 300,
        bottom: 400,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }));

      render(
        <PageLayout>
          <PageLayoutBody>
            <PageLayoutPane
              ref={paneRef}
              resizable
              position="start"
              ariaLabel="Start pane"
            >
              Sidebar
            </PageLayoutPane>
          </PageLayoutBody>
        </PageLayout>
      );

      Object.defineProperty(paneRef.current, 'getBoundingClientRect', {
        configurable: true,
        value: getBoundingClientRect,
      });

      const handle = document.querySelector('[aria-orientation="vertical"]') as HTMLElement;
      handle.setPointerCapture = vi.fn();

      // Act
      fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 });
      fireEvent.pointerMove(handle, { clientX: 150, pointerId: 1 });

      // Assert
      expect(paneRef.current).toHaveStyle({ width: '350px' });
    });
  });

  describe('when a subcomponent is rendered outside PageLayout', () => {
    it('should throw a helpful error', () => {
      // Arrange
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

      // Act
      const renderOutsideLayout = () => render(<PageLayoutSection>Outside</PageLayoutSection>);

      // Assert
      expect(renderOutsideLayout).toThrow('PageLayout.* must be used inside <PageLayout>.');
      consoleError.mockRestore();
    });
  });
});
