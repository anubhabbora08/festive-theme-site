import{r as a,j as n,cZ as s,c_ as c}from"./index-DTHsBK9l.js";const x={tags:["final"],title:"Chat/Right column/Plan document",parameters:{layout:"fullscreen",column:!1},decorators:[i=>n.jsx("div",{style:{position:"relative",width:940,height:820},children:n.jsx(i,{})})]},f={render:()=>n.jsx(s,{name:"LetterBoxd build plan",onClose:()=>{}})},C={render:()=>n.jsxs("div",{"data-panel-sheet":!0,className:"relative h-[700px] w-[402px] overflow-hidden rounded-t-[24px] bg-[var(--surface-raised)] pt-[24px] elev-4",children:[n.jsx("span",{"aria-hidden":!0,className:"absolute left-1/2 top-[10px] h-[4px] w-[36px] -translate-x-1/2 rounded-full bg-[var(--border-default)]"}),n.jsx(s,{name:"LetterBoxd build plan",onClose:()=>{}})]})},b={render:()=>n.jsx(s,{name:"LetterBoxd build plan",streaming:!0,onClose:()=>{}})},p=`# Designer portfolio

A single-page, motion-forward portfolio. Frontend only — no CMS, no accounts.

## What's being built

1. A kinetic full-screen hero with a line-by-line reveal on load
2. Selected Work, with spotlighted project imagery
3. A numbered manifesto with a slow editorial marquee
4. Contact — email and socials, links only

## Decisions worth challenging

- Contact is links only for now; live email delivery can come later
- Placeholder content throughout, structured so your real work drops in
- One distinctive bold aesthetic, unless you have brand colours in mind

Excluded: blog, CMS, accounts, e-commerce.`,g={render:()=>n.jsx(s,{name:"Designer portfolio",nodes:c(p),onClose:()=>{}})},v={render:function(){const[d,o]=a.useState([]),[m,u]=a.useState(null);return n.jsx(s,{name:"LetterBoxd build plan",onClose:()=>{},editable:!0,html:m,onHtml:u,comments:d,onAddComment:e=>o(t=>[...t,e]),onRemoveComment:e=>o(t=>t.filter(l=>l.id!==e)),onUpdateComment:(e,t)=>o(l=>l.map(r=>r.id===e?{...r,comment:t}:r)),onSendComments:()=>o([]),onAskNeo:()=>{}})}},w={render:function(){const[d,o]=a.useState([]),[m,u]=a.useState(null);return n.jsx(s,{name:"LetterBoxd build plan",onClose:()=>{},editable:!0,tour:!0,html:m,onHtml:u,comments:d,onAddComment:e=>o(t=>[...t,e]),onRemoveComment:e=>o(t=>t.filter(l=>l.id!==e)),onUpdateComment:(e,t)=>o(l=>l.map(r=>r.id===e?{...r,comment:t}:r)),onSendComments:()=>o([]),onAskNeo:()=>{}})}};export{w as FirstTimeTour,f as PlanDocument,v as PlanDocumentEditable,b as PlanDocumentStreaming,g as PlanFromMarkdown,C as TouchSheet,x as default};
