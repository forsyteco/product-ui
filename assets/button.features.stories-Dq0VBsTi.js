import{j as e,r as h}from"./iframe-0u7uRdGn.js";import{B as r}from"./button-BjfbpPmP.js";import{I as B}from"./inbox-D27dEdxm.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./spinner-CeQcz8O_.js";import"./createLucideIcon-DCceoVd4.js";const O={title:"Components/Button/Features",component:r,parameters:{layout:"centered"}},s={render:()=>e.jsx(r,{variant:"primary",children:"Primary"})},o={render:()=>e.jsx(r,{variant:"secondary",children:"Secondary"})},i={render:()=>e.jsx(r,{variant:"outline",children:"Outline"})},c={render:()=>e.jsx(r,{variant:"ghost",children:"Ghost"})},d={render:()=>e.jsx(r,{variant:"destructive",children:"Destructive"})},l={render:()=>e.jsx(r,{size:"sm",children:"Small"})},u={render:()=>e.jsx(r,{size:"md",children:"Medium"})},m={render:()=>e.jsx(r,{size:"lg",children:"Large"})},p={render:()=>e.jsx(r,{icon:B,"aria-label":"Notifications",description:"View notifications"})},x={render:()=>e.jsxs("div",{className:"flex gap-4",children:[e.jsx(r,{disabled:!0,children:"Disabled Primary"}),e.jsx(r,{variant:"secondary",disabled:!0,children:"Disabled Secondary"})]})},g={render:function(){return e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{inactive:!0,children:"Inactive"}),e.jsx(r,{title:"External tooltip",children:"External tooltip"}),e.jsx(r,{description:"Described tooltip",children:"Described tooltip"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{"aria-haspopup":"menu","aria-expanded":"false",children:"Menu anchor"}),e.jsx(r,{loading:!0,children:"Loading"}),e.jsx(f,{})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{description:"Open inbox",keybindingHint:"G+I",children:"Keybinding hint"}),e.jsx(S,{})]})]})}},f=()=>{const[n,a]=h.useState(!1);return e.jsx(r,{loading:n,onClick:()=>a(t=>!t),description:"Click to toggle loading",children:"Toggle loading"})},S=()=>{const[n,a]=h.useState(!1),t=h.useRef(null),v=()=>{t.current!==null&&(clearTimeout(t.current),t.current=null)};return e.jsxs("span",{className:"relative inline-block",children:[e.jsx(r,{description:"Tooltip after delay",onMouseEnter:()=>{v(),t.current=globalThis.setTimeout(()=>a(!0),800)},onMouseLeave:()=>{v(),a(!1)},children:"Long delayed tooltip"}),n?e.jsx("span",{className:"absolute left-1/2 top-full mt-2 -translate-x-1/2 rounded bg-black px-2 py-1 text-xs text-white",children:"Tooltip after delay"}):null]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="primary">Primary</Button>
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="secondary">Secondary</Button>
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="outline">Outline</Button>
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="ghost">Ghost</Button>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Button variant="destructive">Destructive</Button>
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Button size="sm">Small</Button>
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Button size="md">Medium</Button>
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Button size="lg">Large</Button>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Button icon={Inbox} aria-label="Notifications" description="View notifications" />
}`,...p.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex gap-4">
      <Button disabled>Disabled Primary</Button>
      <Button variant="secondary" disabled>
        Disabled Secondary
      </Button>
    </div>
}`,...x.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Button inactive>Inactive</Button>
          <Button title="External tooltip">External tooltip</Button>
          <Button description="Described tooltip">Described tooltip</Button>
        </div>
        <div className="flex items-center gap-3">
          <Button aria-haspopup="menu" aria-expanded="false">
            Menu anchor
          </Button>
          <Button loading>Loading</Button>
          <LoadingTriggerDemo />
        </div>
        <div className="flex items-center gap-3">
          <Button description="Open inbox" keybindingHint="G+I">
            Keybinding hint
          </Button>
          <LongDelayTooltipDemo />
        </div>
      </div>;
  }
}`,...g.parameters?.docs?.source}}};const E=["Primary","Secondary","Outline","Ghost","Destructive","SizeSmall","SizeMedium","SizeLarge","IconOnly","Disabled","StatesAndBehaviors"];export{d as Destructive,x as Disabled,c as Ghost,p as IconOnly,i as Outline,s as Primary,o as Secondary,m as SizeLarge,u as SizeMedium,l as SizeSmall,g as StatesAndBehaviors,E as __namedExportsOrder,O as default};
