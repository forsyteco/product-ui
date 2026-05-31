import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CountryCombobox } from './country-combobox';
import type { CountryComboboxOption } from './country-combobox';
import storyStyles from './combobox.examples.stories.module.css';

const meta = {
  title: 'Components/Combobox/Examples',
  component: CountryCombobox,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof CountryCombobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const countries: CountryComboboxOption[] = [
  { id: 'af', label: 'Afghanistan', value: 'af' },
  { id: 'al', label: 'Albania', value: 'al' },
  { id: 'dz', label: 'Algeria', value: 'dz' },
  { id: 'as', label: 'American Samoa', value: 'as' },
  { id: 'ad', label: 'Andorra', value: 'ad' },
  { id: 'ao', label: 'Angola', value: 'ao' },
  { id: 'ai', label: 'Anguilla', value: 'ai' },
  { id: 'aq', label: 'Antarctica', value: 'aq' },
  { id: 'ag', label: 'Antigua and Barbuda', value: 'ag' },
  { id: 'ar', label: 'Argentina', value: 'ar' },
  { id: 'am', label: 'Armenia', value: 'am' },
  { id: 'aw', label: 'Aruba', value: 'aw' },
  { id: 'au', label: 'Australia', value: 'au' },
  { id: 'at', label: 'Austria', value: 'at' },
  { id: 'az', label: 'Azerbaijan', value: 'az' },
  { id: 'bs', label: 'Bahamas', value: 'bs' },
  { id: 'bh', label: 'Bahrain', value: 'bh' },
  { id: 'bd', label: 'Bangladesh', value: 'bd' },
  { id: 'bb', label: 'Barbados', value: 'bb' },
  { id: 'by', label: 'Belarus', value: 'by' },
  { id: 'be', label: 'Belgium', value: 'be' },
  { id: 'bz', label: 'Belize', value: 'bz' },
  { id: 'bj', label: 'Benin', value: 'bj' },
  { id: 'bm', label: 'Bermuda', value: 'bm' },
  { id: 'gb', label: 'United Kingdom', value: 'gb' },
  { id: 'us', label: 'United States', value: 'us' },
  { id: 'fr', label: 'France', value: 'fr' },
  { id: 'de', label: 'Germany', value: 'de' },
  { id: 'jp', label: 'Japan', value: 'jp' },
  { id: 'no', label: 'Norway', value: 'no' },
];

const unitedKingdom =
  countries.find((country) => country.value === 'gb') ??
  ({ id: 'gb', label: 'United Kingdom', value: 'gb' } satisfies CountryComboboxOption);

export const CountrySelectorWithFlags: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(null);
    return (
      <div className={storyStyles.layout}>
        <CountryCombobox
          options={countries}
          value={selected}
          onChange={setSelected}
          label="Country"
          placeholder="Search for a country..."
        />
        {selected ? (
          <p className={storyStyles.selectionHint}>Selected: {selected.label}</p>
        ) : null}
      </div>
    );
  },
};

export const CountrySelectorWithInitialValue: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(unitedKingdom);
    return (
      <div className={storyStyles.layout}>
        <CountryCombobox
          options={countries}
          value={selected}
          onChange={setSelected}
          label="Country of residence"
          placeholder="Search for a country..."
        />
      </div>
    );
  },
};

export const CountrySelectorWithQuickSelect: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(null);
    return (
      <div className={storyStyles.layout}>
        <CountryCombobox
          options={countries}
          value={selected}
          onChange={setSelected}
          quickSelect={unitedKingdom}
          label="Country"
          placeholder="Search for a country..."
        />
        {selected ? (
          <p className={storyStyles.selectionHint}>Selected: {selected.label}</p>
        ) : null}
      </div>
    );
  },
};
