import{r as p,j as t}from"./iframe-DRNeyw2T.js";import{d as c}from"./dayjs.min--6AiHUuk.js";import{C as r}from"./calendar-CHQ6wxkE.js";import{s as u}from"./calendar.stories.module-vsa9eKi9.js";import"./preload-helper-DEha_CyH.js";import"./clsx-B-dksMZM.js";import"./icons-CAhHqx9C.js";import"./button-BrRBUvDR.js";import"./tailwind-BykweIWy.js";import"./index-B8k91cqS.js";import"./spinner-BKDQES6E.js";const Y={title:"Components/Calendar/Features",component:r,parameters:{layout:"centered"}},o={render:function(){const[e,m]=p.useState(void 0);return t.jsx(r,{mode:"single",selected:e,onSelect:i=>{i&&m(i)},footer:t.jsx("div",{className:u.footer,children:e?`Selected: ${c(e).format("DD/MM/YYYY")}`:"Pick a day"})})}},a={render:()=>t.jsx(r,{captionLayout:"dropdown"})},s={render:()=>t.jsx(r,{numberOfMonths:2})},n={render:function(){const e=c().set("date",8).toDate();return t.jsx(r,{mode:"single",selected:e,disabled:e})}},d={render:()=>t.jsx(r,{startMonth:c().startOf("year").subtract(2,"months").toDate(),endMonth:c().endOf("year").add(2,"months").toDate()})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [selected, setSelected] = useState<Date | undefined>(undefined);
    return <Calendar mode="single" selected={selected} onSelect={date => {
      if (date) setSelected(date);
    }} footer={<div className={storyStyles.footer}>
            {selected ? \`Selected: \${dayjs(selected).format('DD/MM/YYYY')}\` : 'Pick a day'}
          </div>} />;
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Calendar captionLayout="dropdown" />
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <Calendar numberOfMonths={2} />
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const date = dayjs().set('date', 8).toDate();
    return <Calendar mode="single" selected={date} disabled={date} />;
  }
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Calendar startMonth={dayjs().startOf('year').subtract(2, 'months').toDate()} endMonth={dayjs().endOf('year').add(2, 'months').toDate()} />
}`,...d.parameters?.docs?.source}}};const O=["ControlledSingle","DropdownCaption","MultipleMonths","DisabledSelected","WithStartAndEndMonths"];export{o as ControlledSingle,n as DisabledSelected,a as DropdownCaption,s as MultipleMonths,d as WithStartAndEndMonths,O as __namedExportsOrder,Y as default};
