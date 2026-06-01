import{r as m,j as e}from"./iframe-B3kIXwKC.js";import{T as i,a as c,b as a,c as o,d as s}from"./tabs-DY1nKNCL.js";import{I as t}from"./input-92y8gVyR.js";import{B as l}from"./button-B3P8qDAM.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./use-resolve-button-type-CDVWxf6D.js";import"./keyboard-DydaRc2V.js";import"./use-sync-refs-DHdsLJXK.js";import"./use-is-mounted-D1GiOzZ9.js";import"./hidden-BcOgFwFo.js";import"./focus-management-CeOSYmHy.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-DOVIrOu0.js";import"./index-B8k91cqS.js";import"./spinner-CUj2T8If.js";const C={title:"Components/Tabs/Examples",component:i,parameters:{layout:"padded"}},n={render:function(){const[r,d]=m.useState(0);return e.jsxs("div",{className:"max-w-2xl mx-auto p-6",children:[e.jsx("h1",{className:"text-2xl font-bold mb-6",children:"Settings"}),e.jsxs(i,{selectedIndex:r,onChange:d,children:[e.jsxs(c,{children:[e.jsx(a,{children:"General"}),e.jsx(a,{children:"Security"}),e.jsx(a,{children:"Privacy"}),e.jsx(a,{children:"Billing"})]}),e.jsxs(o,{children:[e.jsx(s,{children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-display-name",className:"block text-base font-medium text-gray-700",children:"Display Name"}),e.jsx(t,{id:"tabs-display-name",type:"text",className:"mt-1",defaultValue:"John Doe"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-email",className:"block text-base font-medium text-gray-700",children:"Email"}),e.jsx(t,{id:"tabs-email",type:"email",className:"mt-1",defaultValue:"john@example.com"})]})]})}),e.jsx(s,{children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-current-password",className:"block text-base font-medium text-gray-700",children:"Current Password"}),e.jsx(t,{id:"tabs-current-password",type:"password",className:"mt-1"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-new-password",className:"block text-base font-medium text-gray-700",children:"New Password"}),e.jsx(t,{id:"tabs-new-password",type:"password",className:"mt-1"})]}),e.jsx(l,{children:"Update Password"})]})}),e.jsx(s,{children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-public-profile",className:"text-base font-medium",children:"Public Profile"}),e.jsx("p",{className:"text-base text-gray-600",children:"Make your profile visible to everyone"})]}),e.jsx("input",{id:"tabs-public-profile",type:"checkbox",className:"rounded"})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"tabs-email-notifications",className:"text-base font-medium",children:"Email Notifications"}),e.jsx("p",{className:"text-base text-gray-600",children:"Receive email updates"})]}),e.jsx("input",{id:"tabs-email-notifications",type:"checkbox",className:"rounded",defaultChecked:!0})]})]})}),e.jsx(s,{children:e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"border border-gray-200 rounded-lg p-4",children:[e.jsx("h3",{className:"font-semibold mb-2",children:"Current Plan"}),e.jsx("p",{className:"text-base text-gray-600 mb-4",children:"Pro Plan - $29/month"}),e.jsx(l,{children:"Change Plan"})]})})})]})]})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    return <div className="max-w-2xl mx-auto p-6">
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
                  <Input id="tabs-display-name" type="text" className="mt-1" defaultValue="John Doe" />
                </div>
                <div>
                  <label htmlFor="tabs-email" className="block text-base font-medium text-gray-700">Email</label>
                  <Input id="tabs-email" type="email" className="mt-1" defaultValue="john@example.com" />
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
      </div>;
  }
}`,...n.parameters?.docs?.source}}};const B=["SettingsPage"];export{n as SettingsPage,B as __namedExportsOrder,C as default};
