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
 {q:"Biggest project?",k:["biggest","proud","project","best work","example","case study"],a:"One I'm proud of: Global Inclusion Week. I led it as it grew from a frontline pilot at eight plants to a monthlong program reaching 10,000+ employees in 56 countries, with 96% satisfaction. <a href=\"index.html#work\">See the case study</a>."},
 {q:"How do you work with leaders?",k:["leader","executive","ceo","c-suite","exec"],a:"I've drafted CEO messages, talking points and presentations, including the launch of Kimberly-Clark's purpose, Better Care for a Better World, to 40,000+ employees. I also built onboarding for 17 executive sponsors of our Inclusion Networks."},
 {q:"Change management?",k:["change","prosci","transformation","adoption"],a:"Change communications is my core. I'm Prosci certified, and I led the change strategy with HR, Legal and IT when we turned nine employee groups into globally aligned Inclusion Networks."},
 {q:"Do you use AI?",k:["ai","artificial","chatgpt","claude","copilot"],a:"Yes, with judgment. I completed AI and Communications at New York University, where I built frameworks for using AI to draft, plan and test communications, with a person deciding what goes out."},
 {q:"What tools do you use?",k:["tool","software","platform","viva","sharepoint","canva","adobe","firstup"],a:"Microsoft 365, SharePoint and Viva Engage; Firstup, PoliteMail, Cision and Qualtrics XM; and Adobe Creative Suite, Canva, Vyond and Camtasia for design and video."},
 {q:"Awards?",k:["award","recognition","sabre","honor"],a:"A 2021 SABRE PR Award finalist, Kimberly-Clark Performance Awards in 2019 and 2020, and recognition as a Procter & Gamble top intern."},
 {q:"Where are you based?",k:["where","based","location","remote","atlanta","relocate"],a:"I'm based in Atlanta and open to internal communications and change leadership roles, remote or in Atlanta."},
 {q:"How can I reach you?",k:["contact","reach","email","hire","talk","linkedin","interview"],a:"I'd love to hear from you. <a href=\"contact.html\">Get in touch here</a> or find me on <a href=\"https://www.linkedin.com/in/laurenrcartwright\">LinkedIn</a>."}
];
const chat=document.getElementById('chat'),body=document.getElementById('chatBody'),chips=document.getElementById('chips'),cin=document.getElementById('chatIn');
let greeted=false;
function add(t,who){const d=document.createElement('div');d.className='msg '+who;d.innerHTML=t;body.appendChild(d);body.scrollTop=body.scrollHeight}
function reply(t){const ty=document.createElement('div');ty.className='msg bot typing';ty.innerHTML='<i></i><i></i><i></i>';body.appendChild(ty);body.scrollTop=body.scrollHeight;
 setTimeout(()=>{ty.remove();add(t,'bot')},700+Math.min(1200,t.length*6))}
function answer(q){const l=q.toLowerCase();let best=null,score=0;
 KB.forEach(e=>{const s=e.k.filter(k=>l.includes(k)).length;if(s>score){score=s;best=e}});
 return best?best.a:"Good question. That one's best answered by me directly, so <a href=\"contact.html\">drop me a note</a> and I'll get back to you."}
function ask(q){add(q,'me');reply(answer(q))}
KB.slice(0,4).forEach(e=>{const b=document.createElement('button');b.type='button';b.textContent=e.q;b.onclick=()=>ask(e.q);chips.appendChild(b)});
document.getElementById('chatFab').onclick=()=>{chat.classList.toggle('open');if(!greeted){greeted=true;reply("Hi, I'm AI Lauren. Ask me about my work, how I approach communications or what I'm great at.")}setTimeout(()=>cin.focus(),300)};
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
