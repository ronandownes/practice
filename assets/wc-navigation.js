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
['Well Connected Teaching Practice','https://ronandownes.github.io/practice/'],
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
;(()=>{'use strict';
const metadata={"etb":{"title":"ETB Ethos and Core Values","question":"How does your teaching practice reflect the ethos of ETB schools?","words":218},"access-0":{"title":"Autism (ASD)","question":"How do you support an autistic student in mathematics?","words":190},"access-1":{"title":"ADHD","question":"How do you support a student with ADHD in mathematics?","words":165},"access-2":{"title":"Dyslexia","question":"How do you support a student with dyslexia in mathematics?","words":170},"access-3":{"title":"Dyspraxia (DCD)","question":"How do you support a student with dyspraxia in mathematics?","words":239},"access-4":{"title":"Dyscalculia","question":"How do you support a student with persistent difficulty in mathematics and number?","words":177},"teaching-approach":{"title":"How I Teach Mathematics","question":"How do you help students learn mathematics and manage abstraction?","words":200},"real-life-connections":{"title":"Connecting Mathematics to Real Life","question":"","words":92},"scaffolded-resources":{"title":"Designing Worksheets and Other Resources","question":"","words":185},"connections-within-mathematics":{"title":"Connecting Mathematics to Itself","question":"","words":147},"mathematical-literacy":{"title":"Language, Notation and Mathematical Meaning","question":"","words":128},"student-voice-and-collaboration":{"title":"Student Thinking and Collaboration","question":"","words":132},"technology-and-visual-resources":{"title":"Using Technology and Visual Resources","question":"","words":126},"curriculum-planning":{"title":"Curriculum Planning: Designing a TY Mathematics Scheme","question":"Given free rein, how would you design a TY Mathematics scheme of work?","words":207},"assessment-feedback":{"title":"Checking Learning and Giving Feedback","question":"How do you assess students and give useful feedback in mathematics?","words":233},"positive-maths-classroom":{"title":"Creating a Calm and Inclusive Mathematics Classroom","question":"How do you create a positive environment for learning mathematics?","words":204},"domain-6-2":{"title":"Managing a Difference of Opinion in a Subject Department","question":"How would you manage a difference of opinion with a colleague in your subject department?","words":194},"school-contribution":{"title":"Contributing to the School Community","question":"How would you contribute to the wider life of a school?","words":194},"reflective-practice":{"title":"Reflecting on and Developing My Practice","question":"How do you continue to develop as a mathematics teacher?","words":197},"data-protection":{"title":"Data Protection and GDPR","question":"What is the greatest effect that data protection legislation is having on our schools?","words":216},"interview-safeguarding":{"title":"Child Protection","question":"How would you respond to a student who discloses a concern and asks you to keep it secret?","words":218},"interview-data-security":{"title":"Daily Data Protection","question":"How do you keep students’ personal information secure in everyday teaching?","words":179},"interview-literacy":{"title":"Literacy Support","question":"How would you support a small group of second-year students with difficulties in reading, comprehension, spelling and writing?","words":188},"interview-autism-anxiety":{"title":"Autism and Anxiety","question":"How would you support an academically capable autistic student who experiences anxiety in mainstream classes?","words":191},"interview-dcd":{"title":"Dyspraxia and Organisation","question":"How would you support a student with DCD who struggles with organisation, handwriting and using a device?","words":206},"interview-support-plan":{"title":"Student Support Plans","question":"How would you contribute to a Student Support Plan and Student Support File?","words":171},"interview-ict":{"title":"ICT in Teaching and Learning","question":"What would I see if I walked into your mathematics classroom? How do you use ICT?","words":185},"interview-culture":{"title":"Positive Classroom Culture","question":"How do you establish positive relationships, rapport and a classroom culture conducive to learning?","words":185},"interview-behaviour":{"title":"Low-Level Disruption","question":"How do you manage disengagement and low-level disruptive behaviour?","words":197}};
const root=document.createElement('div');root.id='wc-revision-print';root.setAttribute('aria-hidden','true');document.body.append(root);
const style=document.createElement('style');style.textContent=`
.wc-print-answer{display:block;margin:.65rem 0 1.1rem auto;padding:.4rem .8rem;border:1px solid #aeb8bf;border-radius:4px;background:white;color:#1b526f;font:600 .9rem system-ui;cursor:pointer}
.wc-print-answer:hover{background:#edf3f8}
#wc-revision-print{display:none}
@page{size:A4 portrait;margin:14mm 15mm}
@media print{
html,body.wc-revision-print{margin:0!important;padding:0!important;width:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important}
body.wc-revision-print>*:not(#wc-revision-print){display:none!important}
body.wc-revision-print>#wc-revision-print{display:block!important;position:static!important;width:auto!important;margin:0!important;padding:0!important;color:#000!important;background:#fff!important}
#wc-revision-print .wc-sheet{display:block!important;font:11.5pt/1.35 Arial,sans-serif!important;break-after:page;page-break-after:always;break-inside:avoid}
#wc-revision-print .wc-sheet:last-child{break-after:auto;page-break-after:auto}
#wc-revision-print h1{font:700 17pt/1.2 Arial,sans-serif!important;margin:0 0 5mm!important;color:#000!important}
#wc-revision-print h2{font:700 12pt/1.25 Arial,sans-serif!important;margin:4mm 0 1.5mm!important;color:#000!important}
#wc-revision-print p{margin:0 0 2.5mm!important;font:inherit!important;color:#000!important;orphans:2;widows:2}
#wc-revision-print .wc-question{font-style:italic!important}
#wc-revision-print .wc-cues{border-top:1px solid #aaa;padding-top:2mm}
.wc-print-answer{display:none!important}
}
`;document.head.append(style);
const available=Object.keys(metadata).filter(id=>['short','long','cues'].every(k=>document.getElementById('revision-'+k+'-'+id)));
let selected=null;
function add(parent,tag,value,cls){const node=document.createElement(tag);node.textContent=value;if(cls)node.className=cls;parent.append(node)}
function build(){
if(!available.length)return;
root.replaceChildren();
for(const id of (selected?[selected]:available)){
 const info=metadata[id],sheet=document.createElement('div');sheet.className='wc-sheet';add(sheet,'h1',info.title);
 if(info.question)add(sheet,'p',info.question,'wc-question');
 for(const [kind,label] of [['short','Short answer'],['long','Extended answer'],['cues','Retrieval cues']]){
  add(sheet,'h2',label);const block=document.getElementById('revision-'+kind+'-'+id);
  for(const p of block.querySelectorAll('p'))add(sheet,'p',p.textContent.trim(),kind==='cues'?'wc-cues':'');
 }
 root.append(sheet);
}
document.body.classList.add('wc-revision-print');
}
window.addEventListener('beforeprint',build);
window.addEventListener('afterprint',()=>{selected=null;root.replaceChildren();document.body.classList.remove('wc-revision-print')});
for(const id of available){const b=document.createElement('button');b.type='button';b.className='wc-print-answer';b.textContent='Print this answer · A4';b.addEventListener('click',()=>{selected=id;build();window.print()});document.getElementById('revision-cues-'+id).after(b)}
})();
