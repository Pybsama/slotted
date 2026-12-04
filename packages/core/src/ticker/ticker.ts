/**
 * One clock for the page. Every caller asks to be woken at one instant, and
 * the page holds a single timeout for the nearest of them, however many
 * callers wait: a feed of two hundred timestamps is one timer, not two hundred
 * intervals. A caller is woken at the instant its own text changes, not on a
 * shared beat, so nothing is redrawn to the same words.
 *
 * A hidden page holds no timer. When it shows again, every instant that passed
 * while it was hidden is answered at once, and the clock resumes.
 */

interface Waiting {
  readonly at: number;
  readonly callback: () => void;
}

/** The longest delay `setTimeout` holds; a longer one overflows and fires at once. */
const LONGEST = 2 ** 31 - 1;

const waiting = new Set<Waiting>();
let timer: ReturnType<typeof setTimeout> | undefined;
let listening = false;

/**
 * Calls `callback` once, at or after `at` (milliseconds since the epoch).
 * Returns the function that cancels it.
 */
export function wakeAt(at: number, callback: () => void): () => void {
  const entry: Waiting = { at, callback };

  waiting.add(entry);
  listen();
  schedule();

  return () => {
    waiting.delete(entry);
    schedule();
  };
}

function listen() {
  if (listening || typeof document === 'undefined') return;

  listening = true;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) schedule();
    else wake();
  });
}

function schedule() {
  if (timer !== undefined) clearTimeout(timer);

  timer = undefined;

  if (waiting.size === 0 || (typeof document !== 'undefined' && document.hidden)) return;

  const next = Math.min(...[...waiting].map((entry) => entry.at));

  timer = setTimeout(wake, Math.min(LONGEST, Math.max(0, next - Date.now())));
}

function wake() {
  timer = undefined;

  const now = Date.now();
  const due = [...waiting].filter((entry) => entry.at <= now).sort((a, b) => a.at - b.at);

  for (const entry of due) waiting.delete(entry);

  for (const entry of due) entry.callback();

  schedule();
}
