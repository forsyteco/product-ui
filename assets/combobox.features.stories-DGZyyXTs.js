import{r as d,j as o}from"./iframe-0u7uRdGn.js";import{C as e}from"./combobox-7jUtNQD9.js";import{S as m}from"./search-CmPjL3CP.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./input-shell-BIR7nBDf.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-DhV3Avx2.js";import"./useAnchoredPopupScrollLock-D5Mvy_M5.js";import"./index-Cvar9M9a.js";import"./index-Fzr7_KHK.js";import"./index-SQJZdwsQ.js";import"./clear-icon-TS2NlO49.js";import"./combobox.module-D4wEFtzu.js";import"./chevron-icon-Bgz8CHTm.js";import"./field-autofill-props-Dh75dEkE.js";import"./createLucideIcon-DCceoVd4.js";const V={title:"Components/Combobox/Features",component:e.Root,parameters:{layout:"centered"},argTypes:{placeholder:{control:{type:"text"},description:"Placeholder text"},disabled:{control:{type:"boolean"},description:"Whether the combobox is disabled"}}},n=[{id:"1",label:"Apple",value:"apple"},{id:"2",label:"Banana",value:"banana"},{id:"3",label:"Cherry",value:"cherry"},{id:"4",label:"Date",value:"date"},{id:"5",label:"Elderberry",value:"elderberry"}],r={render:function(){const[t,s]=d.useState(null);return o.jsx("div",{className:"w-64",children:o.jsxs(e.Root,{options:n,value:t,onChange:s,placeholder:"Select a fruit...",children:[o.jsxs(e.Control,{children:[o.jsx(e.Input,{}),o.jsx(e.ClearButton,{}),o.jsx(e.ToggleButton,{})]}),o.jsx(e.Options,{})]})})}},l={render:function(){const[t,s]=d.useState(n[1]);return o.jsx("div",{className:"w-64",children:o.jsxs(e.Root,{options:n,value:t,onChange:s,children:[o.jsxs(e.Control,{children:[o.jsx(e.Input,{}),o.jsx(e.ClearButton,{}),o.jsx(e.ToggleButton,{})]}),o.jsx(e.Options,{})]})})}},a={render:()=>o.jsx("div",{className:"w-64",children:o.jsxs(e.Root,{options:n,disabled:!0,placeholder:"Disabled combobox",children:[o.jsxs(e.Control,{children:[o.jsx(e.Input,{}),o.jsx(e.ClearButton,{}),o.jsx(e.ToggleButton,{})]}),o.jsx(e.Options,{})]})})},i={render:function(){const[t,s]=d.useState(n[0]),b=t?.label==="Apple";return o.jsx("div",{className:"w-64",children:o.jsxs(e.Root,{options:n,value:t,onChange:s,placeholder:"Select a fruit...",children:[o.jsxs(e.Control,{leadingVisual:b?o.jsx(m,{className:"size-4","aria-hidden":!0}):null,children:[o.jsx(e.Input,{}),o.jsx(e.ClearButton,{}),o.jsx(e.ToggleButton,{})]}),o.jsx(e.Options,{})]})})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ComboboxOption | null>(null);
    return <div className="w-64">
        <Combobox.Root options={options} value={selected} onChange={setSelected} placeholder="Select a fruit...">
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.ClearButton />
            <Combobox.ToggleButton />
          </Combobox.Control>
          <Combobox.Options />
        </Combobox.Root>
      </div>;
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ComboboxOption | null>(options[1]);
    return <div className="w-64">
        <Combobox.Root options={options} value={selected} onChange={setSelected}>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.ClearButton />
            <Combobox.ToggleButton />
          </Combobox.Control>
          <Combobox.Options />
        </Combobox.Root>
      </div>;
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-64">
      <Combobox.Root options={options} disabled placeholder="Disabled combobox">
        <Combobox.Control>
          <Combobox.Input />
          <Combobox.ClearButton />
          <Combobox.ToggleButton />
        </Combobox.Control>
        <Combobox.Options />
      </Combobox.Root>
    </div>
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ComboboxOption | null>(options[0]);
    const showLeadingVisual = selected?.label === 'Apple';
    return <div className="w-64">
        <Combobox.Root options={options} value={selected} onChange={setSelected} placeholder="Select a fruit...">
          <Combobox.Control leadingVisual={showLeadingVisual ? <Search className="size-4" aria-hidden /> : null}>
            <Combobox.Input />
            <Combobox.ClearButton />
            <Combobox.ToggleButton />
          </Combobox.Control>
          <Combobox.Options />
        </Combobox.Root>
      </div>;
  }
}`,...i.parameters?.docs?.source}}};const y=["Basic","WithInitialValue","Disabled","WithLeadingVisual"];export{r as Basic,a as Disabled,l as WithInitialValue,i as WithLeadingVisual,y as __namedExportsOrder,V as default};
