(function(){
var fab=document.getElementById('chatFab');if(!fab)return;
var css=document.createElement('style');
css.textContent='.chat-fab::after{content:"";position:absolute;inset:-4px;border-radius:999px;border:2px solid #C4DD82;opacity:0;animation:fabPing 2.8s ease-out 1.5s 3;pointer-events:none}'+
'@keyframes fabPing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.18);opacity:0}}'+
'.fab-tip{position:fixed;right:24px;bottom:92px;z-index:61;max-width:280px;background:#fff;color:#231F20;border:1px solid #E6E8DF;border-radius:16px 16px 4px 16px;padding:14px 38px 14px 16px;font:500 14px/1.45 Inter,sans-serif;box-shadow:0 14px 34px rgba(35,31,32,.18);opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s;cursor:pointer}'+
'.fab-tip.show{opacity:1;transform:none}.fab-tip b{display:block;color:#4D6B1F;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}'+
'.fab-tip button{position:absolute;top:6px;right:6px;width:28px;height:28px;border:0;background:none;color:#646061;font-size:16px;cursor:pointer;border-radius:50%}.fab-tip button:hover{background:#F5F7EE}'+
'@media(max-width:700px){.fab-tip{right:16px;bottom:76px;max-width:220px}}'+
'@media(prefers-reduced-motion:reduce){.chat-fab::after{animation:none}.fab-tip{transition:none}}';
document.head.appendChild(css);
try{if(sessionStorage.getItem('fabTipDone'))return}catch(e){}
var tip=document.createElement('div');tip.className='fab-tip';tip.setAttribute('role','status');
tip.innerHTML='<b>Hi, I&#8217;m AI Lauren</b>I&#8217;m an interactive guide with pre-written answers based on my real experience. Ask me about my work.<button type="button" aria-label="Dismiss">&#10005;</button>';
document.body.appendChild(tip);
function done(){tip.classList.remove('show');try{sessionStorage.setItem('fabTipDone','1')}catch(e){}setTimeout(function(){tip.remove()},400)}
tip.querySelector('button').addEventListener('click',function(e){e.stopPropagation();done()});
tip.addEventListener('click',function(){done();fab.click()});
fab.addEventListener('click',done);
setTimeout(function(){tip.classList.add('show')},2500);
setTimeout(function(){if(document.body.contains(tip))done()},14000);
})();
