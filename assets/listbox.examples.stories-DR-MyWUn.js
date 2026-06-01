import{r as l,j as e}from"./iframe-0u7uRdGn.js";import{L as a}from"./listbox-DZArgg5g.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./input-shell-BIR7nBDf.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-DhV3Avx2.js";import"./useAnchoredPopupScrollLock-D5Mvy_M5.js";import"./index-Cvar9M9a.js";import"./index-Fzr7_KHK.js";import"./index-SQJZdwsQ.js";import"./chevron-icon-Bgz8CHTm.js";import"./ToolbarRootContext-FtLh8mnt.js";const j={title:"Components/Listbox/Examples",component:a,parameters:{layout:"padded"}},r=[{id:"active",label:"Active",value:"active"},{id:"inactive",label:"Inactive",value:"inactive"},{id:"pending",label:"Pending",value:"pending"},{id:"archived",label:"Archived",value:"archived",disabled:!0}],t={render:function(){const[s,o]=l.useState(null);return e.jsxs("div",{className:"max-w-xs",children:[e.jsx("label",{htmlFor:"status-selector-listbox",className:"block text-base font-medium mb-2 text-foreground",children:"Status"}),e.jsx(a,{id:"status-selector-listbox",options:r,value:s,onChange:o,placeholder:"Select status..."}),s&&e.jsxs("p",{className:"mt-4 text-base text-muted-foreground",children:["Selected: ",s.label]})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<ListboxOption | null>(null);
    return <div className="max-w-xs">
        <label htmlFor="status-selector-listbox" className="block text-base font-medium mb-2 text-foreground">
          Status
        </label>
        <Listbox id="status-selector-listbox" options={statusOptions} value={selected} onChange={setSelected} placeholder="Select status..." />
        {selected && <p className="mt-4 text-base text-muted-foreground">
            Selected: {selected.label}
          </p>}
      </div>;
  }
}`,...t.parameters?.docs?.source}}};const N=["StatusSelector"];export{t as StatusSelector,N as __namedExportsOrder,j as default};
