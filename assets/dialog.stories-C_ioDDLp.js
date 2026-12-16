import{r as l,j as n}from"./iframe-jLkA4RLm.js";import{D as r,a as c,b as p,c as d}from"./dialog-DKDfw-ha.js";import{B as o}from"./button-DMXhxQnW.js";import"./preload-helper-DEha_CyH.js";import"./description-SCVrvPos.js";import"./use-sync-refs-DmZLudRc.js";import"./keyboard-Bz6TN1CW.js";import"./use-tab-direction-B5ShkVmp.js";import"./hidden-BbbZA5jl.js";import"./portal-CA8cm-6w.js";import"./focus-management-BSWyrNPW.js";import"./index-BycS9lQF.js";import"./index-BoWbNx59.js";import"./use-inert-others-020n0VMm.js";import"./transition-BLlBEWI-.js";import"./use-is-mounted-CgmBtZWB.js";import"./open-closed-0vo3rPun.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./spinner-DZp60kgW.js";const N={title:"Components/Dialog",component:r,parameters:{layout:"centered",docs:{description:{component:"A modal dialog component built with Headless UI. Provides accessible modal dialogs with backdrop and focus management."}}},argTypes:{open:{control:{type:"boolean"},description:"Whether the dialog is open"}},tags:["autodocs"]},s={render:function(){const[a,e]=l.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(o,{onClick:()=>e(!0),children:"Open Dialog"}),n.jsx(r,{open:a,onClose:()=>e(!1),children:n.jsxs(c,{children:[n.jsx(p,{children:"Confirm Action"}),n.jsx(d,{children:"Are you sure you want to proceed? This action cannot be undone."}),n.jsxs("div",{className:"mt-4 flex justify-end gap-2",children:[n.jsx(o,{variant:"outline",onClick:()=>e(!1),children:"Cancel"}),n.jsx(o,{onClick:()=>e(!1),children:"Confirm"})]})]})})]})}},i={render:function(a){const[e,t]=l.useState(!1);return n.jsxs(n.Fragment,{children:[n.jsx(o,{onClick:()=>t(!0),children:"Open Dialog"}),n.jsx(r,{...a,open:e,onClose:()=>t(!1),children:n.jsxs(c,{children:[n.jsx(p,{children:"Dialog Title"}),n.jsx(d,{children:"This is a dialog description. You can customize the content here."}),n.jsxs("div",{className:"mt-4 flex justify-end gap-2",children:[n.jsx(o,{variant:"outline",onClick:()=>t(!1),children:"Cancel"}),n.jsx(o,{onClick:()=>t(!1),children:"Confirm"})]})]})})]})},args:{open:!1}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onClick={() => setIsOpen(true)}>
          Open Dialog
        </Button>
        <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
          <DialogPanel>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogDescription>
              Are you sure you want to proceed? This action cannot be undone.
            </DialogDescription>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </div>
          </DialogPanel>
        </Dialog>
      </>;
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onClick={() => setIsOpen(true)}>
          Open Dialog
        </Button>
        <Dialog {...args} open={isOpen} onClose={() => setIsOpen(false)}>
          <DialogPanel>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>
              This is a dialog description. You can customize the content here.
            </DialogDescription>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsOpen(false)}>
                Confirm
              </Button>
            </div>
          </DialogPanel>
        </Dialog>
      </>;
  },
  args: {
    open: false
  }
}`,...i.parameters?.docs?.source}}};const E=["Default","Playground"];export{s as Default,i as Playground,E as __namedExportsOrder,N as default};
