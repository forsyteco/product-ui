import{r as d,j as e}from"./iframe-B3kIXwKC.js";import{d as n}from"./dayjs.min-D86_TSNf.js";import{D as s}from"./date-picker-DHm9mMO-.js";import{s as a}from"./date-picker.stories.module-Dkkc3D8n.js";import{C as i,a as m,b as c,c as p,d as C}from"./card-DhfTqhdb.js";import{B as u}from"./button-B3P8qDAM.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-Bx-o_FaS.js";import"./clear-icon-5uyUWRgV.js";import"./calendar-CzEVkkQv.js";import"./input-92y8gVyR.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-DOVIrOu0.js";import"./index-B8k91cqS.js";import"./useAnchoredPopupScrollLock-CMwb1T8U.js";import"./index-buPA9WTp.js";import"./index-C80UydxV.js";import"./index-BB56lBmX.js";import"./ToolbarRootContext-DrgFwg-g.js";import"./tailwind-BykweIWy.js";import"./spinner-CUj2T8If.js";const z={title:"Components/DatePicker/Examples",component:s,parameters:{layout:"padded"}},r={render:function(){const[t,o]=d.useState(),l=t?n(t).format("DD MMM YYYY"):"No date selected";return e.jsxs(i,{className:a.exampleCard,children:[e.jsx(m,{children:e.jsx(c,{children:"Schedule review"})}),e.jsx(p,{className:a.exampleCardContent,children:e.jsx(s,{value:t,onValueChange:o})}),e.jsxs(C,{className:a.exampleCardFooter,children:[e.jsx("div",{className:a.exampleLabel,children:l}),e.jsx(u,{variant:"outline",size:"sm",onClick:()=>o(void 0),children:"Clear"})]})]})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
