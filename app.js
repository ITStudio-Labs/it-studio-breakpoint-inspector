"use strict";
const MIN=240,MAX=1920;
function widthValue(raw,fallback=375){if(String(raw).trim()==="")return fallback;const n=Number(raw);return Number.isFinite(n)?Math.max(MIN,Math.min(MAX,Math.round(n))):fallback;}
function previewDocument(source){return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; form-action \'none\'; base-uri \'none\'; object-src \'none\'">'+source;}
if(typeof module!=="undefined")module.exports={widthValue,previewDocument};
if(typeof document!=="undefined"){
 const source=document.querySelector("#source"),deck=document.querySelector("#deck"),status=document.querySelector("#status");
 const sample='<style>*{box-sizing:border-box}body{font-family:system-ui;margin:0;padding:24px;color:#15243b}.hero{padding:24px;background:#e6efff;border-radius:16px}h1{font-size:clamp(24px,5vw,52px);line-height:1.1}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:12px}.card{padding:18px;border:1px solid #cbd5e1;border-radius:12px}</style><div class="hero"><h1>Preview a responsive layout</h1><p>Change the width to see the layout adapt.</p></div><div class="grid"><div class="card">Project A</div><div class="card">Project B</div><div class="card">Project C</div></div>';
 source.value=sample;
 const devices=[["Phone",390],["Tablet",768],["Desktop",1280]].map(([name,initial])=>{
   const d=document.createElement("section");d.className="device";
   const bar=document.createElement("div");bar.className="bar";const title=document.createElement("strong");title.textContent=name;
   const input=document.createElement("input");input.type="number";input.min=MIN;input.max=MAX;input.value=initial;input.setAttribute("aria-label",name+" viewport width");
   const frame=document.createElement("div");frame.className="frame";
   const iframe=document.createElement("iframe");iframe.title=name+" preview";iframe.setAttribute("sandbox","allow-same-origin");iframe.tabIndex=-1;
   const handle=document.createElement("button");handle.type="button";handle.className="handle";handle.setAttribute("aria-label","Drag to resize "+name);
   const info=document.createElement("div");info.className="state";
   bar.append(title,input);frame.append(iframe,handle);d.append(bar,frame,info);deck.append(d);
   const updateOverflow=()=>{try{const doc=iframe.contentDocument;const n=Math.max(doc.documentElement.scrollWidth,doc.body?.scrollWidth||0);const overflow=n>iframe.clientWidth+1;info.textContent=overflow?"Horizontal overflow: "+(n-iframe.clientWidth)+" px":"No horizontal overflow detected";info.className="state"+(overflow?" warning":"");}catch{info.textContent="Overflow unavailable";}};
   let current=initial;
   const resize=(n)=>{current=widthValue(n,current);d.style.width=(current+4)+"px";input.value=current;requestAnimationFrame(updateOverflow);};
   input.addEventListener("change",()=>resize(input.value));iframe.addEventListener("load",updateOverflow);
   handle.addEventListener("pointerdown",e=>{handle.setPointerCapture(e.pointerId);const start=e.clientX,original=current;const move=ev=>resize(original+ev.clientX-start);const stop=()=>{handle.removeEventListener("pointermove",move);handle.removeEventListener("pointerup",stop);handle.removeEventListener("pointercancel",stop);};handle.addEventListener("pointermove",move);handle.addEventListener("pointerup",stop);handle.addEventListener("pointercancel",stop);});
   handle.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();resize(current+(e.key==="ArrowRight"?10:-10));}});
   resize(initial);return{iframe,resize,initial};
 });
 function render(){if(source.value.length>500000){status.textContent="HTML limit: 500,000 characters.";return;}for(const x of devices)x.iframe.srcdoc=previewDocument(source.value);status.textContent="Updated all previews.";}
 document.querySelector("#render").addEventListener("click",render);
 document.querySelector("#reset").addEventListener("click",()=>devices.forEach(x=>x.resize(x.initial)));
 document.querySelector("#file").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;if(f.size>500000){status.textContent="File limit: 500 KB.";return;}try{source.value=await f.text();render();}catch{status.textContent="Could not read HTML file.";}});
 render();
}
