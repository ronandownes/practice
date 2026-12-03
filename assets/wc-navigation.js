/* Book cover is the reader's one route back to its own landing page. */
(function bookNavigation(){
  function init(){
    if(document.querySelector('[data-wc-book-navigation]'))return;
    const banner=document.querySelector('.ptx-masthead .ptx-banner, .ptx-masthead .banner, .ptx-banner');
    if(!banner)return;
    const contents='practice.html';
    const home=document.createElement('a');
    home.className='wc-resources';home.dataset.wcHome='true';home.dataset.wcBookNavigation='true';
    home.href='https://ronandownes.github.io/practice/';
    home.title='Return to the book cover and downloads';
    home.setAttribute('aria-label','Book cover');
    if(window.parent!==window)home.target='_top';
    home.innerHTML='<svg class="wc-nav-arrow" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M19 12H5m7-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 40 40" aria-hidden="true" width="32" height="32"><circle cx="7" cy="7" r="5.5" fill="#E63329"/><circle cx="33" cy="7" r="5.5" fill="#3FAE49"/><circle cx="7" cy="33" r="5.5" fill="#2D7DD2"/><circle cx="33" cy="33" r="5.5" fill="#1A1A1A"/><circle cx="20" cy="20" r="5.5" fill="#858585"/></svg><span>Book cover</span>';
    const oldLogo=banner.querySelector('img[src*="four-dots.svg"],img[src*="maths-logo.svg"],img[src*="brand-inline.svg"]');
    if(oldLogo)(oldLogo.closest('a')||oldLogo).remove();
    banner.prepend(home);banner.classList.add('wc-book-masthead');
    const heading=banner.querySelector('.ptx-banner-heading a,.heading a');
    if(heading){heading.href=contents;heading.title='Book contents';heading.setAttribute('aria-label','Interview Answer Practice: book contents');const name=heading.querySelector('.title');if(name)name.textContent='Interview Answer Practice';}
    for(const link of document.querySelectorAll('.ptx-navbar a,.ptx-sidebar a,.ptx-toc a')){
      if(link.textContent.trim()!=='Home')continue;
      link.href=contents;link.title='Book contents';link.setAttribute('aria-label','Book contents');
      const name=link.querySelector('.name');if(name)name.textContent='Contents';else link.textContent='Contents';
    }
    for(const label of document.querySelectorAll('.treebuttons .previous-button .name'))label.textContent='Previous';
    const style=document.createElement('style');
    style.textContent=`
      .book-abcd-quick-links,.wc-quick-links,[data-wc-landing-link]{display:none!important}
      .wc-book-masthead{display:flex!important;align-items:center!important;flex-wrap:wrap;gap:.35rem 1.1rem}
      .wc-book-masthead .title-container{min-width:0}
      .wc-book-masthead .subtitle{display:none}
      .wc-book-masthead .byline{margin:0;font-size:.85rem}
      .wc-resources{display:inline-flex!important;align-items:center!important;gap:.45rem;flex:none;min-height:44px;padding:.3rem .5rem;margin:0!important;border-radius:5px;color:inherit;font:600 1rem/1.3 system-ui,sans-serif;text-decoration:none!important;white-space:nowrap}
      .wc-resources svg{display:block;flex:none;width:32px;height:32px}
      .wc-resources .wc-nav-arrow{width:20px;height:20px}
      .wc-resources:hover{background:#edf3f8}
      .wc-resources:focus-visible{outline:3px solid #337ab7;outline-offset:3px}
      @media print{.wc-resources{display:none!important}}
    `;
    document.head.append(style);
    for(const old of document.querySelectorAll('link[rel~="icon"]'))old.remove();
    const icon=document.createElement('link');icon.rel='icon';icon.type='image/svg+xml';icon.href='https://ronandownes.github.io/favicon.svg';document.head.append(icon);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Well Connected Teacher Practice: ten domain colour bands.
   IDs follow the source's hierarchy, preserving existing permalinks. */
(()=>{
"use strict";
const palettes=[["#DCE8F4","#e8f0f8","#f3f7fb","#f9fbfd"],["#D8ECEA","#e6f3f1","#f1f8f8","#f9fcfc"],["#E5DFF0","#eeeaf5","#f6f4fa","#fbfafd"],["#F2E6D0","#f7efe0","#faf6ef","#fdfbf7"],["#F1DDDA","#f6e9e7","#faf3f2","#fdfaf9"],["#DEEBDD","#eaf2e9","#f3f8f3","#fafcfa"],["#E9E4CD","#f1eddf","#f7f6ee","#fbfbf7"],["#E9DFF0","#f1eaf5","#f7f4fa","#fbfafd"],["#E0E7ED","#ebeff3","#f4f7f9","#fafbfc"],["#E8EAD6","#f0f1e4","#f7f8f1","#fbfcf8"],["#E7EAEE","#F0F2F4","#F6F7F8","#FAFAFB"]];
const targets={"interview-preparation":[0,0],"interview-personal-introduction":[0,1],"interview-industry-experience":[0,1],"advertised-selection-criteria":[0,1],"knowing-the-school":[0,1],"deis-student-support":[5,1],"question-bank-1":[9,1],"question-bank-2":[9,1],"question-bank-3":[10,1],"question-bank-4":[10,1],"question-index":[10,1],"domain-2":[2,0],"teaching-approach":[2,1],"methodologies":[2,1],"real-life-connections":[2,2],"mathematical-literacy":[2,2],"student-voice-and-collaboration":[2,2],"technology-and-visual-resources":[2,2],"interview-pedagogy":[2,1],"interview-ict":[2,2],"interview-classroom":[2,2],"domain-curriculum":[1,0],"jc-real-world-curriculum":[1,1],"jc-unifying":[1,2],"jc-number":[1,2],"jc-geometry":[1,2],"jc-algebra":[1,2],"jc-statistics":[1,2],"jc-linear-applications":[1,2],"jc-slope-real-world":[1,2],"jc-simultaneous-applications":[1,2],"curriculum-planning":[1,1],"ty-maths-design-process":[1,2],"ty-maths-module-menu":[1,2],"ty-maths-signature-project":[1,2],"ty-maths-assessment-review":[1,2],"ty-maths-national-framework":[1,2],"curriculum-connections":[1,1],"connections-within-mathematics":[1,2],"domain-planning":[2,0],"planning-interview-practice":[1,1],"interview-lesson-planning":[1,2],"interview-materials-planning":[1,2],"interview-annual-planning":[1,2],"interview-midyear-planning":[1,2],"interview-cover-planning":[1,2],"interview-sequence-planning":[1,2],"scaffolded-resources":[1,2],"schemes-learning-outcomes":[1,2],"domain-assessment":[3,0],"assessment-feedback":[3,1],"assessment-interview-practice":[3,1],"interview-assessment-strategy":[3,2],"interview-student-learning":[3,2],"interview-formative-assessment":[3,2],"interview-summative-assessment":[3,2],"interview-effective-feedback":[3,2],"interview-assessment-data":[3,2],"interview-inclusive-assessment":[3,2],"interview-self-peer-assessment":[3,2],"domain-4":[4,0],"cm-interview-practice":[4,1],"cm-interview-positive":[4,2],"cm-interview-1":[4,2],"cm-interview-2":[4,2],"cm-interview-3":[4,2],"cm-interview-4":[4,2],"cm-interview-5":[4,2],"cm-interview-6":[4,2],"cm-interview-7":[4,2],"cm-interview-8":[4,2],"interview-management":[4,1],"interview-culture":[4,2],"interview-behaviour":[4,2],"domain-3":[5,0],"access-1":[5,1],"access-4":[5,1],"interview-inclusion":[5,1],"interview-literacy":[5,2],"interview-autism-anxiety":[5,2],"interview-dcd":[5,2],"interview-support-plan":[5,2],"interview-sna-shared-support":[5,2],"adaptive-teaching-practice":[5,1],"interview-mixed-ability":[5,2],"domain-safeguarding":[6,0],"safeguarding-interview-practice":[6,1],"interview-safeguarding":[6,2],"domain-5":[7,0],"domain-6-2":[7,1],"domain-6":[8,0],"interview-professional":[7,1],"interview-data-security":[7,2],"interview-policy-practice":[7,2],"reflective-practice":[7,1],"professional-evaluation":[7,1],"interview-teaching-self-evaluation":[7,2],"domain-1":[9,0],"etb":[8,1],"community-schools":[9,1],"mountmellick-community-school":[9,2],"school-contribution":[8,1],"education-industry-partnerships":[8,1]};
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
#revision-cues-access-1.wc-touchpoints{
 display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));
 grid-template-areas:"steps tasks" "check check" "access progress";
 gap:.65rem clamp(.5rem,5vw,3rem);justify-items:center;align-items:center;
 max-width:32rem;margin-inline:auto!important;padding:1rem!important;
}
#adhd-cue-steps{grid-area:steps}
#adhd-cue-tasks{grid-area:tasks}
#adhd-cue-check{grid-area:check;text-align:center;font-weight:650}
#adhd-cue-access{grid-area:access}
#adhd-cue-progress{grid-area:progress}
#revision-cues-access-1 :is(#adhd-cue-steps,#adhd-cue-tasks,#adhd-cue-access,#adhd-cue-progress){
 box-sizing:border-box!important;display:grid!important;place-items:center;
 width:min(100%,7.5rem);aspect-ratio:1;border-radius:50%;
 border:1px solid #b9c9d4!important;background:#fff!important;
 text-align:center;font-size:clamp(.85rem,2.4vw,1.05rem);font-weight:650;
 padding:.35rem!important;margin:0!important;
}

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


/* DEIS interview retrieval cards: preserve the existing knowl toggle. */
(()=>{
 const css=document.createElement('style');css.textContent=`
 .wc-deis-cues{background:#e5f2e7!important;color:#205c35!important;border:1px solid #c6dfcc!important;border-radius:8px;padding:.85rem 1rem!important;display:block!important;line-height:1.55!important}
 .wc-deis-cues span{display:block;font-weight:600}
 .wc-deis-answer{background:#f1f3f5!important;color:#26333b!important;border:1px solid #dfe5e8!important;border-radius:8px;padding:.85rem 1rem!important;display:block!important}
 `;document.head.append(css);
 function paint(){for(const el of document.querySelectorAll('[id^="revision-cues-deis-"]')){
 const p=el.closest('p,.para')||el;if(p.classList.contains('wc-deis-cues'))continue;
 const t=p.textContent.trim().replace(/^Touchpoints:\s*/i,'');const items=t.split(t.includes(';')?';':',').map(x=>x.trim().replace(/\.$/,'')).filter(Boolean);if(items.length<2)continue;
 p.replaceChildren(...items.map(x=>{const span=document.createElement('span');span.textContent=x.charAt(0).toUpperCase()+x.slice(1);return span}));p.classList.remove('wc-touchpoints');p.classList.add('wc-deis-cues');
 }for(const el of document.querySelectorAll('[id^="revision-short-deis-"]')){const p=el.closest('p,.para')||el;p.classList.remove('wc-short-answer');p.classList.add('wc-deis-answer');}}
 const start=()=>{paint();new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


/* wc-question-focus-v1: one-click disclosure and explicit full-screen reading. */
(()=>{
"use strict";
const css=document.createElement("style");
css.id="wc-question-focus-styles";
css.textContent=[
'.wc-question-clickable{cursor:pointer!important}',
'.wc-question-clickable:focus-visible{outline:3px solid #1976a4!important;outline-offset:3px}',
'.wc-question-controls{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap;margin:.45rem 0 1rem!important}',
'.wc-question-controls button{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:.45rem .8rem;font:600 .94rem/1.3 system-ui,sans-serif;cursor:pointer;border:1px solid #aeb9c4;border-radius:7px;background:#fff;color:#24384a}',
'.wc-question-controls button:hover{background:#e8eff4}',
'.wc-question-controls button:focus-visible{outline:3px solid #1976a4;outline-offset:2px}',
'.wc-question-controls .wc-fullscreen-button{background:#e9f1fb;border-color:#94b1ca}',
'.wc-question-body[hidden]{display:none!important}',
'.wc-question-body{min-width:0}',
'html.wc-focus-active,html.wc-focus-active body{overflow:hidden!important}',
'.wc-question-focused,.wc-question-focused:fullscreen{position:fixed!important;inset:0!important;z-index:2147483000!important;display:block!important;box-sizing:border-box!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:clamp(1rem,3vw,2.4rem)!important;background:#fff!important;color:#1b2731!important;overflow:auto!important;overscroll-behavior:contain}',
'.wc-question-focused > .wc-question-controls{position:sticky!important;top:-.5rem!important;z-index:5!important;background:#fff!important;border-bottom:1px solid #dae2e8;padding:.45rem 0 .7rem!important;margin:.2rem 0 1.1rem!important}',
'.wc-question-focused > .wc-question-body{max-width:980px!important;margin:0 auto!important}',
'.wc-question-focused > .heading,.wc-question-focused > h1,.wc-question-focused > h2,.wc-question-focused > h3{max-width:980px!important;margin-left:auto!important;margin-right:auto!important}',
'.wc-question-focused .wc-fullscreen-button{background:#163d5c!important;color:white!important;border-color:#163d5c!important}',
'@media print{html.wc-focus-active,html.wc-focus-active body{overflow:visible!important}.wc-question-body[hidden]{display:block!important}.wc-question-controls{display:none!important}.wc-question-focused{position:static!important;height:auto!important;overflow:visible!important;padding:0!important}}'
].join("\n");
document.head.append(css);

let focused=null;
function leaveFocus(){
  if(!focused)return;
  const section=focused;focused=null;
  section.classList.remove("wc-question-focused");
  document.documentElement.classList.remove("wc-focus-active");
  const button=section.querySelector(":scope > .wc-question-controls .wc-fullscreen-button");
  if(button){button.textContent="Full screen";button.setAttribute("aria-pressed","false");button.focus({preventScroll:true})}
  if(document.fullscreenElement===section && document.exitFullscreen){
    const p=document.exitFullscreen();if(p&&p.catch)p.catch(()=>{});
  }
}
function enterFocus(section,setOpen,button){
  if(focused && focused!==section)leaveFocus();
  setOpen(true);
  focused=section;
  section.classList.add("wc-question-focused");
  document.documentElement.classList.add("wc-focus-active");
  button.textContent="Exit full screen";
  button.setAttribute("aria-pressed","true");
  section.scrollTop=0;
  button.focus({preventScroll:true});
  if(section.requestFullscreen){
    try{const p=section.requestFullscreen();if(p&&p.catch)p.catch(()=>{});}catch(_e){/* CSS focus mode remains available */ }
  }
}
function findHeader(section){
  for(const child of section.children){
    if(child.matches("h1,h2,h3,h4,h5,h6,.heading"))return {heading:child,pivot:child};
    if(child.matches("header")){
      const h=child.querySelector("h1,h2,h3,h4,h5,h6,.heading");
      if(h)return {heading:h,pivot:child};
    }
  }
  return null;
}
function directQuestion(section){
  for(const child of section.children){
    if(!child.matches("p,.para"))continue;
    const em=child.querySelector("em");
    if(em&&em.textContent.includes("?"))return child;
  }
  return null;
}
const questionStart=/^(what|why|how|when|where|who|which|describe|explain|tell us|give an example|can you|do you|have you|would you|if a |if you )\b/i;
function init(){
  const root=document.querySelector(".ptx-content")||document.querySelector("main");
  if(!root)return;
  const page=decodeURIComponent(location.pathname.split("/").pop().replace(/\.html$/,""));
  const hash=decodeURIComponent(location.hash.slice(1));
  const destination=hash?document.getElementById(hash):null;
  const sections=[...root.querySelectorAll("section[id],article[id],div.chapter[id],div.section[id],div.paragraphs[id]")];
  for(const section of sections){
    if(section.classList.contains("wc-question-ready"))continue;
    const hdr=findHeader(section);
    if(!hdr)continue;
    const title=(hdr.heading.querySelector(".title")||hdr.heading).textContent.replace(/\s+/g," ").trim();
    const isHeadingQuestion=title.includes("?")||questionStart.test(title);
    const prompt=isHeadingQuestion?null:directQuestion(section);
    if(!isHeadingQuestion&&!prompt)continue;
    const pivot=isHeadingQuestion?hdr.pivot:prompt;
    if(!pivot.nextSibling)continue;

    const body=document.createElement("div");
    body.className="wc-question-body";
    body.id="wc-answer-body-"+section.id;
    let sibling=pivot.nextSibling;
    while(sibling){const next=sibling.nextSibling;body.appendChild(sibling);sibling=next;}
    if(!body.textContent.trim() && !body.querySelector("img,table,svg,video")) {
      while(body.firstChild)section.appendChild(body.firstChild);
      continue;
    }

    const controls=document.createElement("div");
    controls.className="wc-question-controls";
    const disclosure=document.createElement("button");
    disclosure.type="button";disclosure.className="wc-disclosure-button";
    disclosure.setAttribute("aria-controls",body.id);
    const fullscreen=document.createElement("button");
    fullscreen.type="button";fullscreen.className="wc-fullscreen-button";
    fullscreen.textContent="Full screen";
    fullscreen.setAttribute("aria-pressed","false");
    controls.append(disclosure,fullscreen);
    pivot.after(controls,body);

    let isOpen=false;
    const trigger=isHeadingQuestion?hdr.heading:prompt;
    trigger.classList.add("wc-question-clickable");
    trigger.tabIndex=0;
    trigger.title="Click to open or close the answer";
    trigger.setAttribute("aria-controls",body.id);
    function setOpen(open){
      isOpen=Boolean(open);
      body.hidden=!isOpen;
      disclosure.textContent=isOpen?"Close answer":"Open answer";
      disclosure.setAttribute("aria-expanded",String(isOpen));
      trigger.setAttribute("aria-expanded",String(isOpen));
    }
    setOpen(page===section.id || (destination && section.contains(destination)));
    disclosure.addEventListener("click",()=>setOpen(!isOpen));
    trigger.addEventListener("click",event=>{
      if(event.target.closest("a,button"))return;
      setOpen(!isOpen);
    });
    trigger.addEventListener("keydown",event=>{
      if(event.key!=="Enter"&&event.key!==" ")return;
      if(event.target.closest("a,button"))return;
      event.preventDefault();setOpen(!isOpen);
    });
    fullscreen.addEventListener("click",()=>{
      if(focused===section)leaveFocus();
      else enterFocus(section,setOpen,fullscreen);
    });
    section.classList.add("wc-question-ready");
  }
  document.addEventListener("keydown",event=>{if(event.key==="Escape" && focused)leaveFocus()});
  document.addEventListener("fullscreenchange",()=>{
    if(focused && document.fullscreenElement!==focused)leaveFocus();
  });
  window.addEventListener("hashchange",()=>{
    const id=decodeURIComponent(location.hash.slice(1));
    const target=document.getElementById(id);
    if(!target)return;
    const ancestor=target.closest(".wc-question-ready");
    if(ancestor){
      const open=ancestor.querySelector(":scope > .wc-question-controls .wc-disclosure-button");
      if(open&&open.getAttribute("aria-expanded")==="false")open.click();
    }
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
