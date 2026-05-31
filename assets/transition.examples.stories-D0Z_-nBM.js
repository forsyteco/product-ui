import{r,j as e}from"./iframe-3QLPLdVy.js";import{T as s}from"./transition-CTtQXS6D.js";import{B as i}from"./button-Md772lNC.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./transition-DbWIez4L.js";import"./use-sync-refs-DfZwJx29.js";import"./use-is-mounted-CtVVid8b.js";import"./open-closed-EZHaUHKZ.js";import"./index-B8k91cqS.js";import"./spinner-D3he2WQZ.js";const S={title:"Components/Transition/Examples",component:s,parameters:{layout:"padded"}},t={render:function(){const[n,o]=r.useState(!1);return e.jsxs("div",{className:"p-6",children:[e.jsx(i,{onClick:()=>{o(!0),setTimeout(()=>o(!1),3e3)},children:"Show Notification"}),e.jsx("div",{className:"fixed top-4 right-4",children:e.jsx(s,{show:n,children:e.jsx("div",{className:"bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg",children:"Success! Your changes have been saved."})})})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [show, setShow] = useState(false);
    return <div className="p-6">
        <Button onClick={() => {
        setShow(true);
        setTimeout(() => setShow(false), 3000);
      }}>
          Show Notification
        </Button>
        <div className="fixed top-4 right-4">
          <Transition show={show}>
            <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
              Success! Your changes have been saved.
            </div>
          </Transition>
        </div>
      </div>;
  }
}`,...t.parameters?.docs?.source}}};const N=["Notification"];export{t as Notification,N as __namedExportsOrder,S as default};
