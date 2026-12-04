import { Amount } from '@slotted/react/amount';
import { Grid } from '@slotted/react/grid';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const REGIONS = [
  { region: 'North America', revenue: 4831220.4 },
  { region: 'Europe', revenue: 2290400 },
  { region: 'Latin America', revenue: 918735.15 },
];

export default function AmountCompact() {
  return (
    <Grid columns={3} gap={4}>
      {REGIONS.map((row) => (
        <Stack key={row.region} gap={1}>
          <Text size="sm" tone="muted">
            {row.region}
          </Text>
          <Amount value={row.revenue} currency="USD" notation="compact" size="lg" />
        </Stack>
      ))}
    </Grid>
  );
}
