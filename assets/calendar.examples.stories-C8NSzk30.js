import{r as m,j as e}from"./iframe-RJL1kZtZ.js";import{d as s}from"./dayjs.min-DiyluxYm.js";import{C as d}from"./calendar-DSYYnomy.js";import{s as t}from"./calendar.stories.module-vsa9eKi9.js";import{C as i,a as c,b as C,c as p,d as u}from"./card-9BxGvinr.js";import{B as f}from"./button-C49s0P9e.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-w2E7YR3b.js";import"./tailwind-BykweIWy.js";import"./index-B8k91cqS.js";import"./spinner-BnNouwW7.js";const B={title:"Components/Calendar/Examples",component:d,parameters:{layout:"padded"}};function x(a){if(!a?.from)return"Select a date range";const r=s(a.from).format("DD MMM YYYY");return a.to?`${r} – ${s(a.to).format("DD MMM YYYY")}`:`${r} – …`}const n={render:function(){const[r,o]=m.useState(),l=x(r);return e.jsxs(i,{className:t.exampleCard,children:[e.jsx(c,{children:e.jsx(C,{children:"Booking dates"})}),e.jsx(p,{className:t.exampleCardContent,children:e.jsx(d,{mode:"range",selected:r,onSelect:o,numberOfMonths:2})}),e.jsxs(u,{className:t.exampleCardFooter,children:[e.jsx("div",{className:t.exampleLabel,children:l}),e.jsx(f,{variant:"outline",size:"sm",onClick:()=>o(void 0),children:"Clear"})]})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [range, setRange] = useState<DateRange | undefined>();
    const label = formatRangeLabel(range);
    return <Card className={storyStyles.exampleCard}>
        <CardHeader>
          <CardTitle>Booking dates</CardTitle>
        </CardHeader>
        <CardContent className={storyStyles.exampleCardContent}>
          <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
        </CardContent>
        <CardFooter className={storyStyles.exampleCardFooter}>
          <div className={storyStyles.exampleLabel}>{label}</div>
          <Button variant="outline" size="sm" onClick={() => setRange(undefined)}>
            Clear
          </Button>
        </CardFooter>
      </Card>;
  }
}`,...n.parameters?.docs?.source}}};const D=["RangePickerInCard"];export{n as RangePickerInCard,D as __namedExportsOrder,B as default};
