import { Stack } from '@slotted/react/stack';
import { Inline } from '@slotted/react/inline';
import { Timer } from '@slotted/react/timer';
import { Text } from '@slotted/react/typography';

const MINUTE = 60_000;
const NOW = Date.now();

/* Three tickets against the same two-hour target: the tone follows what is left. */
const TICKETS = [
  { id: '4821', subject: 'Refund not received', due: NOW + 74 * MINUTE },
  { id: '4817', subject: 'Wrong size delivered', due: NOW + 22 * MINUTE },
  { id: '4809', subject: 'Card declined twice', due: NOW + 6 * MINUTE },
];

export default function TimerSla() {
  return (
    <Stack gap={3}>
      {TICKETS.map((ticket) => (
        <Inline key={ticket.id} justify="between" align="baseline" gap={4}>
          <Text>
            #{ticket.id} · {ticket.subject}
          </Text>
          <Timer
            deadline={ticket.due}
            label={`Reply to #${ticket.id} due`}
            warnAt={30 * MINUTE}
            dangerAt={10 * MINUTE}
          />
        </Inline>
      ))}
    </Stack>
  );
}
