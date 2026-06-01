import{r,j as e}from"./iframe-B3kIXwKC.js";import{D as a,a as l,b as c,c as m}from"./dialog-Dwri5kcQ.js";import{B as t}from"./button-B3P8qDAM.js";import{I as d}from"./input-92y8gVyR.js";import{T as u}from"./textarea-BaoqNI9d.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./keyboard-DydaRc2V.js";import"./use-sync-refs-DHdsLJXK.js";import"./use-tab-direction-BV8z7pJ7.js";import"./hidden-BcOgFwFo.js";import"./portal-CQos6oUm.js";import"./focus-management-CeOSYmHy.js";import"./index-buPA9WTp.js";import"./index-C80UydxV.js";import"./use-inert-others-B7-zCHSb.js";import"./transition-463bQLso.js";import"./use-is-mounted-D1GiOzZ9.js";import"./open-closed-DV7xfh4N.js";import"./description-Cr3NXQKu.js";import"./index-B8k91cqS.js";import"./spinner-CUj2T8If.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-DOVIrOu0.js";const q={title:"Components/Dialog/Features",component:a,parameters:{layout:"centered"},argTypes:{open:{control:{type:"boolean"},description:"Whether the dialog is open"}}},o={render:function(){const[s,n]=r.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),children:"Open Dialog"}),e.jsx(a,{open:s,onClose:()=>n(!1),children:e.jsxs(l,{children:[e.jsx(c,{children:"Confirm Action"}),e.jsx(m,{children:"Are you sure you want to proceed? This action cannot be undone."}),e.jsxs("div",{className:"mt-4 flex justify-end gap-2",children:[e.jsx(t,{variant:"outline",onClick:()=>n(!1),children:"Cancel"}),e.jsx(t,{onClick:()=>n(!1),children:"Confirm"})]})]})})]})}},i={render:function(){const[s,n]=r.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(t,{onClick:()=>n(!0),children:"Open Form Dialog"}),e.jsx(a,{open:s,onClose:()=>n(!1),children:e.jsxs(l,{children:[e.jsx(c,{children:"Create New Item"}),e.jsx(m,{children:"Fill in the details below to create a new item."}),e.jsxs("form",{className:"mt-4 space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"dialog-item-name",className:"block text-base font-medium text-gray-700",children:"Name"}),e.jsx(d,{id:"dialog-item-name",type:"text",className:"mt-1",placeholder:"Item name"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"dialog-item-description",className:"block text-base font-medium text-gray-700",children:"Description"}),e.jsx(u,{id:"dialog-item-description",className:"mt-1",rows:3,placeholder:"Describe the item"})]}),e.jsxs("div",{className:"flex justify-end gap-2",children:[e.jsx(t,{type:"button",variant:"outline",onClick:()=>n(!1),children:"Cancel"}),e.jsx(t,{type:"submit",onClick:()=>n(!1),children:"Create"})]})]})]})})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onClick={() => setIsOpen(true)}>
          Open Form Dialog
        </Button>
        <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
          <DialogPanel>
            <DialogTitle>Create New Item</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new item.
            </DialogDescription>
            <form className="mt-4 space-y-4">
              <div>
                <label htmlFor="dialog-item-name" className="block text-base font-medium text-gray-700">Name</label>
                <Input id="dialog-item-name" type="text" className="mt-1" placeholder="Item name" />
              </div>
              <div>
                <label htmlFor="dialog-item-description" className="block text-base font-medium text-gray-700">Description</label>
                <Textarea id="dialog-item-description" className="mt-1" rows={3} placeholder="Describe the item" />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" onClick={() => setIsOpen(false)}>
                  Create
                </Button>
              </div>
            </form>
          </DialogPanel>
        </Dialog>
      </>;
  }
}`,...i.parameters?.docs?.source}}};const z=["Basic","WithForm"];export{o as Basic,i as WithForm,z as __namedExportsOrder,q as default};
