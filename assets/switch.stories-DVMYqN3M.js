import{r as s,j as c}from"./iframe-RJL1kZtZ.js";import{S as n}from"./switch-C6yOkvbn.js";import"./preload-helper-DEha_CyH.js";import"./description-CUFdLYx6.js";import"./use-sync-refs-D5HcKRjT.js";import"./keyboard-DJP5JmSX.js";import"./index-CkFWd-Fc.js";import"./index-DjgD9wIY.js";import"./hidden-DWvHVhp6.js";import"./label-7lLBtyTx.js";import"./use-resolve-button-type-BjrrZRYr.js";import"./bugs-CexBjD6q.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./tailwind-BykweIWy.js";const E={title:"Components/Switch",component:n,parameters:{layout:"centered",docs:{description:{component:"A switch component for toggling boolean values. Built with Headless UI for accessibility."}}},argTypes:{checked:{control:{type:"boolean"},description:"Whether the switch is checked"},label:{control:{type:"text"},description:"Label text"},description:{control:{type:"text"},description:"Description text"},disabled:{control:{type:"boolean"},description:"Whether the switch is disabled"}},tags:["autodocs"]},t={render:function(){const[e,o]=s.useState(!1);return c.jsx(n,{label:"Enable notifications",checked:e,onChange:o})}},r={render:function(e){const[o,i]=s.useState(e.checked??!1);return c.jsx(n,{...e,checked:o,onChange:i})},args:{label:"Enable feature",description:"Turn this feature on or off",checked:!1,disabled:!1}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return <Switch label="Enable notifications" checked={checked} onChange={setChecked} />;
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [checked, setChecked] = useState(args.checked ?? false);
    return <Switch {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    label: 'Enable feature',
    description: 'Turn this feature on or off',
    checked: false,
    disabled: false
  }
}`,...r.parameters?.docs?.source}}};const R=["Default","Playground"];export{t as Default,r as Playground,R as __namedExportsOrder,E as default};
