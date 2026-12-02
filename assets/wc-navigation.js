(()=>{'use strict';
const links=[
['Well Connected Maths Book','https://ronandownes.github.io/book/'],
['Well Connected Apps','https://ronandownes.github.io/apps/'],
['Well Connected Calculator','https://ronandownes.github.io/calculator/'],
['Well Connected Past Papers','https://ronandownes.github.io/pastpapers/'],
['Well Connected Worksheets','https://ronandownes.github.io/apps/apps/expansion-worksheets/'],
['Well Connected Official Formula Tables','https://ronandownes.github.io/ft/'],
['Well Connected Formulas (Extending Our Learning)','https://ronandownes.github.io/formulas/'],
['Well Connected YouTube Channel (Ronan Downes)','https://www.youtube.com/@ronandownes3699'],
['Well Connected Teacher Practice','https://ronandownes.github.io/practice/'],
['Well Connected LinkedIn (Ronan Downes)','https://www.linkedin.com/in/ronandownes/'],
['Desmos','https://www.desmos.com/calculator']
];
const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.25" fill="#E63329"/><circle cx="24.5" cy="7.5" r="5.25" fill="#3FAE49"/><circle cx="7.5" cy="24.5" r="5.25" fill="#2D7DD2"/><circle cx="24.5" cy="24.5" r="5.25" fill="#1A1A1A"/><circle cx="16" cy="16" r="5.25" fill="#858585"/></svg>';
const style=document.createElement('style');style.textContent=`
.wc-resources{position:relative;display:inline-block;flex:none;align-self:center;z-index:200; margin:0 12px 0 0; font:16px system-ui,sans-serif; text-align:left}
.wc-resources summary{display:flex;align-items:center;justify-content:center;cursor:pointer;list-style:none;padding:6px;border-radius:6px;background:#fff;border:1px solid #d5dbe0}
.wc-resources summary::-webkit-details-marker{display:none}
.wc-resources summary svg{display:block;width:36px;height:36px}
.wc-resources summary:focus-visible,.wc-resources a:focus-visible{outline:3px solid #337ab7;outline-offset:2px}
.wc-resources nav{position:absolute;top:calc(100% + 5px);left:0;min-width: min(320px, 85vw);max-width:85vw;max-height:70vh;overflow:auto;background:#fff;color:#18212a;border:1px solid #c9d4de;border-radius:7px;box-shadow:0 6px 20px #0003;padding:6px;z-index:1000}
.wc-resources nav a{display:block;padding:9px 12px;color:#18212a;text-decoration:none;line-height:1.35;white-space:normal;font-weight:500}
.wc-resources nav a:hover,.wc-resources nav a[aria-current=page]{background:#edf3f8;text-decoration:none}
@media print{.wc-resources{display:none!important}}
`;document.head.append(style);
const details=document.createElement('details');details.className='wc-resources';
const summary=document.createElement('summary');summary.setAttribute('aria-label','Well Connected resources');summary.title='Well Connected resources';summary.innerHTML=svg;
const nav=document.createElement('nav');nav.setAttribute('aria-label','Well Connected resources');
for(const [label,href] of links){const a=document.createElement('a');a.textContent=label;a.href=href;if(href===location.origin+'/practice/')a.setAttribute('aria-current','page');nav.append(a)}
details.append(summary,nav);
const banner=document.querySelector('.ptx-masthead .ptx-banner, .ptx-masthead .banner, .ptx-banner, .ptx-masthead, header');
if(banner){banner.prepend(details)}else{document.body.prepend(details)}
document.addEventListener('click',e=>{if(!details.contains(e.target))details.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&details.open){details.open=false;summary.focus()}});
for(const old of document.querySelectorAll('link[rel~="icon"]'))old.remove();
const icon=document.createElement('link');icon.rel='icon';icon.type='image/svg+xml';icon.href='data:image/svg+xml,'+encodeURIComponent(svg);document.head.append(icon);

})();


/* Well Connected Teacher Practice: ten domain colour bands.
   IDs follow the source's hierarchy, preserving existing permalinks. */
(()=>{
"use strict";
const palettes=[["#DCE8F4","#e8f0f8","#f3f7fb","#f9fbfd"],["#D8ECEA","#e6f3f1","#f1f8f8","#f9fcfc"],["#E5DFF0","#eeeaf5","#f6f4fa","#fbfafd"],["#F2E6D0","#f7efe0","#faf6ef","#fdfbf7"],["#F1DDDA","#f6e9e7","#faf3f2","#fdfaf9"],["#DEEBDD","#eaf2e9","#f3f8f3","#fafcfa"],["#E9E4CD","#f1eddf","#f7f6ee","#fbfbf7"],["#E9DFF0","#f1eaf5","#f7f4fa","#fbfafd"],["#E0E7ED","#ebeff3","#f4f7f9","#fafbfc"],["#E8EAD6","#f0f1e4","#f7f8f1","#fbfcf8"]];
const targets={"domain-2":[0,0],"teaching-approach":[0,1],"methodologies":[0,1],"real-life-connections":[0,2],"mathematical-literacy":[0,2],"student-voice-and-collaboration":[0,2],"technology-and-visual-resources":[0,2],"interview-pedagogy":[0,1],"interview-ict":[0,2],"domain-curriculum":[1,0],"curriculum-planning":[1,1],"ty-maths-design-process":[1,2],"ty-maths-module-menu":[1,2],"ty-maths-signature-project":[1,2],"ty-maths-assessment-review":[1,2],"ty-maths-national-framework":[1,2],"curriculum-connections":[1,1],"connections-within-mathematics":[1,2],"domain-planning":[2,0],"planning-interview-practice":[2,1],"interview-lesson-planning":[2,2],"interview-materials-planning":[2,2],"interview-annual-planning":[2,2],"interview-midyear-planning":[2,2],"interview-cover-planning":[2,2],"interview-sequence-planning":[2,2],"scaffolded-resources":[2,2],"domain-assessment":[3,0],"assessment-feedback":[3,1],"assessment-interview-practice":[3,1],"interview-assessment-strategy":[3,2],"interview-student-learning":[3,2],"interview-formative-assessment":[3,2],"interview-summative-assessment":[3,2],"interview-effective-feedback":[3,2],"interview-assessment-data":[3,2],"interview-inclusive-assessment":[3,2],"interview-self-peer-assessment":[3,2],"domain-4":[4,0],"cm-interview-practice":[4,1],"cm-interview-positive":[4,2],"cm-interview-1":[4,2],"cm-interview-2":[4,2],"cm-interview-3":[4,2],"cm-interview-4":[4,2],"cm-interview-5":[4,2],"cm-interview-6":[4,2],"cm-interview-7":[4,2],"cm-interview-8":[4,2],"interview-management":[4,1],"interview-culture":[4,2],"interview-behaviour":[4,2],"domain-3":[5,0],"access-1":[5,1],"access-4":[5,1],"interview-inclusion":[5,1],"interview-literacy":[5,2],"interview-autism-anxiety":[5,2],"interview-dcd":[5,2],"interview-support-plan":[5,2],"interview-sna-shared-support":[5,2],"adaptive-teaching-practice":[5,1],"interview-mixed-ability":[5,2],"domain-safeguarding":[6,0],"safeguarding-interview-practice":[6,1],"interview-safeguarding":[6,2],"domain-5":[7,0],"domain-6-2":[7,1],"domain-6":[8,0],"interview-professional":[8,1],"interview-data-security":[8,2],"interview-policy-practice":[8,2],"reflective-practice":[8,1],"professional-evaluation":[8,1],"interview-teaching-self-evaluation":[8,2],"domain-1":[9,0],"etb":[9,1],"school-contribution":[9,1],"education-industry-partnerships":[9,1]};
const tocSelector=".ptx-toc, .toc, #toc, .toc-container, .toc-items, .toc-item-list, nav[aria-label*='contents' i], [role='navigation'][aria-label*='contents' i]";
const rowSelector=".toc-title-box, .toc-item-title, .tocitem-title, .tocitem-heading";
const css=document.createElement("style");
css.id="wc-domain-colour-styles";
css.textContent=`
a.wc-domain-band {
 display:block; padding:.38em .55em!important;
 background:var(--wc-band)!important;color:var(--wc-ink)!important;
 border-left:2px solid var(--wc-edge)!important;text-decoration:none!important;
 font-weight:600; line-height:1.35;
}
a.wc-domain-band[data-wc-level="0"]{font-weight:700}
a.wc-domain-band[data-wc-level="2"],a.wc-domain-band[data-wc-level="3"]{border-left-width:2px!important;font-weight:500}
.wc-domain-band-row{background:var(--wc-band)!important;color:var(--wc-ink)!important}
.wc-domain-band-row>button,.wc-domain-band-row>span,.wc-domain-band-row>button svg{color:var(--wc-ink)!important}
a.wc-domain-band:hover{filter:brightness(.95)}
a.wc-domain-band:focus-visible{outline:2px solid currentColor!important;outline-offset:-3px}
a.wc-domain-band[aria-current="page"],a.wc-domain-band.active{box-shadow:inset 0 0 0 1px #7f909f}
.wc-domain-heading{background:var(--wc-band)!important;color:var(--wc-ink)!important;border-left:2px solid var(--wc-edge)!important;padding:.4em .65em!important;border-radius:2px}
.wc-domain-heading .codenumber,.wc-domain-heading .title,.wc-domain-heading a{color:inherit!important}
@media print{
a.wc-domain-band,.wc-domain-heading{background:transparent!important;color:#111!important;border-left:2px solid #555!important}
.wc-domain-band-row{background:transparent!important;color:#111!important}
}
`;
document.head.append(css);
function luminance(hex){const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]}
function apply(el,info,level=info[1]){const colors=palettes[info[0]], bg=colors[level]; el.style.setProperty("--wc-band",bg);el.style.setProperty("--wc-ink","#25313C");el.style.setProperty("--wc-edge",level<2?colors[0]:colors[1]);el.dataset.wcLevel=String(level);}
function resolve(link){try{const u=new URL(link.href,document.baseURI);if(u.origin!==location.origin)return null;const file=u.pathname.split("/").pop().replace(/\.html$/,"");const fragment=decodeURIComponent(u.hash.slice(1));return fragment?(targets[fragment]||null):targets[file]}catch{return null}}
function paint(){
 for(const link of document.querySelectorAll("a[href]")){
  if(link.classList.contains("wc-domain-band")||link.closest(".wc-resources"))continue;
  const info=resolve(link);if(!info)continue;
  const toc=link.closest(tocSelector);
  const front=link.closest("#start-here")&&info[1]===0;
  if(!toc&&!front)continue;
  apply(link,info);link.classList.add("wc-domain-band");
  const row=link.closest(rowSelector)||link.parentElement;
  if(toc&&row&&row.querySelectorAll("a[href]").length===1){apply(row,info);row.classList.add("wc-domain-band-row")}
 }
 const page=location.pathname.split("/").pop().replace(/\.html$/,"");
 for(const [id,info] of Object.entries(targets)){
  const section=document.getElementById(id);if(!section)continue;
  const heading=section.matches("h1,h2,h3,h4,h5,h6")?section:section.querySelector(":scope > .heading, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > header > .heading");
  if(heading&&!heading.closest(tocSelector)){apply(heading,info);heading.classList.add("wc-domain-heading")}
 }
 const info=targets[page];
 if(info&&!document.querySelector(".wc-domain-heading")){
  const heading=document.querySelector(".ptx-content .heading, main .heading, main h1");
  if(heading){apply(heading,info);heading.classList.add("wc-domain-heading")}
 }
}
function init(){paint();const toc=document.querySelector(tocSelector);if(toc)new MutationObserver(paint).observe(toc,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

(()=>{const run=()=>{for(const el of document.querySelectorAll('.paragraphs > .heading, .paragraphs > header .heading, section.paragraphs > h5, section.paragraphs > h6, [id^="revision-short-"] > .heading, [id^="revision-long-"] > .heading')){if(/^(short answer|extended answer(?: and example)?)$/i.test(el.textContent.trim()))el.style.display='none'}const css=document.createElement('style');css.textContent='.wc-domain-band[aria-current="page"],.wc-domain-band.active{background:var(--wc-band)!important;color:#25313c!important}.wc-domain-band-row{color:#25313c!important}';document.head.append(css)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()})();

/* Interview revision cards: calm, print-friendly, accessible. */
(()=>{const css=document.createElement('style');css.textContent=`
.wc-touchpoints,.wc-short-answer{margin:1rem 0!important;padding:.8rem 1rem!important;border-radius:6px;border:1px solid #dfe5e8!important;color:#26333b!important;line-height:1.55}
.wc-touchpoints{background:#f4f6f7!important}
.wc-short-answer{background:#f0f5ef!important;border-color:#dbe5d8!important}
.wc-touchpoints .heading,.wc-touchpoints .title{font-size:.9em!important;font-weight:600!important;color:#52606b!important}
.wc-answer-heading-hidden{display:none!important}
@media print{.wc-touchpoints,.wc-short-answer{background:transparent!important;border:1px solid #d4d4d4!important;break-inside:avoid}}
`;document.head.append(css);
function paint(){for(const el of document.querySelectorAll('[id^="revision-cues-"],[id^="revision-short-"],[id^="revision-long-"]')){if(el.id.startsWith('revision-cues-'))el.classList.add('wc-touchpoints');if(el.id.startsWith('revision-short-'))el.classList.add('wc-short-answer');if(!el.id.startsWith('revision-cues-'))for(const h of el.querySelectorAll(':scope > .heading,:scope > header > .heading,:scope > h5,:scope > h6'))if(/^(short answer|extended answer(?: and example)?)\.?$/i.test(h.textContent.trim()))h.classList.add('wc-answer-heading-hidden')}
for(const h of document.querySelectorAll('.paragraphs > .heading,.paragraphs > header > .heading,.paragraphs > h5,.paragraphs > h6')){const t=h.textContent.trim().replace(/\.$/,'');const p=h.closest('.paragraphs')||h.parentElement;if(/^(retrieval cues|touchpoints)$/i.test(t))p.classList.add('wc-touchpoints');if(/^short answer$/i.test(t)){p.classList.add('wc-short-answer');h.classList.add('wc-answer-heading-hidden')}if(/^extended answer(?: and example)?$/i.test(t))h.classList.add('wc-answer-heading-hidden')}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint,{once:true});else paint();
})();

/* Front cover and consistent answer environments */
(()=>{const run=()=>{const css=document.createElement('style');css.textContent=`
.wc-front-cover{margin:0 auto 1.5rem!important;text-align:center;max-width:390px}
.wc-front-cover img{display:block;width:100%;height:auto;border-radius:4px;margin:auto}
.wc-touchpoints .heading,.wc-touchpoints .title{font-weight:600!important;font-size:.92em!important}
.wc-answer-heading-hidden{display:none!important}
`;document.head.append(css);
const start=document.getElementById('start-here');const page=location.pathname.split('/').pop();
const main=document.querySelector('main, .ptx-content');
if((start||page===''||page==='index.html'||page==='start-here.html')&&(start||main)&&!document.querySelector('.wc-front-cover')){const f=document.createElement('figure');f.className='wc-front-cover';const img=document.createElement('img');img.src='well-connected-teacher-practice-cover.png';img.alt='Well Connected Teacher Practice book cover';f.append(img);(start||main).prepend(f)}
for(const el of document.querySelectorAll('h1,h2,h3,h4,h5,h6,.heading,.heading .title,.paragraphs .title')){const t=el.textContent.trim().replace(/\.$/,'');if(/^short answer$|^extended answer(?: and example)?$/i.test(t)){const holder=el.closest('[id^="revision-short-"],[id^="revision-long-"],.paragraphs');if(holder){if(/^short answer$/i.test(t))holder.classList.add('wc-short-answer');(el.closest('.heading')||el).classList.add('wc-answer-heading-hidden')}}if(/^touchpoints$|^retrieval cues$/i.test(t)){const holder=el.closest('[id^="revision-cues-"],.paragraphs');if(holder)holder.classList.add('wc-touchpoints');if(/^retrieval cues$/i.test(t))el.textContent='Touchpoints'}}
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()})();
