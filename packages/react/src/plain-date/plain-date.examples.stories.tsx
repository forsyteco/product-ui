import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card, CardContent, CardHeader, CardTitle } from '../card';
import { PlainDate } from './plain-date';
import { RelativeTime } from '../relative-time';

const meta = {
  title: 'Components/PlainDate/Examples',
  component: PlainDate,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof PlainDate>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The shape `PlainDate` exists for: a detail card where a stored day sits beside a real
 * instant. `Date of incorporation` is a day someone typed; `Last updated` is a moment in time.
 */
export const DetailCard: Story = {
  render: () => (
    <Card className="w-[420px]">
      <CardHeader>
        <CardTitle>Acme Trading Ltd</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-[11rem_auto] gap-x-4 gap-y-3">
          <dt className="text-muted-foreground">Date of incorporation</dt>
          <dd>
            <PlainDate date="1998-04-23T00:00:00.000Z" />
          </dd>
          <dt className="text-muted-foreground">Country of incorporation</dt>
          <dd>United Kingdom</dd>
          <dt className="text-muted-foreground">Last updated</dt>
          <dd>
            <RelativeTime date={new Date()} noTitle />
          </dd>
        </dl>
      </CardContent>
    </Card>
  ),
};

/** An absent day renders an em dash, so a field never collapses to an empty row. */
export const MissingDate: Story = {
  render: () => (
    <dl className="grid grid-cols-[11rem_auto] gap-x-4 gap-y-3">
      <dt className="text-muted-foreground">Date of incorporation</dt>
      <dd>
        <PlainDate date={null} />
      </dd>
      <dt className="text-muted-foreground">Date of birth</dt>
      <dd>
        <PlainDate date={undefined} />
      </dd>
    </dl>
  ),
};
