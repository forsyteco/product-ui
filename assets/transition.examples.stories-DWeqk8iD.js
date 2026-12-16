import{r,j as e}from"./iframe-jLkA4RLm.js";import{T as s}from"./transition--N18rsq8.js";import{B as i}from"./button-DMXhxQnW.js";import"./preload-helper-DEha_CyH.js";import"./tailwind-BykweIWy.js";import"./clsx-B-dksMZM.js";import"./transition-BLlBEWI-.js";import"./use-sync-refs-DmZLudRc.js";import"./use-is-mounted-CgmBtZWB.js";import"./open-closed-0vo3rPun.js";import"./index-B8k91cqS.js";import"./spinner-DZp60kgW.js";const S={title:"Components/Transition/Examples",component:s,parameters:{layout:"padded"}},t={render:function(){const[n,o]=r.useState(!1);return e.jsxs("div",{className:"p-6",children:[e.jsx(i,{onClick:()=>{o(!0),setTimeout(()=>o(!1),3e3)},children:"Show Notification"}),e.jsx("div",{className:"fixed top-4 right-4",children:e.jsx(s,{show:n,children:e.jsx("div",{className:"bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg",children:"Success! Your changes have been saved."})})})]})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
