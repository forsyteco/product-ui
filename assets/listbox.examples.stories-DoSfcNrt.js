import{r as l,j as e}from"./iframe-DRNeyw2T.js";import{L as a}from"./listbox-DbifwDhA.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./input-shell-taxTsMGE.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-yX7UoMzw.js";import"./useAnchoredPopupScrollLock-DkRmd0n2.js";import"./index-dadLCAYH.js";import"./index-D11hvjwf.js";import"./index-JWuX4aXC.js";import"./chevron-icon-FRqFrstI.js";import"./ToolbarRootContext-B8hrCINj.js";const j={title:"Components/Listbox/Examples",component:a,parameters:{layout:"padded"}},r=[{id:"active",label:"Active",value:"active"},{id:"inactive",label:"Inactive",value:"inactive"},{id:"pending",label:"Pending",value:"pending"},{id:"archived",label:"Archived",value:"archived",disabled:!0}],t={render:function(){const[s,o]=l.useState(null);return e.jsxs("div",{className:"max-w-xs",children:[e.jsx("label",{htmlFor:"status-selector-listbox",className:"block text-base font-medium mb-2 text-foreground",children:"Status"}),e.jsx(a,{id:"status-selector-listbox",options:r,value:s,onChange:o,placeholder:"Select status..."}),s&&e.jsxs("p",{className:"mt-4 text-base text-muted-foreground",children:["Selected: ",s.label]})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
