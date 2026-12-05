import { sessionTimeoutMessages } from '@slotted/core/i18n';
import { createSessionWatch } from '@slotted/core/session-timeout';
import type { SessionSnapshot, SessionWatch } from '@slotted/core/session-timeout';
import { useEffect, useRef, useState } from 'react';

import { useLocale, useMessages } from '../i18n';
import type {
  SessionInstant,
  SessionTimeoutState,
  UseSessionTimeoutOptions,
} from './session-timeout.types';
import { useWarningAnnouncements } from './use-warning-announcements';

const IDLE: SessionSnapshot = { phase: 'active', endsAt: 0, warnsAt: 0 };

/**
 * The session's phase and the two answers to its warning, for an
 * application that draws its own warning. It says the time left to assistive
 * technology every 30 seconds of the warning. `SessionTimeout` draws the
 * dialog with it.
 */
export function useSessionTimeout(options: UseSessionTimeoutOptions): SessionTimeoutState {
  const t = useMessages(sessionTimeoutMessages, options.messages);
  const locale = useLocale();
  const [snapshot, setSnapshot] = useState<SessionSnapshot>(IDLE);
  const [extending, setExtending] = useState(false);
  const [failed, setFailed] = useState(false);
  const watch = useRef<SessionWatch | null>(null);
  const latest = useRef(options);

  latest.current = options;

  const settings = {
    idleTimeout: options.idleTimeout,
    warningDuration: options.warningDuration,
    expiresAt: toMillis(options.expiresAt),
    channel: options.channel,
  };

  useEffect(() => {
    const session = createSessionWatch(settings, {
      onChange: setSnapshot,
      onExpire: (reason) => latest.current.onExpire?.(reason),
    });

    watch.current = session;
    setSnapshot(session.snapshot());

    return () => {
      session.destroy();
      watch.current = null;
    };
    // The watch is created once; later options reach it through update().
  }, []);

  useEffect(() => {
    watch.current?.update(settings);
  }, [settings.idleTimeout, settings.warningDuration, settings.expiresAt, settings.channel]);

  useWarningAnnouncements(snapshot.phase === 'warning', snapshot.endsAt, locale, (duration) =>
    t('announcement', { duration }),
  );

  async function extend() {
    if (extending) return;

    setExtending(true);
    setFailed(false);

    try {
      const result = await latest.current.onExtend?.();

      watch.current?.extend(result === undefined ? undefined : (toMillis(result) ?? null));
    } catch {
      setFailed(true);
    } finally {
      setExtending(false);
    }
  }

  return {
    ...snapshot,
    extending,
    failed,
    extend: () => void extend(),
    signOut: () => watch.current?.signOut(),
  };
}

function toMillis(value: SessionInstant | null | undefined | void): number | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Date.parse(value);

  return value.getTime();
}
