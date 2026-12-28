import { focusContainingScope } from '../focus';

/**
 * Where the keyboard goes when the last message leaves with the focus in it:
 * back to the control it came from, while the reader can still reach it, or
 * into the layer that covers the page. The page under a modal layer is inert,
 * and focus left there starts the next Tab outside the layer.
 */
export function focusAfterToasts(
  region: HTMLElement,
  cameFrom: HTMLElement | null,
): HTMLElement | null {
  const reachable = cameFrom?.isConnected === true && cameFrom.closest('[inert]') === null;

  return reachable ? cameFrom : (focusContainingScope(region.ownerDocument) ?? cameFrom);
}
