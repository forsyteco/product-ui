import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from './tabs';
import { Button } from '../button';
import { Input } from '../input';

const meta = {
  title: 'Components/Tabs/Examples',
  component: Tabs,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SettingsPage: Story = {
  render: function Render() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Settings</h1>
        <Tabs selectedIndex={selectedIndex} onChange={setSelectedIndex}>
          <TabList>
            <Tab>General</Tab>
            <Tab>Security</Tab>
            <Tab>Privacy</Tab>
            <Tab>Billing</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <div className="space-y-4">
                <div>
                  <label htmlFor="tabs-display-name" className="block text-base font-medium text-gray-700">Display Name</label>
                  <Input
                    id="tabs-display-name"
                    type="text"
                    className="mt-1"
                    defaultValue="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="tabs-email" className="block text-base font-medium text-gray-700">Email</label>
                  <Input
                    id="tabs-email"
                    type="email"
                    className="mt-1"
                    defaultValue="john@example.com"
                  />
                </div>
              </div>
            </TabPanel>
            <TabPanel>
              <div className="space-y-4">
                <div>
                  <label htmlFor="tabs-current-password" className="block text-base font-medium text-gray-700">Current Password</label>
                  <Input id="tabs-current-password" type="password" className="mt-1" />
                </div>
                <div>
                  <label htmlFor="tabs-new-password" className="block text-base font-medium text-gray-700">New Password</label>
                  <Input id="tabs-new-password" type="password" className="mt-1" />
                </div>
                <Button>Update Password</Button>
              </div>
            </TabPanel>
            <TabPanel>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="tabs-public-profile" className="text-base font-medium">Public Profile</label>
                    <p className="text-base text-gray-600">Make your profile visible to everyone</p>
                  </div>
                  <input id="tabs-public-profile" type="checkbox" className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="tabs-email-notifications" className="text-base font-medium">Email Notifications</label>
                    <p className="text-base text-gray-600">Receive email updates</p>
                  </div>
                  <input id="tabs-email-notifications" type="checkbox" className="rounded" defaultChecked />
                </div>
              </div>
            </TabPanel>
            <TabPanel>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Current Plan</h3>
                  <p className="text-base text-gray-600 mb-4">Pro Plan - $29/month</p>
                  <Button>Change Plan</Button>
                </div>
              </div>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </div>
    );
  },
};

