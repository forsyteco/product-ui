import{j as e,r as d}from"./iframe-Nf6jf58v.js";import{c as D}from"./clsx-B-dksMZM.js";import{F as r,f as T}from"./form-field-DY4arZtZ.js";import{I as a}from"./input-D1ff9XLI.js";import{P as k,a as z,b as B}from"./popover-Dmwlrrd7.js";import{c as A}from"./createLucideIcon-BNvzAyYw.js";import{V as P}from"./button-CEb9YGMK.js";import{L as R}from"./label-PLa0TwZD.js";import{S as W}from"./search-C00emFQP.js";import{S as _}from"./spinner-D0N3fh7_.js";import"./preload-helper-DEha_CyH.js";import"./field-autofill-props-Dh75dEkE.js";import"./input-shell-DxbIBXki.js";import"./index-B8k91cqS.js";import"./tailwind-BykweIWy.js";import"./popover-DLxBQkgN.js";import"./use-resolve-button-type-CkEwXnmX.js";import"./keyboard-Cqqsf-Xn.js";import"./use-sync-refs-DdBfNF26.js";import"./floating-COpM1DOM.js";import"./index-0m3w13qe.js";import"./index-B-KtQMH6.js";import"./use-tab-direction-HZ8xHBId.js";import"./hidden-B6ZbNit9.js";import"./portal-DbJe-5FR.js";import"./focus-management-DvseLBni.js";import"./open-closed-DHqkiEhp.js";import"./bugs-DndfRauI.js";const q=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],H=A("circle-question-mark",q);const U=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],O=A("eye",U);function n({children:l,className:t}){return e.jsx("div",{className:D("w-64",t),children:l})}function N({side:l}){return e.jsxs(k,{children:[e.jsx(z,{variant:"ghost",size:"sm","aria-label":`Help (${l})`,children:e.jsx(H,{className:"size-4","aria-hidden":!0})}),e.jsxs(B,{children:["Tooltip on ",l]})]})}n.__docgenInfo={description:"",methods:[],displayName:"InputFeatureLayout"};N.__docgenInfo={description:"",methods:[],displayName:"InputLabelHelpPopover"};const Se={title:"Components/Input/Features",component:a,parameters:{layout:"padded"}},c={render:()=>e.jsx(n,{className:"w-full max-w-md",children:e.jsxs(r,{children:[e.jsx(r.Label,{children:"Full width"}),e.jsx(r.Control,{children:e.jsx(a,{placeholder:"Spans the container"})})]})})},u={render:()=>e.jsx(n,{children:e.jsx(a,{disabled:!0,placeholder:"Disabled input","aria-label":"Disabled input"})})},m={render:()=>e.jsx(n,{children:e.jsx(a,{error:!0,defaultValue:"Invalid value","aria-label":"Error input"})})},p={render:()=>e.jsx(n,{children:e.jsx(a,{size:"lg",placeholder:"Large input","aria-label":"Large input"})})},F={render:()=>e.jsx(n,{children:e.jsxs(r,{children:[e.jsx(r.Label,{required:!0,children:"Username"}),e.jsx(r.Control,{children:e.jsx(a,{required:!0,placeholder:"Required field"})})]})})},h={render:()=>e.jsx(n,{children:e.jsx(a,{size:"sm",placeholder:"Small input","aria-label":"Small input"})})},L={render:()=>e.jsx(n,{children:e.jsx(a,{success:!0,defaultValue:"Valid value","aria-label":"Success input"})})},x={render:()=>e.jsx(n,{children:e.jsxs(r,{children:[e.jsx(r.Label,{children:e.jsx(P,{children:"Search"})}),e.jsx(r.Control,{children:e.jsx(a,{placeholder:"Label is visually hidden"})})]})})},b={render:()=>e.jsx(n,{children:e.jsxs(r,{children:[e.jsx(r.Label,{children:"Email"}),e.jsx(r.Control,{children:e.jsx(a,{type:"email",autoComplete:"email",placeholder:"you@example.com"})})]})})},y={render:()=>e.jsx(n,{children:e.jsxs(r,{children:[e.jsx(r.Label,{children:"Display name"}),e.jsx(r.Description,{children:"Visible on your public profile."}),e.jsx(r.Control,{describedBy:"description",children:e.jsx(a,{placeholder:"Jane Doe"})})]})})},g={render:function(){const[t,i]=d.useState(""),o=50;return e.jsx(n,{children:e.jsxs(r,{children:[e.jsxs(r.LabelRow,{children:[e.jsx(r.Label,{children:"Bio"}),e.jsx(r.LabelActions,{children:e.jsx(R,{children:`${t.length}/${o}`})})]}),e.jsx(r.Control,{children:e.jsx(a,{value:t,onChange:s=>i(s.target.value),maxLength:o,placeholder:"Tell us about yourself"})})]})})}},j={render:function(){const[t,i]=d.useState(""),o=50;return e.jsx(n,{children:e.jsxs(r,{children:[e.jsxs(r.LabelRow,{children:[e.jsx(r.Label,{children:"Bio"}),e.jsx(r.LabelActions,{children:e.jsx(R,{children:`${t.length}/${o}`})})]}),e.jsx(r.Description,{children:"Keep it short and friendly."}),e.jsx(r.Control,{describedBy:"description",children:e.jsx(a,{value:t,onChange:s=>i(s.target.value),maxLength:o,placeholder:"Tell us about yourself"})})]})})}},S={render:function(){const i="This text exceeds the limit",o=i.length>10;return e.jsx(n,{children:e.jsxs(r,{children:[e.jsxs(r.LabelRow,{children:[e.jsx(r.Label,{children:"Short label"}),e.jsx(r.LabelActions,{children:e.jsx(R,{className:D(o&&T.error),children:`${i.length}/10`})})]}),e.jsx(r.Control,{describedBy:o?"both":"none",children:e.jsx(a,{defaultValue:i,maxLength:10,error:o})}),o?e.jsx(r.Error,{children:"Character limit exceeded"}):null]})})}},C={render:()=>e.jsx(n,{children:e.jsx(a,{placeholder:"Search","aria-label":"Search",leadingVisual:e.jsx(W,{className:"size-4","aria-hidden":!0})})})},I={render:()=>e.jsx(n,{children:e.jsx(a,{placeholder:"Loading…","aria-label":"Loading input",trailingVisual:e.jsx(_,{size:20}),readOnly:!0})})},f={render:()=>e.jsx("div",{className:"space-y-4",style:{maxWidth:"36rem"},children:["top","right","bottom","left"].map(l=>e.jsxs(r,{children:[e.jsxs(r.LabelRow,{children:[e.jsx(r.Label,{children:l}),e.jsx(r.LabelActions,{children:e.jsx(N,{side:l})})]}),e.jsx(r.Control,{children:e.jsx(a,{placeholder:`Tooltip ${l}`})})]},l))})},K="https://cdn.jsdelivr.net/npm/twemoji@latest/2/svg/1f1ec-1f1e7.svg";function M({className:l}){return e.jsx("img",{src:K,alt:"","aria-hidden":!0,className:l})}const v={render:()=>e.jsxs(n,{className:"space-y-4",children:[e.jsx(a,{type:"password",placeholder:"Password","aria-label":"Password",trailingAction:{icon:O,"aria-label":"Show password",type:"button"}}),e.jsx(a,{placeholder:"Country","aria-label":"Country",defaultValue:"United Kingdom",readOnly:!0,trailingAction:{icon:M,"aria-label":"Select country",type:"button"}})]})},V={render:()=>e.jsx(n,{children:e.jsx(a,{placeholder:"Search","aria-label":"Search with trailing visual",trailingVisual:e.jsx(W,{className:"size-4","aria-hidden":!0})})})},w={render:function(){const[t,i]=d.useState(),[o,s]=d.useState(5),[E,$]=d.useState(1234.56);return e.jsxs(n,{className:"w-full max-w-md space-y-4",children:[e.jsxs(r,{children:[e.jsx(r.Label,{children:"Default (2 decimals)"}),e.jsx(r.Control,{children:e.jsx(a,{format:"currency",placeholder:"Enter amount",value:t,onValueChange:i,currencySymbol:"£"})})]}),e.jsxs(r,{children:[e.jsx(r.Label,{children:"Clamped between 0 and 10"}),e.jsx(r.Control,{children:e.jsx(a,{format:"currency",value:o,onValueChange:s,min:0,max:10,decimalScale:2,currencySymbol:"$"})})]}),e.jsxs(r,{children:[e.jsx(r.Label,{children:"Locale fr-FR"}),e.jsx(r.Control,{children:e.jsx(a,{format:"currency",value:E,onValueChange:$,locale:"fr-FR",decimalScale:2,currencySymbol:"€"})})]})]})}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout className="w-full max-w-md">
      <FormField>
        <FormField.Label>Full width</FormField.Label>
        <FormField.Control>
          <Input placeholder="Spans the container" />
        </FormField.Control>
      </FormField>
    </InputFeatureLayout>
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input disabled placeholder="Disabled input" aria-label="Disabled input" />
    </InputFeatureLayout>
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input error defaultValue="Invalid value" aria-label="Error input" />
    </InputFeatureLayout>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input size="lg" placeholder="Large input" aria-label="Large input" />
    </InputFeatureLayout>
}`,...p.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <FormField>
        <FormField.Label required>Username</FormField.Label>
        <FormField.Control>
          <Input required placeholder="Required field" />
        </FormField.Control>
      </FormField>
    </InputFeatureLayout>
}`,...F.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input size="sm" placeholder="Small input" aria-label="Small input" />
    </InputFeatureLayout>
}`,...h.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input success defaultValue="Valid value" aria-label="Success input" />
    </InputFeatureLayout>
}`,...L.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <FormField>
        <FormField.Label>
          <VisuallyHidden>Search</VisuallyHidden>
        </FormField.Label>
        <FormField.Control>
          <Input placeholder="Label is visually hidden" />
        </FormField.Control>
      </FormField>
    </InputFeatureLayout>
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <FormField>
        <FormField.Label>Email</FormField.Label>
        <FormField.Control>
          <Input type="email" autoComplete="email" placeholder="you@example.com" />
        </FormField.Control>
      </FormField>
    </InputFeatureLayout>
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <FormField>
        <FormField.Label>Display name</FormField.Label>
        <FormField.Description>Visible on your public profile.</FormField.Description>
        <FormField.Control describedBy="description">
          <Input placeholder="Jane Doe" />
        </FormField.Control>
      </FormField>
    </InputFeatureLayout>
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const maxLength = 50;
    return <InputFeatureLayout>
        <FormField>
          <FormField.LabelRow>
            <FormField.Label>Bio</FormField.Label>
            <FormField.LabelActions>
              <Label>{\`\${value.length}/\${maxLength}\`}</Label>
            </FormField.LabelActions>
          </FormField.LabelRow>
          <FormField.Control>
            <Input value={value} onChange={event => setValue(event.target.value)} maxLength={maxLength} placeholder="Tell us about yourself" />
          </FormField.Control>
        </FormField>
      </InputFeatureLayout>;
  }
}`,...g.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [value, setValue] = useState('');
    const maxLength = 50;
    return <InputFeatureLayout>
        <FormField>
          <FormField.LabelRow>
            <FormField.Label>Bio</FormField.Label>
            <FormField.LabelActions>
              <Label>{\`\${value.length}/\${maxLength}\`}</Label>
            </FormField.LabelActions>
          </FormField.LabelRow>
          <FormField.Description>Keep it short and friendly.</FormField.Description>
          <FormField.Control describedBy="description">
            <Input value={value} onChange={event => setValue(event.target.value)} maxLength={maxLength} placeholder="Tell us about yourself" />
          </FormField.Control>
        </FormField>
      </InputFeatureLayout>;
  }
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const maxLength = 10;
    const value = 'This text exceeds the limit';
    const exceeded = value.length > maxLength;
    return <InputFeatureLayout>
        <FormField>
          <FormField.LabelRow>
            <FormField.Label>Short label</FormField.Label>
            <FormField.LabelActions>
              <Label className={clsx(exceeded && formFieldStyles.error)}>
                {\`\${value.length}/\${maxLength}\`}
              </Label>
            </FormField.LabelActions>
          </FormField.LabelRow>
          <FormField.Control describedBy={exceeded ? 'both' : 'none'}>
            <Input defaultValue={value} maxLength={maxLength} error={exceeded} />
          </FormField.Control>
          {exceeded ? <FormField.Error>Character limit exceeded</FormField.Error> : null}
        </FormField>
      </InputFeatureLayout>;
  }
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input placeholder="Search" aria-label="Search" leadingVisual={<Search className="size-4" aria-hidden />} />
    </InputFeatureLayout>
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input placeholder="Loading…" aria-label="Loading input" trailingVisual={<Spinner size={20} />} readOnly />
    </InputFeatureLayout>
}`,...I.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div className="space-y-4" style={{
    maxWidth: '36rem'
  }}>
      {(['top', 'right', 'bottom', 'left'] as const).map(side => <FormField key={side}>
          <FormField.LabelRow>
            <FormField.Label>{side}</FormField.Label>
            <FormField.LabelActions>
              <InputLabelHelpPopover side={side} />
            </FormField.LabelActions>
          </FormField.LabelRow>
          <FormField.Control>
            <Input placeholder={\`Tooltip \${side}\`} />
          </FormField.Control>
        </FormField>)}
    </div>
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout className="space-y-4">
      <Input type="password" placeholder="Password" aria-label="Password" trailingAction={{
      icon: Eye,
      'aria-label': 'Show password',
      type: 'button'
    }} />
      <Input placeholder="Country" aria-label="Country" defaultValue="United Kingdom" readOnly trailingAction={{
      icon: UkFlagIcon,
      'aria-label': 'Select country',
      type: 'button'
    }} />
    </InputFeatureLayout>
}`,...v.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <InputFeatureLayout>
      <Input placeholder="Search" aria-label="Search with trailing visual" trailingVisual={<Search className="size-4" aria-hidden />} />
    </InputFeatureLayout>
}`,...V.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [valueDefault, setValueDefault] = useState<number | undefined>();
    const [valueClamped, setValueClamped] = useState<number | undefined>(5);
    const [valueLocale, setValueLocale] = useState<number | undefined>(1234.56);
    return <InputFeatureLayout className="w-full max-w-md space-y-4">
        <FormField>
          <FormField.Label>Default (2 decimals)</FormField.Label>
          <FormField.Control>
            <Input format="currency" placeholder="Enter amount" value={valueDefault} onValueChange={setValueDefault} currencySymbol="£" />
          </FormField.Control>
        </FormField>

        <FormField>
          <FormField.Label>Clamped between 0 and 10</FormField.Label>
          <FormField.Control>
            <Input format="currency" value={valueClamped} onValueChange={setValueClamped} min={0} max={10} decimalScale={2} currencySymbol="$" />
          </FormField.Control>
        </FormField>

        <FormField>
          <FormField.Label>Locale fr-FR</FormField.Label>
          <FormField.Control>
            <Input format="currency" value={valueLocale} onValueChange={setValueLocale} locale="fr-FR" decimalScale={2} currencySymbol="€" />
          </FormField.Control>
        </FormField>
      </InputFeatureLayout>;
  }
}`,...w.parameters?.docs?.source}}};const Ce=["Block","Disabled","ErrorState","Large","Required","Small","Success","VisuallyHiddenLabel","WithAutocompleteAttribute","WithCaption","WithCharacterLimit","WithCharacterLimitAndCaption","WithCharacterLimitExceeded","WithLeadingVisual","WithLoadingIndicator","WithTooltipDirection","WithTrailingAction","WithTrailingVisual","Currency"];export{c as Block,w as Currency,u as Disabled,m as ErrorState,p as Large,F as Required,h as Small,L as Success,x as VisuallyHiddenLabel,b as WithAutocompleteAttribute,y as WithCaption,g as WithCharacterLimit,j as WithCharacterLimitAndCaption,S as WithCharacterLimitExceeded,C as WithLeadingVisual,I as WithLoadingIndicator,f as WithTooltipDirection,v as WithTrailingAction,V as WithTrailingVisual,Ce as __namedExportsOrder,Se as default};
