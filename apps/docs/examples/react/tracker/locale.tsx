import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { SlottedProvider } from '@slotted/react/i18n';
import {
  Tracker,
  TrackerBar,
  TrackerHeader,
  TrackerLabel,
  TrackerLegend,
  trackerShare,
  TrackerSummary,
} from '@slotted/react/tracker';
import type { TrackerItem } from '@slotted/react/tracker';

const HISTORY = 'sssssssswsssssssssdssssssssmsuu';
const STATUS = { s: 'success', w: 'warning', d: 'danger', m: 'info', u: 'unknown' } as const;
const FIRST_DAY = Date.UTC(2026, 10, 4);
const DAY = 86_400_000;
const LABEL = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const DAYS: TrackerItem[] = [...HISTORY].map((code, index) => ({
  key: String(index),
  status: STATUS[code as keyof typeof STATUS],
  label: LABEL.format(FIRST_DAY + index * DAY),
}));

const UPTIME = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
}).format(trackerShare(DAYS) ?? 0);

/* The application writes the labels in its language; the status words come from the catalog. */
export default function TrackerLocale() {
  return (
    <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
      <Tracker items={DAYS} lang="pt-BR">
        <TrackerHeader>
          <TrackerLabel>API de pedidos</TrackerLabel>
          <TrackerSummary>{UPTIME} disponível</TrackerSummary>
        </TrackerHeader>
        <TrackerBar />
        <TrackerLegend start="há 30 dias" end="Hoje" />
      </Tracker>
    </SlottedProvider>
  );
}
