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
['Well Connected Physics Book','https://ronandownes.github.io/physicsbook/'],
['Teacher Practice — Landing page','https://ronandownes.github.io/practice/'],
['Teacher Practice — Open book','https://ronandownes.github.io/practice/book.html'],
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
for(const [label,href] of links){const a=document.createElement('a');a.textContent=label;a.href=href;if(new URL(href).href===location.href.split('#')[0])a.setAttribute('aria-current','page');nav.append(a)}
details.append(summary,nav);
const banner=document.querySelector('.wc-landing-brand, .ptx-masthead .ptx-banner, .ptx-masthead .banner, .ptx-banner, .ptx-masthead, header');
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
const palettes=[["#DCE8F4","#e8f0f8","#f3f7fb","#f9fbfd"],["#D8ECEA","#e6f3f1","#f1f8f8","#f9fcfc"],["#E5DFF0","#eeeaf5","#f6f4fa","#fbfafd"],["#F2E6D0","#f7efe0","#faf6ef","#fdfbf7"],["#F1DDDA","#f6e9e7","#faf3f2","#fdfaf9"],["#DEEBDD","#eaf2e9","#f3f8f3","#fafcfa"],["#E9E4CD","#f1eddf","#f7f6ee","#fbfbf7"],["#E9DFF0","#f1eaf5","#f7f4fa","#fbfafd"],["#E0E7ED","#ebeff3","#f4f7f9","#fafbfc"],["#E8EAD6","#f0f1e4","#f7f8f1","#fbfcf8"],["#E7EAEE","#F0F2F4","#F6F7F8","#FAFAFB"]];
const targets={"interview-preparation":[10,0],"interview-personal-introduction":[10,1],"interview-industry-experience":[10,1],"advertised-selection-criteria":[10,1],"knowing-the-school":[10,1],"deis-student-support":[10,1],"question-bank-1":[10,1],"question-bank-2":[10,1],"question-bank-3":[10,1],"question-bank-4":[10,1],"question-index":[10,1],"domain-2":[0,0],"teaching-approach":[0,1],"methodologies":[0,1],"real-life-connections":[0,2],"mathematical-literacy":[0,2],"student-voice-and-collaboration":[0,2],"technology-and-visual-resources":[0,2],"interview-pedagogy":[0,1],"interview-ict":[0,2],"domain-curriculum":[1,0],"jc-real-world-curriculum":[1,1],"jc-unifying":[1,2],"jc-number":[1,2],"jc-geometry":[1,2],"jc-algebra":[1,2],"jc-statistics":[1,2],"jc-linear-applications":[1,2],"jc-slope-real-world":[1,2],"jc-simultaneous-applications":[1,2],"curriculum-planning":[1,1],"ty-maths-design-process":[1,2],"ty-maths-module-menu":[1,2],"ty-maths-signature-project":[1,2],"ty-maths-assessment-review":[1,2],"ty-maths-national-framework":[1,2],"curriculum-connections":[1,1],"connections-within-mathematics":[1,2],"domain-planning":[2,0],"planning-interview-practice":[2,1],"interview-lesson-planning":[2,2],"interview-materials-planning":[2,2],"interview-annual-planning":[2,2],"interview-midyear-planning":[2,2],"interview-cover-planning":[2,2],"interview-sequence-planning":[2,2],"scaffolded-resources":[2,2],"schemes-learning-outcomes":[2,2],"domain-assessment":[3,0],"assessment-feedback":[3,1],"assessment-interview-practice":[3,1],"interview-assessment-strategy":[3,2],"interview-student-learning":[3,2],"interview-formative-assessment":[3,2],"interview-summative-assessment":[3,2],"interview-effective-feedback":[3,2],"interview-assessment-data":[3,2],"interview-inclusive-assessment":[3,2],"interview-self-peer-assessment":[3,2],"domain-4":[4,0],"cm-interview-practice":[4,1],"cm-interview-positive":[4,2],"cm-interview-1":[4,2],"cm-interview-2":[4,2],"cm-interview-3":[4,2],"cm-interview-4":[4,2],"cm-interview-5":[4,2],"cm-interview-6":[4,2],"cm-interview-7":[4,2],"cm-interview-8":[4,2],"interview-management":[4,1],"interview-culture":[4,2],"interview-behaviour":[4,2],"domain-3":[5,0],"access-1":[5,1],"access-4":[5,1],"interview-inclusion":[5,1],"interview-literacy":[5,2],"interview-autism-anxiety":[5,2],"interview-dcd":[5,2],"interview-support-plan":[5,2],"interview-sna-shared-support":[5,2],"adaptive-teaching-practice":[5,1],"interview-mixed-ability":[5,2],"domain-safeguarding":[6,0],"safeguarding-interview-practice":[6,1],"interview-safeguarding":[6,2],"domain-5":[7,0],"domain-6-2":[7,1],"domain-6":[8,0],"interview-professional":[8,1],"interview-data-security":[8,2],"interview-policy-practice":[8,2],"reflective-practice":[8,1],"professional-evaluation":[8,1],"interview-teaching-self-evaluation":[8,2],"domain-1":[9,0],"etb":[9,1],"school-contribution":[9,1],"education-industry-partnerships":[9,1]};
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

/* Block-level answer cards, with a single styling pass. */
(()=>{
"use strict";
const css=document.createElement("style");
css.id="wc-answer-cards";
css.textContent=`
.wc-touchpoints,.wc-short-answer{
 display:block!important;box-sizing:border-box!important;position:relative!important;
 float:none!important;clear:both!important;overflow:visible!important;
 width:auto!important;height:auto!important;max-height:none!important;
 white-space:normal!important;margin:1.05rem 0!important;padding:.8rem 1rem!important;
 border:1px solid #dfe5e8!important;border-radius:6px!important;
 color:#26333b!important;line-height:1.55!important;
}
.wc-touchpoints{background:#f4f6f7!important}
.wc-short-answer{background:#f0f5ef!important;border-color:#dbe5d8!important}
.wc-touchpoints .heading,.wc-touchpoints .title,.wc-touchpoints .wc-card-label{
 font-size:.9em!important;font-weight:600!important;color:#52606b!important;
}
.wc-touchpoints .heading,.wc-touchpoints .wc-card-label{
 display:block!important;position:static!important;float:none!important;margin:0 0 .4em!important;padding:0!important;
}
.wc-touchpoints .para,.wc-short-answer .para,.wc-touchpoints p,.wc-short-answer p{
 display:block!important;position:static!important;float:none!important;
 background:transparent!important;border:0!important;box-shadow:none!important;
 padding:0!important;margin:0!important;line-height:inherit!important;height:auto!important;
 overflow:visible!important;white-space:normal!important;
}
.wc-touchpoints .para+.para,.wc-short-answer .para+.para,.wc-short-answer p+p{margin-top:.65em!important}
.wc-touchpoints .heading .title{display:inline!important;background:transparent!important;border:0!important;padding:0!important}
.wc-answer-heading-hidden{display:none!important}
@media print{.wc-touchpoints,.wc-short-answer{background:transparent!important;border:1px solid #d4d4d4!important;break-inside:avoid}}
`;
document.head.append(css);
function block(el){
 if(el.matches("section,article,div,p,aside"))return el;
 const parent=el.closest("p,.para");
 if(parent)return parent;
 return el;
}
function addCard(el,cls){
 const b=block(el);
 if(b.closest("."+cls)||b.querySelector("."+cls))return;
 b.classList.add(cls);
}
function headingLabel(h){return h.textContent.trim().replace(/\.$/,"");}
function paint(){
 const roots=document.querySelectorAll("main,.ptx-content");
 const root=roots[0]||document.body;
 // Identify titled paragraph groups first, so nested anchors never receive a second box.
 for(const h of root.querySelectorAll(".heading,h4,h5,h6")){
  const t=headingLabel(h);
  if(!/^(touchpoints|retrieval cues|short answer|extended answer(?: and example)?)$/i.test(t))continue;
  const group=h.closest(".paragraphs,[id^='revision-cues-'],[id^='revision-short-'],[id^='revision-long-']");
  if(!group)continue;
  if(/^(touchpoints|retrieval cues)$/i.test(t)){addCard(group,"wc-touchpoints");}
  if(/^short answer$/i.test(t)){addCard(group,"wc-short-answer");h.classList.add("wc-answer-heading-hidden");}
  if(/^extended answer/i.test(t))h.classList.add("wc-answer-heading-hidden");
 }
 for(const el of root.querySelectorAll("[id^='revision-cues-'],[id^='revision-short-']")){
  const cls=el.id.startsWith("revision-cues-")?"wc-touchpoints":"wc-short-answer";
  // A span inside a paragraph must not acquire padding on each wrapped line.
  const b=block(el);
  if(b.closest("."+cls)||b.querySelector("."+cls))continue;
  if(b.matches("span,a")&&!b.closest("p,.para")){
   const wrap=document.createElement("div");wrap.className=cls;b.before(wrap);wrap.append(b);
  }else addCard(b,cls);
 }
 // Enforce exactly one box per group, even when generated HTML nests anchors.
 for(const cls of ["wc-touchpoints","wc-short-answer"]){
  for(const el of root.querySelectorAll("."+cls+" ."+cls))el.classList.remove(cls);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint,{once:true});else paint();
})();

/* Match the mathematics book front matter: the original cover above the preface link. */
(()=>{const run=()=>{const page=location.pathname.split('/').pop();const main=document.querySelector('.ptx-content, main');if(!main)return;
const front=(page==='practice-2.html'||!!main.querySelector('.frontmatter')||main.classList.contains('frontmatter'));
if(!front||main.querySelector('.wc-book-cover'))return;
const link=[...main.querySelectorAll('a[href]')].find(a=>a.textContent.trim()==='Preface'&&/start-here/.test(a.getAttribute('href')||''));if(!link&&page!=='practice-2.html')return;
const figure=document.createElement('figure');figure.className='wc-book-cover';figure.style.cssText='max-width:440px;margin:0 auto 1.4rem;text-align:center';
const img=document.createElement('img');img.src='well-connected-teacher-practice-cover.png';img.alt='Well Connected Teacher Practice';img.style.cssText='display:block;width:100%;height:auto;margin:auto';figure.append(img);
const row=link?.closest('.summary-link, .summary, .child-link, li')||link?.parentElement;
if(row&&row!==main&&row.parentElement)row.before(figure);else main.prepend(figure);
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run()})();


/* Permanent direct link to this book's landing page. */
(()=>{function init(){if(document.querySelector('[data-wc-landing-link]'))return;const root=location.pathname.replace(/[^/]*$/,'');if(location.pathname.endsWith('/practice/')||location.pathname.endsWith('/practice/index.html'))return;const a=document.createElement('a');a.href='https://ronandownes.github.io/practice/';a.textContent='Landing page';a.dataset.wcLandingLink='true';a.title='Return to the book cover and PDF download';a.style.cssText='display:inline-flex;align-items:center;flex:none;margin:.25rem .65rem;padding:.3rem .6rem;border:1px solid #c9d4de;border-radius:4px;color:#174b68;background:white;font:600 .85rem/1.3 system-ui,sans-serif;text-decoration:none;white-space:nowrap';const banner=document.querySelector('.ptx-masthead .ptx-banner,.ptx-masthead .banner,.ptx-banner,.ptx-masthead,header');const logo=document.querySelector('.wc-resources,.wcm-trigger');if(logo&&logo.parentElement===banner)logo.after(a);else if(banner)banner.prepend(a);else document.body.prepend(a);const s=document.createElement('style');s.textContent='@media print{[data-wc-landing-link]{display:none!important}}';document.head.append(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
