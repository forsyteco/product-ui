import{r as c,j as a}from"./iframe-RJL1kZtZ.js";import{C as i}from"./country-combobox-Bb1ZN3Np.js";import"./preload-helper-DEha_CyH.js";import"./country-codes-C2_VExOi.js";import"./clsx-B-dksMZM.js";import"./combobox-djeaVV0Q.js";import"./input-shell-ZD5t4HrH.js";import"./index-B8k91cqS.js";import"./field-control-shell.module-DL4lVFG2.js";import"./useAnchoredPopupScrollLock-BK5eKuMJ.js";import"./index-CkFWd-Fc.js";import"./index-DjgD9wIY.js";import"./index-wu9xld5b.js";import"./clear-icon-wpfoX7XR.js";import"./combobox.module-CqDpO3Ky.js";import"./chevron-icon-CnNdmdJ8.js";import"./field-autofill-props-Dh75dEkE.js";import"./button-C49s0P9e.js";import"./tailwind-BykweIWy.js";import"./spinner-BnNouwW7.js";const b="_layout_1czbf_1",m="_selectionHint_1czbf_5",t={layout:b,selectionHint:m},q={title:"Components/Combobox/Examples",component:i,parameters:{layout:"padded"}},u=[{id:"af",label:"Afghanistan",value:"af"},{id:"al",label:"Albania",value:"al"},{id:"dz",label:"Algeria",value:"dz"},{id:"as",label:"American Samoa",value:"as"},{id:"ad",label:"Andorra",value:"ad"},{id:"ao",label:"Angola",value:"ao"},{id:"ai",label:"Anguilla",value:"ai"},{id:"aq",label:"Antarctica",value:"aq"},{id:"ag",label:"Antigua and Barbuda",value:"ag"},{id:"ar",label:"Argentina",value:"ar"},{id:"am",label:"Armenia",value:"am"},{id:"aw",label:"Aruba",value:"aw"},{id:"au",label:"Australia",value:"au"},{id:"at",label:"Austria",value:"at"},{id:"az",label:"Azerbaijan",value:"az"},{id:"bs",label:"Bahamas",value:"bs"},{id:"bh",label:"Bahrain",value:"bh"},{id:"bd",label:"Bangladesh",value:"bd"},{id:"bb",label:"Barbados",value:"bb"},{id:"by",label:"Belarus",value:"by"},{id:"be",label:"Belgium",value:"be"},{id:"bz",label:"Belize",value:"bz"},{id:"bj",label:"Benin",value:"bj"},{id:"bm",label:"Bermuda",value:"bm"},{id:"gb",label:"United Kingdom",value:"gb"},{id:"us",label:"United States",value:"us"},{id:"fr",label:"France",value:"fr"},{id:"de",label:"Germany",value:"de"},{id:"jp",label:"Japan",value:"jp"},{id:"no",label:"Norway",value:"no"}],d=u.find(o=>o.value==="gb")??{id:"gb",label:"United Kingdom",value:"gb"},n={render:function(){const[e,l]=c.useState(null);return a.jsxs("div",{className:t.layout,children:[a.jsx(i,{options:u,value:e,onChange:l,label:"Country",placeholder:"Search for a country..."}),e?a.jsxs("p",{className:t.selectionHint,children:["Selected: ",e.label]}):null]})}},r={render:function(){const[e,l]=c.useState(d);return a.jsx("div",{className:t.layout,children:a.jsx(i,{options:u,value:e,onChange:l,label:"Country of residence",placeholder:"Search for a country..."})})}},s={render:function(){const[e,l]=c.useState(null);return a.jsxs("div",{className:t.layout,children:[a.jsx(i,{options:u,value:e,onChange:l,quickSelect:d,label:"Country",placeholder:"Search for a country..."}),e?a.jsxs("p",{className:t.selectionHint,children:["Selected: ",e.label]}):null]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(null);
    return <div className={storyStyles.layout}>
        <CountryCombobox options={countries} value={selected} onChange={setSelected} label="Country" placeholder="Search for a country..." />
        {selected ? <p className={storyStyles.selectionHint}>Selected: {selected.label}</p> : null}
      </div>;
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(unitedKingdom);
    return <div className={storyStyles.layout}>
        <CountryCombobox options={countries} value={selected} onChange={setSelected} label="Country of residence" placeholder="Search for a country..." />
      </div>;
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<CountryComboboxOption | null>(null);
    return <div className={storyStyles.layout}>
        <CountryCombobox options={countries} value={selected} onChange={setSelected} quickSelect={unitedKingdom} label="Country" placeholder="Search for a country..." />
        {selected ? <p className={storyStyles.selectionHint}>Selected: {selected.label}</p> : null}
      </div>;
  }
}`,...s.parameters?.docs?.source}}};const E=["CountrySelectorWithFlags","CountrySelectorWithInitialValue","CountrySelectorWithQuickSelect"];export{n as CountrySelectorWithFlags,r as CountrySelectorWithInitialValue,s as CountrySelectorWithQuickSelect,E as __namedExportsOrder,q as default};
