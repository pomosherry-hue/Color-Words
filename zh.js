// The 中文 button: one choice for the whole site, kept on this device. It hides or shows the Chinese in lessons, words and games.
{const root=document.documentElement,areas=[...document.querySelectorAll('#lesson,#play,#chart,#f-lesson,#h-lesson')],btns=[...document.querySelectorAll('.zhb')];
const RUN=/\s?[\u300a\u201c\uff08]?[\u3400-\u9fff](?:[\u3400-\u9fff\u3000-\u303f\uff00-\uffef\s\dA-Z./\u2018-\u201d\u2026\u2014\u00b7]*[\u3400-\u9fff\u3000-\u303f\uff00-\uffef\u201d])?/g,CJK=/[\u3400-\u9fff]/;
let on=true;try{on=localStorage.getItem('cw-zh')!=='off'}catch(e){}
// Chinese that shares a line with English gets its own tag, so it can be hidden
const wrap=t=>{const p=t.parentNode;if(!p||!CJK.test(t.data)||p.closest('zh-x,.zhx,.zh,.zhb,style,script,textarea'))return;const svg=p.namespaceURI!=='http://www.w3.org/1999/xhtml',f=document.createDocumentFragment();let i=0;
for(const m of t.data.matchAll(RUN)){f.append(t.data.slice(i,m.index));const x=svg?document.createElementNS('http://www.w3.org/2000/svg','tspan'):document.createElement('zh-x');if(svg)x.setAttribute('class','zhx');x.textContent=m[0];f.append(x);i=m.index+m[0].length}f.append(t.data.slice(i));t.replaceWith(f)};
const scan=n=>{if(n.nodeType===3)return wrap(n);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,4),l=[];while(w.nextNode())l.push(w.currentNode);l.forEach(wrap)};
const eye=new MutationObserver(q=>q.forEach(m=>m.type==='characterData'?scan(m.target):m.addedNodes.forEach(scan)));
const set=()=>{root.classList.toggle('nozh',!on);btns.forEach(b=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Hide Chinese 隐藏中文':'Show Chinese 显示中文')});eye.disconnect();if(!on)areas.forEach(a=>{scan(a);eye.observe(a,{childList:true,subtree:true,characterData:true})})};
btns.forEach(b=>b.onclick=()=>{on=!on;try{localStorage.setItem('cw-zh',on?'on':'off')}catch(e){}set()});set()}
