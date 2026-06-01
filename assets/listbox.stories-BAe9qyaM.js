import{r as a,j as o}from"./iframe-RJL1kZtZ.js";import{L as r}from"./listbox-C7H2XeKP.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./input-shell-ZD5t4HrH.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-DL4lVFG2.js";import"./useAnchoredPopupScrollLock-BK5eKuMJ.js";import"./index-CkFWd-Fc.js";import"./index-DjgD9wIY.js";import"./index-wu9xld5b.js";import"./chevron-icon-CnNdmdJ8.js";import"./ToolbarRootContext-tZCT4Bd7.js";const j={title:"Components/Listbox",component:r,parameters:{layout:"centered",docs:{description:{component:"A listbox component for selecting from a list of options. Built with Headless UI for accessibility and keyboard navigation."}}},argTypes:{placeholder:{control:{type:"text"},description:"Placeholder text"},disabled:{control:{type:"boolean"},description:"Whether the listbox is disabled"}},tags:["autodocs"]},i=[{id:"1",label:"Option 1",value:"option1"},{id:"2",label:"Option 2",value:"option2"},{id:"3",label:"Option 3",value:"option3"}],e={render:function(){const[s,n]=a.useState(null);return o.jsx("div",{className:"w-64",children:o.jsx(r,{options:i,value:s,onChange:n})})}},t={render:function(s){const[n,c]=a.useState(null);return o.jsx("div",{className:"w-64",children:o.jsx(r,{...s,options:i,value:n,onChange:c})})},args:{placeholder:"Select an option...",disabled:!1}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ListboxOption | null>(null);
    return <div className="w-64">
        <Listbox options={options} value={selected} onChange={setSelected} />
      </div>;
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selected, setSelected] = useState<ListboxOption | null>(null);
    return <div className="w-64">
        <Listbox {...args} options={options} value={selected} onChange={setSelected} />
      </div>;
  },
  args: {
    placeholder: 'Select an option...',
    disabled: false
  }
}`,...t.parameters?.docs?.source}}};const O=["Default","Playground"];export{e as Default,t as Playground,O as __namedExportsOrder,j as default};
