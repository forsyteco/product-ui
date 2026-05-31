import{r as d,j as e}from"./iframe-3QLPLdVy.js";import{d as n}from"./dayjs.min-DD8SdllJ.js";import{D as s}from"./date-picker-DfQE2J0O.js";import{s as a}from"./date-picker.stories.module-Dkkc3D8n.js";import{C as i,a as m,b as c,c as p,d as C}from"./card-JsmtO4vF.js";import{B as u}from"./button-Md772lNC.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-UcQAhZI9.js";import"./clear-icon-D2t4h3W0.js";import"./calendar-Diq8jLK2.js";import"./input-qRQRJl1b.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-Cn1OJ2lx.js";import"./index-B8k91cqS.js";import"./useAnchoredPopupScrollLock-BEaVkiqc.js";import"./index-D4gsgkHG.js";import"./index-BWJ95pZL.js";import"./index-B6QGC7ps.js";import"./ToolbarRootContext-BkgxTcRW.js";import"./tailwind-BykweIWy.js";import"./spinner-D3he2WQZ.js";const z={title:"Components/DatePicker/Examples",component:s,parameters:{layout:"padded"}},r={render:function(){const[t,o]=d.useState(),l=t?n(t).format("DD MMM YYYY"):"No date selected";return e.jsxs(i,{className:a.exampleCard,children:[e.jsx(m,{children:e.jsx(c,{children:"Schedule review"})}),e.jsx(p,{className:a.exampleCardContent,children:e.jsx(s,{value:t,onValueChange:o})}),e.jsxs(C,{className:a.exampleCardFooter,children:[e.jsx("div",{className:a.exampleLabel,children:l}),e.jsx(u,{variant:"outline",size:"sm",onClick:()=>o(void 0),children:"Clear"})]})]})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState<Date | undefined>();
    const label = value ? dayjs(value).format('DD MMM YYYY') : 'No date selected';
    return <Card className={storyStyles.exampleCard}>
        <CardHeader>
          <CardTitle>Schedule review</CardTitle>
        </CardHeader>
        <CardContent className={storyStyles.exampleCardContent}>
          <DatePicker value={value} onValueChange={setValue} />
        </CardContent>
        <CardFooter className={storyStyles.exampleCardFooter}>
          <div className={storyStyles.exampleLabel}>{label}</div>
          <Button variant="outline" size="sm" onClick={() => setValue(undefined)}>
            Clear
          </Button>
        </CardFooter>
      </Card>;
  }
}`,...r.parameters?.docs?.source}}};const I=["DatePickerInCard"];export{r as DatePickerInCard,I as __namedExportsOrder,z as default};
