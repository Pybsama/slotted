/**
 * The nodes that stand over every layer: a message that answers what the reader
 * did inside a dialog, and the live regions that read it out. A modal layer
 * makes the page inert, reads a press outside it as the way out and pulls the
 * focus back; for these nodes none of the three holds.
 *
 * A node says so itself, so nothing here knows a family. Per document, as the
 * stack of layers is.
 */

interface Registry {
  nodes: Set<Element>;
  /** Told of a node that joins while a layer is open. */
  listeners: Set<(node: Element) => void>;
}

const registries = new WeakMap<Document, Registry>();

/** Puts a node over every layer, open or to come. Returns the function that takes it out. */
export function standOverLayers(node: Element): () => void {
  const { nodes, listeners } = registryOf(node.ownerDocument);
  nodes.add(node);
  for (const listener of listeners) listener(node);

  return () => {
    nodes.delete(node);
  };
}

/** Whether the target is a node over every layer, or inside one. */
export function standsOverLayers(target: EventTarget | null): boolean {
  if (!(target instanceof Node)) return false;

  return nodesNear(target).some((node) => node.contains(target));
}

/** Whether the element holds a node over every layer. */
export function holdsNodeOverLayers(element: Element): boolean {
  return nodesNear(element).some((node) => element.contains(node));
}

/** Hears each node that joins. Returns the function that stops it. */
export function onStandOverLayers(doc: Document, listener: (node: Element) => void): () => void {
  const { listeners } = registryOf(doc);
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function nodesNear(target: Node): Element[] {
  return [...(registries.get(target.ownerDocument ?? (target as Document))?.nodes ?? [])];
}

function registryOf(doc: Document): Registry {
  const existing = registries.get(doc);
  if (existing !== undefined) return existing;

  const created: Registry = { nodes: new Set(), listeners: new Set() };
  registries.set(doc, created);

  return created;
}
