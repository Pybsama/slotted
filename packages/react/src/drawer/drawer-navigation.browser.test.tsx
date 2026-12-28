import { render, screen } from '@testing-library/react';
import { useState } from 'react';
import { userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Drawer, DrawerBody, DrawerPanel } from '.';

const START = '/start';
/** Longer than a traversal takes to land on a busy machine: a push before that is undone. */
const LOADER = 200;

/**
 * Without a close watcher an open drawer holds an entry of the session history,
 * and takes it back when it closes. That traversal is the drawer's own: a
 * router that heard it read a navigation of the reader's to the current page,
 * and dropped the one a press in the drawer had just started.
 *
 * WebKit and Firefox call the listeners of the window in capture first, so the
 * layer takes the event out before the router hears it. Chromium calls them in
 * the order they were added, so the layer listens from the moment its module
 * loads: Chrome 125 is supported and has no close watcher. The test runs in
 * Chromium and in WebKit.
 */
describe('a drawer over a router, where there is no close watcher', () => {
  let address = '';

  beforeEach(() => {
    vi.stubGlobal('CloseWatcher', undefined);
    address = location.href;
    history.replaceState(null, '', START);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    history.replaceState(null, '', address);
  });

  it.each([
    ['closes, then navigates to a route that loads', '/slow', LOADER, 'close first'],
    ['closes, then navigates to that route with a query', '/slow?q=1', LOADER, 'close first'],
    ['closes, then navigates at once', '/fast', 0, 'close first'],
    ['navigates, then closes', '/slow', LOADER, 'navigate first'],
  ])('%s: the navigation ends at %s', async (_, to, delay, order) => {
    const router = createRouter(delay);
    render(
      <Page
        go={(close) => {
          if (order === 'close first') close();
          void router.navigate(to);
          if (order === 'navigate first') close();
        }}
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Go' }));
    await wait(LOADER + 200);

    expect(location.pathname + location.search).toBe(to);
    expect(router.location).toBe(to);
    router.dispose();
  });

  it('leaves the reader’s Back to the router, once the drawer has closed', async () => {
    history.pushState(null, '', '/second');
    const router = createRouter(0);
    render(<Page go={(close) => close()} />);

    await userEvent.click(screen.getByRole('button', { name: 'Go' }));
    await wait(100);
    const heard = router.traversals;
    history.back();
    await vi.waitFor(() => expect(router.location).toBe(START));

    expect(heard).toBe(0);
    expect(router.traversals).toBe(1);
    router.dispose();
  });
});

function Page({ go }: { readonly go: (close: () => void) => void }) {
  const [open, setOpen] = useState(true);

  return (
    <Drawer onOpenChange={setOpen} open={open} side="bottom" size="content">
      <DrawerPanel aria-label="Filters">
        <DrawerBody>
          <button onClick={() => go(() => setOpen(false))} type="button">
            Go
          </button>
        </DrawerBody>
      </DrawerPanel>
    </Drawer>
  );
}

/**
 * What a data router does with the history, as React Router 7 does: it pushes
 * when the loader is done, and a `popstate` is a navigation to the current
 * address, which drops the one that is loading.
 */
function createRouter(delay: number) {
  let latest = 0;
  const here = () => location.pathname + location.search;
  const router = {
    location: here(),
    traversals: 0,
    async navigate(to: string) {
      latest += 1;
      const own = latest;
      if (delay > 0) await wait(delay);
      if (own !== latest) return;

      history.pushState({ key: to }, '', to);
      router.location = here();
    },
    dispose: () => window.removeEventListener('popstate', onPopState),
  };
  const onPopState = () => {
    latest += 1;
    router.traversals += 1;
    router.location = here();
  };
  window.addEventListener('popstate', onPopState);

  return router;
}

function wait(delay: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, delay));
}
