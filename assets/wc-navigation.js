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

/* Accessible print control for answer pages. */
const answer=document.querySelector('[id^="revision-short-"]');
const article=answer?.closest('section, article') || document.querySelector('main.ptx-content, main, .ptx-content');
if(article && (answer || /^interview-|^cm-interview-/.test(location.pathname.split('/').pop()||''))){
  const printButton=document.createElement('button');
  printButton.type='button';
  printButton.className='wc-print-answer';
  printButton.textContent='Print this answer';
  printButton.addEventListener('click',()=>window.print());
  const anchor=article.querySelector('h1,h2,.heading');
  if(anchor)anchor.after(printButton);else article.prepend(printButton);
}
const printStyle=document.createElement('style');
printStyle.textContent='.wc-print-answer{display:inline-block;margin:.5rem 0;padding:.4rem .8rem;border:1px solid #aeb8c2;border-radius:4px;background:transparent;color:inherit;cursor:pointer;font:inherit}.wc-print-answer:focus-visible{outline:2px solid #337ab7;outline-offset:3px}@media print{.wc-print-answer{display:none!important}}';
document.head.append(printStyle);
})();
