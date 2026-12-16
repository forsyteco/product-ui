import{r as i,j as e}from"./iframe-jLkA4RLm.js";import{D as s,a as m,b as c,c as p}from"./dialog-DKDfw-ha.js";import{B as o}from"./button-DMXhxQnW.js";import"./preload-helper-DEha_CyH.js";import"./description-SCVrvPos.js";import"./use-sync-refs-DmZLudRc.js";import"./keyboard-Bz6TN1CW.js";import"./use-tab-direction-B5ShkVmp.js";import"./hidden-BbbZA5jl.js";import"./portal-CA8cm-6w.js";import"./focus-management-BSWyrNPW.js";import"./index-BycS9lQF.js";import"./index-BoWbNx59.js";import"./use-inert-others-020n0VMm.js";import"./transition-BLlBEWI-.js";import"./use-is-mounted-CgmBtZWB.js";import"./open-closed-0vo3rPun.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./spinner-DZp60kgW.js";const w={title:"Components/Dialog/Examples",component:s,parameters:{layout:"padded"}},n={render:function(){const[r,t]=i.useState(!1),[a,l]=i.useState(!1);return e.jsxs("div",{className:"p-6",children:[e.jsx(o,{variant:"destructive",onClick:()=>t(!0),children:"Delete Item"}),a&&e.jsx("p",{className:"mt-4 text-green-600",children:"Item deleted!"}),e.jsx(s,{open:r,onClose:()=>t(!1),children:e.jsxs(m,{children:[e.jsx(c,{children:"Delete Item"}),e.jsx(p,{children:"Are you sure you want to delete this item? This action cannot be undone."}),e.jsxs("div",{className:"mt-6 flex justify-end gap-3",children:[e.jsx(o,{variant:"outline",onClick:()=>t(!1),children:"Cancel"}),e.jsx(o,{variant:"destructive",onClick:()=>{l(!0),t(!1)},children:"Delete"})]})]})})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    const [confirmed, setConfirmed] = useState(false);
    return <div className="p-6">
        <Button variant="destructive" onClick={() => setIsOpen(true)}>
          Delete Item
        </Button>
        {confirmed && <p className="mt-4 text-green-600">Item deleted!</p>}
        <Dialog open={isOpen} onClose={() => setIsOpen(false)}>
          <DialogPanel>
            <DialogTitle>Delete Item</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this item? This action cannot be undone.
            </DialogDescription>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => {
              setConfirmed(true);
              setIsOpen(false);
            }}>
                Delete
              </Button>
            </div>
          </DialogPanel>
        </Dialog>
      </div>;
  }
}`,...n.parameters?.docs?.source}}};const A=["ConfirmationDialog"];export{n as ConfirmationDialog,A as __namedExportsOrder,w as default};
