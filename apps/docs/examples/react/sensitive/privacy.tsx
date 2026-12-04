import { useEffect, useState } from 'react';

import { Amount } from '@slotted/react/amount';
import { Inline } from '@slotted/react/inline';
import { Sensitive, SensitivePrivacyProvider, useSensitivePrivacy } from '@slotted/react/sensitive';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Text } from '@slotted/react/typography';

const KEY = 'northwind.privacy';

/* The application keeps the choice between visits; the provider only holds it. */
export default function SensitivePrivacy() {
  const [hidden, setHidden] = useState(true);

  /* Read after the first paint, so the server and the hydrating browser agree. */
  useEffect(() => setHidden(localStorage.getItem(KEY) !== 'false'), []);

  function handleHiddenChange(next: boolean) {
    setHidden(next);
    localStorage.setItem(KEY, String(next));
  }

  return (
    <SensitivePrivacyProvider hidden={hidden} onHiddenChange={handleHiddenChange}>
      <Stack gap={4}>
        <PrivacySwitch />
        <Stack gap={2}>
          <Inline justify="between" align="baseline" gap={4}>
            <Text>Operating account</Text>
            <Sensitive label="operating account balance">
              <Amount value={48213.07} currency="USD" />
            </Sensitive>
          </Inline>
          <Inline justify="between" align="baseline" gap={4}>
            <Text>Payroll account</Text>
            <Sensitive label="payroll account balance">
              <Amount value={112540} currency="USD" />
            </Sensitive>
          </Inline>
        </Stack>
      </Stack>
    </SensitivePrivacyProvider>
  );
}

function PrivacySwitch() {
  const privacy = useSensitivePrivacy();

  return (
    <Switch checked={privacy.hidden} labelPlacement="start" onCheckedChange={privacy.setHidden}>
      Hide balances
    </Switch>
  );
}
