import{j as e}from"./iframe-BmRXdYd1.js";import{P as r,a as s,b as a}from"./popover-CIGg6f4L.js";import{I as n}from"./input-DkVUZTRR.js";import{B as i}from"./button-BicOcyMv.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./popover-CEh5GOgd.js";import"./use-resolve-button-type-2wDklolY.js";import"./keyboard-CEx2GJ3u.js";import"./use-sync-refs-Bh63mYKQ.js";import"./floating-BVFgUMLj.js";import"./index-BmdWRAMy.js";import"./index-CR-GNZXf.js";import"./use-tab-direction-Dl_71ytK.js";import"./hidden-BNSCviXb.js";import"./portal-EyV_Q583.js";import"./focus-management-CDvDQKVO.js";import"./open-closed-Dg2cIZpm.js";import"./bugs-DJRbWYjr.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-s7yEjYMU.js";import"./index-B8k91cqS.js";import"./spinner-lsgR7knC.js";const R={title:"Components/Popover/Features",component:r,parameters:{layout:"centered"}},t={render:()=>e.jsxs(r,{children:[e.jsx(s,{children:"Open Popover"}),e.jsxs(a,{children:[e.jsx("h3",{className:"text-base font-medium text-gray-900 mb-2",children:"Popover Title"}),e.jsx("p",{className:"text-base text-gray-600",children:"This is the popover content."})]})]})},o={render:()=>e.jsxs(r,{children:[e.jsx(s,{children:"Filter"}),e.jsx(a,{children:e.jsxs("form",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"popover-filter-status",className:"block text-base font-medium text-gray-700",children:"Status"}),e.jsxs("select",{id:"popover-filter-status",className:"mt-1 block w-full rounded-md border-gray-300",children:[e.jsx("option",{children:"All"}),e.jsx("option",{children:"Active"}),e.jsx("option",{children:"Inactive"})]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"popover-filter-date",className:"block text-base font-medium text-gray-700",children:"Date Range"}),e.jsx(n,{id:"popover-filter-date",type:"date",className:"mt-1"})]}),e.jsx(i,{type:"submit",className:"w-full",children:"Apply"})]})})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const S=["Basic","WithForm"];export{t as Basic,o as WithForm,S as __namedExportsOrder,R as default};
