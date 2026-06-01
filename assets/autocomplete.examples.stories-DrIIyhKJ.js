import{r,j as e}from"./iframe-Nf6jf58v.js";import{A as t}from"./autocomplete-BeW6o3vG.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-B3dRgU7D.js";import"./input-shell-DxbIBXki.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-YT915uqi.js";import"./useAnchoredPopupScrollLock-FkkJ3orB.js";import"./index-0m3w13qe.js";import"./index-B-KtQMH6.js";import"./index-WGVGXaAS.js";import"./clear-icon-DPL6a0ho.js";import"./combobox.module-ND0iuP5W.js";import"./field-autofill-props-Dh75dEkE.js";const g={title:"Components/Autocomplete/Examples",component:t.Root,parameters:{layout:"padded"}},n=[{id:"us",label:"United States",value:"us"},{id:"uk",label:"United Kingdom",value:"uk"},{id:"ca",label:"Canada",value:"ca"},{id:"au",label:"Australia",value:"au"},{id:"de",label:"Germany",value:"de"},{id:"fr",label:"France",value:"fr"},{id:"jp",label:"Japan",value:"jp"},{id:"br",label:"Brazil",value:"br"}],o={render:function(){const[l,a]=r.useState(null);return e.jsxs("div",{className:"p-6 max-w-md",children:[e.jsxs(t.Root,{options:n,value:l,onChange:a,placeholder:"Type to search countries…",children:[e.jsx(t.Label,{children:"Country"}),e.jsxs(t.Control,{children:[e.jsx(t.LeadingIcon,{}),e.jsx(t.Input,{}),e.jsx(t.ClearButton,{})]}),e.jsx(t.Options,{})]}),l&&e.jsxs("p",{className:"mt-4 text-base text-muted-foreground",children:["Selected: ",l.label]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<AutocompleteOption | null>(null);
    return <div className="p-6 max-w-md">
        <Autocomplete.Root options={countries} value={selected} onChange={setSelected} placeholder="Type to search countries…">
          <Autocomplete.Label>Country</Autocomplete.Label>
          <Autocomplete.Control>
            <Autocomplete.LeadingIcon />
            <Autocomplete.Input />
            <Autocomplete.ClearButton />
          </Autocomplete.Control>
          <Autocomplete.Options />
        </Autocomplete.Root>
        {selected && <p className="mt-4 text-base text-muted-foreground">Selected: {selected.label}</p>}
      </div>;
  }
}`,...o.parameters?.docs?.source}}};const y=["CountrySearch"];export{o as CountrySearch,y as __namedExportsOrder,g as default};
