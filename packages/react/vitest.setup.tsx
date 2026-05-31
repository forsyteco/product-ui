import '@testing-library/jest-dom/vitest';

class ResizeObserverMock {
  observe() {
    return undefined;
  }

  unobserve() {
    return undefined;
  }

  disconnect() {
    return undefined;
  }
}

// @ts-expect-error - test environment shim
globalThis.ResizeObserver = globalThis.ResizeObserver ?? ResizeObserverMock;
