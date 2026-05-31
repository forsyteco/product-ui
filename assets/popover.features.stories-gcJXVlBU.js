import{j as e}from"./iframe-3QLPLdVy.js";import{P as r,a as s,b as a}from"./popover-LH5PrY7b.js";import{I as n}from"./input-qRQRJl1b.js";import{B as i}from"./button-Md772lNC.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./popover-C1RhzAWw.js";import"./use-resolve-button-type-BHslQKDX.js";import"./keyboard-D7TYQr-r.js";import"./use-sync-refs-DfZwJx29.js";import"./floating-B9iOhyBb.js";import"./index-D4gsgkHG.js";import"./index-BWJ95pZL.js";import"./use-tab-direction-tbnNZSBp.js";import"./hidden-CWC4RDZO.js";import"./portal-C8gARYE2.js";import"./focus-management-CHKAVadn.js";import"./open-closed-EZHaUHKZ.js";import"./bugs-DCKxIQNb.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-Cn1OJ2lx.js";import"./index-B8k91cqS.js";import"./spinner-D3he2WQZ.js";const S={title:"Components/Popover/Features",component:r,parameters:{layout:"centered"}},t={render:()=>e.jsxs(r,{children:[e.jsx(s,{children:"Open Popover"}),e.jsxs(a,{children:[e.jsx("h3",{className:"text-base font-medium text-gray-900 mb-2",children:"Popover Title"}),e.jsx("p",{className:"text-base text-gray-600",children:"This is the popover content."})]})]})},o={render:()=>e.jsxs(r,{children:[e.jsx(s,{children:"Filter"}),e.jsx(a,{children:e.jsxs("form",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"popover-filter-status",className:"block text-base font-medium text-gray-700",children:"Status"}),e.jsxs("select",{id:"popover-filter-status",className:"mt-1 block w-full rounded-md border-gray-300",children:[e.jsx("option",{children:"All"}),e.jsx("option",{children:"Active"}),e.jsx("option",{children:"Inactive"})]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"popover-filter-date",className:"block text-base font-medium text-gray-700",children:"Date Range"}),e.jsx(n,{id:"popover-filter-date",type:"date",className:"mt-1"})]}),e.jsx(i,{type:"submit",className:"w-full",children:"Apply"})]})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Popover>
      <PopoverTrigger>Open Popover</PopoverTrigger>
      <PopoverContent>
        <h3 className="text-base font-medium text-gray-900 mb-2">Popover Title</h3>
        <p className="text-base text-gray-600">This is the popover content.</p>
      </PopoverContent>
    </Popover>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Popover>
      <PopoverTrigger>Filter</PopoverTrigger>
      <PopoverContent>
        <form className="space-y-4">
          <div>
            <label htmlFor="popover-filter-status" className="block text-base font-medium text-gray-700">Status</label>
            <select id="popover-filter-status" className="mt-1 block w-full rounded-md border-gray-300">
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
          <div>
            <label htmlFor="popover-filter-date" className="block text-base font-medium text-gray-700">Date Range</label>
            <Input id="popover-filter-date" type="date" className="mt-1" />
          </div>
          <Button type="submit" className="w-full">
            Apply
          </Button>
        </form>
      </PopoverContent>
    </Popover>
}`,...o.parameters?.docs?.source}}};const O=["Basic","WithForm"];export{t as Basic,o as WithForm,O as __namedExportsOrder,S as default};
