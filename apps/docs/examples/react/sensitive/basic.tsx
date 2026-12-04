import { Sensitive } from '@slotted/react/sensitive';
import { Text } from '@slotted/react/typography';

export default function SensitiveBasic() {
  return (
    <Text>
      Payroll account balance: <Sensitive label="balance">$48,213.07</Sensitive>
    </Text>
  );
}
