import { useState } from 'react';

import { Button } from '@slotted/react/button';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
  DrawerTrigger,
} from '@slotted/react/drawer';
import { Inline } from '@slotted/react/inline';
import { ScrollWheel, ScrollWheelColumn, ScrollWheelSeparator } from '@slotted/react/scroll-wheel';
import { Text } from '@slotted/react/typography';

const HOURS = Array.from({ length: 24 }, (_, hour) => {
  const label = String(hour).padStart(2, '0');

  return { label, value: label };
});
const MINUTES = Array.from({ length: 12 }, (_, at) => {
  const label = String(at * 5).padStart(2, '0');

  return { label, value: label };
});

export default function ScrollWheelInASheet() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState({ hour: '14', minute: '00' });
  const [draft, setDraft] = useState(time);

  return (
    <Inline align="center" gap={3}>
      <Text size="sm">
        Reminder at {time.hour}:{time.minute}
      </Text>
      <Drawer
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(time);
          setOpen(next);
        }}
        side="bottom"
      >
        <DrawerTrigger
          render={(props) => (
            <Button {...props} size="sm" tone="secondary" variant="outline">
              Change
            </Button>
          )}
        />
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>Remind me at</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>
            <Inline justify="center">
              <ScrollWheel aria-label="Reminder time" size="lg">
                <ScrollWheelColumn
                  aria-label="Hour"
                  loop
                  options={HOURS}
                  value={draft.hour}
                  onValueChange={(hour) => setDraft({ ...draft, hour })}
                />
                <ScrollWheelSeparator>:</ScrollWheelSeparator>
                <ScrollWheelColumn
                  aria-label="Minute"
                  loop
                  options={MINUTES}
                  value={draft.minute}
                  onValueChange={(minute) => setDraft({ ...draft, minute })}
                />
              </ScrollWheel>
            </Inline>
          </DrawerBody>
          <DrawerFooter>
            <Button variant="ghost" tone="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setTime(draft);
                setOpen(false);
              }}
            >
              Set reminder
            </Button>
          </DrawerFooter>
        </DrawerPanel>
      </Drawer>
    </Inline>
  );
}
