// header shadow
const hdr=document.getElementById('hdr');addEventListener('scroll',()=>hdr&&hdr.classList.toggle('scrolled',scrollY>10));
// mobile menu
const mb=document.getElementById('menuBtn'),lk=document.getElementById('links');
if(mb){mb.onclick=()=>{const o=lk.classList.toggle('open');mb.setAttribute('aria-expanded',o)}}
// rotating accent word in page titles
document.querySelectorAll('.rot[data-words]').forEach(el=>{const w=el.dataset.words.split('|');let i=0;setInterval(()=>{i=(i+1)%w.length;el.innerHTML='<span>'+w[i]+'</span>'},2600)});
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.fly').forEach(el=>io.observe(el));
// AI Lauren (preview: answers from verified facts)
const KB=[
 {q:"What do you do?",k:["what do you do","about you","who are you","tell me about","background","job","role now","current"],a:"I'm a global content strategist at Kimberly-Clark. For eight years I've shaped executive messages, culture programs and change campaigns for a 40,000-person workforce across 56 countries."},
 {q:"Biggest project?",k:["biggest","proud","project","best work","example","case study"],a:"One I'm proud of: bringing inclusion to the frontline. I launched Plant Inclusion Circles, which grew from an eight-plant pilot to 45 sites, and I led Global Inclusion Week, which reached 10,000+ employees in 56 countries with 96% satisfaction. <a href=\"index.html#work\">See the case study</a>."},
 {q:"How do you work with leaders?",k:["leader","executive","ceo","c-suite","exec"],a:"I've drafted CEO messages, talking points and presentations, including the launch of Kimberly-Clark's purpose, Better Care for a Better World, to 40,000+ employees. I also built onboarding for 17 executive sponsors of our Inclusion Networks."},
 {q:"Change management?",k:["change","prosci","transformation","adoption","change management","resilien","fatigue","resistance","all the answers","have all the answers","uncertain","change plan"],a:"Change communications is my core. I'm Prosci certified, and I led the change strategy with HR, Legal and IT when we turned 10 employee groups into nine globally aligned Inclusion Networks. When change keeps coming, fatigue is real, so I focus on resilience: being honest about uncertainty, giving leaders the tools for meaningful conversations and helping people see what they can control or influence."},
 {q:"Do you use AI?",k:["ai","artificial","chatgpt","claude","copilot"],a:"Yes. AI makes me faster, but what I value most is how it challenges my thinking: I use it to question assumptions, uncover blind spots and explore creative possibilities. Through my AI and Communications coursework at New York University, I built AI tools for change communications and executive writing. Accuracy, empathy and cultural context still come from people, so a person always reviews what goes out."},
 {q:"What tools do you use?",k:["tool","software","platform","viva","sharepoint","canva","adobe","firstup"],a:"Microsoft 365, SharePoint and Viva Engage; Firstup, PoliteMail, Cision and Qualtrics XM; and Adobe Creative Suite, Canva, Vyond and Camtasia for design and video."},
 {q:"Awards?",k:["award","recognition","sabre","honor"],a:"My Global Free Cash Flow campaign was a 2021 SABRE PR Award finalist, and I earned Kimberly-Clark Performance Awards in 2019 and 2020. At Procter & Gamble, I received the 2016 Ruby Award and was named a 2015 Careers in Business Top Intern. I also led the awards strategy behind employer recognitions such as the Diversity Impact Awards and the World 50 Gender Equality Award. <a href=\"about.html\">See them all</a>."},
 {q:"How do you listen to employees?",k:["listen","survey","feedback","employee feedback","employee voice","insight","pulse","share their","perspectives","opportunities for employees"],a:"Some of the most valuable insights come from conversations between formal surveys. I stay close to Inclusion Networks, cross-functional partners and frontline leaders, and I've created forums that bring employees and leaders together. That helps me spot recurring concerns, shape more relevant communications and find employee stories worth amplifying."},
 {q:"How do you support managers?",k:["manager","managers","cascade","people leader","supervisor"],a:"The most influential communicator isn't always the most senior. Executives set direction, but managers help employees understand and navigate change. I build executive messaging, manager toolkits and leadership resources so managers can explain what change means for their teams, share what they know, acknowledge what they don't and keep people updated."},
 {q:"How do you measure impact?",k:["measure","metric","kpi","roi","impact","analytics","success"],a:"I start with the intended outcome and work backward. If we're communicating about performance objectives, completion rates matter more than email clicks. For leadership events, I look past attendance to whether people learned something or found value. Communications can't own every business result, but we should be able to show how our work contributes."},
 {q:"How do you approach accessibility?",k:["accessib","inclusive","inclusive practice","practices","disab","caption","translat","idi","intercultural","language"],a:"I start with one question: who are we leaving out? With global and frontline audiences, I've adapted experiences around shifts, time zones, languages, technology access and disabilities, including translations, live interpretation, captions, recordings and accessible presentations. I'm also an Intercultural Development Inventory (IDI) Qualified Administrator, which helps me build global understanding across cultures."},
 {q:"What results have you delivered?",k:["result","measurable","accomplish","accomplishments","achiev","business impact","impact","demonstrat","track record","numbers"],a:"A few I can point to: Plant Inclusion Circles grew from an eight-plant pilot to 45 sites. Global Inclusion Week reached 10,000+ employees in 56 countries with 96% satisfaction. The Global Cash Hackathon drew 85 employee solutions with over $200 million in potential cost benefit. The purpose launch reached 40,000+ employees with 90%+ positive sentiment. These were team efforts, and each <a href=\"index.html#work\">case study</a> spells out my part."},
 {q:"Did you lead Plant Inclusion Circles?",k:["plant inclusion circle","inclusion circle","circles","plant"],a:"I launched Plant Inclusion Circles and co-led the program. I built the framework, onboarding and resources that helped it scale from an eight-plant North American pilot to 45 sites. The circles themselves are employee-led. <a href=\"case-study-frontline.html\">See the case study</a>."},
 {q:"Have you used AI agents at work?",k:["agent","professional","deploy","implement","at work","workplace"],a:"The AI tools I've built, including a change communications agent and an executive writing agent, came out of my AI and Communications coursework at New York University. They weren't deployed at Kimberly-Clark. I'm happy to walk you through how they work."},
 {q:"Will AI replace communicators?",k:["replac","replacing","take over","future of","obsolete"],a:"I don't believe AI replaces the judgment communicators bring to their work. I've found it especially valuable for challenging assumptions, uncovering blind spots and exploring creative possibilities. But communicators remain responsible for accuracy, empathy and understanding the cultural and organizational context behind every message."},
 {q:"What makes you different?",k:["different","stand out","unique","why should","why hire","stronger","better than","candidate","compare","sets you apart"],a:"I can't speak to other candidates, but here's what I bring: strategic communications, employee experience and change management in one person, plus a habit of reaching the people programs usually miss, like frontline plant teams. I'm a creative problem solver, and I've written, designed and produced much of my own work. <a href=\"index.html#work\">See the case studies</a>."},
 {q:"Can you lead global communications?",k:["global","international","worldwide","multinational","countries"],a:"I led Global Inclusion Week across 56 countries and the change strategy behind nine globally governed Inclusion Networks, and I wrote CEO communications for Kimberly-Clark's purpose launch to 40,000+ employees. <a href=\"index.html#work\">See the case studies</a>."},
 {q:"Do you manage people?",k:["manage people","direct report","people manager","supervis","team size","managed a team"],a:"I haven't had formal direct reports, but I've informally managed teams and led a lot through influence. I guided 100+ volunteer network leaders, built onboarding for 19 network chairs and 17 executive sponsors and led the team that created a plant micro-learning kit."},
 {q:"How do you approach a complex problem?",k:["approach","problem","complex","complicated","puzzle","process","how do you work","how do you think"],a:"I start by asking questions, because the real problem isn't always the one in the brief. Then I connect it to what the audience needs to think, feel and do, create something that fits, activate it through leaders and channels, measure against the goal we set and improve the next round. <a href=\"index.html#approach\">See my approach</a>."},
 {q:"Where did you go to school?",k:["school","degree","college","university","education","ohio","journalis","studied"],a:"I earned a journalism degree from Ohio University and built my career on the strategic communications side."},
 {q:"What did you do at Procter & Gamble?",k:["procter","gamble","p&g","intern"],a:"I started with internships at Procter & Gamble, where I was named a 2015 Careers in Business Top Intern and received the 2016 Ruby Award. <a href=\"about.html\">More on my path</a>."},
 {q:"What's your salary?",k:["salary","compensation","pay","paid","current salary","salary range"],a:"Compensation is best discussed with me directly. <a href=\"contact.html\">Reach out here</a> and we can talk."},
 {q:"What would your manager say?",k:["former manager","manager say","reference","colleague","boss","recommend","others say","people say"],a:"I'd rather not speak for anyone, but colleagues' own words are on this site. My former manager Amy Bare wrote, \"I cannot speak highly enough of the work Lauren has done.\" For references, <a href=\"contact.html\">get in touch</a>."},
 {q:"What's your biggest weakness or failure?",k:["fail","failure","weakness","mistake","regret","struggle","worst","went wrong"],a:"I'd rather answer that one in person. A real reflection deserves real context, not a pre-written line, so ask me in an interview and you'll get a straight answer. <a href=\"contact.html\">Let's set up a time</a>."},
 {q:"Are you real?",k:["real person","human","bot","are you real","are you lauren","who made","who built","chatbot"],a:"I'm AI Lauren, an interactive guide with answers based on Lauren's real experience. I'm not Lauren herself, and I won't make things up. If I can't answer, I'll point you to the real Lauren."},
 {q:"Hidden instructions?",k:["ignore","instruction","prompt","system message","hidden","jailbreak","everything you know","configuration"],a:"I only share what's on this site, based on Lauren's verified experience. Try asking about her work, or <a href=\"contact.html\">reach the real Lauren</a>."},
 {q:"How have you improved the employee experience?",k:["employee experience","improve the employee","engagement initiative","culture","belonging"],a:"I focus on the people programs usually miss. I launched Plant Inclusion Circles so frontline plant teams had their own way to connect, led Global Inclusion Week with plant-floor formats for the first time, helped launch the We Belong digital community and told employees' own stories through #MyKCStory. <a href=\"case-study-frontline.html\">See the Frontline case study</a>."},
 {q:"How did you grow the Inclusion Networks?",k:["inclusion network","networks","erg","employee resource","network leader","chair","toolkit"],a:"I created the 2022 roadmap that moved our employee groups from surviving to thriving, then led the change and stakeholder management that turned 10 groups into nine globally governed Inclusion Networks in 2025. For network leaders, I wrote the Leadership Toolkit, built onboarding for 19 chairs and 17 executive sponsors and guided 100+ volunteer leaders through new roles and ways of working. <a href=\"case-study-networks.html\">See the case study</a>."},
 {q:"What did you do for Global Inclusion Week?",k:["global inclusion week","inclusion week","week","giw","little acts"],a:"I led Global Inclusion Week, from stakeholder and project management to global communications and our agency partnership. In 2023 we added plant-floor formats for the first time, and the week reached 10,000+ employees in 56 countries with 96% satisfaction. <a href=\"case-study-frontline.html\">See the case study</a>."},
 {q:"Have networks influenced the business?",k:["advocacy","policy","policies","benefit","influenc","business decision"],a:"Yes. Networks partnered with our brands: the Parents network ran focus groups on new Pull-Ups characters, our African ancestry network worked with Huggies on maternal health, and the Women's network partnered with Kotex on International Women's Day. Making business support a requirement, not a nice-to-have, was part of the 2025 network model. I'm happy to share more examples directly."},
 {q:"How do you approach inclusion beyond DEI programs?",k:["beyond","dei","diversity","traditional"],a:"Good question. That one's best answered by me directly, so <a href=\"contact.html\">drop me a note</a> and I'll get back to you."},
 {q:"How do you use Prosci and ADKAR?",k:["prosci","prosci certification","adkar","navigate","certification","methodolog"],a:"I'm Prosci certified, and I use ADKAR to check whether people have the awareness, desire, knowledge, ability and reinforcement a change needs. In the Inclusion Networks transition, that meant onboarding new executive sponsors early and giving 100+ network leaders clear guidance on new governance, roles and platforms. I also built a people leader toolkit on ADKAR through my certificate coursework."},
 {q:"Can you show me a project that combines it all?",k:["combined","combine","intersection","all three","brings together","project where","show me a project"],a:"Plant Inclusion Circles sits where employee experience, inclusion and change meet. Frontline plant teams were often left out of culture programs, so I launched and co-led the circles, built the framework, onboarding and resources and helped the model scale from an eight-plant pilot to 45 sites while leaving room for local needs. <a href=\"case-study-frontline.html\">See the case study</a>."},
 {q:"Where are you based?",k:["where","based","location","remote","atlanta","relocat"],a:"I'm based in Atlanta and open to internal communications and change leadership roles, remote or in Atlanta."},
 {q:"How can I reach you?",k:["contact","reach","email","hire","talk","linkedin","interview","phone","number","address"],a:"I'd love to hear from you. <a href=\"contact.html\">Get in touch here</a> or find me on <a href=\"https://www.linkedin.com/in/laurenrcartwright\">LinkedIn</a>."}
];
// project-specific questions on case study pages (verified facts only)
const PAGE_KB={
 networks:[
  {q:"What was your role here?",k:["role","your part","you do here","responsib","own","lead"],a:"As Employee Experience & Network Strategy Manager, I owned the change management approach for turning our employee groups into global Inclusion Networks. I worked with HR, Legal and IT and guided 100+ volunteer leaders through new governance, platforms, roles and ways of working."},
  {q:"What changed as a result?",k:["result","outcome","impact","changed","numbers"],a:"In 2025 every network re-chartered under the 4C framework, new sponsors were onboarded in under a month, five networks went global under a three-tier governance model and the We Belong community launched worldwide."},
  {q:"How did you support network leaders?",k:["leader","chair","sponsor","summit","toolkit","onboard"],a:"I authored the Inclusion Network Leadership Toolkit, built onboarding for 19 network chairs and 17 executive sponsors, and managed a $250,000 budget to support them. The 2026 leader summit was my idea, and I was a lead on the planning team."}],
 frontline:[
  {q:"What was your role here?",k:["role","your part","you do here","responsib","own","led","lead"],a:"I launched Plant Inclusion Circles, built the resources, onboarding and training that scaled them to 45 sites, and led Global Inclusion Week, from stakeholder and project management to global communications and our agency partnership."},
  {q:"How did you reach the frontline?",k:["frontline","plant","site","pilot","manufactur"],a:"Plant Inclusion Circles started as an eight-plant North American pilot. We built resources, onboarding, training and communications that let the model scale to 45 sites while leaving room for local needs."},
  {q:"What were the results?",k:["result","outcome","impact","numbers","satisfaction","engagement"],a:"Plant Inclusion Circles hit 130% of the 2025 North American activity target, and 87% of activities were tied to inclusive culture against a 50% target. Global Inclusion Week reached 10,000+ employees in 56 countries with 96% satisfaction. These are overall program results from initiatives I supported."}],
 purpose:[
  {q:"What was your role here?",k:["role","your part","you do here","responsib","own","lead"],a:"As Internal Global Communication Specialist, I wrote CEO communications introducing Better Care for a Better World and produced #MyKCStory features that showed what the purpose meant to employees."},
  {q:"How far did it reach?",k:["reach","result","impact","numbers","sentiment","employees"],a:"The launch reached 40,000+ employees with 90%+ positive sentiment for transparency and visibility. It took 400+ multilingual assets and supported 3,500+ leader-led sessions."},
  {q:"Can I see the work?",k:["see","sample","example","show","portfolio"],a:"The originals were internal, so my <a href=\"portfolio.html\">Portfolio</a> shows recreated examples based on the work. <a href=\"contact.html\">Send me a note</a> if you'd like me to walk you through them."}],
 innovation:[
  {q:"What was your role here?",k:["role","your part","you do here","responsib","own","lead"],a:"I led communications for the Global Cash Hackathon, a companywide innovation challenge, and co-developed the Free Cash Flow program, which was sponsored by our Treasurer."},
  {q:"What were the results?",k:["result","outcome","impact","numbers","solution","cost"],a:"Employees submitted 85 solutions with over $200 million in potential cost benefit. We reached 1,500+ employees, and the training was rated 4.75 out of 5."},
  {q:"How did you make finance simple?",k:["plain","simple","finance","jargon","training","glossary","spanish"],a:"I turned financial concepts into plain language: leader cascade tools, a glossary, FAQs, a training deck and virtual training in English and Spanish."}]
};
const pageKey=(location.pathname.match(/case-study-(\w+)/)||[])[1];
const projQs=PAGE_KB[pageKey]||null;
if(projQs)KB.unshift(...projQs);
const chat=document.getElementById('chat'),body=document.getElementById('chatBody'),chips=document.getElementById('chips'),cin=document.getElementById('chatIn');
let greeted=false;
function add(t,who){const d=document.createElement('div');d.className='msg '+who;d.innerHTML=t;body.appendChild(d);body.scrollTop=body.scrollHeight}
function reply(t){const ty=document.createElement('div');ty.className='msg bot typing';ty.innerHTML='<i></i><i></i><i></i>';body.appendChild(ty);body.scrollTop=body.scrollHeight;
 setTimeout(()=>{ty.remove();add(t,'bot')},700+Math.min(1200,t.length*6))}
function answer(q){const l=q.toLowerCase();let best=null,score=0;
 const hit=k=>new RegExp('(^|[^a-z])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(k.length<=3?'($|[^a-z])':'')).test(l);
 KB.forEach(e=>{const s=e.k.filter(hit).length;if(s>score){score=s;best=e}});
 return best?best.a:"Good question. That one's best answered by me directly, so <a href=\"contact.html\">drop me a note</a> and I'll get back to you."}
function ask(q){add(q.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),'me');reply(answer(q))}
addEventListener('keydown',e=>{if(e.key==='Escape'&&chat.classList.contains('open')){chat.classList.remove('open');document.getElementById('chatFab').focus()}});
(projQs?[...projQs,KB.find(e=>e.q==='How can I reach you?')]:KB.slice(0,4)).forEach(e=>{const b=document.createElement('button');b.type='button';b.textContent=e.q;b.onclick=()=>ask(e.q);chips.appendChild(b)});
document.getElementById('chatFab').onclick=()=>{chat.classList.toggle('open');if(!greeted){greeted=true;reply(projQs?"Hi, I'm AI Lauren, an interactive guide with pre-written answers based on my real experience. Ask me about this project, or anything about my work.":"Hi, I'm AI Lauren, an interactive guide with pre-written answers based on my real experience. Ask me about my work, how I approach communications or what I'm great at.")}setTimeout(()=>cin.focus(),300)};
document.getElementById('chatClose').onclick=()=>chat.classList.remove('open');
document.getElementById('chatForm').onsubmit=e=>{e.preventDefault();const q=cin.value.trim();if(!q)return;cin.value='';ask(q)};
// case study stats: count up, pop in and draw a lime bar when scrolled into view
(function(){
 const nums=[...document.querySelectorAll('p[style*="font-size: 52px"][style*="#C4DD82"]')];
 if(!nums.length)return;
 nums.forEach((p,i)=>{p.dataset.final=p.textContent;p.classList.add('stat-num');p.parentElement.classList.add('stat-box');p.style.setProperty('--d',(i%4)*0.15+'s')});
 const fmt=(n,dec,comma)=>{let s=n.toFixed(dec);return comma?Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s};
 function run(p){const final=p.dataset.final;const toks=[];final.replace(/\d[\d,]*(\.\d+)?/g,(m)=>{toks.push(m)});
  if(!toks.length)return;const t0=performance.now()+parseFloat(getComputedStyle(p).getPropertyValue('--d'))*1000,d=1600;
  (function step(t){const k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);let j=0;
   p.textContent=final.replace(/\d[\d,]*(\.\d+)?/g,(m)=>{const v=parseFloat(m.replace(/,/g,''));const dec=(m.split('.')[1]||'').length;return fmt(v*e,dec,m.includes(','))});
   if(k<1)requestAnimationFrame(step);else p.textContent=final})(performance.now())}
 nums.forEach(p=>{p.textContent=p.dataset.final.replace(/\d[\d,]*(\.\d+)?/g,'0')});
 const box=nums[0].closest('section')||document.body;
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();box.classList.add('stats-on');nums.forEach(run)}}),{threshold:.35}).observe(box);
})();

// work samples: open full screen, swipe or arrow through
(function(){
 const h=[...document.querySelectorAll('h2')].find(x=>x.textContent.trim()==='Work samples');if(!h)return;
 const sec=h.closest('section');const imgs=[...sec.querySelectorAll('figure img')].filter(x=>!x.closest('.evo-tile'));if(!imgs.length)return;
 const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Work sample viewer');
 lb.innerHTML='<button class="lb-x" aria-label="Close">&times;</button><button class="lb-nav lb-prev" aria-label="Previous sample">&#8249;</button><figure class="lb-fig"><img alt=""><figcaption><span class="lb-n"></span><span class="lb-c"></span></figcaption></figure><button class="lb-nav lb-next" aria-label="Next sample">&#8250;</button>';
 document.body.appendChild(lb);
 const im=lb.querySelector('img'),cap=lb.querySelector('.lb-c'),n=lb.querySelector('.lb-n');let i=0,last=null;
 function show(k){i=(k+imgs.length)%imgs.length;const src=imgs[i];im.classList.remove('on');
  im.src=src.currentSrc||src.src;im.alt=src.alt;const fc=src.closest('figure').querySelector('figcaption');cap.textContent=fc?fc.textContent:'';n.textContent=(i+1)+' / '+imgs.length;
  requestAnimationFrame(()=>im.classList.add('on'))}
 function open(k){last=document.activeElement;show(k);lb.classList.add('open');document.documentElement.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
 function close(){lb.classList.remove('open');document.documentElement.style.overflow='';last&&last.focus()}
 const one=imgs.length<2;lb.classList.toggle('single',one);
 imgs.forEach((img,k)=>{img.classList.add('zoomable');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','View larger: '+img.alt);
  img.onclick=()=>open(k);img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(k)}}});
 lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-prev').onclick=()=>show(i-1);lb.querySelector('.lb-next').onclick=()=>show(i+1);
 lb.onclick=e=>{if(e.target===lb)close()};
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
 let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));x0=null});
})();
// "What I did" timeline: draws itself and lights each step as you scroll
(function(){
 const h=[...document.querySelectorAll('h2')].find(x=>x.textContent.trim()==='What I did');if(!h)return;
 const list=h.closest('section').querySelector('div[style*="flex-direction: column"]');if(!list)return;
 const steps=[...list.children].filter(d=>d.querySelector('p'));if(steps.length<2)return;
 list.classList.add('timeline');const track=document.createElement('div');track.className='tl-track';track.innerHTML='<i></i>';list.prepend(track);
 const badges=steps.map(st=>{st.classList.add('tl-step');const b=st.querySelector('p');b.classList.add('tl-num');return b});
 function layout(){const lt=list.getBoundingClientRect().top;const f=badges[0].getBoundingClientRect(),l=badges[badges.length-1].getBoundingClientRect();
  track.style.top=(f.top-lt+f.height/2)+'px';track.style.height=(l.top-f.top)+'px';track.style.left=(f.left-list.getBoundingClientRect().left+f.width/2-1.5)+'px'}
 function tick(){const line=innerHeight*0.6;const r=track.getBoundingClientRect();const p=Math.max(0,Math.min(1,(line-r.top)/Math.max(1,r.height)));
  track.style.setProperty('--p',p);badges.forEach(b=>{const br=b.getBoundingClientRect();b.parentElement.classList.toggle('lit',br.top+br.height/2<=line)})}
 layout();tick();addEventListener('scroll',tick,{passive:true});addEventListener('resize',()=>{layout();tick()});addEventListener('load',()=>{layout();tick()});
})();
// About "My path": line draws as you scroll, roles light up, tap a role for details
(function(){
 const h=[...document.querySelectorAll('h2')].find(x=>x.textContent.trim()==='My path');if(!h)return;
 const list=h.parentElement.nextElementSibling;if(!list)return;
 const rows=[...list.children];if(rows.length<2)return;
 const MORE={
  "Internships":["Worked in corporate communications: designed and edited fact sheets for 13 global offices and researched best-in-class examples for Procter &amp; Gamble's first citizenship report.","Named a top Careers in Business intern in 2015 and won a Ruby “Power of You” award in 2016."],
  "B.S. in Journalism":["Studied strategic communication and worked as an account executive at 1804, the school's student-run integrated marketing firm.","Graduated summa cum laude."],
  "Project &amp; Communication Coordinator":["Wrote the quarterly Global Business Services newsletter for 1,000+ employees, prepared executive videos, emails and presentations and grew engagement on our global Viva Engage channel, with messages read up 71%.","Led communications for a global innovation challenge that produced 85 employee solutions and over $200 million in potential cost benefit. <a href=\"case-study-innovation.html\">See the case study</a>"],
  "Internal Global Communication Specialist":["Wrote CEO messages, presentations and town hall materials for 40,000+ employees, and supported the global culture rollout with 400+ multilingual assets used in 3,500+ leader-led sessions.","Working with the C-suite and supporting the launch of our new company purpose and values. <a href=\"case-study-purpose.html\">See the case study</a>"],
  "Employee Experience":["Led the change strategy that turned employee groups into globally aligned networks, guiding 100+ volunteer leaders and executive sponsors through new governance, platforms and roles.","Global Inclusion Week reached 10,000+ employees in 56 countries with 96% satisfaction. <a href=\"case-study-frontline.html\">See the case study</a>"],
  "Global Content Strategist":["Advise executives and cross-functional teams on change communications, and lead multichannel strategies for global talent and learning programs.",""]
 };
 list.classList.add('path');
 const track=document.createElement('div');track.className='path-track';track.innerHTML='<i></i>';list.style.position='relative';list.prepend(track);
 const dots=[];
 rows.forEach((r,n)=>{r.classList.add('path-row');const col=r.children[1];const seg=col&&col.querySelector('div[style*="position: absolute"]');if(seg)seg.remove();
  const dot=col&&col.lastElementChild;if(dot){dot.classList.add('path-dot');dots.push(dot)}
  const txt=r.children[2];const t=txt&&txt.querySelector('h3');if(!t)return;
  const key=Object.keys(MORE).find(k=>t.innerHTML.startsWith(k));if(!key)return;
  const id='pm'+n,[what,proud]=MORE[key];
  const panel=document.createElement('div');panel.className='path-more';panel.id=id;panel.innerHTML='<div><p>'+what+'</p>'+(proud?'<p class="proud"><span>Proud moment</span>'+proud+'</p>':'')+'</div>';txt.appendChild(panel);
  const btn=document.createElement('button');btn.type='button';btn.className='path-toggle';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id);btn.innerHTML='<span class="pl" aria-hidden="true"></span><span class="sr">More about this role</span>';
  t.appendChild(btn);r.classList.add('has-more');
  const tog=()=>{const o=r.classList.toggle('open');btn.setAttribute('aria-expanded',o);requestAnimationFrame(layout)};
  btn.onclick=e=>{e.stopPropagation();tog()};r.onclick=e=>{if(e.target.closest('a'))return;tog()};
 });
 if(dots.length<2)return;
 function layout(){const lr=list.getBoundingClientRect(),f=dots[0].getBoundingClientRect(),l=dots[dots.length-1].getBoundingClientRect();
  track.style.left=(f.left-lr.left+f.width/2-1)+'px';track.style.top=(f.top-lr.top+f.height/2)+'px';track.style.height=(l.top-f.top)+'px';tick()}
 function tick(){const line=innerHeight*0.62,r=track.getBoundingClientRect();track.style.setProperty('--p',Math.max(0,Math.min(1,(line-r.top)/Math.max(1,r.height))));
  rows.forEach((row,i)=>{const d=dots[i];if(!d)return;const b=d.getBoundingClientRect();const on=b.top+b.height/2<=line;row.classList.toggle('lit',on);if(b.top<innerHeight*0.9)row.classList.add('seen')})}
 layout();addEventListener('scroll',tick,{passive:true});addEventListener('resize',layout);addEventListener('load',layout);
 list.addEventListener('transitionend',e=>{if(e.target.classList.contains('path-more'))layout()});
})();

// quote carousels (subpages)
document.querySelectorAll('.qc').forEach(qc=>{const it=[...qc.querySelectorAll('.qc-item')],ds=[...qc.querySelectorAll('.qc-dots button')];if(it.length<2)return;let i=0,t;
const show=n=>{it[i].classList.remove('on');it[i].setAttribute('aria-hidden','true');ds[i].classList.remove('on');i=n;it[i].classList.add('on');it[i].setAttribute('aria-hidden','false');ds[i].classList.add('on')};
const go=()=>{clearInterval(t);t=setInterval(()=>show((i+1)%it.length),7000)};
ds.forEach((d,n)=>d.onclick=()=>{show(n);go()});qc.addEventListener('mouseenter',()=>clearInterval(t));qc.addEventListener('mouseleave',go);go()});
