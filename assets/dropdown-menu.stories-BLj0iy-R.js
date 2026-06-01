import{j as e}from"./iframe-B3kIXwKC.js";import{D as n,a as r}from"./dropdown-menu-C5NUyo7l.js";import{B as p}from"./button-B3P8qDAM.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./use-resolve-button-type-CDVWxf6D.js";import"./keyboard-DydaRc2V.js";import"./use-sync-refs-DHdsLJXK.js";import"./index-buPA9WTp.js";import"./index-C80UydxV.js";import"./floating-PvgDGMGi.js";import"./bugs-s10KZcmZ.js";import"./use-inert-others-B7-zCHSb.js";import"./portal-CQos6oUm.js";import"./focus-management-CeOSYmHy.js";import"./open-closed-DV7xfh4N.js";import"./description-Cr3NXQKu.js";import"./label-DNeldLL5.js";import"./transition-463bQLso.js";import"./use-is-mounted-D1GiOzZ9.js";import"./index-B8k91cqS.js";import"./spinner-CUj2T8If.js";const P={title:"Components/DropdownMenu",component:n,parameters:{layout:"centered",docs:{description:{component:"A dropdown menu component built with Headless UI. Supports custom triggers, menu items, and alignment options."}}},argTypes:{align:{control:{type:"select"},options:["left","right"],description:"Alignment of the dropdown menu",table:{type:{summary:"'left' | 'right'"},defaultValue:{summary:"'right'"}}}},tags:["autodocs"]},t={render:()=>e.jsxs(n,{trigger:e.jsx(p,{children:"Open Menu"}),children:[e.jsx(r,{children:"Item 1"}),e.jsx(r,{children:"Item 2"}),e.jsx(r,{children:"Item 3"})]})},o={render:m=>e.jsxs(n,{...m,trigger:e.jsx(p,{children:"Open Menu"}),children:[e.jsx(r,{children:"Edit"}),e.jsx(r,{children:"Duplicate"}),e.jsx(r,{disabled:!0,children:"Delete"})]}),args:{align:"right"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
