import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { App } from './App';

it('keeps workbench search available by button and keyboard', () => {
  const prototype = HTMLDialogElement.prototype;
  const show = prototype.showModal;
  const close = prototype.close;
  prototype.showModal = function (): void { this.open = true; };
  prototype.close = function (): void { this.open = false; };
  try {
    window.history.replaceState(null, '', '/');
    const { unmount } = render(<App />);
    const search = screen.getByRole('button', { name: 'Search documentation' });
    fireEvent.click(search);
    fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(fireEvent.keyDown(window, { key: 'K', metaKey: true })).toBe(false);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    unmount();
    expect(fireEvent.keyDown(window, { key: 'k', ctrlKey: true })).toBe(true);
  } finally {
    prototype.showModal = show;
    prototype.close = close;
    vi.restoreAllMocks();
  }
});
