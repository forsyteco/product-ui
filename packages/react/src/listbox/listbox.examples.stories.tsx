import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Listbox } from './listbox';
import type { ListboxOption } from './listbox';

const meta = {
  title: 'Components/Listbox/Examples',
  component: Listbox,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Listbox>;

export default meta;
type Story = StoryObj<typeof meta>;

const statusOptions: ListboxOption[] = [
  { id: 'active', label: 'Active', value: 'active' },
  { id: 'inactive', label: 'Inactive', value: 'inactive' },
  { id: 'pending', label: 'Pending', value: 'pending' },
  { id: 'archived', label: 'Archived', value: 'archived', disabled: true },
];

export const StatusSelector: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<ListboxOption | null>(null);
    return (
      <div className="max-w-xs">
        <label htmlFor="status-selector-listbox" className="block text-base font-medium mb-2 text-foreground">
          Status
        </label>
        <Listbox
          id="status-selector-listbox"
          options={statusOptions}
          value={selected}
          onChange={setSelected}
          placeholder="Select status..."
        />
        {selected && (
          <p className="mt-4 text-base text-muted-foreground">
            Selected: {selected.label}
          </p>
        )}
      </div>
    );
  },
};

