// One voice for the whole site. It plays a recording from voice/ if there is one, or else uses the voice of the device.
window.VOICE=(()=>{
const files=new Set((window.VOICE_FILES||'').split(' ').filter(x=>x)),a=new Audio(),synth='speechSynthesis'in window;let on=null,run=0;
// every text has its own short file name
const id=t=>{let h=0xdeadbeef,g=0x41c6ce57;for(const c of t){const k=c.codePointAt(0);h=Math.imul(h^k,2654435761);g=Math.imul(g^k,1597334677)}h=Math.imul(h^(h>>>16),2246822507)^Math.imul(g^(g>>>13),3266489909);g=Math.imul(g^(g>>>16),2246822507)^Math.imul(h^(h>>>13),3266489909);return 'v'+(4294967296*(2097151&g)+(h>>>0)).toString(36).padStart(11,'0')};
const has=t=>files.has(id(t));
const stop=()=>{run++;a.onended=a.onerror=null;a.pause();if(on){on.setAttribute('aria-pressed','false');on=null}};
const device=(t,end)=>{if(!synth)return end();try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-CA';u.rate=.85;u.onend=u.onerror=end;VOICE.u=u;speechSynthesis.speak(u)}catch(e){end()}};
// play a recording; if it cannot be played, use the device
const play=(t,end)=>{const n=++run,done=()=>{if(n===run)end()};let bad=false;const fail=()=>{if(bad||n!==run)return;bad=true;device(t,done)};a.onended=done;a.onerror=fail;a.src='voice/'+id(t)+'.mp3';const p=a.play();if(p)p.catch(fail)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;const same=b===on;stop();if(synth)try{speechSynthesis.cancel()}catch(x){}if(same)return;on=b;b.setAttribute('aria-pressed','true');const n=run,end=()=>{if(on===b){b.setAttribute('aria-pressed','false');on=null}};has(b.dataset.say)?play(b.dataset.say,end):device(b.dataset.say,()=>{if(n===run)end()})});
addEventListener('hashchange',()=>{const b=on;stop();if(b&&synth)try{speechSynthesis.cancel()}catch(x){}});addEventListener('pagehide',stop);
const q=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const btn=w=>`<button class="say" data-say="${q(w[0]+'. '+w[4])}" aria-pressed="false" aria-label="Listen: ${q(w[0])} 听"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9zM18 9q2 3 0 6"/></svg></button>`;
return{id,has,play,stop,btn}})();
