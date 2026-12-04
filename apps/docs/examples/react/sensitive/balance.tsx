import { Amount } from '@slotted/react/amount';
import { Sensitive } from '@slotted/react/sensitive';
import {
  StatCard,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
} from '@slotted/react/stat-card';

export default function SensitiveBalance() {
  return (
    <StatCard>
      <StatCardHeader>
        <StatCardLabel>Available balance</StatCardLabel>
      </StatCardHeader>
      <StatCardFigure>
        <StatCardValue>
          <Sensitive label="available balance">
            <Amount value={48213.07} currency="USD" />
          </Sensitive>
        </StatCardValue>
      </StatCardFigure>
    </StatCard>
  );
}
