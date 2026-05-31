import{j as e}from"./iframe-DRNeyw2T.js";import{D as n,a as r}from"./dropdown-menu-rqOZ8nhK.js";import{B as p}from"./button-BrRBUvDR.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./use-resolve-button-type-Bz2pbx5D.js";import"./keyboard-BkvrYyOg.js";import"./use-sync-refs-5fILSJMw.js";import"./index-dadLCAYH.js";import"./index-D11hvjwf.js";import"./floating-uTqC9SlU.js";import"./bugs-PK96qvi8.js";import"./use-inert-others-BfKXMs-m.js";import"./portal-xxnVOZpC.js";import"./focus-management-DnGb3ka9.js";import"./open-closed-Jd7V0Eei.js";import"./description-D8xvRJGW.js";import"./label-C0LPK4YH.js";import"./transition-DUkJoa5y.js";import"./use-is-mounted-CBe2AVkL.js";import"./index-B8k91cqS.js";import"./spinner-BKDQES6E.js";const P={title:"Components/DropdownMenu",component:n,parameters:{layout:"centered",docs:{description:{component:"A dropdown menu component built with Headless UI. Supports custom triggers, menu items, and alignment options."}}},argTypes:{align:{control:{type:"select"},options:["left","right"],description:"Alignment of the dropdown menu",table:{type:{summary:"'left' | 'right'"},defaultValue:{summary:"'right'"}}}},tags:["autodocs"]},t={render:()=>e.jsxs(n,{trigger:e.jsx(p,{children:"Open Menu"}),children:[e.jsx(r,{children:"Item 1"}),e.jsx(r,{children:"Item 2"}),e.jsx(r,{children:"Item 3"})]})},o={render:m=>e.jsxs(n,{...m,trigger:e.jsx(p,{children:"Open Menu"}),children:[e.jsx(r,{children:"Edit"}),e.jsx(r,{children:"Duplicate"}),e.jsx(r,{disabled:!0,children:"Delete"})]}),args:{align:"right"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <DropdownMenu trigger={<Button>Open Menu</Button>}>
      <DropdownMenuItem>Item 1</DropdownMenuItem>
      <DropdownMenuItem>Item 2</DropdownMenuItem>
      <DropdownMenuItem>Item 3</DropdownMenuItem>
    </DropdownMenu>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => <DropdownMenu {...args} trigger={<Button>Open Menu</Button>}>
      <DropdownMenuItem>Edit</DropdownMenuItem>
      <DropdownMenuItem>Duplicate</DropdownMenuItem>
      <DropdownMenuItem disabled>Delete</DropdownMenuItem>
    </DropdownMenu>,
  args: {
    align: 'right'
  }
}`,...o.parameters?.docs?.source}}};const _=["Default","Playground"];export{t as Default,o as Playground,_ as __namedExportsOrder,P as default};
