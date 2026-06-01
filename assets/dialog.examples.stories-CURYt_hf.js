import{r as i,j as e}from"./iframe-BmRXdYd1.js";import{D as s,a as m,b as c,c as p}from"./dialog-CnGCdxQ1.js";import{B as o}from"./button-BicOcyMv.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./keyboard-CEx2GJ3u.js";import"./use-sync-refs-Bh63mYKQ.js";import"./use-tab-direction-Dl_71ytK.js";import"./hidden-BNSCviXb.js";import"./portal-EyV_Q583.js";import"./focus-management-CDvDQKVO.js";import"./index-BmdWRAMy.js";import"./index-CR-GNZXf.js";import"./use-inert-others-D0yC4J66.js";import"./transition-D7PJLWS5.js";import"./use-is-mounted-CWm-FrmX.js";import"./open-closed-Dg2cIZpm.js";import"./description-kCa9Oiva.js";import"./index-B8k91cqS.js";import"./spinner-lsgR7knC.js";const w={title:"Components/Dialog/Examples",component:s,parameters:{layout:"padded"}},n={render:function(){const[r,t]=i.useState(!1),[a,l]=i.useState(!1);return e.jsxs("div",{className:"p-6",children:[e.jsx(o,{variant:"destructive",onClick:()=>t(!0),children:"Delete Item"}),a&&e.jsx("p",{className:"mt-4 text-green-600",children:"Item deleted!"}),e.jsx(s,{open:r,onClose:()=>t(!1),children:e.jsxs(m,{children:[e.jsx(c,{children:"Delete Item"}),e.jsx(p,{children:"Are you sure you want to delete this item? This action cannot be undone."}),e.jsxs("div",{className:"mt-6 flex justify-end gap-3",children:[e.jsx(o,{variant:"outline",onClick:()=>t(!1),children:"Cancel"}),e.jsx(o,{variant:"destructive",onClick:()=>{l(!0),t(!1)},children:"Delete"})]})]})})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
