import{j as e,c$ as d,d0 as o}from"./index-DTHsBK9l.js";const t={tags:["final"],title:"Chat/Work panel/Diff",parameters:{backgrounds:{value:"chat"}},decorators:[a=>e.jsx("div",{className:"w-[560px] overflow-hidden rounded-[10px] bg-[var(--surface-raised)] edge",children:e.jsx(a,{})})]},l={render:()=>e.jsx(d,{total:{added:22,removed:14},body:`@@ 12 @@
-  <ul className="flex flex-col gap-3">
+  <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
     {entries.map((e) => (
-      <DiaryCard key={e.id} {...e} />
+      <PosterTile key={e.id} {...e} />
     ))}
   </ul>`})},i={render:()=>e.jsx(d,{total:{added:96,removed:0},body:o["Built the sign-in"]})},n={render:()=>e.jsx(d,{total:{added:4,removed:4},body:o["Changed all 4"]})},c={render:()=>e.jsx(d,{total:{added:119,removed:0},body:`### /app/design_guidelines.json
@@ 1 @@
${Array.from({length:80},(a,s)=>`+  "line_${s+1}": "a value long enough to run past the edge of the box, so it scrolls sideways too",`).join(`
`)}`})};export{l as Edit,c as LongFile,i as NewFile,n as SeveralFiles,t as default};
