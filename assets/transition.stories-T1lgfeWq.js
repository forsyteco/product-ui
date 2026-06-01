import{r as a,j as n}from"./iframe-B3kIXwKC.js";import{T as r}from"./transition-XQG2mmQR.js";import{B as i}from"./button-B3P8qDAM.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./transition-463bQLso.js";import"./use-sync-refs-DHdsLJXK.js";import"./use-is-mounted-D1GiOzZ9.js";import"./open-closed-DV7xfh4N.js";import"./index-B8k91cqS.js";import"./spinner-CUj2T8If.js";const b={title:"Components/Transition",component:r,parameters:{layout:"centered",docs:{description:{component:"A transition component for animating elements in and out. Built with Headless UI with customizable enter/leave animations."}}},argTypes:{show:{control:{type:"boolean"},description:"Whether the transition is shown"}},tags:["autodocs"]},o={render:function(){const[e,t]=a.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(i,{variant:"outline",onClick:()=>t(!e),className:"mb-4",children:"Toggle"}),n.jsx(r,{show:e,children:n.jsx("div",{className:"p-4 bg-gray-100 rounded",children:"Transitioning content"})})]})}},s={render:function(e){const[t,m]=a.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(i,{variant:"outline",onClick:()=>m(!t),className:"mb-4",children:"Toggle"}),n.jsx(r,{...e,show:t,children:n.jsx("div",{className:"p-4 bg-gray-100 rounded",children:"Custom transition"})})]})},args:{show:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [show, setShow] = useState(false);
    return <>
        <Button variant="outline" onClick={() => setShow(!show)} className="mb-4">
          Toggle
        </Button>
        <Transition show={show}>
          <div className="p-4 bg-gray-100 rounded">Transitioning content</div>
        </Transition>
      </>;
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [show, setShow] = useState(false);
    return <>
        <Button variant="outline" onClick={() => setShow(!show)} className="mb-4">
          Toggle
        </Button>
        <Transition {...args} show={show}>
          <div className="p-4 bg-gray-100 rounded">Custom transition</div>
        </Transition>
      </>;
  },
  args: {
    show: false
  }
}`,...s.parameters?.docs?.source}}};const j=["Default","Playground"];export{o as Default,s as Playground,j as __namedExportsOrder,b as default};
