import{r as d,j as e}from"./iframe-DRNeyw2T.js";import{d as n}from"./dayjs.min--6AiHUuk.js";import{D as s}from"./date-picker-Di6Nedsi.js";import{s as a}from"./date-picker.stories.module-Dkkc3D8n.js";import{C as i,a as m,b as c,c as p,d as C}from"./card-DjRnCF2k.js";import{B as u}from"./button-BrRBUvDR.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-CAhHqx9C.js";import"./clear-icon-WVXogn3W.js";import"./calendar-CHQ6wxkE.js";import"./input-ClEbTBzS.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-taxTsMGE.js";import"./index-B8k91cqS.js";import"./useAnchoredPopupScrollLock-DkRmd0n2.js";import"./index-dadLCAYH.js";import"./index-D11hvjwf.js";import"./index-JWuX4aXC.js";import"./ToolbarRootContext-B8hrCINj.js";import"./tailwind-BykweIWy.js";import"./spinner-BKDQES6E.js";const z={title:"Components/DatePicker/Examples",component:s,parameters:{layout:"padded"}},r={render:function(){const[t,o]=d.useState(),l=t?n(t).format("DD MMM YYYY"):"No date selected";return e.jsxs(i,{className:a.exampleCard,children:[e.jsx(m,{children:e.jsx(c,{children:"Schedule review"})}),e.jsx(p,{className:a.exampleCardContent,children:e.jsx(s,{value:t,onValueChange:o})}),e.jsxs(C,{className:a.exampleCardFooter,children:[e.jsx("div",{className:a.exampleLabel,children:l}),e.jsx(u,{variant:"outline",size:"sm",onClick:()=>o(void 0),children:"Clear"})]})]})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
