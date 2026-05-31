import{r as l,j as e}from"./iframe-DRNeyw2T.js";import{L as n}from"./listbox-DbifwDhA.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./input-shell-taxTsMGE.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-yX7UoMzw.js";import"./useAnchoredPopupScrollLock-DkRmd0n2.js";import"./index-dadLCAYH.js";import"./index-D11hvjwf.js";import"./index-JWuX4aXC.js";import"./chevron-icon-FRqFrstI.js";import"./ToolbarRootContext-B8hrCINj.js";const O={title:"Components/Listbox/Features",component:n,parameters:{layout:"centered"},argTypes:{placeholder:{control:{type:"text"},description:"Placeholder text"},disabled:{control:{type:"boolean"},description:"Whether the listbox is disabled"}}},r=[{id:"1",label:"Option 1",value:"option1"},{id:"2",label:"Option 2",value:"option2"},{id:"3",label:"Option 3",value:"option3"},{id:"4",label:"Disabled Option",value:"disabled",disabled:!0}],t={render:function(){const[a,i]=l.useState(null);return e.jsx("div",{className:"w-64",children:e.jsx(n,{options:r,value:a,onChange:i})})}},s={render:function(){const[a,i]=l.useState(r[1]);return e.jsx("div",{className:"w-64",children:e.jsx(n,{options:r,value:a,onChange:i})})}},o={render:()=>e.jsx("div",{className:"w-64",children:e.jsx(n,{options:r,disabled:!0})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ListboxOption | null>(null);
    return <div className="w-64">
        <Listbox options={options} value={selected} onChange={setSelected} />
      </div>;
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ListboxOption | null>(options[1]);
    return <div className="w-64">
        <Listbox options={options} value={selected} onChange={setSelected} />
      </div>;
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-64">
      <Listbox options={options} disabled />
    </div>
}`,...o.parameters?.docs?.source}}};const w=["Basic","WithInitialValue","Disabled"];export{t as Basic,o as Disabled,s as WithInitialValue,w as __namedExportsOrder,O as default};
