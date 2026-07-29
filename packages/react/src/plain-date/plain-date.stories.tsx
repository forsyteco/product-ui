import type { Meta, StoryObj } from '@storybook/react-vite';

import { PlainDate } from './plain-date';

const meta = {
  title: 'Components/PlainDate',
  component: PlainDate,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    date: {
      control: 'text',
      description: 'A day. Absent or unparseable values render an em dash.',
    },
    className: {
      control: 'text',
    },
  },
} satisfies Meta<typeof PlainDate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    date: '1998-04-23T00:00:00.000Z',
  },
};

export const Playground: Story = {
  args: {
    date: '1998-04-23T00:00:00.000Z',
    className: '',
  },
};

/**
 * The value is stored as UTC midnight, so naive local formatting would render `01:00` during
 * BST and roll the day back to 22 Apr for anyone west of UTC. `PlainDate` renders the day the
 * user typed, whatever timezone the browser is in — switch your system timezone to see it hold.
 */
export const SurvivesTheViewerTimezone: Story = {
  args: {
    date: '1998-04-23T00:00:00.000Z',
  },
  render: args => (
    <dl className="grid grid-cols-[10rem_auto] gap-x-4 gap-y-2">
      <dt className="text-muted-foreground">PlainDate</dt>
      <dd>
        <PlainDate {...args} />
      </dd>
      <dt className="text-muted-foreground">Naive local</dt>
      <dd className="text-muted-foreground">
        {new Date(String(args.date)).toLocaleString(undefined, {
          year: 'numeric',
          month: 'short',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </dd>
    </dl>
  ),
};
